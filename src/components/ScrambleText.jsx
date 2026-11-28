import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/<>*+";
const TICK_MS = 38;

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function ScrambleText({ text, className = "", duration = 640 }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDisplay(text);
      return undefined;
    }

    const totalTicks = Math.max(6, Math.round(duration / TICK_MS));
    let tick = 0;

    const interval = window.setInterval(() => {
      tick += 1;
      const progress = tick / totalTicks;
      const revealed = Math.floor(progress * text.length);

      if (progress >= 1) {
        setDisplay(text);
        window.clearInterval(interval);
        return;
      }

      let next = "";
      for (let i = 0; i < text.length; i += 1) {
        const char = text[i];
        if (char === " ") {
          next += " ";
        } else if (i < revealed) {
          next += char;
        } else {
          next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      setDisplay(next);
    }, TICK_MS);

    return () => window.clearInterval(interval);
  }, [text, duration]);

  return (
    <span className={className}>
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
