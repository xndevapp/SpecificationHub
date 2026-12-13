import { createContext, useContext, useMemo, type ReactNode } from "react";
import { ToastStack, useToasts } from "line-ui";

type ToastKind = "good" | "bad";

interface ToastCtx {
  show: (node: ReactNode, kind?: ToastKind) => void;
}

const Ctx = createContext<ToastCtx>({ show: () => {} });

export function useToast(): ToastCtx {
  return useContext(Ctx);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const { toasts, push, dismiss } = useToasts(4200);
  const value = useMemo<ToastCtx>(
    () => ({ show: (node, kind = "good") => push(node, kind === "bad" ? "error" : "ok") }),
    [push],
  );
  return (
    <Ctx.Provider value={value}>
      {children}
      <ToastStack toasts={toasts} onDismiss={dismiss} position="bottom-end" />
    </Ctx.Provider>
  );
}
