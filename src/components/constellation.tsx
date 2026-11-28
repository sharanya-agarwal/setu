"use client";

import React from "react";

/**
 * The constellation (DESIGN.md v2 > Section 9): one unit drawn as a small star
 * chart on Night. Setu's one memorable element.
 *
 *   finished lesson   small filled star (pale)          "filled"
 *   next lesson       bigger four-point star, Star gold  "bigger, different shape"
 *   not started       small hollow circle               "hollow"
 *   path, finished    solid line
 *   path ahead        dashed line at half strength
 *
 * The shapes carry the meaning on their own, so it never depends on colour. Star
 * positions come from a fixed layout seeded by the unit id (a gentle zig-zag, left
 * to right), so a unit always has the same shape and a student learns it.
 *
 * Pure presentation: it reads progress it is given and writes nothing. The wrapper
 * carries the text equivalent (`label`); the drawing itself is aria-hidden.
 *
 * Used in exactly three places: the dashboard Up next panel, subject and unit rows,
 * and the lesson-complete card. Not as decoration anywhere else.
 */

export interface ConstellationLesson {
  id: string;
  done: boolean;
}

/** Small deterministic PRNG so a unit id always gives the same shape. */
function seeded(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fourPointStar(cx: number, cy: number, R: number): string {
  const r = R * 0.4;
  const d = r * Math.SQRT1_2;
  return [
    `M${cx} ${cy - R}`,
    `L${cx + d} ${cy - d}`,
    `L${cx + R} ${cy}`,
    `L${cx + d} ${cy + d}`,
    `L${cx} ${cy + R}`,
    `L${cx - d} ${cy + d}`,
    `L${cx - R} ${cy}`,
    `L${cx - d} ${cy - d}`,
    "Z",
  ].join(" ");
}

export function Constellation({
  seed,
  lessons,
  nextId = null,
  width = 160,
  height = 72,
  label,
  justFinishedId = null,
  bare = false,
  className = "",
}: {
  /** Usually the unit id: fixes the shape. */
  seed: string;
  lessons: ConstellationLesson[];
  /** The student's next lesson in this unit, if it is in this unit. */
  nextId?: string | null;
  width?: number;
  height?: number;
  /** Text equivalent, e.g. "Unit 3, Ratio: 3 of 5 lessons done, next is lesson 4". */
  label: string;
  /**
   * The lesson just finished. Plays the one motion moment: the line draws from it
   * to the next star, then the next star turns gold. Reduced motion: end state.
   */
  justFinishedId?: string | null;
  /** Draw without its own Night tile (when it already sits on a Night panel). */
  bare?: boolean;
  className?: string;
}) {
  const n = lessons.length;
  // Scale marks with the tile so a 56x40 row tile and a 160x72 panel both read.
  const k = Math.max(0.7, Math.min(1.25, height / 72));
  const rDot = 3 * k;
  const rNext = 5.5 * k;
  const pad = rNext + 4 * k;

  const rand = seeded(seed || "setu");
  const span = width - pad * 2;
  const amp = Math.max(0, height / 2 - pad);
  const pts = lessons.map((_, i) => {
    const x = n <= 1 ? width / 2 : pad + (span * i) / (n - 1);
    const dir = i % 2 === 0 ? -1 : 1;
    const y = height / 2 + dir * amp * (0.35 + 0.65 * rand());
    return { x, y };
  });

  const nextIdx = nextId ? lessons.findIndex((l) => l.id === nextId) : -1;
  const finishedIdx = justFinishedId ? lessons.findIndex((l) => l.id === justFinishedId) : -1;
  const animateTo = finishedIdx >= 0 && nextIdx === finishedIdx + 1 ? nextIdx : -1;

  const line = "var(--c-sky-line)";

  return (
    <div
      role="img"
      aria-label={label}
      className={`${bare ? "" : "rounded-[var(--radius-control)] bg-[var(--c-sky)] ring-1 ring-inset ring-[var(--c-sky-border)]"} shrink-0 ${className}`}
      style={{ width, height }}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false">
        {pts.slice(0, -1).map((p, i) => {
          const q = pts[i + 1];
          const solid = lessons[i].done && lessons[i + 1].done;
          const len = Math.hypot(q.x - p.x, q.y - p.y);
          if (i + 1 === animateTo) {
            return (
              <g key={i}>
                <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={line} strokeWidth={1} strokeDasharray="2 3" opacity={0.5} />
                <line
                  x1={p.x}
                  y1={p.y}
                  x2={q.x}
                  y2={q.y}
                  stroke={line}
                  strokeWidth={1.5}
                  className="cst-draw"
                  style={{ ["--cst-len" as string]: `${len}` } as React.CSSProperties}
                />
              </g>
            );
          }
          return solid ? (
            <line key={i} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={line} strokeWidth={1.5} />
          ) : (
            <line key={i} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={line} strokeWidth={1} strokeDasharray="2 3" opacity={0.5} />
          );
        })}
        {pts.map((p, i) => {
          if (i === nextIdx) {
            const star = (
              <>
                <circle cx={p.x} cy={p.y} r={rNext + 2.5 * k} fill="none" stroke="var(--c-star)" strokeOpacity={0.4} strokeWidth={1} />
                <path d={fourPointStar(p.x, p.y, rNext)} fill="var(--c-star)" />
              </>
            );
            return i === animateTo ? (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r={rDot} fill="var(--c-sky)" stroke={line} strokeWidth={1.5} />
                <g className="cst-light">{star}</g>
              </g>
            ) : (
              <g key={i}>{star}</g>
            );
          }
          return lessons[i].done ? (
            <circle key={i} cx={p.x} cy={p.y} r={rDot} fill="#e6f4f1" />
          ) : (
            <circle key={i} cx={p.x} cy={p.y} r={rDot} fill="var(--c-sky)" stroke={line} strokeWidth={1.5} />
          );
        })}
      </svg>
    </div>
  );
}

/** "3 of 5 lessons done, next is lesson 4" — the tile's text equivalent. */
export function constellationLabel(unitTitle: string, lessons: ConstellationLesson[], nextId?: string | null): string {
  const done = lessons.filter((l) => l.done).length;
  const nextIdx = nextId ? lessons.findIndex((l) => l.id === nextId) : -1;
  return `${unitTitle}: ${done} of ${lessons.length} lessons done${nextIdx >= 0 ? `, next is lesson ${nextIdx + 1}` : ""}`;
}
