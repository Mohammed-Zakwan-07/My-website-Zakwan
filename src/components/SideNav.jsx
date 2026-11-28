import { ArrowRight } from "@phosphor-icons/react";
import { IDENTITY, NAV_ITEMS } from "../data/Content";

export default function SideNav({ section, onNavigate }) {
  return (
    <aside className="rail rail--left">
      <div className="rail-main">
        <p className="rail-label mono">
          <span>Section index</span>
          <span className="rail-label-count mono">04</span>
        </p>

        <nav className="nav-list" aria-label="Portfolio sections">
          {NAV_ITEMS.map((item) => {
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className="nav-item"
                aria-current={active ? "page" : undefined}
                onClick={() => onNavigate(item.id)}
              >
                <span className="nav-index mono">{item.index}</span>
                <span className="nav-copy">
                  <span className="nav-label">{item.label}</span>
                  <span className="nav-meta mono">{item.meta}</span>
                </span>
                <span className="nav-arrow" aria-hidden="true">
                  <ArrowRight size={14} weight="bold" />
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="rail-foot">
        <div className="rail-id">
          <span className="rail-avatar" aria-hidden="true">
            {IDENTITY.shortName}
          </span>
          <span className="rail-id-copy">
            <span className="rail-name">{IDENTITY.name}</span>
            <span className="rail-role mono">{IDENTITY.role}</span>
          </span>
        </div>

        <p className="rail-status mono">
          <span className="status-dot" aria-hidden="true" />
          {IDENTITY.availability}
        </p>

        <p className="rail-hint mono">
          Keys <kbd>1</kbd>–<kbd>4</kbd> to switch
        </p>
      </div>
    </aside>
  );
}
