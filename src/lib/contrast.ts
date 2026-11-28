/**
 * WCAG contrast maths.
 *
 * Used by the design studio so a student gets a real number back rather than an
 * opinion — "4.1:1, that fails for body text" teaches more than "hard to read".
 */

export function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Relative luminance, per WCAG 2.1. */
export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Contrast ratio between two hex colours, 1 (identical) to 21 (black on white). */
export function contrastRatio(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  const [hi, lo] = la > lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

export type ContrastVerdict = {
  ratio: number;
  /** Passes WCAG AA for body text (4.5:1). */
  bodyAA: boolean;
  /** Passes WCAG AA for large text — 24px+, or 19px+ bold (3:1). */
  largeAA: boolean;
  label: string;
};

export function judgeContrast(fg: string, bg: string): ContrastVerdict {
  const ratio = contrastRatio(fg, bg);
  const bodyAA = ratio >= 4.5;
  const largeAA = ratio >= 3;
  return {
    ratio,
    bodyAA,
    largeAA,
    label: bodyAA
      ? "Passes for any text size"
      : largeAA
        ? "Passes for large text only"
        : "Fails — too little contrast to read",
  };
}
