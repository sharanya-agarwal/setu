"use client";

import { useId, useState } from "react";
import { useT } from "@/lib/i18n";
import type { NumberLineWidget } from "@/components/lesson-player/types";

/** What a task widget tells its host. The host counts tries and shows the nudge / outcome. */
export interface TaskWidgetProps<S> {
  spec: S;
  /** Settled (right, or revealed after two tries): show the solution, locked. */
  settled: boolean;
  /** `hint` is a short, specific nudge for a wrong try. */
  onCheck: (correct: boolean, hint?: string) => void;
}

/** The value written at tick k. */
export function numberLineLabel(spec: NumberLineWidget, k: number): string {
  const { min, max, divisions } = spec;
  if (spec.format === "fraction" && min === 0 && max === 1) {
    if (k === 0) return "0";
    if (k === divisions) return "1";
    return `${k}/${divisions}`;
  }
  const v = min + (k * (max - min)) / divisions;
  if (spec.format === "decimal") return String(Math.round(v * 100) / 100);
  return String(Math.round(v));
}

/**
 * TASK: place a value on a number line. The marker is a native range input laid
 * over the drawn line (its thumb is the dot), so dragging, tapping the line, arrow
 * keys and screen readers all work. Tick k sits where the thumb's centre lands
 * (the tick layer is inset by half the thumb's width).
 */
export function NumberLine({ spec, settled, onCheck }: TaskWidgetProps<NumberLineWidget>) {
  const t = useT();
  const id = useId();
  const [pos, setPos] = useState<number | null>(null);
  const k = settled ? spec.target : (pos ?? 0);
  const every = spec.labelEvery ?? (spec.divisions <= 12 ? 1 : 5);
  const ticks = Array.from({ length: spec.divisions + 1 }, (_, i) => i);

  function check() {
    if (settled || pos === null) return;
    if (pos === spec.target) onCheck(true);
    else
      onCheck(
        false,
        pos > spec.target
          ? t("widget.tooHigh", "A little too far to the right. Try again.")
          : t("widget.tooLow", "A little too far to the left. Try again.")
      );
  }

  return (
    <div data-no-swipe className="space-y-3">
      <div className="relative h-[4.5rem] select-none">
        <div className="pointer-events-none absolute inset-x-[14px] top-0 h-full" aria-hidden>
          <div className="absolute inset-x-0 top-[21px] h-0.5 rounded bg-gray-500" />
          {ticks.map((i) => (
            <div key={i} className="absolute top-0 h-full" style={{ left: `${(i / spec.divisions) * 100}%` }}>
              <div className={`absolute top-[14px] w-0.5 -translate-x-1/2 bg-gray-500 ${i % every === 0 ? "h-4" : "h-2.5 top-[17px]"}`} />
              {i % every === 0 && (
                <div className="absolute top-[46px] -translate-x-1/2 whitespace-nowrap text-xs tabular-nums text-gray-400">
                  {numberLineLabel(spec, i)}
                </div>
              )}
            </div>
          ))}
        </div>
        <input
          id={id}
          type="range"
          min={0}
          max={spec.divisions}
          step={1}
          value={k}
          disabled={settled}
          data-unplaced={!settled && pos === null}
          data-state={settled ? "right" : undefined}
          aria-label={t("widget.placeMarker", "Place the dot on the number line")}
          aria-valuetext={numberLineLabel(spec, k)}
          onChange={(e) => setPos(Number(e.target.value))}
          onPointerUp={(e) => setPos(Number((e.target as HTMLInputElement).value))}
          className="nl-range absolute inset-x-0 top-0"
        />
      </div>
      {!settled && (
        <div className="flex flex-wrap items-center gap-3">
          <p className="flex-1 text-base text-gray-300">
            {pos === null ? (
              t("widget.dragDot", "Drag the dot, or tap the line.")
            ) : (
              <>
                {t("widget.yourDot", "Your dot is at")} <b className="text-white">{numberLineLabel(spec, pos)}</b>
              </>
            )}
          </p>
          <button type="button" onClick={check} disabled={pos === null} className="btn-primary min-h-11">
            {t("player.check", "Check")}
          </button>
        </div>
      )}
    </div>
  );
}
