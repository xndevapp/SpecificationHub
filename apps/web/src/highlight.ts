/**
 * Syntax highlighting for line-ui's CodeBlock: the colours live there, only the
 * parsing is ours. highlight.js is loaded with the first code block on a page.
 */
export async function highlight(code: string, lang?: string): Promise<string> {
  if (isPlain(lang)) return notation(code);
  const hljs = (await import("highlight.js")).default;
  return lang && hljs.getLanguage(lang)
    ? hljs.highlight(code, { language: lang, ignoreIllegals: true }).value
    : hljs.highlightAuto(code).value;
}

/** ```text and the like: not a language, so nothing to write above the block. */
const isPlain = (lang?: string) => /^(text|txt|plain|plaintext)$/i.test(lang ?? "");
export const codeCaption = (lang?: string) => (isPlain(lang) ? "" : undefined);

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// comment | string | name | number | arrow
// "IK/FK" and "lead-lag" are one name; with spaces around it, "/" separates two.
const TOKEN =
  /((?<![:\w])\/\/.*|^\s*#\s.*)|("[^"\n]*")|(C\+\+|[\p{L}_][\p{L}\p{N}_]*(?:[-/]\p{L}[\p{L}\p{N}_]*)*)|(\d+(?:\.\d+)?%?)|(-+>|=>|<-+|[→←↑↓⇒])/gmu;

const KEYWORD = /^(and|or|not|if|elif|then|else|for|while|return|true|false)$/;
// What carries the logic of a written rule: "X must not contain Y before Z".
const RULE_WORD =
  /^(must|should|shall|may|can|cannot|is|are|be|does|do|not|no|never|only|and|or|if|then|when|unless|than|before|after|instead|и|или|не|если|то|когда|только|должен|должна|должно|должны|может|нельзя|до|после)$/iu;
const ARROW = /-+>|=>|<-+|[→←↑↓⇒]/;

/**
 * Specifications keep formulas, pipelines and pseudocode in ```text blocks,
 * which no highlighter knows: colour them the way an editor colours code.
 *
 *  formula   Speed = clamp(a, 0, 1), if speed > 2:   names, calls, keywords
 *  pipeline  Input -> Solver -> IK/FK Output         every step is a "type"
 *  action    reduce step length   (under an "if")    a call: verb + what it acts on
 *  rule      X must not contain Y.                   CodeLikeNames, rule words, the rest
 */
function notation(code: string): string {
  const lines = code.split("\n");
  let branch = -1; // indentation of the "if"/"else" whose body we are in
  return lines
    .map((line, i) => {
      const indent = line.search(/\S/);
      if (indent < 0) return line;
      if (indent <= branch) branch = -1;
      const opens = /^\s*(if|elif|else|for|while)\b/.test(line);
      const kind =
        opens || /[=<>]/.test(line.replace(new RegExp(ARROW, "g"), ""))
          ? "formula"
          : ARROW.test(line) || new RegExp(`^\\s*(${ARROW.source})`).test(lines[i + 1] ?? "")
            ? "pipeline"
            : branch >= 0
              ? "action"
              : "rule";
      if (opens) branch = indent;

      let html = "";
      let last = 0;
      for (const m of line.matchAll(TOKEN)) {
        const [t, comment, string, name, number] = m;
        const end = m.index + t.length;
        let cls = "keyword"; // an arrow
        if (comment) cls = "comment";
        else if (string) cls = "string";
        else if (number) cls = "number";
        else if (name) {
          if (line[end] === "(") cls = "title function_";
          else if (kind === "pipeline") cls = "title class_";
          else if (kind === "formula") cls = KEYWORD.test(name) ? "keyword" : "variable";
          else if (kind === "action") cls = m.index === indent ? "title function_" : "variable";
          else if (/\p{Ll}\p{Lu}|_/u.test(name)) cls = "title class_";
          else cls = RULE_WORD.test(name) ? "keyword" : "variable";
        }
        html += esc(line.slice(last, m.index)) + `<span class="hljs-${cls}">${esc(t)}</span>`;
        last = end;
      }
      return html + esc(line.slice(last));
    })
    .join("\n");
}

/**
 * Highlight code that carries change marks. The new version is parsed as a
 * whole, then its colours are laid over the unchanged text; <del>/<ins> keep
 * the colours of the change itself.
 */
export async function highlightMarked(marked: Element, code: string, lang?: string): Promise<string> {
  const coloured = document.createElement("div");
  coloured.innerHTML = await highlight(code, lang);
  const runs = textNodes(coloured).map((n) => ({
    text: n.data,
    cls: n.parentElement === coloured ? "" : n.parentElement!.className,
  }));

  const out = marked.cloneNode(true) as Element;
  let run = 0; // the run being used up, and how much of it already is
  let used = 0;
  for (const node of textNodes(out)) {
    if (node.parentElement!.closest("del")) continue;
    const keep = !!node.parentElement!.closest("ins");
    const pieces = document.createDocumentFragment();
    for (let at = 0; at < node.data.length; ) {
      const r = runs[run];
      const n = r ? Math.min(r.text.length - used, node.data.length - at) : node.data.length - at;
      const piece = document.createElement("span");
      piece.textContent = node.data.slice(at, at + n);
      if (r?.cls) piece.className = r.cls;
      pieces.append(r?.cls ? piece : piece.textContent);
      at += n;
      used += n;
      if (r && used === r.text.length) {
        run++;
        used = 0;
      }
    }
    if (!keep) node.replaceWith(pieces);
  }
  return out.innerHTML;
}

function textNodes(root: Element): Text[] {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  return nodes;
}
