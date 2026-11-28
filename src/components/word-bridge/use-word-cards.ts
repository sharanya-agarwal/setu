"use client";

import { useEffect, useState } from "react";
import { toStudentCard, type StudentWordCard, type WordCard } from "@/lib/word-bridge";

/**
 * A child's approved word cards for one lesson, kept on the device.
 *
 * Cards are fetched when there is a connection and saved in localStorage, so the
 * Both-languages view still has them with data off. Teacher clips are saved in the
 * browser's Cache Storage the same way (skipped in low-data mode, where a clip
 * downloads only when tapped).
 */
const AUDIO_CACHE = "setu-word-audio";

function cacheKey(userId: string, lessonId: string) {
  return `setu-words:${userId}:${lessonId}`;
}

export interface WordCardsState {
  cards: StudentWordCard[];
  /** True when the list came from this device because the network failed. */
  fromDevice: boolean;
  loading: boolean;
}

export function useWordCards(userId: string | undefined, lessonId: string, opts: { enabled: boolean; lowData: boolean }): WordCardsState {
  const [state, setState] = useState<WordCardsState>({ cards: [], fromDevice: false, loading: true });

  useEffect(() => {
    if (!opts.enabled || !userId) {
      setState({ cards: [], fromDevice: false, loading: false });
      return;
    }
    let alive = true;
    const key = cacheKey(userId, lessonId);
    let saved: StudentWordCard[] = [];
    try {
      saved = JSON.parse(localStorage.getItem(key) ?? "null")?.cards ?? [];
    } catch {
      saved = [];
    }
    setState({ cards: saved, fromDevice: saved.length > 0, loading: true });

    fetch(`/api/word-bridge?lesson=${encodeURIComponent(lessonId)}`, { cache: "no-store" })
      .then(async (r) => {
        if (!r.ok) throw new Error(String(r.status));
        const d = await r.json();
        const raw: unknown[] = Array.isArray(d.cards) ? d.cards : [];
        // A teacher's GET returns every card with its review status; the lesson view
        // shows only what children would see, so drafts and rejected cards drop out.
        const cards: StudentWordCard[] = raw
          .filter((c) => !(c && typeof c === "object" && "status" in c) || (c as WordCard).status === "approved")
          .map((c) => (c && typeof c === "object" && "status" in c ? toStudentCard(c as WordCard) : (c as StudentWordCard)));
        if (!alive) return;
        setState({ cards, fromDevice: false, loading: false });
        try {
          localStorage.setItem(key, JSON.stringify({ at: Date.now(), cards }));
        } catch {
          /* storage full: still works online */
        }
        if (!opts.lowData) void prefetchClips(cards);
      })
      .catch(() => {
        if (alive) setState({ cards: saved, fromDevice: true, loading: false });
      });
    return () => {
      alive = false;
    };
  }, [userId, lessonId, opts.enabled, opts.lowData]);

  return state;
}

async function prefetchClips(cards: StudentWordCard[]) {
  if (typeof caches === "undefined") return;
  try {
    const cache = await caches.open(AUDIO_CACHE);
    for (const c of cards) {
      if (!c.audio) continue;
      if (await cache.match(c.audio.url)) continue;
      await cache.add(c.audio.url).catch(() => undefined);
    }
  } catch {
    /* Cache Storage unavailable (private mode, http): clips play online only */
  }
}

/**
 * A playable URL for a clip: from this device's cache when it is there, otherwise
 * from the network (and saved for next time). Null when offline and not saved.
 */
export async function clipUrl(url: string): Promise<string | null> {
  try {
    if (typeof caches !== "undefined") {
      const cache = await caches.open(AUDIO_CACHE);
      let hit = await cache.match(url);
      if (!hit) {
        const res = await fetch(url);
        if (!res.ok) return null;
        await cache.put(url, res.clone()).catch(() => undefined);
        hit = res;
      }
      return URL.createObjectURL(await hit.blob());
    }
    const res = await fetch(url);
    return res.ok ? URL.createObjectURL(await res.blob()) : null;
  } catch {
    return null;
  }
}
