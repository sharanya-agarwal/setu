"use client";

import { useEffect, useState } from "react";

/**
 * The design cycle as a wheel the student taps around (stages A-D). No board claims:
 * lessons using it are general practice, not written for any one board.
 */
export const CYCLE_STAGES = [
  {
    code: "A",
    name: "Inquiring & analysing",
    color: "#3b82f6",
    about: "Understand the problem before touching a solution.",
    doing: "Explain the need, research how others solved it, and analyse existing products.",
  },
  {
    code: "B",
    name: "Developing ideas",
    color: "#8b5cf6",
    about: "Turn research into possible solutions.",
    doing: "Write a measurable specification, sketch several ideas, and pick the strongest with reasons.",
  },
  {
    code: "C",
    name: "Creating the solution",
    color: "#ec4899",
    about: "Plan it, make it, document it.",
    doing: "Follow your plan, adapt when things change, and record how you built the solution.",
  },
  {
    code: "D",
    name: "Evaluating",
    color: "#22c55e",
    about: "Judge it honestly against the specification.",
    doing: "Test with real users, measure against your spec, and recommend improvements — then loop again.",
  },
];

function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

/** Donut segment path from a0° to a1° (clockwise from 12 o'clock). */
function segmentPath(cx: number, cy: number, rOuter: number, rInner: number, a0: number, a1: number): string {
  const [ox0, oy0] = polar(cx, cy, rOuter, a0);
  const [ox1, oy1] = polar(cx, cy, rOuter, a1);
  const [ix1, iy1] = polar(cx, cy, rInner, a1);
  const [ix0, iy0] = polar(cx, cy, rInner, a0);
  return `M ${ox0} ${oy0} A ${rOuter} ${rOuter} 0 0 1 ${ox1} ${oy1} L ${ix1} ${iy1} A ${rInner} ${rInner} 0 0 0 ${ix0} ${iy0} Z`;
}

export function DesignCycle({
  stage: stage0 = 0,
  onChange,
}: {
  stage?: number;
  /** Reports the selected stage (a lesson challenge follows it). Pass a stable function. */
  onChange?: (v: { stage: number }) => void;
}) {
  const [stage, setStage] = useState(Math.max(0, Math.min(3, stage0)));
  useEffect(() => {
    onChange?.({ stage });
  }, [stage, onChange]);
  const s = CYCLE_STAGES[stage];

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row">
      <div className="relative w-64 max-w-full shrink-0">
        <svg viewBox="0 0 300 300" className="w-full select-none text-white" aria-hidden>
          {CYCLE_STAGES.map((st, i) => {
            const a0 = i * 90 + 3;
            const a1 = (i + 1) * 90 - 3;
            const [lx, ly] = polar(150, 150, 93, (a0 + a1) / 2);
            const on = i === stage;
            return (
              <g key={st.code} onClick={() => setStage(i)} className="cursor-pointer">
                <path
                  d={segmentPath(150, 150, 120, 62, a0, a1)}
                  fill={st.color}
                  opacity={on ? 0.95 : 0.3}
                  stroke={on ? "currentColor" : "transparent"}
                  strokeWidth={on ? 2 : 0}
                />
                {/* Solid segment: white reads on it. A 30% wash is pale on the light
                    theme, so its letter takes the theme's own foreground. */}
                <text x={lx} y={ly} textAnchor="middle" dominantBaseline="central" fill={on ? "#fff" : "currentColor"} fontSize="22" fontWeight="700">
                  {st.code}
                </text>
              </g>
            );
          })}
          {/* Clockwise flow arrows at the four boundaries. */}
          {[0, 90, 180, 270].map((deg) => {
            const [ax, ay] = polar(150, 150, 131, deg);
            return (
              <path
                key={deg}
                d="M -6 -4 L 6 0 L -6 4 Z"
                transform={`translate(${ax} ${ay}) rotate(${deg})`}
                style={{ fill: "var(--c-muted)" }}
              />
            );
          })}
          <text x="150" y="141" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="600">Design</text>
          <text x="150" y="158" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="600">cycle</text>
        </svg>
        {/* The wheel is decoration for pointers; these are the real controls. */}
        <div className="mt-2 grid grid-cols-4 gap-1.5" role="group" aria-label="Design cycle stages">
          {CYCLE_STAGES.map((st, i) => (
            <button
              key={st.code}
              type="button"
              aria-pressed={i === stage}
              onClick={() => setStage(i)}
              className={`min-h-11 rounded-lg border text-sm font-bold ${i === stage ? "border-royal-400 bg-royal-500/20 text-white" : "border-white/10 bg-white/5 text-gray-300"}`}
            >
              <span className="sr-only">Stage </span>
              {st.code}
            </button>
          ))}
        </div>
      </div>

      <div className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 p-4" aria-live="polite">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold text-[#fff]" style={{ background: s.color }}>
            {s.code}
          </span>
          <span className="text-base font-semibold text-white">{s.name}</span>
        </div>
        <p className="mt-2 text-sm text-gray-300">{s.about}</p>
        <p className="mt-2 text-sm text-gray-400">
          <span className="font-semibold text-gray-300">What you do:</span> {s.doing}
        </p>
      </div>
    </div>
  );
}
