"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { BrandLink } from "@/components/brand-mark";
import { SUBJECT_IMAGES } from "@/lib/subject-images";
import { WarningIcon } from "@/components/icons";

/**
 * The frame for every signed-out account page: login, signup, forgot, reset
 * (DESIGN.md v2).
 *
 * It is the app shell's shape with the navigation taken out, so the first
 * screen a student signs in on already looks like the app they land in:
 *   - from 1024px, a Night pane down the left (the rail's sky) with the mark,
 *     the promise, and six of the real subject photos the dashboard uses;
 *   - below 1024px (phones and iPad portrait), a 56px Night top bar with the
 *     mark and the other account action, the same bar the phone app shows.
 * The form itself is a Card on Paper, max 480px (DESIGN.md > Forms).
 *
 * Nothing on the pane is interactive except the home link and the credits, so
 * the pane being hidden below 1024px removes no feature: the top bar carries
 * the home link and the other account action.
 */

const PHOTOS = ["math", "science", "english", "societies", "arts", "economics"] as const;

export function AuthFrame({
  title,
  intro,
  children,
  below,
  topAction,
}: {
  title: ReactNode;
  intro?: ReactNode;
  /** The form or message: drawn inside one Card. */
  children: ReactNode;
  /** Quiet links under the card ("New to Setu? ..."). */
  below?: ReactNode;
  /** The other account action, shown in the phone/iPad top bar. */
  topAction?: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[var(--c-bg)] lg:grid lg:grid-cols-[minmax(360px,420px)_1fr]">
      {/* Phones and iPad portrait: the Night top bar. */}
      <header className="night flex h-14 items-center justify-between gap-3 bg-[var(--c-sky-rail)] px-4 md:px-6 lg:hidden">
        <BrandLink bare />
        {topAction}
      </header>

      {/* iPad landscape and laptop: the Night pane. The mark at the top, the
          promise, photos and credits together in the middle, so nothing sits on
          the bottom edge where a notice strip above the page would push it out
          of view. */}
      <aside className="night sticky top-0 hidden h-screen flex-col overflow-y-auto border-r border-[var(--hairline-strong)] bg-[var(--c-sky-rail)] p-10 lg:flex">
        <BrandLink bare />
        <div className="my-auto py-8">
          <p className="t-h1 max-w-[16ch] text-balance">Every school subject, one short lesson at a time.</p>
          <ul aria-hidden="true" className="mt-6 grid grid-cols-3 gap-2">
            {PHOTOS.map((id) => {
              const img = SUBJECT_IMAGES[id];
              return (
                <li key={id} className="overflow-hidden rounded-[var(--radius-control)] ring-1 ring-white/10">
                  <Image src={img.src} alt="" width={240} height={170} sizes="120px" className="aspect-[24/17] h-auto w-full object-cover" />
                </li>
              );
            })}
          </ul>
          <p className="t-meta mt-4">Free for every student in Grades 1 to 12.</p>
          <details className="mt-2 text-[0.75rem] text-[var(--c-sky-muted)]">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center underline-offset-2 hover:underline [&::-webkit-details-marker]:hidden">
              Photo credits
            </summary>
            <ul className="mt-1 space-y-1">
              {PHOTOS.map((id) => {
                const c = SUBJECT_IMAGES[id].credit;
                return (
                  <li key={id}>
                    <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                      {c.title}
                    </a>
                    , {c.author}, {c.licence}
                  </li>
                );
              })}
            </ul>
          </details>
        </div>
      </aside>

      <main className="px-4 pb-12 pt-8 md:px-6 md:pt-14 lg:flex lg:min-h-screen lg:items-center lg:px-10 lg:py-12">
        <div className="mx-auto w-full max-w-[480px]">
          <h1 className="t-h1 text-balance">{title}</h1>
          {intro && <div className="t-body mt-2 text-pretty">{intro}</div>}
          <div className="glass mt-6 p-5 sm:p-6">{children}</div>
          {below && <div className="mt-5 space-y-1 text-[0.8125rem] text-gray-400">{below}</div>}
        </div>
      </main>
    </div>
  );
}

/** An inline form error: coral text with a warning icon, so it never rests on colour alone. */
export function FormError({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="flex gap-2 rounded-[var(--radius-control)] bg-coral-400/10 px-3.5 py-2.5 text-[0.8125rem] leading-relaxed text-coral-300">
      <WarningIcon className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
