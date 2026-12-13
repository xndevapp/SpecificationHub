/**
 * Change notifications for open pages (long polling).
 *
 * A page asks "tell me when the docs differ from revision X"; the request is
 * held open until a branch moves or the wait times out. Long polling rather
 * than SSE because it survives any reverse proxy, buffering ones included, and
 * carries the normal Authorization header that private sites need.
 */
import { config } from "./config.js";
import { onRepoMutated, type SiteRepo } from "./git.js";

/** Well under the idle timeouts of common proxies (60–100 s). */
const WAIT_MS = 25_000;

interface Waiter {
  since: string;
  done: (rev: string) => void;
}

// Open waits per repository directory; sites sharing a clone share the entry.
const waiting = new Map<string, { repo: SiteRepo; waiters: Set<Waiter> }>();
let timer: NodeJS.Timeout | null = null;
let checkQueued = false;

/** Answer every wait whose repository has moved on. */
function check(): void {
  checkQueued = false;
  for (const { repo, waiters } of [...waiting.values()]) {
    let rev: string;
    try {
      repo.forgetRefs();
      rev = repo.revision();
    } catch {
      continue; // repository briefly unreadable — the next check retries
    }
    for (const w of [...waiters]) if (w.since !== rev) w.done(rev);
  }
}

// A write is several git commands run back to back, synchronously; deferring
// the check means it runs once, after the whole write has finished.
onRepoMutated(() => {
  if (checkQueued || waiting.size === 0) return;
  checkQueued = true;
  setImmediate(check);
});

/** While pages are open, keep pulling from GitHub: nobody else triggers it. */
function tick(): void {
  for (const { repo } of waiting.values()) repo.fetchRemote();
  check();
}

/**
 * Resolve with the repository's revision as soon as it differs from `since`,
 * or with the unchanged one after WAIT_MS. `onAbort` registers a callback for
 * the client going away.
 */
export function waitForChange(
  repo: SiteRepo,
  since: string,
  onAbort: (cancel: () => void) => void,
): Promise<string> {
  const rev = repo.revision();
  if (!since || since !== rev) return Promise.resolve(rev);
  return new Promise((resolve) => {
    const key = repo.site.repoDir;
    const entry = waiting.get(key) ?? { repo, waiters: new Set<Waiter>() };
    const done = (r: string) => {
      clearTimeout(timeout);
      entry.waiters.delete(waiter);
      if (entry.waiters.size === 0 && waiting.get(key) === entry) waiting.delete(key);
      if (waiting.size === 0 && timer) {
        clearInterval(timer);
        timer = null;
      }
      resolve(r);
    };
    const waiter: Waiter = { since, done };
    const timeout = setTimeout(() => done(since), WAIT_MS);
    entry.waiters.add(waiter);
    waiting.set(key, entry);
    // Just past the fetch throttle, so a tick is never skipped by it.
    timer ??= setInterval(tick, config.syncIntervalMs + 100);
    onAbort(() => done(since));
  });
}
