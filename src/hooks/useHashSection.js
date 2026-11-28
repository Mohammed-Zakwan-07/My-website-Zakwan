import { useCallback, useEffect, useState } from "react";
import { NAV_ITEMS } from "../data/Content";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);
const DEFAULT_SECTION = SECTION_IDS[0];

function parseHash() {
  return window.location.hash.replace(/^#\/?/, "").trim();
}

function readHash() {
  const raw = parseHash();
  return SECTION_IDS.includes(raw) ? raw : DEFAULT_SECTION;
}

function normalizeHash() {
  const raw = parseHash();
  if (!SECTION_IDS.includes(raw)) {
    window.history.replaceState(null, "", `#/${DEFAULT_SECTION}`);
    return DEFAULT_SECTION;
  }
  return raw;
}

export default function useHashSection() {
  const [section, setSection] = useState(readHash);

  useEffect(() => {
    normalizeHash();

    function onHashChange() {
      setSection(normalizeHash());
    }

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = useCallback((id) => {
    if (!SECTION_IDS.includes(id)) return;
    if (readHash() === id) {
      setSection(id);
      return;
    }
    window.location.hash = `#/${id}`;
  }, []);

  return [section, navigate];
}
