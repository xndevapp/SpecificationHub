import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { CodeBlock, Flyout, Prose } from "line-ui";
import { resolveImages } from "../assets";
import { codeCaption, highlight, highlightMarked } from "../highlight";
import { changeParts } from "../trackChanges";
import { Mermaid } from "./Mermaid";

/** A clicked change, and which of its pieces was clicked. */
export interface Spot {
  id: string;
  part: number;
}

interface Embed {
  host: HTMLElement;
  code: string;
  lang?: string;
  /** The same code with its changes marked, when it has any. */
  html?: string;
  highlight: (code: string, lang?: string) => Promise<string>;
}

// Code taken out of a page's HTML, by the element that now stands in its place.
const embeds = new WeakMap<Element, Omit<Embed, "host">>();

/**
 * Swap every plain code block of raw HTML for an empty host, to be filled with
 * the same component the normal reader uses. Code that is itself being changed
 * (<del>/<ins> inside) keeps its marks; "copy" then gives the new version.
 */
function takeCode(root: HTMLElement): Embed[] {
  root.querySelectorAll("pre > code").forEach((el) => {
    const host = document.createElement("div");
    host.dataset.embed = "";
    const marked = !!el.querySelector("del, ins");
    const next = el.cloneNode(true) as Element;
    next.querySelectorAll("del").forEach((d) => d.remove());
    embeds.set(host, {
      code: (next.textContent ?? "").replace(/\n$/, ""),
      lang: /language-([\w-]+)/.exec(el.className)?.[1],
      html: marked ? el.innerHTML : undefined,
      highlight: marked ? (code, lang) => highlightMarked(el, code, lang) : highlight,
    });
    el.parentElement!.replaceWith(host);
  });
  return [...root.querySelectorAll<HTMLElement>("[data-embed]")].map((host) => ({ host, ...embeds.get(host)! }));
}

interface Props {
  html: string; // from renderTrackedHtml
  path: string;
  /** The open change; null when none is. */
  spot: Spot | null;
  onSpot: (spot: Spot | null) => void;
  /** What the popover at the open change shows. */
  children?: ReactNode;
}

/** A document with its changes marked inline; clicking one opens a popover at it. */
export function TrackedBody({ html, path, spot, onSpot, children }: Props) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [code, setCode] = useState<Embed[]>([]);

  useLayoutEffect(() => {
    if (!bodyRef.current) return;
    resolveImages(bodyRef.current, path);
    setCode(takeCode(bodyRef.current));
  }, [html, path]);

  // The buttons act on the whole change, so show all of its pieces.
  useEffect(() => {
    if (!spot) return;
    const parts = changeParts(bodyRef.current, spot.id);
    parts.forEach((el) => el.classList.add("lu-change--active"));
    return () => parts.forEach((el) => el.classList.remove("lu-change--active"));
  }, [spot?.id, html]);

  const onClick = (e: MouseEvent) => {
    const el = (e.target as Element).closest<HTMLElement>(".lu-change");
    const id = el?.dataset.id;
    if (el && id) onSpot({ id, part: changeParts(bodyRef.current, id).indexOf(el) });
  };
  // Code has its own buttons (copy, enlarge); the rest of it belongs to the change.
  const onCodeClick = (e: MouseEvent) => {
    if (!(e.target as Element).closest("button")) onClick(e);
  };

  return (
    <>
      <Prose ref={bodyRef} html={html} zoomImages onClick={onClick} />
      {code.map((c, i) =>
        createPortal(
          <div onClick={onCodeClick}>
            {c.lang === "mermaid" ? (
              <Mermaid chart={c.code} />
            ) : (
              <CodeBlock
                code={c.code}
                lang={c.lang}
                caption={codeCaption(c.lang)}
                html={c.html}
                highlight={c.highlight}
              />
            )}
          </div>,
          c.host,
          String(i),
        ),
      )}
      <Flyout
        open={!!spot && !!children}
        onClose={() => onSpot(null)}
        anchor={() => {
          const parts = spot ? changeParts(bodyRef.current, spot.id) : [];
          return parts[spot?.part ?? 0] ?? parts[0];
        }}
        keepOpen={(t) => !!t.closest(".lu-change")}
      >
        {children}
      </Flyout>
    </>
  );
}
