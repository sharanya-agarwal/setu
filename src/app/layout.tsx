import type { Metadata } from "next";
import { Anek_Devanagari, Anek_Latin, Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { SetuProvider } from "@/lib/store";
import { TutorProvider } from "@/lib/tutor-context";
import { LanguageProvider } from "@/lib/i18n";
import Shell from "@/components/shell";
import { cookies } from "next/headers";
import { ThemeProvider } from "@/lib/theme";
import { THEME_INIT_SCRIPT, themeFromCookie } from "@/lib/theme-shared";
import { CapabilitiesProvider } from "@/lib/capabilities";
import { SITE_URL } from "@/lib/site";
import { ReadingComfortApplier } from "@/components/reading-comfort";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
// Inter carries no Devanagari glyphs — this backs the Hindi UI so it doesn't fall
// through to whatever system face happens to be installed.
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari" });
// Headings (DESIGN.md v2 > Type): Anek by Ek Type, Mumbai. Latin and Devanagari
// are one design, so Hindi and English headings match. Variable, with the width
// axis, so headings can use the semi-condensed cut (font-stretch 87.5%).
const anekLatin = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anek-latin", display: "swap" });
const anekDevanagari = Anek_Devanagari({ subsets: ["devanagari"], axes: ["wdth"], variable: "--font-anek-devanagari", display: "swap" });
/*
 * On iPhone/iPad it is the manifest's display: "standalone" (src/app/manifest.ts)
 * that makes a Home Screen install open as a web app. appleWebApp below only sets
 * the Home Screen title and status bar.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Setu: a bridge into the lesson",
  description:
    "सेतु (सेतु, bridge) is a prototype that helps a teacher bring lessons to children who speak a different language at home: teacher-checked word cards in two languages, lessons that keep working offline on a shared phone, and gentle reading support.",
  applicationName: "Setu",
  appleWebApp: { capable: true, title: "Setu", statusBarStyle: "default" },
};

/**
 * The root layout reads the theme cookie, so <html data-theme> is correct in the
 * server HTML itself.
 *
 * This replaced a localStorage + inline-script approach. localStorage cannot be read
 * on the server, so the server rendered no data-theme and a script stamped it in
 * before paint — the server HTML and the hydrated DOM genuinely differed, and React
 * threw an intermittent hydration error across every page. suppressHydrationWarning
 * hid the message without fixing the cause. A cookie arrives with the request, so
 * there is nothing to reconcile.
 *
 * The inline script now only covers a visitor who has never chosen: it matches the
 * OS preference and writes the cookie, so every later request is already correct.
 */
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const theme = themeFromCookie((await cookies()).toString()) ?? "light";

  return (
    <html
      lang="en"
      data-theme={theme}
      className={`${inter.variable} ${devanagari.variable} ${anekLatin.variable} ${anekDevanagari.variable}`}
    >
      <head>
        {/* First visit only: match the OS preference before paint and remember it. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="antialiased">
        {/* A reading thread across the top: pure CSS, scroll-driven, hidden under
            reduced motion. (v1's drifting aurora washes are gone: the page is flat.) */}
        <div className="scroll-thread" aria-hidden="true" />
        <ThemeProvider initial={theme}>
        <CapabilitiesProvider>
        <LanguageProvider>
          <SetuProvider>
            <ReadingComfortApplier />
            <TutorProvider>
              <Shell>{children}</Shell>
            </TutorProvider>
          </SetuProvider>
        </LanguageProvider>
        </CapabilitiesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
