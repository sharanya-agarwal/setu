"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Smartphone, UserRound } from "lucide-react";
import { useRT } from "@/lib/reach-i18n";
import { isOnline, savedPacks, type SavedPack } from "@/lib/offline";

/**
 * "Who is learning?" on a shared family phone. A parent or teacher sets the phone up
 * once (src/app/api/device/route.ts); after that each child taps their own name, with
 * no password, and goes straight back to the lesson they were in.
 */

interface Profile {
  id: string;
  name: string;
  resume: { subjectId: string; lessonId: string; title: string } | null;
}

export default function WhoIsLearningPage() {
  const r = useRT();
  const [data, setData] = useState<{ profiles: Profile[]; canSetUp: boolean; active: string | null; linked: boolean } | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [packs, setPacks] = useState<SavedPack[]>([]);

  const load = useCallback(() => {
    fetch("/api/device", { cache: "no-store" })
      .then((res) => res.json())
      .then(setData)
      .catch(() => {
        setMsg(r("who.offline", "Switching profile needs the internet once. Saved lessons still open offline."));
        setData({ profiles: [], canSetUp: false, active: null, linked: false });
      });
  }, [r]);

  useEffect(() => {
    load();
    setPacks(savedPacks());
  }, [load]);

  async function pick(p: Profile) {
    if (!isOnline()) return setMsg(r("who.offline", "Switching profile needs the internet once. Saved lessons still open offline."));
    setBusy(p.id);
    try {
      const res = await fetch("/api/device", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "switch", childId: p.id }) });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error();
      const to = d.resume ? `/learn/${d.resume.subjectId}/${d.resume.lessonId}` : "/";
      window.location.assign(to);
    } catch {
      setBusy(null);
      setMsg(r("who.failed", "That didn't work. Try again."));
    }
  }

  async function setup() {
    setBusy("setup");
    try {
      const res = await fetch("/api/device", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "setup" }) });
      if (!res.ok) throw new Error();
      load();
    } catch {
      setMsg(r("who.failed", "That didn't work. Try again."));
    } finally {
      setBusy(null);
    }
  }

  async function remove() {
    setBusy("remove");
    await fetch("/api/device", { method: "DELETE" }).catch(() => undefined);
    setBusy(null);
    load();
  }

  return (
    <main className="mx-auto min-h-screen max-w-[520px] px-5 py-10">
      <div className="flex items-center gap-2 text-gray-300">
        <Smartphone className="h-5 w-5" aria-hidden />
        <span className="font-display text-[1.375rem] leading-none text-white">Setu</span>
      </div>
      <h1 className="t-h1 mt-6">{r("who.title", "Who is learning?")}</h1>
      <p className="t-meta mt-1.5">{r("who.body", "Tap your name. No password: a parent or teacher added these names to this phone.")}</p>

      {!data ? (
        <p className="t-meta mt-6">{r("cls.loading", "Loading…")}</p>
      ) : (
        <>
          {data.profiles.length === 0 ? (
            <p className="mt-6 text-sm text-gray-300">{r("who.none", "No names have been added to this phone yet.")}</p>
          ) : (
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {data.profiles.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => pick(p)}
                    disabled={busy !== null}
                    className="glass flex min-h-[120px] w-full flex-col items-center justify-center gap-2 rounded-[14px] p-3 text-center"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-royal-500 text-lg font-semibold on-accent">
                      {p.name.trim()[0]?.toUpperCase() ?? <UserRound className="h-5 w-5" />}
                    </span>
                    <span className="font-medium text-white">{p.name}</span>
                    <span className="t-meta">
                      {busy === p.id
                        ? r("who.switching", "Opening…")
                        : data.active === p.id
                          ? r("who.active", "Open now")
                          : p.resume
                            ? `${r("who.resume", "Carry on")}: ${p.resume.title}`
                            : ""}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {packs.length > 0 && (
            <div className="mt-8">
              <h2 className="t-label">{r("off.homeTitle", "Lessons saved on this phone")}</h2>
              <ul className="mt-2 space-y-2">
                {packs.map((p) => (
                  <li key={p.url}>
                    <a href={p.url} className="btn-secondary w-full justify-start">
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {data.canSetUp && (
            <div className="mt-10 rounded-[12px] border border-[var(--hairline)] p-4">
              <h2 className="font-medium text-white">{r("who.setupTitle", "Make this a shared phone")}</h2>
              <p className="t-meta mt-1">{r("who.setupBody", "Your children can then tap their name to learn on this phone, with no password. Only on the phone where you turn this on.")}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className="btn-primary" onClick={setup} disabled={busy !== null}>
                  {r("who.setupBtn", "Add my children to this phone")}
                </button>
                {data.linked && (
                  <button type="button" className="btn-secondary" onClick={remove} disabled={busy !== null}>
                    {r("who.removeBtn", "Remove from this phone")}
                  </button>
                )}
              </div>
            </div>
          )}
          {msg && <p className="mt-4 text-sm text-gold-300">{msg}</p>}
          {!data.active && (
            <p className="mt-8 text-sm">
              <Link href="/login" className="underline">
                {r("who.login", "Sign in with a password instead")}
              </Link>
            </p>
          )}
        </>
      )}
    </main>
  );
}
