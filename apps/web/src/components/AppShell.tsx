import { Link, Outlet, useLocation } from "react-router-dom";
import { Button, Page, SiteBar, type SiteLink } from "line-ui";
import { useAuth } from "../auth";
import { useLayout } from "../layout";
import { useAppLink } from "../links";
import { ThemeToggle } from "./ThemeToggle";
import { LoginModal } from "./LoginModal";
import { useBrand, useMeta } from "../brand";
import { docsHref, isDocsPath } from "../siteBase";

export function AppShell() {
  const { authed, user, role, openLogin, logout } = useAuth();
  const meta = useMeta();
  const brand = useBrand();
  const linked = meta?.linked !== false; // hide repo-only nav on unconfigured domains
  const { setSidebarOpen } = useLayout();
  const { pathname } = useLocation();
  const appLink = useAppLink();

  // ☰ opens the docs menu, so it is there only on a page that has one: not on a
  // gate page (unconfigured / private wall).
  const gated = !linked || (!!meta?.private && !authed);
  const hasSidebar = isDocsPath(pathname) && !gated;

  const link = (label: string, to: string): SiteLink => ({
    label,
    active: pathname === to || pathname.startsWith(`${to}/`),
    ...appLink(to),
  });
  // Review is the only nav page guests see; Branches is sign-in only.
  const links = [
    ...(linked && authed ? [link("Branches", "/branches")] : []),
    ...(linked ? [link("Review", "/review")] : []),
    ...(authed && role === "admin" ? [link("Settings", "/settings")] : []),
  ];

  return (
    <Page
      width={1440}
      blocks
      sticky
      header={
        <SiteBar
          onMenu={hasSidebar ? () => setSidebarOpen(true) : undefined}
          brand={
            <Link to={docsHref()} title="Docs home">
              {brand}
            </Link>
          }
          links={links}
          after={
            <>
              <Button
                size="s"
                title={authed ? `Signed in as ${user}` : undefined}
                onClick={() => (authed ? logout() : openLogin())}
              >
                {authed ? "Log out" : "Log in"}
              </Button>
              <ThemeToggle />
            </>
          }
        />
      }
    >
      <Outlet />
      <LoginModal />
    </Page>
  );
}
