"use client";

import { useEffect, useMemo, useState } from "react";
import { renderInline } from "@/lib/rich";
import { Slider, round2 } from "./slider";

export interface SliderCompareSpec {
  slider: { label: string; min: number; max: number; step?: number; start: number };
  bars: { label: string; per: number; plus?: number }[];
  unit?: string;
  readout?: string;
}

const TONES = ["bg-royal-500/70", "bg-mint-400/60", "bg-gold-400/60", "bg-electric-500/60"];

/**
 * Drag one quantity and watch the others follow: each bar is per × x + plus, drawn
 * against the biggest value it can reach, so the bars grow and shrink honestly.
 * The readout sentence fills {x} with the slider and {0} {1}… with the bars.
 */
export function SliderCompare({
  spec,
  onChange,
}: {
  spec: SliderCompareSpec;
  /** Reports the slider value (a lesson challenge follows it). Pass a stable function. */
  onChange?: (v: { x: number }) => void;
}) {
  const { slider, bars, unit, readout } = spec;
  const [x, setX] = useState(slider.start);
  useEffect(() => {
    onChange?.({ x });
  }, [x, onChange]);
  const value = (b: SliderCompareSpec["bars"][number], at: number) => b.per * at + (b.plus ?? 0);
  const scale = useMemo(
    () => Math.max(1e-9, ...bars.flatMap((b) => [value(b, slider.min), value(b, slider.max)].map(Math.abs))),
    [bars, slider.min, slider.max]
  );
  const values = bars.map((b) => round2(value(b, x)));
  const sentence = readout
    ? readout.replace(/\{x\}/g, String(x)).replace(/\{(\d+)\}/g, (m, k) => (values[Number(k)] !== undefined ? String(values[Number(k)]) : m))
    : null;

  return (
    <div className="space-y-4">
      <Slider label={`${slider.label}: ${x}`} min={slider.min} max={slider.max} step={slider.step ?? 1} value={x} onChange={setX} />
      <div className="space-y-2.5" aria-live="polite">
        {bars.map((b, i) => {
          const v = values[i];
          return (
            <div key={i} className="grid grid-cols-[minmax(4.5rem,auto)_1fr] items-center gap-3">
              <span className="text-sm font-semibold text-gray-300">{b.label}</span>
              <div className="flex items-center gap-2">
                <div className="h-7 flex-1 overflow-hidden rounded-lg bg-white/5">
                  <div
                    className={`h-full rounded-lg transition-[width] duration-200 motion-reduce:transition-none ${TONES[i % TONES.length]}`}
                    style={{ width: `${Math.max(0, Math.min(100, (Math.abs(v) / scale) * 100))}%` }}
                  />
                </div>
                <span className="w-16 shrink-0 text-right text-base font-semibold tabular-nums text-white">
                  {v}
                  {unit ? <span className="ml-1 text-xs font-normal text-gray-400">{unit}</span> : null}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      {sentence && <p className="rounded-xl bg-white/5 px-4 py-3 text-base text-gray-200">{renderInline(sentence)}</p>}
    </div>
  );
}
