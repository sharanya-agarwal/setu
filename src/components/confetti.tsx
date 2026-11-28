"use client";

import { useMemo } from "react";

/**
 * Lightweight, dependency-free confetti burst. Renders a fixed full-screen overlay
 * of falling coloured pieces via a CSS keyframe. Mount it to fire; unmount to stop.
 */
export default function Confetti({ count = 90 }: { count?: number }) {
  const pieces = useMemo(() => {
    const colors = ["#7c3aed", "#3b82f6", "#34d399", "#fbbf24", "#ec4899", "#22d3ee"];
    return Array.from({ length: count }, (_, i) => ({
      i,
      left: Math.random() * 100,
      delay: Math.random() * 0.4,
      duration: 1.8 + Math.random() * 1.6,
      rotate: Math.random() * 360,
      color: colors[i % colors.length],
      w: 6 + Math.random() * 8,
    }));
  }, [count]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden>
      {pieces.map((p) => (
        <span
          key={p.i}
          style={{
            position: "absolute",
            top: "-6%",
            left: `${p.left}%`,
            width: p.w,
            height: p.w * 0.5,
            background: p.color,
            borderRadius: 2,
            transform: `rotate(${p.rotate}deg)`,
            animation: `setu-confetti ${p.duration}s ${p.delay}s ease-in forwards`,
          }}
        />
      ))}

    </div>
  );
}
