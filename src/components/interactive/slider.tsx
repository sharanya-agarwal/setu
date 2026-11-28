"use client";

/**
 * The small labelled range slider every explainer uses. A native range input, so
 * keyboard (arrows, Home/End), touch and screen readers all work for free.
 * `data-no-swipe` stops the lesson player reading a drag as "next card".
 */
export function Slider({
  label,
  min,
  max,
  value,
  onChange,
  step = 1,
  valueText,
}: {
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (v: number) => void;
  step?: number;
  /** What a screen reader hears for the value, when the bare number is not enough. */
  valueText?: string;
}) {
  return (
    <label className="block text-sm text-gray-400" data-no-swipe>
      {label}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={valueText}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 block min-h-11 w-full accent-royal-400"
      />
    </label>
  );
}

export const round2 = (n: number) => Math.round(n * 100) / 100;
