import { ImageResponse } from "next/og";
import { AppIconArt, iconFonts } from "@/lib/app-icon";

/**
 * The iPhone / iPad Home Screen icon (apple-touch-icon). Square and edge to edge:
 * iOS rounds the corners itself, and a pre-rounded icon gets a dark rim.
 */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(<AppIconArt px={180} variant="full" />, { ...size, fonts: await iconFonts() });
}
