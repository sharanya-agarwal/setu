"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePick } from "./bits";

/**
 * "Try the demo" buttons. They sign in to the seeded demo teacher or demo student
 * through /api/auth/demo, which only exists in development on this machine. In a
 * production build the buttons are not rendered at all (NODE_ENV is fixed at build
 * time), and the route answers 404 regardless. No password is involved.
 */
const DEV = process.env.NODE_ENV !== "production";

export function useDemoLogin() {
  const [enabled, setEnabled] = useState(false);
  const [busy, setBusy] = useState<"student" | "teacher" | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!DEV) return;
    let live = true;
    fetch("/api/auth/demo", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { enabled: false }))
      .then((d: { enabled?: boolean }) => live && setEnabled(!!d.enabled))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  async function signIn(as: "student" | "teacher") {
    setBusy(as);
    setError(null);
    try {
      const res = await fetch("/api/auth/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ as }),
      });
      if (!res.ok) {
        const d = (await res.json().catch(() => ({}))) as { error?: string };
        setError(d.error ?? "That didn't work.");
        setBusy(null);
        return;
      }
      // A full load, so every part of the app starts from the new session.
      window.location.href = as === "teacher" ? "/teacher" : "/";
    } catch {
      setError("That didn't work.");
      setBusy(null);
    }
  }

  return { enabled: DEV && enabled, busy, error, signIn };
}

/** The pair of buttons, or plain log-in links where one-click demo sign-in is off. */
export function DemoButtons({ onNight = false, big = false }: { onNight?: boolean; big?: boolean }) {
  const pick = usePick();
  const { enabled, busy, error, signIn } = useDemoLogin();
  const size = big ? " min-h-12 px-6 text-base" : "";
  const secondary = "btn-secondary" + size; // .night restyles it on the River panel
  const primary = "btn-primary" + size;
  const teacherLabel = big ? { en: "Try as a teacher", hi: "शिक्षक बनकर देखें" } : { en: "Try as the demo teacher", hi: "डेमो शिक्षक बनकर देखें" };
  const studentLabel = big ? { en: "Try as a student", hi: "विद्यार्थी बनकर देखें" } : { en: "Try as the demo student", hi: "डेमो विद्यार्थी बनकर देखें" };

  if (!enabled)
    return (
      <div className="flex flex-wrap gap-2">
        <Link href="/login" className={primary}>
          {pick({ en: "Log in", hi: "लॉग इन करें" })}
        </Link>
        <Link href="/signup" className={secondary}>
          {pick({ en: "Create an account", hi: "खाता बनाएँ" })}
        </Link>
      </div>
    );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={primary} disabled={!!busy} onClick={() => signIn("teacher")}>
          {busy === "teacher" ? pick({ en: "Opening…", hi: "खुल रहा है…" }) : pick(teacherLabel)}
        </button>
        <button type="button" className={secondary} disabled={!!busy} onClick={() => signIn("student")}>
          {busy === "student" ? pick({ en: "Opening…", hi: "खुल रहा है…" }) : pick(studentLabel)}
        </button>
      </div>
      {error && (
        <p role="alert" className={`mt-2 text-[0.8125rem] ${onNight ? "text-[var(--c-sky-fg)]" : "text-coral-300"}`}>
          {error}
        </p>
      )}
    </div>
  );
}
