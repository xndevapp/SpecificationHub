import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

interface LayoutCtx {
  /** The docs menu on a narrow screen, where it opens over the page. */
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
}

const Ctx = createContext<LayoutCtx | null>(null);

export function useLayout(): LayoutCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLayout outside LayoutProvider");
  return v;
}

export function LayoutProvider({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const value = useMemo(() => ({ sidebarOpen, setSidebarOpen }), [sidebarOpen]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
