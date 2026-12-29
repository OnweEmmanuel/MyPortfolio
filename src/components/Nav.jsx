import { useEffect, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { navItems } from "../data.js";
import { useActiveSection } from "../hooks/useActiveSection.js";
import { useMediaQuery } from "../hooks/useMediaQuery.js";
import { useTheme } from "../hooks/useTheme.js";

const sectionIds = navItems.map((item) => item.id);

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isMobile = useMediaQuery("(max-width: 860px)");
  const activeSection = useActiveSection(sectionIds);
  const { scrollY } = useScroll();
  const [theme, toggleTheme] = useTheme();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 20));

  useEffect(() => {
    if (!isMobile) {
      setMenuOpen(false);
    }
  }, [isMobile]);

  const classes = ["site-nav", scrolled && "scrolled", menuOpen && "open"].filter(Boolean).join(" ");

  return (
    <nav className={classes}>
      <div className="wrap">
        <a className="logo" href="#top">
          ~/emmanuel<span className="accent">.</span>onwe
        </a>
        <ul className="nav-links" inert={isMobile && !menuOpen}>
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={activeSection === item.id ? "is-active" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            aria-label="Dark mode"
            aria-pressed={theme === "dark"}
            onClick={toggleTheme}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {theme === "dark" ? (
                <>
                  <circle cx="12" cy="12" r="4.5" />
                  <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </>
              ) : (
                <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
              )}
            </svg>
          </button>
          <a className="hire" href="#contact">
            $ hire --me
          </a>
          <button
            className="menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "close" : "menu"}
          </button>
        </div>
      </div>
    </nav>
  );
}
