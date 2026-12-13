import { useEffect, useRef } from "react";
import { api, loadedRevision } from "./api";

/** Pause between failed attempts: 1 s doubling up to 30 s. */
const retryDelay = (failures: number) => Math.min(30_000, 1000 * 2 ** Math.min(failures, 5));

// Revision the open page reflects. Shared by all pages, so moving between them
// doesn't lose a change that happened in between.
let current = "";

/**
 * Call `onChange` whenever any branch of the docs moves — an edit, an accept, an
 * AI write, a push to GitHub. Keeps one request open on the server, which
 * answers the moment something changes. Paused while the tab is hidden; on
 * return it catches up at once.
 */
export function useLiveChanges(onChange: () => void): void {
  const handler = useRef(onChange);
  handler.current = onChange;

  useEffect(() => {
    let stopped = false;
    let running: AbortController | null = null;

    const run = async (ctl: AbortController) => {
      let failures = 0;
      while (!ctl.signal.aborted) {
        // Start from what the page's own data was read at, so a change made
        // between that read and this request still counts.
        current ||= loadedRevision();
        try {
          const { rev } = await api.changes(current, ctl.signal);
          if (ctl.signal.aborted) return;
          failures = 0;
          if (!current) {
            // Asked before any data arrived: compare with that data, if it has.
            current = loadedRevision() || rev;
          } else if (rev !== current) {
            current = rev;
            handler.current();
          }
        } catch {
          if (ctl.signal.aborted) return;
          await new Promise((r) => setTimeout(r, retryDelay(failures++)));
        }
      }
    };

    const sync = () => {
      if (stopped || document.hidden) {
        running?.abort();
        running = null;
      } else if (!running) {
        running = new AbortController();
        void run(running);
      }
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      stopped = true;
      document.removeEventListener("visibilitychange", sync);
      sync();
    };
  }, []);
}

/** `next`, or `prev` itself when nothing differs — so React skips the re-render. */
export function keepIfSame<T>(prev: T, next: T): T {
  return JSON.stringify(prev) === JSON.stringify(next) ? prev : next;
}
