"use client";

import { useCallback } from "react";

/**
 * Track the pointer inside an element as CSS variables, for the `.spotlight` glow.
 *
 * Writing straight to style rather than through React state on purpose: pointermove
 * fires dozens of times a second, and re-rendering a card that often to move a
 * gradient is how a page starts dropping frames.
 */
export function useSpotlight() {
  const onPointerMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, []);

  const onPointerLeave = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.removeProperty("--mx");
    el.style.removeProperty("--my");
  }, []);

  return { onPointerMove, onPointerLeave };
}
