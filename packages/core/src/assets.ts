// Image paths in docs. Images are content-addressed blobs under the repo-root
// `assets/` folder. A doc references one with a path RELATIVE to the doc's own
// folder (e.g. `../../assets/ab12.png` from `docs/04-gait/index.md`) — the form
// GitHub resolves too. The older root form `assets/ab12.png` is still accepted
// by the app, but GitHub resolves it against the doc's folder, so it is broken
// there; the linter warns about it.

/** Collapse `.` / `..` / empty segments of a slash path. */
export function normalizeRepoPath(p: string): string {
  const out: string[] = [];
  for (const seg of p.split("/")) {
    if (seg === "" || seg === ".") continue;
    if (seg === "..") out.pop();
    else out.push(seg);
  }
  return out.join("/");
}

/** True for an image src that isn't a repo path (http:, data:, //host, …). */
export function isExternalSrc(src: string): boolean {
  return /^[a-z][a-z0-9+.-]*:/i.test(src) || src.startsWith("//") || src.startsWith("#");
}

/** True for the legacy root form `assets/…` (resolved from the repo root, not the doc). */
export function isRootAssetSrc(src: string): boolean {
  return /^(\.\/)?assets\//.test(src);
}

/**
 * Repo path an image src in `docPath` points at, or null for an external src.
 * Relative srcs resolve against the doc's folder; `/x` and the legacy root form
 * `assets/x` resolve against the repo root.
 */
export function resolveImageSrc(docPath: string, src: string): string | null {
  const s = (src || "").trim().split(/[?#]/)[0];
  if (!s || isExternalSrc(s)) return null;
  if (s.startsWith("/") || isRootAssetSrc(s)) return normalizeRepoPath(s);
  const dir = docPath.includes("/") ? docPath.slice(0, docPath.lastIndexOf("/")) : "";
  return normalizeRepoPath(`${dir}/${s}`);
}

/** Path from `docPath`'s folder to a repo path, e.g. ("docs/a/index.md", "assets/x.png") → "../../assets/x.png". */
export function relativeFromDoc(docPath: string, repoPath: string): string {
  const from = docPath.split("/").slice(0, -1).filter(Boolean);
  const to = normalizeRepoPath(repoPath).split("/");
  let i = 0;
  while (i < from.length && i < to.length - 1 && from[i] === to[i]) i++;
  const up = from.slice(i).map(() => "..");
  return [...up, ...to.slice(i)].join("/");
}

/** Repo paths of every `assets/…` image a Markdown doc references (outside code). */
export function referencedAssets(docPath: string, md: string): string[] {
  const found = new Set<string>();
  let fence: string | null = null;
  for (const line of md.replace(/\r\n/g, "\n").split("\n")) {
    const f = /^\s*(`{3,}|~{3,})/.exec(line);
    if (f) {
      if (fence === null) fence = f[1][0];
      else if (f[1][0] === fence) fence = null;
      continue;
    }
    if (fence !== null) continue;
    const text = line.replace(/`[^`]*`/g, "");
    const mdRe = /!\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
    const htmlRe = /<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi;
    for (const re of [mdRe, htmlRe]) {
      let m: RegExpExecArray | null;
      while ((m = re.exec(text))) {
        const p = resolveImageSrc(docPath, m[1]);
        if (p && p.startsWith("assets/")) found.add(p);
      }
    }
  }
  return [...found];
}
