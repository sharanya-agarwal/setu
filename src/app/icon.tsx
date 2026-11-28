import { ImageResponse } from "next/og";
import { AppIconArt, iconFonts } from "@/lib/app-icon";

/** The favicon. Next serves it and adds the <link rel="icon"> on every page. */
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  return new ImageResponse(<AppIconArt px={32} variant="full" />, { ...size, fonts: await iconFonts() });
}
