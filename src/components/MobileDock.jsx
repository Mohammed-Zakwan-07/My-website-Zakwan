import {
  Compass,
  IdentificationCard,
  PaperPlaneTilt,
  Stack,
} from "@phosphor-icons/react";
import { NAV_ITEMS } from "../data/Content";

const ICONS = {
  overview: Compass,
  projects: Stack,
  profile: IdentificationCard,
  contact: PaperPlaneTilt,
};

export default function MobileDock({ section, onNavigate }) {
  return (
    <nav className="dock" aria-label="Portfolio sections">
      {NAV_ITEMS.map((item) => {
        const Icon = ICONS[item.id];
        const active = section === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className="dock-btn"
            aria-current={active ? "page" : undefined}
            onClick={() => onNavigate(item.id)}
          >
            <span className="dock-icon">
              <Icon
                size={20}
                weight={active ? "fill" : "regular"}
                aria-hidden="true"
              />
            </span>
            <span className="dock-label mono">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
