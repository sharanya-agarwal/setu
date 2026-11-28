"use client";

import { useEffect, useState } from "react";
import { useT } from "@/lib/i18n";

interface Request {
  id: string;
  parentName: string;
  parentEmail: string;
  at: number;
}

/**
 * On the student dashboard: parent accounts asking to follow this student. Nothing
 * is shared until the student taps Accept (see src/lib/parent-link.ts). Renders
 * nothing when there is nothing waiting.
 */
export function ParentLinkRequests() {
  const t = useT();
  const [requests, setRequests] = useState<Request[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/account/parent-requests", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && Array.isArray(d.requests) && setRequests(d.requests))
      .catch(() => {});
  }, []);

  async function answer(id: string, accept: boolean) {
    setBusy(id);
    setNote(null);
    try {
      const res = await fetch("/api/account/parent-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, accept }),
      });
      const d = await res.json().catch(() => ({}));
      if (Array.isArray(d.requests)) setRequests(d.requests);
      else setRequests((list) => list.filter((r) => r.id !== id));
      setNote(
        !res.ok
          ? d.error ?? t("parentReq.failed", "That didn't work. Please try again.")
          : accept
            ? t("parentReq.accepted", "Connected. They can now see your progress and set you homework.")
            : t("parentReq.declined", "Declined. They have not been told anything about you."),
      );
    } catch {
      setNote(t("parentReq.failed", "That didn't work. Please try again."));
    } finally {
      setBusy(null);
    }
  }

  if (requests.length === 0 && !note) return null;

  return (
    <div className="mt-4 space-y-3 border-t border-white/10 pt-4" aria-live="polite">
      {requests.map((r) => (
        <div key={r.id} className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-3">
          <p className="text-sm text-white">
            {t("parentReq.asks", "{name} wants to connect as your parent.").replace("{name}", r.parentName)}
          </p>
          <p className="break-all text-xs text-gray-400">{r.parentEmail}</p>
          <p className="text-xs text-gray-400">
            {t(
              "parentReq.explain",
              "Only accept if this is really your parent or guardian. They will see your progress and mistakes, and can set you homework.",
            )}
          </p>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => answer(r.id, true)} disabled={busy !== null} className="btn-primary min-h-11 !px-4 text-sm">
              {t("parentReq.accept", "Accept")}
            </button>
            <button onClick={() => answer(r.id, false)} disabled={busy !== null} className="btn-ghost min-h-11 !px-4 text-sm">
              {t("parentReq.decline", "Decline")}
            </button>
          </div>
        </div>
      ))}
      {note && <p className="text-sm text-gray-300">{note}</p>}
    </div>
  );
}
