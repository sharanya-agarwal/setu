"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GlassCard } from "@/components/ui";
import { BellIcon, CheckIcon, CompassIcon } from "@/components/icons";
import { useSetu } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { profileStatus } from "@/lib/board-readiness";

/**
 * The honest line for a student whose board has no course of its own yet, or
 * who is still on a programme Setu no longer offers.
 *
 * Nothing about their account changes: the board stays on the profile (it still
 * converts their marks into its grades), and so does every bit of progress. What
 * changes is that the app stops implying the lessons were written for that board.
 *
 *   coming-soon  one line, a "Tell me when it's ready" toggle saved on the
 *                profile (the readiness notice will be sent from the server, so
 *                it can't live in the browser), and a link to change board.
 *   legacy       a removed programme (UK, US, Australian, Singapore, Other) or a
 *                legacy board: ask them to pick one of the four boards.
 *   beta         IB MYP. A single quiet line, hidden for good once dismissed: the
 *                library was written MYP-first, so the caveat is a nuance worth
 *                reading once, not a mismatch worth repeating every visit.
 *   ready        nothing.
 *
 * It must not nag: small and flat, and "Hide" keeps the coming-soon and legacy
 * cards away for the rest of the session (sessionStorage, so they come back next
 * visit, which is the point of a disclosure).
 *
 * `compact` drops the change-board link and the toggle, for a second placement
 * (the subjects hub) that shouldn't repeat the dashboard's full card.
 */

const SESSION_KEY = "setu.boardBanner.hidden";
const BETA_KEY = "setu.boardBanner.betaSeen";

function readFlag(store: "session" | "local", key: string): boolean {
  try {
    return (store === "session" ? sessionStorage : localStorage).getItem(key) === "1";
  } catch {
    return false;
  }
}

/** Has the student hidden the banner for this status (for good on beta, for the session otherwise)? */
function readHidden(status: ReturnType<typeof profileStatus>): boolean {
  return status === "beta" ? readFlag("local", BETA_KEY) : readFlag("session", SESSION_KEY);
}

function writeFlag(store: "session" | "local", key: string) {
  try {
    (store === "session" ? sessionStorage : localStorage).setItem(key, "1");
  } catch {
    /* private mode: it hides for this page view only, which is acceptable */
  }
}

export function BoardStatusBanner({ compact = false }: { compact?: boolean }) {
  const t = useT();
  const { state, update } = useSetu();
  const p = state.personalization;
  const status = profileStatus(p);
  // Shell only mounts this once the store is ready (AppSkeleton before that), so it
  // never server-renders: read the flag before the first paint, not after it, or the
  // card drops in a frame late and shoves the page down. The effect only follows a
  // status change (a board switch in another tab, say).
  const [hidden, setHidden] = useState(() => (typeof window === "undefined" ? true : readHidden(status)));
  useEffect(() => {
    setHidden(readHidden(status));
  }, [status]);

  if (hidden || !p?.personalized) return null;

  function hide() {
    setHidden(true);
    if (status === "beta") writeFlag("local", BETA_KEY);
    else writeFlag("session", SESSION_KEY);
  }

  const hideButton = (
    <button type="button" onClick={hide} className="inline-flex min-h-11 items-center px-2 text-sm text-gray-400 hover:text-gray-300">
      {t("board.bannerHide", "Hide")}
    </button>
  );

  if (status === "beta") {
    if (compact) return null;
    // Quiet, but never the faintest grey: this is the only place an MYP student is
    // told the course is beta, so it has to pass AA contrast (gray-500 doesn't at 12px).
    return (
      // "Hide" runs on after the sentence instead of wrapping to a line of its own on a
      // phone; the negative margin keeps its 44px tap area without a taller line.
      <p className="text-xs leading-relaxed text-gray-400">
        {t("board.bannerBeta", "IB MYP on Setu is in beta: MYP has no fixed syllabus, so your school's units may differ from these.")}{" "}
        <button
          type="button"
          onClick={hide}
          className="-my-3 inline-block px-1 py-3 align-baseline text-gray-400 underline underline-offset-2 hover:text-gray-300"
        >
          {t("board.bannerHide", "Hide")}
        </button>
      </p>
    );
  }

  if (status === "legacy") {
    return (
      <GlassCard tone="flat" className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <CompassIcon className="mt-0.5 h-5 w-5 shrink-0 text-royal-300" />
          <p className="text-sm leading-relaxed text-gray-300">
            {t(
              "board.bannerLegacy",
              "Setu now offers four boards: IB, Cambridge, CBSE and ICSE. Pick yours. Until you do, you're using General practice, which isn't written for any one board."
            )}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-x-2 gap-y-1 sm:justify-end">
          <Link href="/journey#curriculum" className="btn-primary inline-flex min-h-11 items-center !px-4 !py-2 text-sm">
            {t("board.bannerPick", "Pick your board")}
          </Link>
          {hideButton}
        </div>
      </GlassCard>
    );
  }

  if (status !== "coming-soon") return null;

  const notify = !!p.notifyWhenBoardReady;
  function toggleNotify() {
    update((s) => ({
      ...s,
      personalization: { ...s.personalization, notifyWhenBoardReady: !s.personalization?.notifyWhenBoardReady },
    }));
  }

  return (
    <GlassCard tone="flat" className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex gap-3">
        <CompassIcon className="mt-0.5 h-5 w-5 shrink-0 text-royal-300" />
        <p className="text-sm leading-relaxed text-gray-300">
          {t(
            "board.bannerComingSoon",
            "Your board's own course is being built. Until it's ready you're using General practice, which isn't written for your board."
          )}
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-x-2 gap-y-1 sm:justify-end">
        {!compact && (
          <>
            <button
              type="button"
              aria-pressed={notify}
              onClick={toggleNotify}
              className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-3 text-sm transition ${
                notify ? "border-mint-400/40 bg-mint-400/10 text-mint-300" : "border-white/10 text-gray-300 hover:bg-white/5"
              }`}
            >
              {notify ? <CheckIcon className="h-4 w-4 shrink-0" /> : <BellIcon className="h-4 w-4 shrink-0" />}
              {t("board.bannerNotify", "Tell me when it's ready")}
            </button>
            <Link href="/journey#curriculum" className="inline-flex min-h-11 items-center px-2 text-sm text-royal-300 hover:text-royal-200">
              {t("board.bannerChange", "Change board")}
            </Link>
          </>
        )}
        {hideButton}
      </div>
    </GlassCard>
  );
}
