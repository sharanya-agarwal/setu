"use client";

import { useEffect, useState } from "react";
import { cachedHiPack, loadHiPack } from "@/content/hi";
import { useLanguage } from "@/lib/i18n";
import type { HiPack } from "@/lib/localize";
import type { SubjectId } from "@/lib/types";

/**
 * The Hindi pack for one subject, or null when the student reads English.
 *
 * Seeded from the module cache rather than null, so navigating between two
 * lessons in the same subject does not flash English before the pack "loads" a
 * second time — it is already in memory, and starting from null would repaint
 * the whole lesson for no reason.
 *
 * On the very first Hindi lesson of a session there is a genuine round trip
 * while the chunk downloads, and during it the lesson renders in English. That
 * is the right failure mode: readable content immediately, translated content a
 * moment later, rather than a spinner over a lesson we already have.
 */
export function useHiPack(subjectId: SubjectId | undefined): HiPack | null {
  const { lang } = useLanguage();
  const wanted = lang === "hi" && !!subjectId;

  const [pack, setPack] = useState<HiPack | null>(() =>
    wanted && subjectId ? cachedHiPack(subjectId) : null
  );

  useEffect(() => {
    if (!wanted || !subjectId) {
      setPack(null);
      return;
    }
    const hit = cachedHiPack(subjectId);
    if (hit) {
      setPack(hit);
      return;
    }
    let alive = true;
    loadHiPack(subjectId).then((p) => {
      if (alive) setPack(p);
    });
    return () => {
      alive = false;
    };
  }, [wanted, subjectId]);

  return pack;
}
