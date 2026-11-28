"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { featureFromPath } from "@/lib/features";

const PING_MS = 60_000;
/** If there's been no keyboard/mouse/touch for this long, we stop counting the minute. */
const IDLE_MS = 90_000;

/**
 * Sends a heartbeat once a minute while the tab is visible AND the user has actually
 * done something recently, so time-on-task reflects real engagement rather
 * than an abandoned tab. Renders nothing.
 */
export function ActivityTracker() {
  const pathname = usePathname();
  const pathRef = useRef(pathname);
  pathRef.current = pathname;
  const lastInputRef = useRef(Date.now());

  useEffect(() => {
    const bump = () => {
      lastInputRef.current = Date.now();
    };
    const events: (keyof WindowEventMap)[] = ["mousemove", "mousedown", "keydown", "scroll", "touchstart", "click"];
    for (const e of events) window.addEventListener(e, bump, { passive: true });

    const t = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - lastInputRef.current > IDLE_MS) return;
      const feature = featureFromPath(pathRef.current || "/");
      // keepalive so the ping still lands if they navigate away right after.
      fetch("/api/activity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feature, minutes: 1 }),
        keepalive: true,
      }).catch(() => {});
    }, PING_MS);

    return () => {
      clearInterval(t);
      for (const e of events) window.removeEventListener(e, bump);
    };
  }, []);

  return null;
}
