import { IconFile, IconLock, IconWarning } from "line-ui";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../auth";
import { useMeta } from "../brand";
import { docsHref, isDocsPath } from "../siteBase";
import { EmptyState } from "./EmptyState";

/**
 * Layout route that guards the docs/branches/review pages by site policy:
 *  - domain has no repository binding → /docs shows a plain notice (just the
 *    fact, no action buttons); Branches/Review redirect to /docs.
 *  - site is private and the visitor isn't signed in → a plain "private" notice.
 * Actions live elsewhere (Settings in the nav for admins; Log in in the top bar).
 */
export function SiteGate() {
  const { authed, role } = useAuth();
  const meta = useMeta();
  const location = useLocation();

  if (!meta) return null; // brief: meta still loading

  const onDocs = isDocsPath(location.pathname);

  if (!meta.linked) {
    if (!onDocs) return <Navigate to={docsHref()} replace />;
    const admin = authed && role === "admin";
    return (
      <EmptyState
        icon={<IconFile size={32} />}
        title={admin ? "Repository not connected" : "Nothing here yet"}
        subtitle={admin ? "This address isn’t linked to a documentation repository yet." : "This site doesn’t have any documentation yet."}
      />
    );
  }

  // Bound, but the repository itself couldn't be reached (bad token, missing
  // repo…). Admins get the actionable reason; visitors just get the fact.
  if (meta.repoError) {
    if (!onDocs) return <Navigate to={docsHref()} replace />;
    const admin = authed && role === "admin";
    return (
      <EmptyState
        icon={<IconWarning size={32} />}
        title={admin ? "Repository unavailable" : "Documentation unavailable"}
        subtitle={admin ? meta.repoError : "This documentation can’t be loaded right now."}
      />
    );
  }

  if (meta.private && !authed) {
    return (
      <EmptyState
        icon={<IconLock size={32} />}
        title="Private documentation"
        subtitle="This documentation is private."
      />
    );
  }

  return <Outlet />;
}
