import { useEffect, useState } from "react";
import { CodeBlock, Loader, Zoomable } from "line-ui";

// Unique id per render target (mermaid.render needs a DOM-safe id).
let seq = 0;

const FONT = '"Roboto Mono", monospace';

const isDark = () => document.documentElement.getAttribute("data-lu-theme") === "dark";

/** Mermaid's settings in line-ui's colours, font and square corners. */
function diagramLook(dark: boolean) {
  const css = getComputedStyle(document.documentElement);
  const color = (name: string) => css.getPropertyValue(`--lu-color-${name}`).trim();
  const [bg, surface, grid, line, text] = ["bg", "surface", "grid", "line", "text"].map(color);
  return {
    theme: "base" as const,
    fontFamily: FONT,
    themeVariables: {
      darkMode: dark,
      fontFamily: FONT,
      fontSize: "13px",
      background: surface,
      mainBkg: bg,
      primaryColor: bg,
      primaryTextColor: text,
      primaryBorderColor: line,
      secondaryColor: surface,
      secondaryTextColor: text,
      secondaryBorderColor: line,
      tertiaryColor: surface,
      tertiaryTextColor: text,
      tertiaryBorderColor: grid,
      lineColor: line,
      textColor: text,
      titleColor: text,
      clusterBkg: surface,
      clusterBorder: grid,
      edgeLabelBackground: surface,
      noteBkgColor: surface,
      noteTextColor: text,
      noteBorderColor: color("accent"),
      activationBkgColor: grid,
      activationBorderColor: line,
    },
    themeCSS: "rect { rx: 0; ry: 0; }",
  };
}

/**
 * Render a Mermaid diagram from its source. Mermaid is a heavy dependency, so
 * it's imported lazily (its own chunk) — only loaded when a doc actually
 * contains a ```mermaid block. Re-renders on theme change, falls back to the
 * raw source if it fails to parse, and opens fullscreen on click so large
 * diagrams are readable.
 */
export function Mermaid({ chart }: { chart: string }) {
  const [dark, setDark] = useState(isDark);
  const [svg, setSvg] = useState("");
  const [failed, setFailed] = useState(false);

  // Track light/dark so the diagram re-renders with matching colours.
  useEffect(() => {
    const obs = new MutationObserver(() => setDark(isDark()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-lu-theme"] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    let alive = true;
    const id = `mmd-${seq++}`;
    (async () => {
      const mermaid = (await import("mermaid")).default;
      // Measure AND paint with the same, fully-loaded font — otherwise mermaid
      // sizes each box with the fallback font and the right edge of every label
      // gets clipped.
      await Promise.all([document.fonts?.load(`400 13px ${FONT}`), document.fonts?.load(`500 13px ${FONT}`)]).catch(
        () => {},
      );
      mermaid.initialize({ startOnLoad: false, securityLevel: "strict", ...diagramLook(dark) });
      const out = await mermaid.render(id, chart);
      if (!alive) return;
      setSvg(out.svg);
      setFailed(false);
    })().catch(() => {
      // Drop the leftover error graphic mermaid appends to <body> on a parse
      // failure; we show the source instead.
      document.getElementById(id)?.remove();
      document.getElementById(`d${id}`)?.remove();
      if (alive) setFailed(true);
    });
    return () => {
      alive = false;
    };
  }, [chart, dark]);

  if (failed) return <CodeBlock code={chart} lang="mermaid" />;
  return svg ? <Zoomable html={svg} /> : <Loader />;
}
