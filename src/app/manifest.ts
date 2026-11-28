import type { MetadataRoute } from "next";

/** The web app manifest, served at /manifest.webmanifest (installable on a phone's Home Screen). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Setu",
    short_name: "Setu",
    description: "A bridge into the lesson: teacher-checked words in two languages, offline lessons on a shared phone, and gentle reading support.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#f7f6f2",
    theme_color: "#0f2e2b",
    icons: [
      { src: "/app-icon/192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/app-icon/512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/app-icon/maskable", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
