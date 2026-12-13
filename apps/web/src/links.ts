import { useCallback, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { withBase } from "./siteBase";

/**
 * Props for a plain <a> (line-ui components render their own) that moves within
 * the app: a real href for "open in new tab", router navigation on a plain click.
 */
export function useAppLink() {
  const navigate = useNavigate();
  return useCallback(
    (to: string, before?: () => void) => ({
      href: withBase(to),
      onClick: (e: MouseEvent<HTMLElement>) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        before?.();
        navigate(to);
      },
    }),
    [navigate],
  );
}
