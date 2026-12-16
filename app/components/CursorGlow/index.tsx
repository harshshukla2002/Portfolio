"use client";

import { useEffect } from "react";

/**
 * Updates --mx / --my on the hovered .mont-card so the glass
 * spotlight (see .mont-card::after in globals.css) tracks the cursor.
 */
const CursorGlow = () => {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const card = target?.closest?.(".mont-card") as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return null;
};

export default CursorGlow;
