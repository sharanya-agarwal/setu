"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A number that eases to its value instead of simply appearing.
 *
 * Worth doing because the numbers on a dashboard are the point of the page, and a
 * value that arrives draws the eye in a way a value that is simply there does not.
 * Worth doing carefully, because a count-up on every render — or one that restarts
 * whenever a parent re-renders — is an irritation rather than a flourish.
 *
 * Rules it follows:
 *  - By default renders the TRUE value first and animates only when the target
 *    genuinely changes, so there is no hydration mismatch and a reader with JS
 *    disabled, a screen reader or a screenshot never sees a number that is wrong.
 *  - Pass `from` to count up once on mount instead (the landing hero does). In that
 *    mode the moving digits are hidden from assistive tech and the final value is
 *    given to it as plain text alongside.
 *  - Never animates a change smaller than 3, where the count-up takes longer than
 *    just reading the number and a live figure ticking by one reads as jitter.
 *  - Honours prefers-reduced-motion by showing the final value immediately.
 */
export function CountUp({
  value,
  from,
  duration = 850,
  delay = 0,
  className = "",
  format,
}: {
  value: number;
  /** Count up from this on mount. Omit to show `value` immediately. */
  from?: number;
  duration?: number;
  /** Milliseconds to hold before a mount count-up starts, so it can sit inside a CSS entrance. */
  delay?: number;
  className?: string;
  /** e.g. (n) => n.toLocaleString() */
  format?: (n: number) => string;
}) {
  const [shown, setShown] = useState(from ?? value);
  const current = useRef(from ?? value);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const a = current.current;
    const b = value;
    if (reduced || Math.abs(b - a) < 3) {
      current.current = b;
      setShown(b);
      return;
    }

    const start = performance.now() + delay;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / duration));
      // Ease-out cubic: fast at first, settles gently, which reads as arriving
      // rather than ticking over like an odometer.
      const eased = 1 - Math.pow(1 - p, 3);
      const n = Math.round(a + (b - a) * eased);
      // Written every frame so an interrupted count resumes from what is on screen.
      current.current = n;
      setShown(n);
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    // requestAnimationFrame never fires in a page that is not painting — a
    // background tab, a link-preview bot, a crawler taking a snapshot — and the
    // number would sit at its starting value forever: "0 practice questions".
    // A plain timer is not paused that way, so it guarantees the true value
    // lands even when no frame ever does.
    const settle = setTimeout(() => {
      if (raf.current) cancelAnimationFrame(raf.current);
      current.current = b;
      setShown(b);
    }, delay + duration + 150);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      clearTimeout(settle);
    };
    // `delay` only shapes the first count; changing it later must not restart one.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  const text = (n: number) => (format ? format(n) : String(n));

  if (from !== undefined) {
    return (
      <span className={`tabular ${className}`}>
        <span aria-hidden="true">{text(shown)}</span>
        <span className="sr-only">{text(value)}</span>
      </span>
    );
  }
  return <span className={`tabular ${className}`}>{text(shown)}</span>;
}
