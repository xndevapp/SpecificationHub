import { diffArrays } from "diff";

/**
 * Text comparison for the track-changes view: how alike two pieces of text are,
 * which entries of two lists are versions of each other, and which words differ
 * between two versions of one text. No HTML here — see trackChanges.ts.
 */

// ---- similarity ----

const WORD = /[\p{L}\p{N}_]+/gu;

/** Words reduced to a rough stem, so inflected forms ("статус"/"статусы") match. */
function stems(text: string): string[] {
  return (text.match(WORD) ?? []).map((w) =>
    // Identifiers (CP_Zombie, OKMTeam, 2026) are compared whole.
    /^\p{L}\p{Ll}*$/u.test(w) ? w.toLowerCase().slice(0, 5) : w,
  );
}

/** Longer words say more about what a text is about than "и", "на", "the". */
const wordWeight = (w: string) => (w.length <= 2 ? 0.2 : w.length === 3 ? 0.5 : 1);

type Bag = { words: Map<string, number>; total: number };

function bagOf(text: string[], weight: (w: string) => number): Bag {
  const words = new Map<string, number>();
  let total = 0;
  for (const w of text) {
    words.set(w, (words.get(w) ?? 0) + 1);
    total += weight(w);
  }
  return { words, total };
}

/**
 * 0…1: share of words two texts have in common. Counts both against the two
 * together and against the shorter one, so a text that was extended or cut
 * still resembles its other version.
 */
function bagSimilarity(a: Bag, b: Bag, weight: (w: string) => number): number {
  if (!a.total || !b.total) return 0;
  let common = 0;
  for (const [w, n] of a.words) common += Math.min(n, b.words.get(w) ?? 0) * weight(w);
  const both = (2 * common) / (a.total + b.total);
  const shorter = common / Math.min(a.total, b.total);
  // A couple of shared words cover a very short text by accident.
  const trust = Math.min(1, Math.min(a.total, b.total) / 6);
  return both + (shorter - both) * 0.5 * trust;
}

/** From here up, two entries are treated as versions of the same one. */
const SAME_ENTRY = 0.4;

// ---- alignment ----

export type Aligned =
  | { kind: "same" | "mod"; old: string; neu: string }
  | { kind: "del"; old: string }
  | { kind: "add"; neu: string };

export interface AlignOptions {
  /** Whether two entries may be paired at all (e.g. a table only with a table). */
  compatible?: (a: string, b: string) => boolean;
}

/**
 * Pair up the entries of two lists (blocks, list items, table rows, code lines)
 * that are versions of each other, keeping order. Picks the pairing with the
 * highest total similarity, so an entry inserted or removed in between doesn't
 * shift every pair after it; entries without a counterpart are del/add.
 */
export function align(olds: string[], news: string[], opts: AlignOptions = {}): Aligned[] {
  const { compatible = () => true } = opts;
  const m = olds.length;
  const n = news.length;

  // A word found in most entries ("2026-Q2" in every row) identifies none.
  const oldStems = olds.map(stems);
  const newStems = news.map(stems);
  const entriesWith = new Map<string, number>();
  for (const words of [...oldStems, ...newStems])
    for (const w of new Set(words)) entriesWith.set(w, (entriesWith.get(w) ?? 0) + 1);
  const many = m + n >= 8 ? (m + n) / 2 : Infinity;
  const weight = (w: string) => ((entriesWith.get(w) ?? 0) > many ? 0.1 : 1) * wordWeight(w);

  const a = oldStems.map((words) => bagOf(words, weight));
  const b = newStems.map((words) => bagOf(words, weight));
  const score = (i: number, j: number): number => {
    if (olds[i] === news[j]) return 2; // an untouched entry beats any look-alike
    if (!compatible(olds[i], news[j])) return 0;
    const s = bagSimilarity(a[i], b[j], weight);
    return s >= SAME_ENTRY ? s : 0;
  };

  const scores = olds.map((_, i) => news.map((_, j) => score(i, j)));
  const best = Array.from({ length: m + 1 }, () => new Float64Array(n + 1));
  for (let i = m - 1; i >= 0; i--)
    for (let j = n - 1; j >= 0; j--)
      best[i][j] = Math.max(
        best[i + 1][j],
        best[i][j + 1],
        scores[i][j] > 0 ? scores[i][j] + best[i + 1][j + 1] : 0,
      );

  const out: Aligned[] = [];
  let i = 0;
  let j = 0;
  while (i < m || j < n) {
    if (i < m && j < n && scores[i][j] > 0 && best[i][j] === scores[i][j] + best[i + 1][j + 1]) {
      out.push({ kind: olds[i] === news[j] ? "same" : "mod", old: olds[i++], neu: news[j++] });
    } else if (i < m && best[i][j] === best[i + 1][j]) {
      out.push({ kind: "del", old: olds[i++] });
    } else {
      out.push({ kind: "add", neu: news[j++] });
    }
  }
  return out;
}

