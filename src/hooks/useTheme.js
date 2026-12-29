import { useLayoutEffect, useState } from "react";

const root = document.documentElement;

// Light or dark. The script in index.html picks the starting theme before the
// first paint (saved choice, else the device's); CSS reads html[data-theme].
export function useTheme() {
  const [theme, setTheme] = useState(root.dataset.theme);

  useLayoutEffect(() => {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--cream").trim();
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage is blocked: the choice lasts until reload.
    }
  };

  return [theme, toggleTheme];
}
