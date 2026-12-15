import { diffArrays } from "diff";
import { mdToHtml, mdInline, mdList, mdSegments } from "./markdownConvert";
import { align, diffTokens, tokenize, tokenizeCode, type Aligned, type Token } from "./textDiff";

/** A "prose" block is a plain paragraph (not heading/list/quote/code/table). */
const isProse = (b: string) => !/^(#{1,6}\s|>\s|[-*+]\s|\d+\.\s|```|\||\s{4})/.test(b.trim());

/** A single-line ATX heading block (e.g. "## Title"). */
const isHeading = (b: string) => {
  const t = b.trim();
  return /^#{1,6}\s/.test(t) && !t.includes("\n");
};

const BULLET = /^\s*([-*+]|\d+\.)\s+/;
/** A list block — starts with a bullet/number. Items may wrap onto indented
 *  continuation lines, so we don't require every line to be a marker. */
const isList = (b: string) => BULLET.test(b.trim());

/** A GitHub-flavoured table block (rows of `| … |` with a `---` separator row). */
const isTable = (b: string) => {
  const lines = b.trim().split("\n");
  return lines.length >= 2 && lines.every((l) => l.includes("|")) && /^[\s|:-]+$/.test(lines[1]);
};

export type ChangeKind = "add" | "del" | "replace";

export interface Change {
  id: string;
  branch: string;
  kind: ChangeKind;
  anchor: number; // base block index this change attaches to
  oldBlocks: string[];
  newBlocks: string[];
}

/** Split markdown into top-level blocks (paragraphs/headings/etc.) on blank lines.
 *  Fence-aware: blank lines *inside* a ``` / ~~~ fenced code block do NOT split it
 *  — otherwise a code block (or ASCII/mermaid diagram) containing blank lines is
 *  torn into several "blocks", which mangles the track-changes diff. */
export function splitBlocks(md: string): string[] {
  const lines = md.replace(/\r\n/g, "\n").trim().split("\n");
  const blocks: string[] = [];
  let cur: string[] = [];
  let fence: string | null = null; // fence char ("`" or "~") while inside a code block
  const flush = () => {
    const b = cur.join("\n").trim();
    if (b) blocks.push(b);
    cur = [];
  };
  for (const [i, line] of lines.entries()) {
    const m = line.match(/^\s*(`{3,}|~{3,})/);
    if (fence !== null) {
      cur.push(line);
      if (m && line.trim()[0] === fence) fence = null; // closing fence
    } else if (m) {
      fence = m[1][0]; // opening fence — keep gathering until it closes
      cur.push(line);
    } else if (line.trim() === "") {
      // Indented text after a blank line still belongs to the list item above.
      let next = i + 1;
      while (next < lines.length && lines[next].trim() === "") next++;
      if (/^(\s{2,}|\t)\S/.test(lines[next] ?? "") && isList(cur[0] ?? "")) cur.push("");
      else flush();
    } else {
      cur.push(line);
    }
  }
  flush();
  return blocks;
}

function joinBlocks(blocks: string[]): string {
  return blocks.join("\n\n") + "\n";
}

/** Short non-cryptographic hash (FNV-1a, two lanes) for change ids. */
function hashText(s: string): string {
  let a = 0x811c9dc5;
  let b = 0x01000193;
  for (let i = 0; i < s.length; i++) {
    a = Math.imul(a ^ s.charCodeAt(i), 0x01000193);
    b = Math.imul(b ^ s.charCodeAt(i), 0x5bd1e995);
  }
  return (a >>> 0).toString(36) + (b >>> 0).toString(36);
}

/** What a block is; only blocks of matching kinds can be versions of each other. */
function blockKind(b: string): "heading" | "mermaid" | "code" | "table" | "text" {
  if (isHeading(b)) return "heading";
  if (isMermaid(b)) return "mermaid";
  if (isCode(b)) return "code";
  return isTable(b) ? "table" : "text";
}

/**
 * Pair the blocks of a rewritten stretch with their counterparts. A heading
 * whose wording changed completely still belongs to the text under it, so it is
 * paired when that text is (or when the stretch ends there, before unchanged text).
 */
function alignBlocks(olds: string[], news: string[]): Aligned[] {
  const pairs = align(olds, news, { compatible: (a, b) => blockKind(a) === blockKind(b) });
  for (let end = pairs.length; end > 0; end--) {
    const next = pairs[end];
    if (next && next.kind !== "same" && next.kind !== "mod") continue;
    // Unpaired blocks right before `end`: the last removed and last added one.
    let i = end - 1;
    let del = -1;
    let add = -1;
    for (; i >= 0 && (pairs[i].kind === "del" || pairs[i].kind === "add"); i--) {
      if (pairs[i].kind === "del" && del < 0) del = i;
      if (pairs[i].kind === "add" && add < 0) add = i;
    }
    const d = pairs[del];
    const a = pairs[add];
    if (d?.kind !== "del" || a?.kind !== "add" || !isHeading(d.old) || !isHeading(a.neu)) continue;
    pairs[Math.max(del, add)] = { kind: "mod", old: d.old, neu: a.neu };
    pairs.splice(Math.min(del, add), 1);
  }
  return pairs;
}

/**
 * Changes of each branch relative to the base content, one per block: an edited
 * block is a "replace" of its own old version, a block without a counterpart is
 * an "add" or a "del" (neighbouring ones together).
 */
export function changesFor(
  baseMd: string,
  branches: { branch: string; headMd: string }[],
): Change[] {
  const base = splitBlocks(baseMd);
  const out: Change[] = [];
  // Ids come from what the change says, not its position, so an open popover or
  // a dismissed change keeps meaning the same edit when the page updates live.
  const seen = new Map<string, number>();
  const push = (c: Omit<Change, "id">) => {
    const key = hashText(JSON.stringify([c.branch, c.kind, c.oldBlocks, c.newBlocks]));
    const n = seen.get(key) ?? 0;
    seen.set(key, n + 1);
    out.push({ id: n ? `c${key}-${n}` : `c${key}`, ...c });
  };
  for (const { branch, headMd } of branches) {
    const parts = diffArrays(base, splitBlocks(headMd));
    let at = 0; // position in base
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (!part.removed && !part.added) {
        at += part.value.length;
        continue;
      }
      const olds = part.removed ? part.value : [];
      const next = part.removed && parts[i + 1]?.added ? parts[++i] : undefined;
      const news = part.added ? part.value : (next?.value ?? []);
      let dels: string[] = [];
      let adds: string[] = [];
      const flush = () => {
        if (dels.length) push({ branch, kind: "del", anchor: at - dels.length, oldBlocks: dels, newBlocks: [] });
        if (adds.length) push({ branch, kind: "add", anchor: at, oldBlocks: [], newBlocks: adds });
        dels = [];
        adds = [];
      };
      for (const e of alignBlocks(olds, news)) {
        if (e.kind === "del") {
          if (adds.length) flush();
          dels.push(e.old);
          at++;
        } else if (e.kind === "add") {
          adds.push(e.neu);
        } else {
          flush();
          if (e.kind === "mod")
            push({ branch, kind: "replace", anchor: at, oldBlocks: [e.old], newBlocks: [e.neu] });
          at++;
        }
      }
      flush();
    }
  }
  return out;
}

const escAttr = (s: string) => s.replace(/"/g, "&quot;");

const escHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Tokens → HTML, with runs of equal emphasis wrapped in their tags. Inline code
 * cut by a change is marked on the cut side, so its pieces join into one.
 */
function renderTokens(tokens: Token[], render: (s: string) => string): string {
  let html = "";
  for (let i = 0; i < tokens.length; ) {
    const { style, opens } = tokens[i];
    let text = "";
    while (i < tokens.length && tokens[i].style.join() === style.join()) text += tokens[i++].text;
    const isCode = style.includes("code");
    const cut = [!opens && "lu-code-inline--cut-start", !tokens[i - 1].closes && "lu-code-inline--cut-end"];
    const cls = isCode && cut.some(Boolean) ? ` class="${cut.filter(Boolean).join(" ")}"` : "";
    html +=
      style.map((t) => (t === "code" ? `<code${cls}>` : `<${t}>`)).join("") +
      (isCode ? escHtml(text) : render(text)) +
      [...style].reverse().map((t) => `</${t}>`).join("");
  }
  return html;
}

/**
 * Two versions of a text as one: unchanged words stay normal prose, every
 * changed fragment is <del>old</del> <ins>new</ins> in a clickable .lu-change span.
 * In source code the gap between the two is left to the styles: a space there
 * would read as part of the code.
 */
function inlineDiff(c: Change, oldText: string, newText: string, code = false): string {
  const split = code ? tokenizeCode : tokenize;
  const render = code ? escHtml : mdInline;
  let html = "";
  for (const h of diffTokens(split(oldText), split(newText))) {
    if (h.kind === "same") {
      html += renderTokens(h.neu, render);
      continue;
    }
    html += `<span class="lu-change" data-id="${c.id}" data-branch="${escAttr(c.branch)}">`;
    if (h.old.length) html += `<del>${renderTokens(h.old, render)}</del>`;
    const spaced = /\s$/.test(h.old[h.old.length - 1]?.text ?? " ") || /^\s/.test(h.neu[0]?.text ?? " ");
    if (!code && !spaced) html += " ";
    if (h.neu.length) html += `<ins>${renderTokens(h.neu, render)}</ins>`;
    html += `</span>`;
  }
  return html;
}

/** Whole-text add/remove wrapped in one clickable .lu-change span. */
function wholeSpan(c: Change, html: string, kind: "ins" | "del"): string {
  return `<span class="lu-change" data-id="${c.id}" data-branch="${escAttr(c.branch)}"><${kind}>${html}</${kind}></span>`;
}

const isCode = (b: string) => b.trim().startsWith("```");
/** A ```mermaid fenced block — rendered as a diagram, never line-diffed as code. */
const isMermaid = (b: string) => /^```mermaid\b/.test(b.trim());
const isQuote = (b: string) => b.trim().split("\n").every((l) => /^\s*>/.test(l));
const unquote = (b: string) => b.trim().split("\n").map((l) => l.replace(/^\s*> ?/, "")).join("\n");
/** A block that contains a fenced code section anywhere (not necessarily at the start). */
const hasFence = (b: string) => b.includes("```");
/** Plain prose safe to diff inline (no fenced code that inline rendering would break). */
const isSimpleProse = (b: string) => isProse(b) && !hasFence(b);

/** Replace a fenced code block line-by-line; only changed lines are interactive. */
function codeReplace(c: Change, oldBlock: string, newBlock: string): string {
  const inner = (b: string) => {
    const lines = b.replace(/\r\n/g, "\n").replace(/\n+$/, "").split("\n");
    if (lines[0]?.startsWith("```")) lines.shift();
    if (lines[lines.length - 1]?.startsWith("```")) lines.pop();
    return lines;
  };
  const a = inner(oldBlock);
  const b = inner(newBlock);
  let out = "";
  for (const e of align(a, b)) {
    if (e.kind === "same") out += escHtml(e.old) + "\n";
    else if (e.kind === "mod") out += inlineDiff(c, e.old, e.neu, true) + "\n";
    // The line break goes with a removed line, so the rest reads as the new code.
    else if (e.kind === "del") out += wholeSpan(c, escHtml(e.old) + "\n", "del");
    else out += wholeSpan(c, escHtml(e.neu), "ins") + "\n";
  }
  const lang = /^```\s*([\w-]+)/.exec(newBlock.trim())?.[1];
  return `<pre><code${lang ? ` class="language-${lang}"` : ""}>${out}</code></pre>`;
}

/** Replace a heading inline: keep the <h*> tag, diff just the text. */
function headingReplace(c: Change, oldBlock: string, newBlock: string): string {
  const parse = (b: string) => {
    const m = b.trim().match(/^(#{1,6})\s+([\s\S]*)$/);
    return { level: m ? m[1].length : 2, text: (m ? m[2] : b).trim() };
  };
  const o = parse(oldBlock);
  const n = parse(newBlock);
  const lvl = n.level;
  const inner = o.text === n.text ? mdInline(n.text) : inlineDiff(c, o.text, n.text);
  return `<h${lvl}>${inner}</h${lvl}>`;
}

/** A removed and an added piece of any kind, one after the other. */
function callout(c: Change, md: string, kind: "del" | "add"): string {
  return `<div class="lu-change lu-change--${kind}" data-id="${c.id}" data-branch="${escAttr(c.branch)}">${mdToHtml(md)}</div>`;
}

/** Render one changed block against its old version, picking the right granularity. */
function renderReplacePair(c: Change, oldBlock: string, newBlock: string): string {
  // Markdown glued together without blank lines (a heading or an intro line
  // directly above a list) is one block here: compare its parts separately.
  const os = mdSegments(oldBlock);
  const ns = mdSegments(newBlock);
  if (os.length > 1 || ns.length > 1) {
    return alignBlocks(os, ns)
      .map((e) => {
        if (e.kind === "same") return mdToHtml(e.neu);
        if (e.kind === "mod") return renderReplacePair(c, e.old, e.neu);
        return e.kind === "del" ? callout(c, e.old, "del") : callout(c, e.neu, "add");
      })
      .join("");
  }
  if (isHeading(oldBlock) && isHeading(newBlock)) return headingReplace(c, oldBlock, newBlock);
  // Line-diff two plain code blocks — but NOT when mermaid is involved: a
  // ```mermaid block must stay whole so it renders as a diagram (via the callout
  // below → mdToHtml → a diagram), not as interleaved source lines.
  if (isCode(oldBlock) && isCode(newBlock) && !isMermaid(oldBlock) && !isMermaid(newBlock))
    return codeReplace(c, oldBlock, newBlock);
  // Inline diffing (prose/list/table) only when neither side hides a code fence —
  // a fence rendered inline would break (literal ``` and mangled markers).
  if (!hasFence(oldBlock) && !hasFence(newBlock)) {
    if (isProse(oldBlock) && isProse(newBlock)) return `<p>${inlineDiff(c, oldBlock, newBlock)}</p>`;
    if (isList(oldBlock) && isList(newBlock)) return listReplace(c, oldBlock, newBlock);
    if (isTable(oldBlock) && isTable(newBlock)) return tableReplace(c, oldBlock, newBlock);
    if (isQuote(oldBlock) && isQuote(newBlock))
      return `<blockquote>${renderReplacePair(c, unquote(oldBlock), unquote(newBlock))}</blockquote>`;
  }
  // Different block kinds, or a block containing a code fence — show as struck
  // old + green new callouts (mdToHtml renders the fence correctly).
  return callout(c, oldBlock, "del") + callout(c, newBlock, "add");
}

/** Replace a list block item-by-item; only the changed words/bullet are interactive. */
function listReplace(c: Change, oldBlock: string, newBlock: string): string {
  const a = mdList(oldBlock);
  const b = mdList(newBlock);
  const tag = b.ordered ? "ol" : "ul";
  // The item's own line sits directly in the <li>, without a paragraph around it.
  const bare = (html: string) => html.trim().replace(/^<p>([\s\S]*?)<\/p>/, "$1");
  // Sub-lists and tables can't go inside an inline <ins>/<del>: use a callout.
  const whole = (item: string, kind: "ins" | "del") =>
    mdSegments(item).length > 1
      ? callout(c, item, kind === "ins" ? "add" : "del")
      : wholeSpan(c, bare(mdToHtml(item)), kind);
  let inner = "";
  for (const e of align(a.items, b.items)) {
    if (e.kind === "same") inner += `<li>${bare(mdToHtml(e.neu))}</li>`;
    else if (e.kind === "mod") inner += `<li>${bare(renderReplacePair(c, e.old, e.neu))}</li>`;
    else if (e.kind === "del") inner += `<li>${whole(e.old, "del")}</li>`;
    else inner += `<li>${whole(e.neu, "ins")}</li>`;
  }
  return `<${tag}${b.start !== 1 ? ` start="${b.start}"` : ""}>${inner}</${tag}>`;
}

/** Replace a table block row-by-row; only changed rows/cells are interactive. */
function tableReplace(c: Change, oldBlock: string, newBlock: string): string {
  const attrs = `data-id="${c.id}" data-branch="${escAttr(c.branch)}"`;
  const rows = (b: string) => b.trim().split("\n").filter((l) => l.includes("|"));
  const cells = (row: string) =>
    row.trim().replace(/^\|/, "").replace(/(?<!\\)\|$/, "").split(/(?<!\\)\|/).map((s) => s.trim().replace(/\\\|/g, "|"));
  const a = rows(oldBlock);
  const b = rows(newBlock);

  // Columns may have been added or removed: pair them by their headers, or by
  // position when the number of columns is the same.
  type Column = { old?: number; neu?: number };
  const ah = cells(a[0]);
  const bh = cells(b[0]);
  const columns: Column[] = [];
  if (ah.length === bh.length) bh.forEach((_, i) => columns.push({ old: i, neu: i }));
  else {
    let i = 0;
    let j = 0;
    for (const e of align(ah, bh))
      columns.push({
        old: e.kind === "add" ? undefined : i++,
        neu: e.kind === "del" ? undefined : j++,
      });
  }
  const pair = (oc: string[], nc: string[], tag: "td" | "th") =>
    columns
      .map(({ old, neu }) => {
        const o = old === undefined ? "" : (oc[old] ?? "");
        const n = neu === undefined ? "" : (nc[neu] ?? "");
        return `<${tag}>${o === n ? mdInline(n) : inlineDiff(c, o, n)}</${tag}>`;
      })
      .join("");
  const whole = (cs: string[], side: keyof Column) =>
    columns.map((col) => `<td>${mdInline(cs[col[side] ?? -1] ?? "")}</td>`).join("");

  let body = "";
  for (const e of align(a.slice(2), b.slice(2))) {
    if (e.kind === "same" || e.kind === "mod") body += `<tr>${pair(cells(e.old), cells(e.neu), "td")}</tr>`;
    else if (e.kind === "del") body += `<tr class="lu-change lu-change--del" ${attrs}>${whole(cells(e.old), "old")}</tr>`;
    else body += `<tr class="lu-change lu-change--add" ${attrs}>${whole(cells(e.neu), "neu")}</tr>`;
  }
  return `<table><thead><tr>${pair(ah, bh, "th")}</tr></thead><tbody>${body}</tbody></table>`;
}

function sugBlock(c: Change): string {
  const attrs = `data-id="${c.id}" data-branch="${escAttr(c.branch)}"`;
  if (c.kind === "add") {
    return c.newBlocks.length === 1 && isSimpleProse(c.newBlocks[0])
      ? `<p class="lu-change lu-change--add" ${attrs}>${mdInline(c.newBlocks[0])}</p>`
      : `<div class="lu-change lu-change--add" ${attrs}>${mdToHtml(joinBlocks(c.newBlocks))}</div>`;
  }
  if (c.kind === "del") {
    return c.oldBlocks.length === 1 && isSimpleProse(c.oldBlocks[0])
      ? `<p class="lu-change lu-change--del" ${attrs}>${mdInline(c.oldBlocks[0])}</p>`
      : `<div class="lu-change lu-change--del" ${attrs}>${mdToHtml(joinBlocks(c.oldBlocks))}</div>`;
  }
  return renderReplacePair(c, c.oldBlocks[0], c.newBlocks[0]);
}

/** Render the document body with the (visible) changes woven inline as track-changes. */
export function renderTrackedHtml(baseMd: string, changes: Change[]): string {
  const base = splitBlocks(baseMd);
  const addsAt: Record<number, Change[]> = {};
  const coverStart: Record<number, Change> = {};
  const covered = new Set<number>();
  for (const c of changes) {
    if (c.kind === "add") (addsAt[c.anchor] ??= []).push(c);
    else {
      coverStart[c.anchor] = c;
      for (let k = c.anchor; k < c.anchor + c.oldBlocks.length; k++) covered.add(k);
    }
  }
  let html = "";
  let pos = 0;
  while (pos < base.length) {
    (addsAt[pos] || []).forEach((c) => (html += sugBlock(c)));
    const cv = coverStart[pos];
    if (cv) {
      html += sugBlock(cv);
      pos += cv.oldBlocks.length;
    } else if (covered.has(pos)) {
      pos++; // part of a multi-block del/replace already emitted
    } else {
      html += mdToHtml(base[pos]);
      pos++;
    }
  }
  (addsAt[base.length] || []).forEach((c) => (html += sugBlock(c)));
  return html;
}

/** Apply a set of (non-overlapping vs base) changes to base, highest anchor first. */
export function applyChanges(baseMd: string, changes: Change[]): string {
  const blocks = splitBlocks(baseMd);
  // At one position, replace/delete the block there before inserting in front of it.
  const order = (c: Change) => c.anchor * 2 + (c.kind === "add" ? 0 : 1);
  for (const c of [...changes].sort((a, b) => order(b) - order(a))) {
    if (c.kind === "del") blocks.splice(c.anchor, c.oldBlocks.length);
    else if (c.kind === "add") blocks.splice(c.anchor, 0, ...c.newBlocks);
    else blocks.splice(c.anchor, c.oldBlocks.length, ...c.newBlocks);
  }
  return joinBlocks(blocks);
}

/** Produce the new content for accepting one change (optionally with edited markdown). */
export function applyChange(baseMd: string, change: Change, edited?: string): string {
  const blocks = splitBlocks(baseMd);
  const repl = edited != null ? splitBlocks(edited) : change.newBlocks;
  if (change.kind === "del") blocks.splice(change.anchor, change.oldBlocks.length);
  else if (change.kind === "add") blocks.splice(change.anchor, 0, ...repl);
  else blocks.splice(change.anchor, change.oldBlocks.length, ...repl);
  return joinBlocks(blocks);
}

/** Every piece of the page that belongs to one change (it may touch several words). */
export function changeParts(root: HTMLElement | null, id: string): HTMLElement[] {
  return [...(root?.querySelectorAll<HTMLElement>(".lu-change") ?? [])].filter((el) => el.dataset.id === id);
}
