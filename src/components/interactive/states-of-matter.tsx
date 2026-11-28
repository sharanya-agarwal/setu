"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useT } from "@/lib/i18n";
import { Slider } from "./slider";

/**
 * States of matter: heat the particles and watch a solid melt and boil.
 * With reduced motion on, the particles are drawn still (a lattice, a settled
 * liquid, a spread-out gas) and redrawn only when the temperature changes.
 */
export function StatesOfMatter({
  temperature = 15,
  onChange,
}: {
  temperature?: number;
  /** Reports the temperature and state (a lesson challenge follows them). Pass a stable function. */
  onChange?: (v: { temperature: number; phase: "solid" | "liquid" | "gas" }) => void;
}) {
  const t = useT();
  const reduce = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [temp, setTemp] = useState(Math.max(0, Math.min(100, temperature)));
  const tempRef = useRef(temp);
  tempRef.current = temp;
  const phase = temp < 33 ? "solid" : temp < 66 ? "liquid" : "gas";
  useEffect(() => {
    onChange?.({ temperature: temp, phase });
  }, [temp, phase, onChange]);
  const phaseLabel =
    phase === "solid" ? t("widget.solid", "Solid") : phase === "liquid" ? t("widget.liquid", "Liquid") : t("widget.gas", "Gas");

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const W = canvas.clientWidth || 320;
    const H = 240;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cols = 9;
    const rows = 4;
    // A fixed pseudo-random spread, so the still (reduced-motion) frames never jump.
    const seeded = (i: number) => {
      const x = Math.sin(i * 12.9898) * 43758.5453;
      return x - Math.floor(x);
    };
    const parts = Array.from({ length: cols * rows }).map((_, i) => {
      const gx = 40 + (i % cols) * ((W - 80) / (cols - 1));
      const gy = 60 + Math.floor(i / cols) * 40;
      return { hx: gx, hy: gy, x: gx, y: gy, vx: 0, vy: 0, i };
    });

    const dot = (x: number, y: number, energy: number) => {
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fillStyle = `hsl(${210 - energy * 190}, 80%, 58%)`;
      ctx.fill();
    };

    if (reduce) {
      const T = tempRef.current;
      const energy = T / 100;
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        if (T < 33) dot(p.hx, p.hy, energy);
        else if (T < 66) dot(20 + seeded(p.i) * (W - 40), H / 2 + seeded(p.i + 99) * (H / 2 - 20), energy);
        else dot(20 + seeded(p.i) * (W - 40), 20 + seeded(p.i + 99) * (H - 40), energy);
      }
      return;
    }

    let raf = 0;
    const tick = () => {
      const T = tempRef.current;
      ctx.clearRect(0, 0, W, H);
      const energy = T / 100;
      for (const p of parts) {
        if (T < 33) {
          p.x = p.hx + Math.sin(p.hy + performance.now() / 200) * energy * 6;
          p.y = p.hy + Math.cos(p.hx + performance.now() / 220) * energy * 6;
        } else {
          const speed = 0.3 + energy * 2.4;
          p.vx += (Math.random() - 0.5) * speed;
          p.vy += (Math.random() - 0.5) * speed;
          const damp = T < 66 ? 0.9 : 0.98;
          p.vx *= damp;
          p.vy *= damp;
          p.x += p.vx;
          p.y += p.vy;
          if (T < 66) p.vy += 0.15;
          const pad = 12;
          if (p.x < pad) { p.x = pad; p.vx = Math.abs(p.vx); }
          if (p.x > W - pad) { p.x = W - pad; p.vx = -Math.abs(p.vx); }
          if (p.y < pad) { p.y = pad; p.vy = Math.abs(p.vy); }
          if (p.y > H - pad) { p.y = H - pad; p.vy = -Math.abs(p.vy); }
        }
        dot(p.x, p.y, energy);
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
    // The animated loop reads the temperature through a ref; the still frame redraws on change.
  }, [reduce, reduce ? temp : 0]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="text-base text-gray-300">
          {t("widget.temperature", "Temperature")}: <span className="font-semibold text-white">{temp}°</span>
        </div>
        <span
          aria-live="polite"
          className={`rounded-full px-3 py-1 text-sm font-semibold ${
            phase === "solid" ? "bg-electric-500/20 text-electric-400" : phase === "liquid" ? "bg-royal-500/20 text-royal-300" : "bg-coral-400/20 text-coral-300"
          }`}
        >
          {phaseLabel}
        </span>
      </div>
      <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
        <canvas ref={canvasRef} role="img" aria-label={phaseLabel} style={{ width: "100%", height: 240, display: "block" }} />
      </div>
      <Slider label={t("widget.heat", "Heat it up or cool it down")} min={0} max={100} value={temp} onChange={setTemp} valueText={`${temp}°, ${phaseLabel}`} />
    </div>
  );
}
