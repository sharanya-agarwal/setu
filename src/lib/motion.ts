import type { Transition, Variants } from "framer-motion";

/**
 * How Setu moves.
 *
 * Motion was ad-hoc: twenty different `initial={{ opacity: 0, y: 12 }}` next to
 * eleven at y:10 and eight at y:8, each with its own duration. Nobody notices any
 * single one, and collectively they are why the app felt assembled — real products
 * move the same way everywhere.
 *
 * Springs rather than durations. A duration says "take 300ms whatever you are"; a
 * spring says "arrive like an object with mass", which is what makes an interface
 * feel physical instead of animated.
 */

export const SPRING: Record<"snappy" | "gentle" | "soft", Transition> = {
  /** UI that must feel instant: menus, palettes, toggles. */
  snappy: { type: "spring", stiffness: 520, damping: 34, mass: 0.7 },
  /** The default for content arriving on a page. */
  gentle: { type: "spring", stiffness: 300, damping: 30, mass: 0.9 },
  /** Large surfaces that would look frantic if they snapped. */
  soft: { type: "spring", stiffness: 190, damping: 26, mass: 1 },
};

/**
 * Content arriving. Rise is small on purpose — 8px reads as "settling into place",
 * while the 20px+ some pages used reads as "flying in", which gets tiring on a
 * screen a student opens ten times a day.
 */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: SPRING.gentle },
};

/**
 * Stagger a list so items arrive in sequence rather than all at once.
 * `staggerChildren` is deliberately short — long stagger looks like a slideshow.
 */
export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.02 } },
};

/** A modal/sheet: scales from just under full size so it grows toward the reader. */
export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.97, y: -8 },
  show: { opacity: 1, scale: 1, y: 0, transition: SPRING.snappy },
  exit: { opacity: 0, scale: 0.98, y: -6, transition: { duration: 0.12 } },
};

/**
 * Respect the OS setting. Everything above animates position and opacity, which is
 * exactly what triggers motion sickness, so reduced-motion gets a plain fade.
 */
export const REDUCED: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.15 } },
};
