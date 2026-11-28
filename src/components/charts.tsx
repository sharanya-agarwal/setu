"use client";

import { useEffect, useMemo, useState } from "react";

/**
 * Charts for the analytics page.
 *
 * Everything here is inline SVG with no charting library: the shapes are simple, a
 * dependency would be larger than the code, and drawing them by hand is what lets
 * them use the theme's own colours rather than fighting a library's defaults.
 *
 * Both read `dailyActivity` — a Record of "YYYY-MM-DD" to XP earned that day.
 */

/**
 * True only after the first client render.
 *
 * Both charts are anchored to "today", which the server and the browser can disagree
 * about — different clock, different timezone, and a request that crosses midnight
 * lands on different dates entirely. Rendering that during SSR produced a real
 * hydration mismatch, so the charts hold a same-size placeholder until mounted
 * instead. Same footprint, so nothing shifts when they appear.
 */
function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

/** Local date key, matching how the store writes dailyActivity. */
function dayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function lastNDays(n: number): Date[] {
  const out: Date[] = [];
  const today = new Date();
  today.setHours(12, 0, 0, 0); // midday, so a DST shift can't skip a day
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    out.push(d);
  }
  return out;
}

/**
 * A year of study, one square per day.
 *
 * The point of this chart is not any single day — it is that consistency becomes
 * visible. A student who works most days sees a solid block; one who crams sees
 * stripes, and can tell without being told.
 */
export function ActivityHeatmap({
  activity,
  weeks = 26,
}: {
  activity: Record<string, number>;
  weeks?: number;
}) {
  const [hover, setHover] = useState<{ key: string; xp: number } | null>(null);
  const mounted = useMounted();

  const { columns, max, total, activeDays } = useMemo(() => {
    const days = lastNDays(weeks * 7);
    // Start the grid on a Monday so the rows are real weekdays.
    const lead = (days[0].getDay() + 6) % 7;
    const cells: (Date | null)[] = [...Array(lead).fill(null), ...days];

    const cols: (Date | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) cols.push(cells.slice(i, i + 7));

    let mx = 0;
    let sum = 0;
    let active = 0;
    for (const d of days) {
      const v = activity[dayKey(d)] ?? 0;
      if (v > mx) mx = v;
      sum += v;
      if (v > 0) active++;
    }
    return { columns: cols, max: mx, total: sum, activeDays: active };
  }, [activity, weeks]);

  // Five steps. A linear scale would make one big day flatten everything else, so
  // the thresholds are fractions of the best day rather than absolute XP.
  function level(xp: number): number {
    if (xp <= 0) return 0;
    if (max <= 0) return 0;
    const r = xp / max;
    return r > 0.66 ? 4 : r > 0.4 ? 3 : r > 0.15 ? 2 : 1;
  }

  const FILL = [
    "var(--c-faint-2)",
    "color-mix(in srgb, var(--c-royal-500) 28%, transparent)",
    "color-mix(in srgb, var(--c-royal-500) 50%, transparent)",
    "color-mix(in srgb, var(--c-royal-500) 74%, transparent)",
    "var(--c-royal-500)",
  ];

  const CELL = 11;
  const GAP = 3;
  const w = columns.length * (CELL + GAP);
  const h = 7 * (CELL + GAP);

  if (!mounted) {
    return (
      <div>
        <div className="t-h2">Study activity</div>
        <div className="glass-sunken mt-4 rounded-lg" style={{ width: w, height: h, maxWidth: "100%" }} />
      </div>
    );
  }

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="t-h2">Study activity</div>
        <div className="tabular text-xs text-gray-500">
          {activeDays} active {activeDays === 1 ? "day" : "days"} · {total.toLocaleString()} XP
        </div>
      </div>

      {/* The grid is a fixed pixel width; on a phone it scrolls rather than
          stretching the card past the edge of the screen. */}
      <div className="mt-4 min-w-0 max-w-full overflow-x-auto">
        <svg width={w} height={h} role="img" aria-label={`Study activity over the last ${weeks} weeks`}>
          {columns.map((col, ci) =>
            col.map((d, ri) => {
              if (!d) return null;
              const key = dayKey(d);
              const xp = activity[key] ?? 0;
              return (
                <rect
                  key={key}
                  x={ci * (CELL + GAP)}
                  y={ri * (CELL + GAP)}
                  width={CELL}
                  height={CELL}
                  rx={2.5}
                  fill={FILL[level(xp)]}
                  onMouseEnter={() => setHover({ key, xp })}
                  onMouseLeave={() => setHover(null)}
                />
              );
            })
          )}
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-gray-500">
        <span className="tabular min-w-[13rem]">
          {hover
            ? `${new Date(hover.key).toLocaleDateString(undefined, { day: "numeric", month: "short" })} · ${
                hover.xp > 0 ? `${hover.xp} XP` : "nothing logged"
              }`
            : "Hover a square for that day."}
        </span>
        <span className="ml-auto inline-flex items-center gap-1.5">
          Less
          {FILL.map((f, i) => (
            <span key={i} className="inline-block h-2.5 w-2.5 rounded-[3px]" style={{ background: f }} />
          ))}
          More
        </span>
      </div>
    </div>
  );
}

/**
 * XP per day over a short window, as a filled line.
 *
 * Deliberately axis-free. At this size an axis costs more room than it returns —
 * the shape is the message, and the exact numbers live in the heatmap tooltip.
 */
export function Sparkline({
  activity,
  days = 30,
  height = 56,
}: {
  activity: Record<string, number>;
  days?: number;
  height?: number;
}) {
  const mounted = useMounted();
  const values = useMemo(() => lastNDays(days).map((d) => activity[dayKey(d)] ?? 0), [activity, days]);
  const max = Math.max(1, ...values);
  const w = 100;
  const step = w / Math.max(1, values.length - 1);

  const pts = values.map((v, i) => [i * step, height - (v / max) * (height - 6) - 3] as const);
  const line = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
  const area = `${line} L${w},${height} L0,${height} Z`;

  const best = Math.max(...values);
  const bestIdx = values.indexOf(best);

  if (!mounted) {
    return (
      <div>
        <span className="t-eyebrow">Last {days} days</span>
        <div className="glass-sunken mt-2 rounded-lg" style={{ height }} />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="t-eyebrow">Last {days} days</span>
        <span className="tabular text-xs text-gray-500">best {best} XP</span>
      </div>
      <svg
        viewBox={`0 0 ${w} ${height}`}
        preserveAspectRatio="none"
        className="mt-2 w-full"
        style={{ height }}
        role="img"
        aria-label={`XP per day over the last ${days} days`}
      >
        <defs>
          <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--c-royal-500)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--c-royal-500)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#spark-fill)" />
        <path
          d={line}
          fill="none"
          stroke="var(--c-royal-500)"
          strokeWidth={1.6}
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {best > 0 && (
          <circle cx={bestIdx * step} cy={pts[bestIdx][1]} r={2.2} fill="var(--c-royal-500)" vectorEffect="non-scaling-stroke" />
        )}
      </svg>
    </div>
  );
}
