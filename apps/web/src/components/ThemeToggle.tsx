import { useState } from "react";
import { applyTheme, IconButton, IconContrast, type Theme } from "line-ui";

const current = (): Theme =>
  document.documentElement.getAttribute("data-lu-theme") === "dark" ? "dark" : "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState(current);

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    applyTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* ignore */
    }
    setTheme(next);
  };

  return (
    <IconButton onClick={toggle} title="Toggle theme" aria-label="Toggle theme">
      <IconContrast size={18} />
    </IconButton>
  );
}
