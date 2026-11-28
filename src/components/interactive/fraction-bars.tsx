"use client";

import { useEffect, useState } from "react";
import { useT } from "@/lib/i18n";
import { Slider } from "./slider";

/** A fraction as shaded equal parts, a decimal and a percentage at once. */
export function FractionBars({
  numerator = 3,
  denominator = 4,
  onChange,
}: {
  numerator?: number;
  denominator?: number;
  onChange?: (v: { numerator: number; denominator: number }) => void;
}) {
  const t = useT();
  const [num, setNum] = useState(numerator);
  const [den, setDen] = useState(Math.max(1, Math.min(12, denominator)));
  const n = Math.min(num, den);
  const pct = Math.round((n / den) * 1000) / 10;
  const dec = Math.round((n / den) * 1000) / 1000;
  useEffect(() => {
    onChange?.({ numerator: n, denominator: den });
  }, [n, den, onChange]);

  return (
    <div className="space-y-4">
      <div className="text-center text-3xl font-bold text-white" aria-hidden>
        <span className="text-royal-300">{n}</span>
        <span className="mx-1 text-gray-500">/</span>
        <span className="text-electric-400">{den}</span>
      </div>

      <div className="flex h-14 overflow-hidden rounded-xl border border-white/10" role="img" aria-label={`${n}/${den} = ${dec} = ${pct}%`}>
        {Array.from({ length: den }).map((_, i) => (
          <div
            key={i}
            className={`flex-1 border-r border-black/30 transition-colors motion-reduce:transition-none ${i < n ? "bg-royal-500/70" : "bg-white/5"}`}
          />
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-base">
        <span className="text-gray-300">
          = <b className="text-white">{dec}</b> ({t("widget.decimal", "decimal")})
        </span>
        <span className="text-gray-300">
          = <b className="text-white">{pct}%</b>
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Slider label={`${t("widget.numerator", "Numerator")} = ${n}`} min={0} max={den} value={n} onChange={setNum} />
        <Slider
          label={`${t("widget.denominator", "Denominator")} = ${den}`}
          min={1}
          max={12}
          value={den}
          onChange={(v) => {
            setDen(v);
            if (num > v) setNum(v);
          }}
        />
      </div>
    </div>
  );
}
