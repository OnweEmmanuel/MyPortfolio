import { useLayoutEffect, useState } from "react";
import { flushSync } from "react-dom";

const root = document.documentElement;

// Light or dark. The script in index.html picks the starting theme before the
// first paint (saved choice, else the device's); CSS reads html[data-theme].
export function useTheme() {
  const [theme, setTheme] = useState(root.dataset.theme);

  useLayoutEffect(() => {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--cream").trim();
  }, [theme]);

  // The new theme opens as a circle from the pressed button, behind an orange
  // wave (see "theme change" in styles.css). With motion off, or in browsers
  // without view transitions, it simply switches.
  const toggleTheme = (event) => {
    const next = theme === "dark" ? "light" : "dark";
    if (!document.startViewTransition || root.classList.contains("motion-off")) {
      setTheme(next);
    } else {
      const box = event.currentTarget.getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.style.setProperty("--wave-x", `${x}px`);
      root.style.setProperty("--wave-y", `${y}px`);
      root.style.setProperty("--wave-reach", `${reach}px`);
      document.startViewTransition(() => flushSync(() => setTheme(next)));
    }
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage is blocked: the choice lasts until reload.
    }
  };

  return [theme, toggleTheme];
}
