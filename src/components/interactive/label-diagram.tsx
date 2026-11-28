"use client";

import { useState } from "react";
import { renderInline } from "@/lib/rich";
import { useT } from "@/lib/i18n";
import { CheckIcon } from "@/components/icons";
import type { LabelDiagramWidget } from "@/components/lesson-player/types";
import { FigureImage, MediaCreditLine } from "./figure-image";
import type { TaskWidgetProps } from "./number-line";
import { shuffled } from "./sort-groups";

/**
 * TASK: put labels on a picture. The picture carries numbered markers; under it,
 * one slot per marker. Tap a label, then tap a marker or its slot. Tap a filled
 * slot to take its label back. On a wrong check only the wrong labels go back.
 *
 * Labels sit in slots under the picture rather than on it, so nothing covers the
 * picture on a 360px phone and every label stays big enough to read and tap.
 */
export function LabelDiagram({ spec, settled, onCheck }: TaskWidgetProps<LabelDiagramWidget>) {
  const t = useT();
  // Labels 0..n-1 are the right answers for hotspots 0..n-1; the rest are distractors.
  const labels = [...spec.hotspots.map((h) => h.label), ...(spec.distractors ?? [])];
  const [order] = useState(() => shuffled(labels.length));
  const [slots, setSlots] = useState<(number | null)[]>(() => spec.hotspots.map(() => null));
  const [selected, setSelected] = useState<number | null>(null);

  const shown = settled ? spec.hotspots.map((_, i) => i) : slots;
  const pool = order.filter((l) => !shown.includes(l));
  const full = shown.every((s) => s !== null);

  function place(slot: number) {
    if (settled) return;
    if (selected === null) {
      // Tapping a filled slot with nothing picked takes its label back.
      if (slots[slot] !== null) setSlots((s) => s.map((v, i) => (i === slot ? null : v)));
      return;
    }
    setSlots((s) => s.map((v, i) => (i === slot ? selected : v === selected ? null : v)));
    setSelected(null);
  }

  function check() {
    if (settled || !full) return;
    const wrong = slots.map((l, i) => (l === i ? -1 : i)).filter((i) => i >= 0);
    if (wrong.length === 0) return onCheck(true);
    setSlots((s) => s.map((l, i) => (wrong.includes(i) ? null : l)));
    onCheck(
      false,
      wrong.length === 1
        ? t("widget.labelOneBack", "One label was in the wrong place and has gone back. Try again.")
        : t("widget.labelSomeBack", "{n} labels were in the wrong place and have gone back. Try again.").replace("{n}", String(wrong.length))
    );
  }

  return (
    <div className="space-y-4" data-no-swipe>
      <figure>
        <FigureImage image={spec.image}>
          {spec.hotspots.map((h, i) => {
            const filled = shown[i] !== null;
            return (
              <button
                key={i}
                type="button"
                onClick={() => place(i)}
                disabled={settled}
                aria-label={`${t("widget.marker", "Marker")} ${i + 1}`}
                className={`absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 before:absolute before:-inset-1.5 before:content-[''] items-center justify-center rounded-full border-2 text-sm font-bold shadow ${
                  settled
                    ? "border-mint-400 bg-[var(--c-surface)] text-mint-300"
                    : filled
                      ? "border-royal-400 bg-[var(--c-surface)] text-white"
                      : "border-royal-400 border-dashed bg-[var(--c-surface)] text-royal-300"
                } ${selected !== null && !settled ? "ring-2 ring-royal-400/50" : ""}`}
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
              >
                {i + 1}
              </button>
            );
          })}
        </FigureImage>
        <figcaption className="mt-2 flex flex-wrap items-center gap-2">
          <MediaCreditLine image={spec.image} />
        </figcaption>
      </figure>

      <ol className="space-y-2" aria-label={t("widget.labelSlots", "Your labels")}>
        {spec.hotspots.map((_, i) => {
          const l = shown[i];
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => place(i)}
                disabled={settled}
                className={`flex min-h-11 w-full items-center gap-3 rounded-xl border px-3 py-2 text-left text-base ${
                  settled
                    ? "border-mint-400/40 bg-mint-400/10 text-white"
                    : l !== null
                      ? "border-royal-400/50 bg-royal-500/10 text-white"
                      : selected !== null
                        ? "border-dashed border-royal-400/70 text-gray-400"
                        : "border-dashed border-white/15 text-gray-500"
                }`}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold">{i + 1}</span>
                <span className="min-w-0 flex-1">{l !== null ? renderInline(labels[l]) : t("widget.emptySlot", "Empty")}</span>
                {settled && <CheckIcon className="h-4 w-4 shrink-0 text-mint-300" />}
              </button>
            </li>
          );
        })}
      </ol>

      {!settled && pool.length > 0 && (
        <div>
          <p className="mb-2 text-sm text-gray-400">
            {selected === null ? t("widget.labelPick", "Tap a label, then tap the number it belongs to.") : t("widget.labelDrop", "Now tap a number for it.")}
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label={t("widget.labels", "Labels")}>
            {pool.map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={selected === l}
                onClick={() => setSelected(selected === l ? null : l)}
                className={`min-h-11 rounded-xl border px-3 py-2 text-base ${selected === l ? "border-royal-400 bg-royal-500/20 text-white" : "border-white/10 bg-white/5 text-gray-200 hover:border-royal-400/60"}`}
              >
                {renderInline(labels[l])}
              </button>
            ))}
          </div>
        </div>
      )}

      {!settled && (
        <button type="button" onClick={check} disabled={!full} className="btn-primary min-h-11 w-full">
          {t("widget.checkLabels", "Check my labels")}
        </button>
      )}
    </div>
  );
}
