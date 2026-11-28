/**
 * The Setu app icon, drawn in code: a single bridge arch over two lines of water,
 * in marigold on deep river teal. Drawn rather than shipped as image files so every
 * size stays sharp. The design lives on a 100-unit grid and is scaled to each size.
 *
 * Variants:
 *   "full"      a square, edge to edge (iOS and Android round the corners themselves).
 *   "maskable"  the same, pulled into the central safe zone for Android launchers.
 *   "badge"     a small monochrome mark: white on transparent.
 */

export type IconVariant = "full" | "maskable" | "badge";

export const RIVER = "#0f2e2b";
export const MARIGOLD = "#f2a93b";
const WATER = "#5fd9c0";

/** The mark on a 100-unit grid: an arch with its deck, and water beneath. */
export function bridgeBody(arch: string, water: string): string {
  return (
    `<path d="M18 62 Q50 18 82 62" fill="none" stroke="${arch}" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M12 62 H88" stroke="${arch}" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M34 62 V48 M50 62 V40 M66 62 V48" stroke="${arch}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M20 75 Q27 71 34 75 T48 75 T62 75 T76 75" fill="none" stroke="${water}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M30 84 Q37 80 44 84 T58 84 T72 84" fill="none" stroke="${water}" stroke-width="4" stroke-linecap="round" stroke-opacity="0.7"/>`
  );
}

/**
 * The drawing goes in as an SVG image. Satori (behind next/og) does not run
 * components nested inside an inline <svg>, so the markup is built as a string.
 */
function SvgImage({ px, viewBox, body }: { px: number; viewBox: string; body: string }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="${viewBox}">${body}</svg>`;
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt="" width={px} height={px} src={`data:image/svg+xml;utf8,${encodeURIComponent(svg)}`} style={{ position: "absolute", left: 0, top: 0 }} />;
}

/** No custom font is needed: the icon has no text. Kept so the icon routes stay unchanged. */
export async function iconFonts(): Promise<undefined> {
  return undefined;
}

export function AppIconArt({ px, variant }: { px: number; variant: IconVariant }) {
  if (variant === "badge") {
    return (
      <div style={{ width: px, height: px, display: "flex", position: "relative" }}>
        <SvgImage px={px} viewBox="0 0 100 100" body={bridgeBody("#ffffff", "#ffffff")} />
      </div>
    );
  }
  // Maskable icons may be cropped to a circle of 40% radius: shrink into it.
  const k = variant === "maskable" ? 0.8 : 1;
  const span = 100 / k;
  const start = (100 - span) / 2;
  return (
    <div style={{ width: px, height: px, display: "flex", position: "relative", backgroundColor: RIVER }}>
      <SvgImage px={px} viewBox={`${start} ${start} ${span} ${span}`} body={bridgeBody(MARIGOLD, WATER)} />
    </div>
  );
}
