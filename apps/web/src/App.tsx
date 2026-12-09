import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { AppShell } from "./components/AppShell";
import { SiteGate } from "./components/SiteGate";
import { useAuth } from "./auth";
import { docsHref, docsRoot } from "./siteBase";

/**
 * Map an unknown path to a /docs route, so GitHub-style links like
 * `/unreal/transform-query.md#heading` resolve to the in-app doc (with anchor).
 */
function DocPathRedirect() {
  const loc = useLocation();
  const rest = loc.pathname
    .replace(/^\/+/, "")
    .replace(/\.md$/i, "")
    .replace(/\/index$/i, "");
  const target = docsHref(rest, `${loc.search}${loc.hash}`);
  return <Navigate to={target} replace />;
}
import { DocsReader } from "./pages/DocsReader";
import { AdminBranches } from "./pages/AdminBranches";
import { AdminDiff } from "./pages/AdminDiff";
import { AdminSites } from "./pages/AdminSites";

/** Guests may only see Docs and Review — everything else redirects to Docs. */
function RequireAuth({ children }: { children: ReactNode }) {
  const { ready, authed } = useAuth();
  if (!ready) return null; // wait for auth hydration before deciding
  if (!authed) return <Navigate to={docsHref()} replace />;
  return <>{children}</>;
}

export function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        {/* Settings: signed-in admins only (outside SiteGate so it's reachable
            even on an unconfigured domain, to bind a repository). */}
        <Route
          path="/settings"
          element={
            <RequireAuth>
              <AdminSites />
            </RequireAuth>
          }
        />

        {/* Everything else is gated by the site's link state / visibility. */}
        <Route element={<SiteGate />}>
          {/* The reader lives at /docs, or at the site root when the site itself
              is served under /docs (no /docs/docs/<slug>). */}
          {docsRoot ? (
            <>
              <Route index element={<Navigate to={docsRoot} replace />} />
              <Route path={`${docsRoot}/*`} element={<DocsReader />} />
            </>
          ) : (
            <Route index element={<DocsReader />} />
          )}
          {/* Branches is sign-in only; guests are redirected to Docs. */}
          <Route
            path="/branches"
            element={
              <RequireAuth>
                <div className="page">
                  <AdminBranches />
                </div>
              </RequireAuth>
            }
          />
          {/* Review is readable by everyone; its write actions are gated inside. */}
          <Route
            path="/review"
            element={
              <div className="page">
                <AdminDiff />
              </div>
            }
          />
          <Route path="*" element={docsRoot ? <DocPathRedirect /> : <DocsReader />} />
        </Route>
      </Route>
    </Routes>
  );
}
