import { marked, type Tokens } from "marked";
import TurndownService from "turndown";

marked.setOptions({ gfm: true, breaks: false });

const turndown = new TurndownService({
  headingStyle: "atx",
  codeBlockStyle: "fenced",
  bulletListMarker: "-",
  emDelimiter: "*",
});

// Serialize images back to Markdown using the repo path stashed in `data-path`
// (the visible `src` is a served /api/assets URL), so we store the doc-relative
// path, e.g. ![alt](../../assets/…).
turndown.addRule("repoImage", {
  filter: "img",
  replacement: (_content, node) => {
    const el = node as HTMLImageElement;
    const path = el.getAttribute("data-path") || el.getAttribute("src") || "";
    if (!path) return "";
    const alt = el.getAttribute("alt") || "";
    const title = el.getAttribute("title");
    return `![${alt}](${path}${title ? ` "${title}"` : ""})`;
  },
});

// Turndown knows only basic Markdown: without these rules a save from the editor
// would turn a table into loose paragraphs and drop strikethrough and checkboxes.
const cellToMd = (cell: Element): string =>
  turndown
    .turndown(cell.innerHTML)
    .trim()
    .replace(/\s*\n\s*/g, "<br>")
    .replace(/\|/g, "\\|");

turndown.addRule("table", {
  filter: "table",
  replacement: (_content, node) => {
    const rows = Array.from((node as Element).querySelectorAll("tr")).map((tr) =>
      Array.from(tr.children).filter((c) => /^T[HD]$/.test(c.nodeName)),
    );
    const width = Math.max(0, ...rows.map((r) => r.length));
    if (!width) return "";
    const line = (cells: string[]) =>
      `| ${Array.from({ length: width }, (_, i) => cells[i] ?? "").join(" | ")} |`;
    const rule = Array.from({ length: width }, (_, i) => {
      const align = rows[0][i]?.getAttribute("align");
      return align === "center" ? ":---:" : align === "right" ? "---:" : align === "left" ? ":---" : "---";
    });
    const [head, ...body] = rows.map((r) => line(r.map(cellToMd)));
    return `\n\n${[head, line(rule), ...body].join("\n")}\n\n`;
  },
});

turndown.addRule("strikethrough", {
  filter: ["del", "s"],
  replacement: (content) => (content ? `~~${content}~~` : ""),
});

turndown.addRule("checkbox", {
  filter: (node) => node.nodeName === "INPUT" && node.getAttribute("type") === "checkbox",
  replacement: (_content, node) => ((node as Element).hasAttribute("checked") ? "[x] " : "[ ] "),
});

/** Markdown → HTML (for loading into the contenteditable editor / preview). */
export function mdToHtml(md: string): string {
  return marked.parse(md ?? "", { async: false }) as string;
}

/** Inline Markdown → HTML without a block <p> wrapper (bold/italic/links/code). */
export function mdInline(md: string): string {
  return marked.parseInline(md ?? "", { async: false }) as string;
}

/** Source of each top-level element (heading, paragraph, list, table…) of a snippet. */
export function mdSegments(md: string): string[] {
  return marked
    .lexer(md)
    .filter((t) => t.type !== "space")
    .map((t) => t.raw.trim())
    .filter(Boolean);
}

/** Items of a list block as Markdown of their own (sub-lists etc. un-indented). */
export function mdList(md: string): { ordered: boolean; start: number; items: string[] } {
  const list = marked.lexer(md).find((t): t is Tokens.List => t.type === "list");
  return {
    ordered: list?.ordered ?? false,
    start: Number(list?.start || 1),
    items: (list?.items ?? []).map((i) => `${i.task ? (i.checked ? "☑ " : "☐ ") : ""}${i.text}`.trim()),
  };
}

/** HTML (from contenteditable) → Markdown (for saving to Git). */
export function htmlToMd(html: string): string {
  const md = turndown.turndown(html ?? "").trim();
  return md ? md + "\n" : "";
}

/** Strip a leading `# Title` line from markdown body (title is edited separately). */
export function stripLeadingH1(md: string): string {
  return md.replace(/^\s*#\s+.*(?:\r?\n)+/, "");
}
