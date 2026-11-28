"use client";

import { useState, type ReactNode } from "react";
import { useT } from "@/lib/i18n";
import { InfoIcon } from "@/components/icons";
import type { LessonImage } from "@/components/lesson-player/types";

/**
 * A lesson picture: a local copy of a credited Wikimedia Commons file, or an
 * Setu-drawn SVG diagram. Nothing is hotlinked (see the media rules in
 * lesson-player/types.ts).
 *
 * Inline Setu SVG is checked against a strict allow-list by validate-checks.mjs
 * before it ships; safeSvg() is a second, blunt guard at render time so markup
 * that somehow slipped past the validator is dropped rather than injected.
 */

const UNSAFE_SVG = /<\s*(script|foreignObject|iframe|object|embed|image|use|a|style|animate|set)\b|\son[a-z]+\s*=|\b(href|src)\s*=|javascript:|url\s*\(|<!|<\?/i;

export function safeSvg(svg: string | undefined): string | null {
  if (!svg) return null;
  const s = svg.trim();
  if (!/^<svg[\s>]/i.test(s) || !/<\/svg>$/i.test(s) || UNSAFE_SVG.test(s)) return null;
  return s;
}

/** The picture itself, with optional overlay children positioned over it (hotspots). */
export function FigureImage({ image, children, className = "" }: { image: LessonImage; children?: ReactNode; className?: string }) {
  const svg = safeSvg(image.svg);
  return (
    <div className={`relative overflow-hidden rounded-xl ${svg ? "bg-white/5" : ""} ${className}`}>
      {svg ? (
        <div className="setu-svg" role="img" aria-label={image.alt} dangerouslySetInnerHTML={{ __html: svg }} />
      ) : image.src ? (
        // eslint-disable-next-line @next/next/no-img-element -- a local, pre-sized copy; next/image adds nothing here.
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      ) : null}
      {children}
    </div>
  );
}

const DEEDS: [RegExp, (v: string) => string][] = [
  [/^CC0/i, () => "https://creativecommons.org/publicdomain/zero/1.0/"],
  [/^CC BY-SA (\d\.\d)/i, (v) => `https://creativecommons.org/licenses/by-sa/${v}/`],
  [/^CC BY (\d\.\d)/i, (v) => `https://creativecommons.org/licenses/by/${v}/`],
];

function deedUrl(licence: string): string | null {
  for (const [re, url] of DEEDS) {
    const m = licence.match(re);
    if (m) return url(m[1] ?? "");
  }
  return null;
}

/**
 * The picture's credit, kept out of the way. CC BY / CC BY-SA still need the
 * author, licence and source, so they sit behind a small info button: one tap shows
 * them, nothing is in the lesson's reading flow. Setu diagrams show nothing.
 */
export function MediaCreditLine({ image }: { image: LessonImage }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  if (image.kind === "setu-diagram" || !image.credit) return null;
  const c = image.credit;
  const deed = deedUrl(c.licence);
  const name = c.title.replace(/^File:/, "").replace(/.[a-z0-9]+$/i, "");
  const link = "underline decoration-current/30 underline-offset-2 hover:text-white";
  return (
    <span className="flex flex-wrap items-center gap-x-1 text-[11px] leading-relaxed text-gray-500">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={t("media.credit", "Picture credit")}
        title={t("media.credit", "Picture credit")}
        className="-ml-3 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-gray-500 hover:text-gray-300"
      >
        <InfoIcon className="h-3.5 w-3.5" />
      </button>
      {open && (
        <span>
          <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer" className={link}>
            {name}
          </a>
          , {c.author},{" "}
          {deed ? (
            <a href={deed} target="_blank" rel="noopener noreferrer license" className={link}>
              {c.licence}
            </a>
          ) : (
            c.licence
          )}
          , Wikimedia Commons
        </span>
      )}
    </span>
  );
}
