"use client";

import React from "react";

/**
 * Shared surface. `tone` picks the level defined in globals.css (DESIGN.md v2 >
 * Surfaces):
 *   default  a Card: Card fill, strong hairline, 12px radius, no shadow
 *   raised   the same Card (v1 floated it; v2 has one shadow, for dialogs only)
 *   night    the Night feature panel: the single most important thing on a page.
 *            Everything inside re-themes for Night (white text, outline buttons).
 *            One per page, at most.
 *   sunken   a well nested inside a card
 *   flat     an edge with no fill
 * `hover` is for cards that are links: the border takes the action colour.
 */
export function GlassCard({
  children,
  className = "",
  hover = false,
  tone = "default",
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  tone?: "default" | "raised" | "night" | "sunken" | "flat";
}) {
  const base =
    tone === "night"
      ? "panel-night night"
      : tone === "raised"
        ? "glass-raised"
        : tone === "sunken"
          ? "glass-sunken"
          : tone === "flat"
            ? "glass-flat"
            : "glass";
  return <div className={`${base} ${hover && tone !== "night" ? "glass-hover" : ""} ${className}`}>{children}</div>;
}

/**
 * Standard page masthead: title, then one meta line of context (no eyebrow above
 * the title in v2), then an optional sentence, with actions on the right.
 *
 * `eyebrow` keeps its name for older call sites but now renders as the meta line
 * BELOW the title, where context belongs.
 */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
  className = "",
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={`mb-8 flex flex-wrap items-end justify-between gap-4 ${className}`}>
      <div className="min-w-0">
        <h1 className="t-h1">{title}</h1>
        {eyebrow && <div className="t-meta mt-1.5">{eyebrow}</div>}
        {subtitle && <p className="t-body mt-2 max-w-2xl">{subtitle}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

/** Section break inside a page: a title left, one optional action right, 40px above. */
export function Section({
  title,
  aside,
  children,
  className = "",
}: {
  title?: React.ReactNode;
  aside?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`mt-10 first:mt-0 ${className}`}>
      {(title || aside) && (
        <div className="mb-3 flex items-baseline justify-between gap-4">
          {title && <h2 className="t-h2">{title}</h2>}
          {aside && <div className="shrink-0 text-sm text-gray-400">{aside}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

/**
 * Rows (DESIGN.md v2 > Layout, row anatomy). Every collection is a list of rows
 * with hairline dividers, not a card per item:
 *   40px leading slot, 12px gap, title + meta, flexible space, trailing slot.
 * At narrow widths the trailing slot drops under the text, aligned to the text.
 */
export function RowList({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`row-list border-y border-[var(--hairline)] ${className}`}>{children}</div>;
}

export function Row({
  leading,
  title,
  meta,
  trailing,
  className = "",
}: {
  leading?: React.ReactNode;
  title: React.ReactNode;
  meta?: React.ReactNode;
  trailing?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-start gap-3 py-3 ${className}`}>
      {leading && <div className="flex w-10 shrink-0 justify-center pt-0.5">{leading}</div>}
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2">
        <div className="min-w-0 flex-1 basis-48">
          <div className="t-h3 truncate">{title}</div>
          {meta && <div className="t-meta mt-0.5">{meta}</div>}
        </div>
        {trailing && <div className="flex shrink-0 items-center gap-2">{trailing}</div>}
      </div>
    </div>
  );
}

/** A 32px icon tile for a row's leading slot. Neutral: colour is for meaning. */
export function IconTile({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`flex h-8 w-8 items-center justify-center rounded-[var(--radius-control)] bg-[var(--c-sunken)] text-gray-400 [&>svg]:h-4 [&>svg]:w-4 ${className}`}
    >
      {children}
    </span>
  );
}

/** SVG progress ring. value 0..100. */
export function ProgressRing({
  value,
  size = 64,
  stroke = 5,
  color = "var(--c-royal-500)",
  label,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  label?: React.ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--hairline-strong)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (pct / 100) * c}
          // Set as a style, not the stroke attribute, so a CSS variable resolves.
          style={{ stroke: color, transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <div className="tabular absolute inset-0 flex items-center justify-center text-[0.8125rem] font-semibold text-gray-200">
        {label ?? `${Math.round(pct)}%`}
      </div>
    </div>
  );
}

/**
 * Horizontal bar, value 0..1 (DESIGN.md v2 > Progress): a 6px faint track, a
 * solid Violet fill with square ends.
 */
export function Bar({
  value,
  color = "var(--c-royal-500)",
  className = "",
}: {
  value: number;
  color?: string;
  className?: string;
}) {
  return (
    <div className={`h-1.5 w-full overflow-hidden rounded-full bg-gray-800 ${className}`}>
      <div
        className="h-full"
        style={{ width: `${Math.min(100, Math.max(0, value * 100))}%`, background: color, transition: "width 0.5s ease" }}
      />
    </div>
  );
}

export function StatChip({ icon, children }: { icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="chip">
      {icon}
      {children}
    </span>
  );
}

export function SectionTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`t-h2 ${className}`}>{children}</h2>;
}

/** Small label above a number or a title. */
export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`t-eyebrow ${className}`}>{children}</div>;
}

/**
 * `icon` takes an icon ELEMENT, not a string — it used to be typed `string` and every
 * caller passed an emoji, which is exactly the look we're moving away from.
 */
export function EmptyState({ icon, title, body, action }: { icon?: React.ReactNode; title: string; body: string; action?: React.ReactNode }) {
  return (
    <div className="glass-flat flex flex-col items-center gap-3 px-8 py-14 text-center">
      {icon && <div className="text-gray-600 [&>svg]:h-8 [&>svg]:w-8">{icon}</div>}
      <div className="t-h2">{title}</div>
      <p className="max-w-md text-sm leading-relaxed text-gray-400">{body}</p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

/**
 * Mastery colour scale (spec: red = weak, amber = developing, green = mastered).
 * Theme tokens rather than hex, so it is also readable as TEXT on the light
 * theme (it is used for score numbers, not only bars and rings).
 */
export function masteryColor(value: number): string {
  if (value >= 75) return "var(--c-mint-300)";
  if (value >= 45) return "var(--c-gold-300)";
  return "var(--c-coral-300)";
}

export function masteryLabel(value: number): string {
  if (value >= 75) return "Mastered";
  if (value >= 45) return "Developing";
  return "Needs work";
}
