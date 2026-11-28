"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { SPRING } from "@/lib/motion";

/**
 * Content that arrives as you scroll to it.
 *
 * Setu animated things on page LOAD, which meant everything below the fold had
 * already finished moving by the time you got there — the page was animated but
 * scrolling through it felt dead. This ties the arrival to the viewport instead,
 * which is the single thing that separates a site that feels alive from one that
 * merely rendered.
 *
 * Three deliberate choices:
 *
 * `once: true` — content animates the first time it appears and then stays put.
 * Re-animating on every scroll past is the classic overdone version of this
 * effect, and it makes a page you scroll up and down (which is what revising for
 * an exam looks like) genuinely annoying.
 *
 * `amount: 0.15` — fires when 15% of the element is showing rather than waiting
 * for the whole thing, so a tall card is never still fading in once you have
 * started reading it.
 *
 * `margin: "0px 0px -8% 0px"` — pulls the trigger line slightly up from the
 * bottom edge so items begin moving just before they would otherwise pop.
 *
 * Under prefers-reduced-motion the whole thing collapses to a plain render with
 * no transform and no opacity ramp — not a shorter animation, no animation.
 */

const RISE: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: SPRING.gentle },
};

/** Children arrive in sequence rather than as one block. */
const GROUP: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};

const VIEWPORT = { once: true, amount: 0.15, margin: "0px 0px -8% 0px" } as const;

export function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  /** Seconds. Use sparingly — the stagger in RevealGroup is usually what you want. */
  delay?: number;
  as?: "div" | "section" | "li";
}) {
  const still = useReducedMotion();
  const Tag = motion[as];

  if (still) return <Tag className={className}>{children}</Tag>;

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={RISE}
      transition={delay ? { ...SPRING.gentle, delay } : undefined}
    >
      {children}
    </Tag>
  );
}

/**
 * A container whose direct RevealItem children arrive one after another.
 * Put this on a grid or list; put RevealItem on each cell.
 */
export function RevealGroup({
  children,
  className = "",
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "ul";
}) {
  const still = useReducedMotion();
  const Tag = motion[as];

  if (still) return <Tag className={className}>{children}</Tag>;

  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={VIEWPORT} variants={GROUP}>
      {children}
    </Tag>
  );
}

/** One cell of a RevealGroup. Inherits the parent's stagger; has no viewport of its own. */
export function RevealItem({
  children,
  className = "",
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const still = useReducedMotion();
  const Tag = motion[as];

  if (still) return <Tag className={className}>{children}</Tag>;

  return (
    <Tag className={className} variants={RISE}>
      {children}
    </Tag>
  );
}
