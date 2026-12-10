import { isRootAssetSrc, relativeFromDoc, resolveImageSrc } from "@spec/core";
import { getToken } from "./api";
import { withBase } from "./siteBase";

/**
 * Build the served URL for a repo path (e.g. "assets/ab12.png"). Images live on
 * the default branch, so no branch is needed. A token is appended when present
 * so <img> requests work on private sites (where the tag can't send an
 * Authorization header).
 */
export function assetUrl(repoPath: string): string {
  const clean = repoPath.replace(/^\.?\//, "");
  const t = getToken();
  return withBase(
    `/api/assets?path=${encodeURIComponent(clean)}${t ? `&token=${encodeURIComponent(t)}` : ""}`,
  );
}

/** True for a src we should leave untouched (external, inline, or already served). */
function isServedOrExternal(src: string): boolean {
  return /^(https?:|data:|blob:)/i.test(src) || src.includes("/api/assets");
}

/**
 * Resolve a Markdown image src found in `docPath` to a served URL. Doc-relative
 * paths (`../../assets/x.png`, the form GitHub shows too) and the legacy
 * repo-root form (`assets/x.png`) both map to the same /api/assets URL.
 */
export function resolveImgSrc(src: string, docPath: string): string {
  if (!src || isServedOrExternal(src)) return src;
  const repoPath = resolveImageSrc(docPath, src);
  return repoPath ? assetUrl(repoPath) : src;
}

/** Resolve repo-path image srcs to served URLs inside an already-rendered DOM
 *  subtree (used by the dangerouslySetInnerHTML diff/track-changes views). */
export function resolveImages(root: HTMLElement | null, docPath: string): void {
  if (!root) return;
  root.querySelectorAll("img").forEach((img) => {
    const src = img.getAttribute("src") || "";
    if (src && !isServedOrExternal(src)) img.setAttribute("src", resolveImgSrc(src, docPath));
    img.classList.add("doc-img");
  });
}

/**
 * Rewrite stored `<img src="…">` (from Markdown→HTML) into display URLs for the
 * contenteditable editor, stashing the original src in `data-path` so the
 * Markdown serializer writes back exactly what the doc had.
 */
export function hydrateEditorImages(html: string, docPath: string): string {
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    if (/\bdata-path=/.test(tag)) return tag;
    const m = /\bsrc\s*=\s*"([^"]*)"/i.exec(tag);
    const src = m ? m[1] : "";
    if (!src || isServedOrExternal(src)) return tag;
    return tag.replace(/\bsrc\s*=\s*"[^"]*"/i, `src="${resolveImgSrc(src, docPath)}" data-path="${src}"`);
  });
}

/**
 * Before serializing the editor body for `docPath`, turn repo-root image paths
 * (`assets/x.png`, as a fresh upload or an older doc has them) into paths
 * relative to the doc, which GitHub can show.
 */
export function relativizeEditorImages(root: HTMLElement | null, docPath: string): void {
  if (!root || !docPath) return;
  root.querySelectorAll("img[data-path]").forEach((img) => {
    const p = img.getAttribute("data-path") || "";
    if (isRootAssetSrc(p)) img.setAttribute("data-path", relativeFromDoc(docPath, p));
  });
}