// ---- words ----

/** A piece of text that is never split, with the emphasis it stands in. */
export interface Token {
  text: string;
  /** Enclosing emphasis tags, outermost first ("strong", "em", "del"). */
  style: string[];
}

export interface Hunk {
  kind: "same" | "change";
  old: Token[];
  neu: Token[];
}

const EMPHASIS: [RegExp, string][] = [
  [/\*\*(?=\S)((?:`[^`]*`|[^*`]|\*(?!\*))+?)\*\*/uy, "strong"],
  [/(?<![\p{L}\p{N}_])__(?=\S)((?:`[^`]*`|[^_`]|_(?!_))+?)__(?![\p{L}\p{N}_])/uy, "strong"],
  [/~~(?=\S)([^~]+?)~~/uy, "s"],
  [/\*(?=[^\s*])((?:`[^`]*`|[^*`])+?)(?<=\S)\*/uy, "em"],
  [/(?<![\p{L}\p{N}_])_(?=[^\s_])((?:`[^`]*`|[^_`])+?)(?<=\S)_(?![\p{L}\p{N}_])/uy, "em"],
];

// Kept whole: inline code, links and images, URLs, entities, escapes, dates and
// version numbers, words, runs of whitespace; anything else one character.
const ATOM =
  /(`+)(?!`)[\s\S]*?[^`]\1(?!`)|!?\[(?:`[^`]*`|[^\]`])*\]\([^)]*\)|<?https?:\/\/[^\s<>)]+>?|&#?\w+;|\\[^\p{L}\p{N}\s]|\p{N}+(?:[.,:/-]\p{N}+)+|[\p{L}\p{N}_]+|\s+|[\s\S]/uy;

/** Split inline Markdown into tokens, emphasis markers turned into styles. */
export function tokenize(md: string, style: string[] = []): Token[] {
  const out: Token[] = [];
  let pos = 0;
  scan: while (pos < md.length) {
    for (const [re, tag] of EMPHASIS) {
      re.lastIndex = pos;
      const m = re.exec(md);
      if (!m) continue;
      pos += m[0].length; // not re.lastIndex: the recursion below reuses `re`
      out.push(...tokenize(m[1], [...style, tag]));
      continue scan;
    }
    ATOM.lastIndex = pos;
    const atom = ATOM.exec(md)![0];
    out.push({ text: atom, style });
    pos += atom.length;
  }
  return out;
}

/** Tokens for source code: words, whitespace and single characters, no Markdown. */
export function tokenizeCode(code: string): Token[] {
  return (code.match(/[\p{L}\p{N}_]+|\s+|[\s\S]/gu) ?? []).map((text) => ({ text, style: [] }));
}

const sameToken = (a: Token, b: Token) =>
  (a.text === b.text || (!a.text.trim() && !b.text.trim())) && a.style.join() === b.style.join();

const lengthOf = (ts: Token[]) => ts.reduce((n, t) => n + t.text.length, 0);
const hasWord = (ts: Token[]) => ts.some((t) => (t.text.match(WORD) ?? []).some((w) => w.length > 2));

/**
 * Word-level difference between two versions of a text. Unchanged fragments too
 * small to help the reader are folded into the changes around them, so a
 * rewritten sentence reads as one change rather than alternating word by word.
 */
export function diffTokens(olds: Token[], news: Token[]): Hunk[] {
  const hunks: Hunk[] = [];
  const push = (h: Hunk) => {
    const last = hunks[hunks.length - 1];
    if (last?.kind === h.kind) {
      last.old.push(...h.old);
      last.neu.push(...h.neu);
    } else hunks.push({ kind: h.kind, old: [...h.old], neu: [...h.neu] });
  };
  let i = 0;
  let j = 0;
  for (const part of diffArrays(olds, news, { comparator: sameToken })) {
    const n = part.value.length;
    if (part.removed) push({ kind: "change", old: olds.slice(i, (i += n)), neu: [] });
    else if (part.added) push({ kind: "change", old: [], neu: news.slice(j, (j += n)) });
    else push({ kind: "same", old: olds.slice(i, (i += n)), neu: news.slice(j, (j += n)) });
  }

  // Fold one fragment at a time, re-checking: each fold grows its neighbours.
  const size = (h: Hunk) => Math.max(lengthOf(h.old), lengthOf(h.neu));
  for (let k = 1; k < hunks.length - 1; ) {
    const h = hunks[k];
    const [before, after] = [hunks[k - 1], hunks[k + 1]];
    const len = size(h);
    if (h.kind === "same" && (!hasWord(h.old) || (len <= size(before) && len <= size(after)))) {
      before.old.push(...h.old, ...after.old);
      before.neu.push(...h.neu, ...after.neu);
      hunks.splice(k, 2);
      k = Math.max(1, k - 2);
    } else k++;
  }
  return hunks;
}
