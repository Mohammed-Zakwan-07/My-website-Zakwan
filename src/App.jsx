import { useEffect, useRef } from "react";
import MobileDock from "./components/MobileDock";
import SideNav from "./components/SideNav";
import TelemetryRail from "./components/TelemetryRail";
import TopBar from "./components/TopBar";
import { NAV_ITEMS } from "./data/Content";
import useHashSection from "./hooks/useHashSection";
import Contact from "./sections/Contact";
import Overview from "./sections/Overview";
import Profile from "./sections/Profile";
import Projects from "./sections/Projects";

export default function App() {
  const [section, navigate] = useHashSection();
  const workspaceRef = useRef(null);
  const lastSection = useRef(section);
  const current = NAV_ITEMS.find((item) => item.id === section) ?? NAV_ITEMS[0];

  useEffect(() => {
    if (lastSection.current === section) return;
    lastSection.current = section;

    workspaceRef.current?.scrollTo({ top: 0, behavior: "auto" });
    const heading = document.getElementById(`${section}-title`);
    heading?.focus({ preventScroll: true });
  }, [section]);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;

      const target = event.target;
      const tag = target?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target?.isContentEditable
      ) {
        return;
      }

      const item = NAV_ITEMS.find(
        (entry) => entry.index === event.key.padStart(2, "0")
      );
      if (!item) return;

      event.preventDefault();
      navigate(item.id);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate]);

  function skipToContent(event) {
    event.preventDefault();
    workspaceRef.current?.focus();
  }

  return (
    <div className="shell">
      <a className="skip-link" href="#workspace" onClick={skipToContent}>
        Skip to content
      </a>

      <TopBar section={section} />

      <div className="hud">
        <SideNav section={section} onNavigate={navigate} />

        <main
          className="workspace"
          id="workspace"
          ref={workspaceRef}
          tabIndex={-1}
        >
          <div className="workspace-inner" key={section}>
            {section === "overview" ? <Overview onNavigate={navigate} /> : null}
            {section === "projects" ? <Projects /> : null}
            {section === "profile" ? <Profile /> : null}
            {section === "contact" ? <Contact /> : null}
          </div>

          <footer className="workspace-foot" aria-hidden="true">
            <span className="mono">ZAKWAN.OS / BUILD 2026.11</span>
            <span className="mono">
              END OF {current.meta.toUpperCase()}
            </span>
          </footer>
        </main>

        <TelemetryRail section={section} />
      </div>

      <MobileDock section={section} onNavigate={navigate} />

      <p className="sr-only" aria-live="polite">
        {current.label} section active
      </p>
    </div>
  );
}
