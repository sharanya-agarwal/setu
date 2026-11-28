"use client";

import { useCallback } from "react";
import { useSetu } from "@/lib/store";
import type { ConsentView, OptionalFeature } from "@/lib/consent-shared";

/**
 * The signed-in student's parental-consent view (src/lib/consent-shared.ts), from
 * /api/auth/me. Parents, staff, adults and an admin's preview carry none: everything is
 * open for them. The server checks again on every gated request; this only decides what
 * the app shows.
 */
export function useConsent(): {
  view: ConsentView | null;
  limited: boolean;
  on: (feature: OptionalFeature) => boolean;
  refresh: () => Promise<ConsentView | null>;
} {
  const { user, setUser } = useSetu();
  const view = user?.consent ?? null;
  const refresh = useCallback(async () => {
    try {
      const d = await fetch("/api/consent", { cache: "no-store" }).then((r) => r.json());
      const next = (d?.consent ?? null) as ConsentView | null;
      if (user && next) setUser({ ...user, consent: next });
      return next;
    } catch {
      return null;
    }
  }, [user, setUser]);
  return {
    view,
    limited: !!view?.limited,
    on: (f) => !view || view.features[f] !== false,
    refresh,
  };
}
