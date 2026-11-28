"use client";

import { useEffect, useState } from "react";

/**
 * The current time, but only after the component has mounted.
 *
 * Calling Date.now() during render is a hydration bug waiting to happen. These pages
 * are prerendered, so the "server" render can be minutes — or, for a statically built
 * route, months — away from the moment the browser hydrates. Anything derived from it
 * ("due now", "in 3 days", a heatmap keyed on today) then differs between the two
 * trees and React throws.
 *
 * Before mount this returns 0, which every caller must treat as "time unknown" and
 * render something time-independent. That is a real constraint, and it is the point:
 * it makes the time dependency visible instead of letting it hide until it breaks.
 */
export function useNow(): number {
  const [now, setNow] = useState(0);
  useEffect(() => setNow(Date.now()), []);
  return now;
}
