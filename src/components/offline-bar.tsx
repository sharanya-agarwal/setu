"use client";

import { useState } from "react";
import { CloudDownload, CloudOff, Wifi } from "lucide-react";
import { offlineSupported, removeSavedLesson, saveLessonForOffline, savedPackFor, useOfflineStatus } from "@/lib/offline";
import { useRT } from "@/lib/reach-i18n";

/**
 * The lesson page's offline strip: online/offline, answers waiting to sync, and
 * "Save for offline" (text only, see src/lib/offline.ts).
 *
 * The lesson's top bar is fixed and followed by a 3.5rem spacer, so this strip sits
 * just below the bar (mt) and pulls the spacer back up under itself (negative mb).
 */
export function OfflineBar({
  title,
  subjectId,
  lessonId,
  childId,
  extraUrls,
}: {
  title: string;
  subjectId: string;
  lessonId: string;
  childId: string | undefined;
  extraUrls?: string[];
}) {
  const r = useRT();
  const status = useOfflineStatus();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const here = typeof window !== "undefined" ? window.location.pathname : "";
  const saved = status.ready ? savedPackFor(here) : null;

  async function save() {
    if (!childId) return;
    setBusy(true);
    setMsg(null);
    // The word cards for this lesson, and any teacher clips on them, answer from the phone later.
    const urls = [...(extraUrls ?? []), `/api/word-bridge?lesson=${encodeURIComponent(lessonId)}`];
    try {
      const res = await fetch(`/api/word-bridge?lesson=${encodeURIComponent(lessonId)}`, { cache: "no-store" });
      if (res.ok) {
        const d = (await res.json()) as { cards?: { audio?: { url?: string } }[] };
        for (const c of d.cards ?? []) if (c.audio?.url) urls.push(c.audio.url);
      }
    } catch {
      /* no cards: the lesson still saves */
    }
    const out = await saveLessonForOffline({ title, subjectId, lessonId, childId, extraUrls: urls });
    setBusy(false);
    if (out.ok) setMsg(r("off.savedMsg", "Saved on this phone (text only). It opens with no internet."));
    else if (out.reason === "unsupported") setMsg(r("off.unsupported", "This browser cannot keep lessons offline."));
    else if (out.reason === "offline") setMsg(r("off.needOnline", "Connect to the internet once to save this lesson."));
    else setMsg(r("off.failed", "Could not save. Try again with a better signal."));
  }

  return (
    <div className="relative z-10 mt-[4.25rem] mb-[-2.75rem] flex flex-wrap items-center gap-2 rounded-[10px] border border-[var(--hairline)] px-3 py-2 text-sm">
      <span className={`inline-flex items-center gap-1.5 font-medium ${status.online ? "text-gray-300" : "text-gold-300"}`} role="status">
        {status.online ? <Wifi className="h-4 w-4" aria-hidden /> : <CloudOff className="h-4 w-4" aria-hidden />}
        {status.online ? r("off.online", "Online") : r("off.offline", "Offline")}
      </span>
      {status.queued > 0 && (
        <span className="t-meta">
          · {r("off.queued", "{n} answers waiting to send", { n: status.queued })}
        </span>
      )}
      <span className="flex-1" />
      {childId && offlineSupported() && (
        saved ? (
          <button type="button" className="btn-secondary min-h-9 px-3 text-sm" onClick={() => void removeSavedLesson(here)}>
            <CloudDownload className="h-4 w-4" aria-hidden />
            {r("off.savedRemove", "Saved offline · Remove")}
          </button>
        ) : (
          <button type="button" className="btn-secondary min-h-9 px-3 text-sm" onClick={save} disabled={busy || !status.online}>
            <CloudDownload className="h-4 w-4" aria-hidden />
            {busy ? r("off.saving", "Saving…") : r("off.save", "Save for offline")}
          </button>
        )
      )}
      {msg && <p className="t-meta w-full">{msg}</p>}
    </div>
  );
}
