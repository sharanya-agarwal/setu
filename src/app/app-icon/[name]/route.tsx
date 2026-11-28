import { ImageResponse } from "next/og";
import { AppIconArt, iconFonts, type IconVariant } from "@/lib/app-icon";

/**
 * Fixed-URL icons for the web app manifest and for notifications:
 *   /app-icon/192, /app-icon/512   the installed-app icon
 *   /app-icon/maskable             512px, glyph inside the safe zone
 *   /app-icon/badge                96px monochrome status-bar mark
 *
 * A route rather than app/icon.tsx because the manifest and the service worker
 * need stable paths, and the metadata-file convention appends a content hash.
 */

const ICONS: Record<string, { px: number; variant: IconVariant }> = {
  "192": { px: 192, variant: "full" },
  "512": { px: 512, variant: "full" },
  maskable: { px: 512, variant: "maskable" },
  badge: { px: 96, variant: "badge" },
};

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const icon = ICONS[name];
  if (!icon) return new Response("Not found", { status: 404 });
  return new ImageResponse(<AppIconArt px={icon.px} variant={icon.variant} />, {
    width: icon.px,
    height: icon.px,
    fonts: await iconFonts(),
    // Icons only change with a deploy; let browsers and the CDN keep them a day.
    headers: { "Cache-Control": "public, max-age=86400" },
  });
}
