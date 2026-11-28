"use client";

import { useEffect, useState } from "react";
import { useT } from "@/lib/i18n";
import { Slider, round2 } from "./slider";

/**
 * Ratio bar model: share a total in a ratio and watch the boxes. Change the ratio
 * and the boxes rearrange, but every box always holds the same amount — add the
 * parts, find one box, multiply up.
 *
 * Used by the library's interactive page and by lesson widgets ({ type: "ratio-bar" }).
 */
export function RatioBar({
  a: a0 = 3,
  b: b0 = 5,
  total: total0 = 40,
  labels,
  unit = "",
  onChange,
}: {
  a?: number;
  b?: number;
  total?: number;
  labels?: [string, string];
  unit?: string;
  /** Reports the current ratio and total (the library page's check question follows them). */
  onChange?: (v: { a: number; b: number; total: number }) => void;
}) {
  const t = useT();
  const [a, setA] = useState(a0);
  const [b, setB] = useState(b0);
  const [rawTotal, setTotal] = useState(total0);
  const parts = a + b;
  const total = Math.max(rawTotal, parts);
  const per = total / parts;
  const nameA = labels?.[0] ?? t("widget.partA", "Part A");
  const nameB = labels?.[1] ?? t("widget.partB", "Part B");
  const money = (n: number) => `${unit}${round2(n)}`;
  // Amounts inside the boxes only while they fit (about 10 boxes on a phone).
  const showInBox = parts <= 10;
  useEffect(() => {
    onChange?.({ a, b, total });
  }, [a, b, total, onChange]);

  return (
    <div className="space-y-4">
      <p className="text-base text-gray-300">
        {t("widget.ratioSharing", "Sharing")} <span className="font-semibold text-white">{money(total)}</span>{" "}
        {t("widget.ratioInRatio", "in the ratio")} <span className="font-semibold text-royal-300">{a}:{b}</span>
        {": "}
        {t("widget.ratioOneBox", "one box is")} {money(total)} ÷ {parts} = <span className="font-semibold text-white">{money(per)}</span>
      </p>

      <div
        className="flex h-12 overflow-hidden rounded-xl"
        role="img"
        aria-label={`${nameA} ${a} × ${money(per)} = ${money(per * a)}; ${nameB} ${b} × ${money(per)} = ${money(per * b)}`}
      >
        {Array.from({ length: a }).map((_, i) => (
          <div key={`a${i}`} className="flex flex-1 items-center justify-center border-r border-black/30 bg-royal-500/60 text-xs font-semibold text-white">
            {showInBox ? money(per) : ""}
          </div>
        ))}
        {Array.from({ length: b }).map((_, i) => (
          <div key={`b${i}`} className="flex flex-1 items-center justify-center border-r border-black/30 bg-electric-500/50 text-xs font-semibold text-white">
            {showInBox ? money(per) : ""}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm">
        <span className="text-royal-300">
          {nameA}: {a} × {money(per)} = <b>{money(per * a)}</b>
        </span>
        <span className="text-electric-400">
          {nameB}: {b} × {money(per)} = <b>{money(per * b)}</b>
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Slider label={`${nameA} = ${a}`} min={1} max={9} value={a} onChange={setA} />
        <Slider label={`${nameB} = ${b}`} min={1} max={9} value={b} onChange={setB} />
        <Slider label={`${t("widget.total", "Total")} = ${money(total)}`} min={parts} max={Math.max(120, total0)} value={total} onChange={setTotal} />
      </div>
    </div>
  );
}
