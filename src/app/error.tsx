"use client";

import { useEffect } from "react";
import { reloadIfStaleVersion } from "@/lib/stale-version";
import Link from "next/link";
import { useT } from "@/lib/i18n";
import { GlassCard } from "@/components/ui";

/**
 * Something threw while rendering a route.
 *
 * Without this file Next shows its own error screen, which in production reads
 * "Application error: a client-side exception has occurred". To a child doing
 * homework that is frightening and useless, and it offers no route out.
 *
 * Two rules here:
 *
 * The student is never shown `error.message`. A thrown error can carry a stack,
 * an internal URL, a provider's org id or a billing link — the same class of leak
 * that already had to be fixed once for AI provider errors. The digest is shown
 * instead: it is a short opaque id that means nothing on its own but lets the
 * error be found in the server logs if they report it.
 *
 * `reset()` is offered first because most render errors here are transient — a
 * half-loaded profile, a failed fetch — and re-rendering the segment genuinely
 * fixes them without losing the rest of the session.
 */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useT();

  useEffect(() => {
    // Goes to the browser console and the server's error log, not to the student.
    // A tab left open across an update: load the new version instead of showing this.
    if (reloadIfStaleVersion(error)) return;
    console.error("Setu route error:", error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center">
      <GlassCard tone="raised" className="w-full px-8 py-14">
        <div className="t-eyebrow text-coral-300">{t("error.eyebrow", "Something went wrong")}</div>
        <h1 className="t-h1 mt-3">{t("error.title", "That page didn't load")}</h1>
        <p className="t-body mx-auto mt-3.5 max-w-md">
          {t(
            "error.body",
            "This is our fault, not yours — and nothing you have done has been lost. Trying again usually works."
          )}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button onClick={reset} className="btn-primary !px-6 !py-3">
            {t("error.retry", "Try again")}
          </button>
          <Link href="/" className="btn-ghost !px-6 !py-3">
            {t("error.dashboard", "Back to dashboard")}
          </Link>
        </div>

        {error.digest && (
          <p className="t-meta mt-7">
            {t("error.reference", "Reference")}: <span className="tabular">{error.digest}</span>
          </p>
        )}
      </GlassCard>
    </div>
  );
}
