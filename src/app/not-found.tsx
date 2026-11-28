"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";
import { GlassCard } from "@/components/ui";
import { CompassIcon } from "@/components/icons";

/**
 * A page that does not exist.
 *
 * Setu had no not-found route, so a mistyped or stale link dropped a student on
 * Next's built-in 404: white-on-black, no theme, no navigation, no way back
 * except the browser's back button. On a product children use for schoolwork
 * that reads as "the app is broken", not "that link was wrong".
 *
 * Deliberately offers routes rather than an apology. Most 404s here come from an
 * old bookmark or a shared link to a lesson that moved, and in both cases what
 * the student actually wants is the way back to their own work.
 */
export default function NotFound() {
  const t = useT();

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center">
      <GlassCard tone="raised" className="w-full px-8 py-14">
        <CompassIcon className="mx-auto h-10 w-10 text-royal-400" aria-hidden="true" />

        <div className="t-eyebrow mt-6 text-royal-400">{t("notFound.eyebrow", "Page not found")}</div>
        <h1 className="t-h1 mt-3">{t("notFound.title", "This page isn't on the map")}</h1>
        <p className="t-body mx-auto mt-3.5 max-w-md">
          {t(
            "notFound.body",
            "The link may be old, or the page may have moved. Nothing has been lost — your progress is exactly where you left it."
          )}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-primary !px-6 !py-3">
            {t("notFound.dashboard", "Back to dashboard")}
          </Link>
          <Link href="/subjects" className="btn-ghost !px-6 !py-3">
            {t("notFound.subjects", "Browse subjects")}
          </Link>
        </div>

        <p className="t-meta mt-7">
          {t("notFound.searchHint", "You can also press ⌘K to search everything in Setu.")}
        </p>
      </GlassCard>
    </div>
  );
}
