import { IDENTITY, NAV_ITEMS } from "../data/Content";
import useClock from "../hooks/useClock";

export default function TopBar({ section }) {
  const { time, date } = useClock();
  const current = NAV_ITEMS.find((item) => item.id === section) ?? NAV_ITEMS[0];

  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          {IDENTITY.shortName}
        </span>
        <span className="brand-copy">
          <span className="brand-name">
            ZAKWAN<span className="brand-dot">.</span>OS
          </span>
          <span className="brand-sub mono">ML / DATA SYSTEMS</span>
        </span>
      </div>

      <div className="topbar-path mono" aria-hidden="true">
        <span className="path-dim">~/portfolio/</span>
        <span className="path-active">{current.id}</span>
        <span className="path-dim">— {current.meta.toLowerCase()}</span>
      </div>

      <div className="topbar-status">
        <span className="status-pill mono">
          <span className="status-dot" aria-hidden="true" />
          SYS ONLINE
        </span>
        <span className="topbar-clock mono">
          {time}
          <span className="clock-zone">IST</span>
        </span>
        <span className="topbar-date mono" aria-hidden="true">
          {date}
        </span>
      </div>
    </header>
  );
}
