"use client";

import { CompassIcon } from "@/components/icons";

/**
 * Setu branding for anything a student or teacher prints.
 *
 * Printed sheets leave the app — they go home in a bag, get photocopied for a class,
 * land on a parent's kitchen table. Every one of those is a place Setu is seen by
 * someone who has never opened it, so a sheet that comes out as anonymous black text
 * on white is a wasted impression.
 *
 * Three parts, and all three are print-only concerns:
 *  - a masthead with the compass mark and the wordmark;
 *  - a tiled diagonal watermark behind the content, light enough to read straight
 *    through and dark enough to survive a photocopier;
 *  - a footer with the address, so anyone holding the page can find the product.
 *
 * Browsers strip background graphics from printouts by default, so the watermark and
 * the rules set `print-color-adjust: exact`. Without it the watermark silently
 * vanishes on paper while looking perfect on screen.
 */

export const PRINT_SHEET_ID = "setu-print-sheet";

export function PrintableSheet({
  title,
  subtitle,
  meta,
  children,
  className = "",
}: {
  /** Line under the wordmark — what this sheet is. */
  title: string;
  /** Smaller line under the title: curriculum, grade, marking scale. */
  subtitle?: string;
  /** Right-hand column of the masthead, e.g. a name-and-date rule. */
  meta?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div id={PRINT_SHEET_ID} className={`glass relative overflow-hidden p-6 print:border-0 print:p-0 ${className}`}>
      {/* Watermark. Screen-hidden — on screen the app IS the branding. */}
      <div aria-hidden className="setu-watermark pointer-events-none absolute inset-0 hidden print:block" />

      <header className="setu-print-head relative mb-5 flex flex-wrap items-start justify-between gap-4 border-b pb-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <CompassIcon className="h-5 w-5 shrink-0 text-royal-400 print:text-black" />
            <span className="text-[1.25rem] font-bold tracking-[-0.03em] text-white print:text-black">Setu</span>
          </div>
          <div className="mt-2 text-[0.9375rem] font-semibold text-white print:text-black">{title}</div>
          {subtitle && <div className="mt-0.5 text-xs text-gray-500 print:text-black">{subtitle}</div>}
        </div>
        {meta && <div className="shrink-0 text-xs text-gray-500 print:text-black">{meta}</div>}
      </header>

      <div className="relative">{children}</div>

      <footer className="setu-print-foot relative mt-6 items-center justify-between border-t pt-3 text-[10px]">
        <span>Setu</span>
        <span>Made with Setu · for classroom use</span>
      </footer>

    </div>
  );
}
