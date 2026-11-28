"use client";

import { createContext, useContext, useEffect, useState } from "react";

/**
 * What the server can actually do, fetched once per session.
 *
 * Everything starts `true` on purpose. The alternative — assume nothing works
 * until proven otherwise — makes the whole nav flicker in on every page load,
 * which is worse than briefly offering a feature that turns out to be off.
 */
/** `tts` starts false: until the server says otherwise, Setu Didi uses the browser voice. */
export type Capabilities = { ai: boolean; vision: boolean; mail: boolean; tts: boolean };

const DEFAULTS: Capabilities = { ai: true, vision: true, mail: true, tts: false };

const Ctx = createContext<Capabilities>(DEFAULTS);

export function CapabilitiesProvider({ children }: { children: React.ReactNode }) {
  const [caps, setCaps] = useState<Capabilities>(DEFAULTS);

  useEffect(() => {
    let alive = true;
    fetch("/api/capabilities")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!alive || !d) return;
        setCaps({ ai: !!d.ai, vision: !!d.vision, mail: !!d.mail, tts: !!d.tts });
      })
      .catch(() => {
        /* keep the optimistic defaults — a failed probe shouldn't hide the app */
      });
    return () => {
      alive = false;
    };
  }, []);

  return <Ctx.Provider value={caps}>{children}</Ctx.Provider>;
}

export function useCapabilities(): Capabilities {
  return useContext(Ctx);
}
