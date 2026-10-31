import { useCallback, useEffect, useRef, useState } from "react";
import { CONTACT, NAV_ITEMS } from "../data/Content";
import ScrollProgress from "./ScrollProgress";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onResize() {
      if (window.innerWidth >= 860) setMenuOpen(false);
    }
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      firstLinkRef.current?.focus();
    }, 300);

    function onKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !menuRef.current) return;

      const focusable = [
        toggleRef.current,
        ...menuRef.current.querySelectorAll("a[href], button"),
      ].filter(Boolean);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }, []);

  return (
    <>
      <header className={`site-header${scrolled ? " site-header--scrolled" : ""}`}>
        <ScrollProgress />
        <div className="header-inner">
          <a href="#top" className="wordmark" aria-label="Mohammed Zakwan — back to top">
            <span>Mohammed</span> <em>Zakwan</em>
          </a>

          <div className="header-end">
            <span className="availability">
              <span className="availability-dot" aria-hidden="true" />
              Open to internships
            </span>

            <nav aria-label="Site navigation" className="nav-desktop">
              <ul className="nav-links" role="list">
                {NAV_ITEMS.map((item, index) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>
                      <span className="nav-index" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              ref={toggleRef}
              type="button"
              className="menu-button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className="menu-button-label">{menuOpen ? "Close" : "Menu"}</span>
              <span className={`menu-icon${menuOpen ? " menu-icon--open" : ""}`} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <nav
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu${menuOpen ? " mobile-menu--open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu-head" aria-hidden="true">
          <span>Index</span>
          <span>04 sections</span>
        </div>

        <ul className="mobile-menu-links" role="list">
          {NAV_ITEMS.map((item, index) => (
            <li key={item.id}>
              <a
                ref={index === 0 ? firstLinkRef : undefined}
                href={`#${item.id}`}
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-menu-foot">
          <a
            href={`mailto:${CONTACT.email}`}
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            {CONTACT.email}
          </a>
          <span>Bengaluru, India</span>
          <span>Open to internships</span>
        </div>
      </nav>
    </>
  );
}
