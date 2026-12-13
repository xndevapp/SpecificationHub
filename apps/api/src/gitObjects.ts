/**
 * In-memory cache of immutable git data.
 *
 * Every lookup here is keyed by an object id (a blob, a commit, or a pair of
 * commits), so an entry can never go stale: new content always has a new id.
 * The only mutable part of a repository — where its branches point — is NOT
 * cached here (see SiteRepo.refs()).
 *
 * This is what keeps reads cheap. Spawning git costs several milliseconds and
 * blocks the event loop, and a page needs the metadata of every document on
 * every branch, so reading files one process at a time took seconds.
 */

/** Runs git in the repository and returns raw stdout (throws on failure). */
export type GitRunner = (args: string[], input?: string) => Buffer;

/** A document's text plus values derived from it, computed on first use. */
export interface Blob {
  text: string;
  derived: Map<string, unknown>;
}

/** Docs changed on `head` since it forked from `base` (candidates, by path). */
export interface ChangedPaths {
  changed: string[];
  deleted: string[];
}

/** Map with a total-weight cap; evicts the least recently used entries. */
export class LruCache<V> {
  private map = new Map<string, { value: V; weight: number }>();
  private total = 0;

  constructor(private readonly maxWeight: number) {}

  has(key: string): boolean {
    return this.map.has(key);
  }

  get(key: string): V | undefined {
    const hit = this.map.get(key);
    if (!hit) return undefined;
    this.map.delete(key);
    this.map.set(key, hit);
    return hit.value;
  }

  set(key: string, value: V, weight = 1): V {
    const old = this.map.get(key);
    if (old) {
      this.total -= old.weight;
      this.map.delete(key);
    }
    this.map.set(key, { value, weight });
    this.total += weight;
    for (const [k, e] of this.map) {
      if (this.total <= this.maxWeight || k === key) break;
      this.map.delete(k);
      this.total -= e.weight;
    }
    return value;
  }
}

const blobs = new LruCache<Blob>(32 * 1024 * 1024); // characters of document text
const trees = new LruCache<Map<string, string>>(64); // commits
const changes = new LruCache<ChangedPaths>(256); // commit pairs

export const isDocPath = (p: string): boolean =>
  p.startsWith("docs/") && p.toLowerCase().endsWith(".md");

/** Every file of a commit: path → blob id. */
export function treeOf(run: GitRunner, commit: string): Map<string, string> {
  const hit = trees.get(commit);
  if (hit) return hit;
  const files = new Map<string, string>();
  // -z: NUL-separated and unquoted, so non-ASCII paths come through verbatim.
  for (const entry of run(["ls-tree", "-r", "-z", commit]).toString("utf8").split("\0")) {
    const tab = entry.indexOf("\t");
    if (tab < 0) continue;
    files.set(entry.slice(tab + 1), entry.slice(0, tab).split(" ")[2]);
  }
  return trees.set(commit, files);
}

/** Load the given blobs in ONE git process (those not cached yet). */
export function preloadBlobs(run: GitRunner, ids: Iterable<string>): void {
  const missing = [...new Set(ids)].filter((id) => !blobs.has(id));
  if (missing.length === 0) return;
  const out = run(["cat-file", "--batch"], missing.join("\n") + "\n");
  // Each record: "<id> blob <size>\n<bytes>\n" (or "<id> missing\n").
  let pos = 0;
  while (pos < out.length) {
    const eol = out.indexOf(10, pos);
    if (eol < 0) break;
    const [id, type, size] = out.toString("utf8", pos, eol).split(" ");
    pos = eol + 1;
    if (type === "missing") continue;
    const end = pos + Number(size);
    const text = out.toString("utf8", pos, end);
    blobs.set(id, { text, derived: new Map() }, text.length + 1);
    pos = end + 1;
  }
}

export function blobOf(run: GitRunner, id: string): Blob {
  const hit = blobs.get(id);
  if (hit) return hit;
  const text = run(["cat-file", "blob", id]).toString("utf8");
  return blobs.set(id, { text, derived: new Map() }, text.length + 1);
}

/** A value computed from a blob's text, remembered for as long as the blob is. */
export function derive<T>(blob: Blob, key: string, compute: (text: string) => T): T {
  if (!blob.derived.has(key)) blob.derived.set(key, compute(blob.text));
  return blob.derived.get(key) as T;
}

/** Docs touched between the merge base of two commits and `head`. */
export function changedPaths(run: GitRunner, base: string, head: string): ChangedPaths {
  const key = `${base}...${head}`;
  const hit = changes.get(key);
  if (hit) return hit;
  const result: ChangedPaths = { changed: [], deleted: [] };
  let out: string;
  try {
    out = run(["diff", "--name-status", "-z", key]).toString("utf8");
  } catch (err) {
    // Unrelated histories: nothing to compare, and that can't change either.
    return /no merge base/.test(String(err)) ? changes.set(key, result) : result;
  }
  const parts = out.split("\0");
  for (let i = 0; i + 1 < parts.length; ) {
    const status = parts[i++];
    // Renames and copies list two paths; the new one is what changed.
    if (status.startsWith("R") || status.startsWith("C")) i++;
    const p = parts[i++];
    if (!p || !isDocPath(p)) continue;
    result.changed.push(p);
    if (status === "D") result.deleted.push(p);
  }
  return changes.set(key, result);
}
