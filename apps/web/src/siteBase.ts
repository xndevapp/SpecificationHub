/**
 * The site's path prefix — "" for a host-bound site, "/hls" when the binding is
 * a base URL with a path (docs.example.com/hls).
 *
 * Read synchronously from the server-injected `window.__SITE_META__` on the
 * initial document, because it must be known before the router mounts and
 * before the first API call. React Router's `basename` covers <Link>/navigate(),
 * but NOT hand-built URLs (fetch paths, asset URLs, links injected as raw HTML)
 * — those go through `withBase()`.
 */
function read(): string {
  const m = (window as unknown as { __SITE_META__?: { basePath?: unknown } }).__SITE_META__;
  const p = m && typeof m === "object" ? m.basePath : "";
  return typeof p === "string" && p.startsWith("/") ? p.replace(/\/+$/, "") : "";
}

export const siteBase = read();

/**
 * Router path of the docs reader. Normally "/docs"; when the site itself is
 * served under /docs (game.example.com/docs) the reader sits at the site root,
 * so a document is /docs/<slug> and not /docs/docs/<slug>.
 */
export const docsRoot = siteBase.toLowerCase() === "/docs" ? "" : "/docs";

/** Router path of a doc slug ("" = docs home), with `suffix` (?query#hash) appended verbatim. */
export function docsHref(slug = "", suffix = ""): string {
  const s = slug.replace(/^\/+/, "");
  return `${docsRoot}${s ? `/${s}` : docsRoot ? "" : "/"}${suffix}`;
}

/** The app's own pages; at a root-level reader every other path is a doc. */
const APP_PAGES = ["/branches", "/review", "/settings"];

/** Whether a router path belongs to the docs reader. */
export function isDocsPath(pathname: string): boolean {
  if (docsRoot) return pathname.startsWith(docsRoot) || pathname === "/";
  return !APP_PAGES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

/** Doc slug of a router path ("" = docs home). */
export function slugFromPath(pathname: string): string {
  if (!docsRoot) return pathname.replace(/^\/+/, "");
  const m = pathname.match(/^\/docs\/?(.*)$/);
  return m ? m[1] : "";
}

/** Prefix a root-absolute path with the site's base path. */
export function withBase(p: string): string {
  if (!siteBase || !p.startsWith("/")) return p;
  return `${siteBase}${p}`;
}
