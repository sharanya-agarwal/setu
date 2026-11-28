"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { THEME_COOKIE, type Theme } from "@/lib/theme-shared";

/**
 * Light or dark, chosen by the student and remembered on this device.
 *
 * The whole scheme lives in CSS custom properties in globals.css, and Tailwind's own
 * colour names are re-pointed at those properties — so switching themes is one
 * attribute on <html>, not a re-render of anything.
 *
 * STORED IN A COOKIE, NOT localStorage, and that is the important part. localStorage
 * cannot be read on the server, so the server had to render <html> with no data-theme
 * and an inline script stamped it in before paint — meaning the server HTML and the
 * hydrated DOM genuinely differed, which React reported as a hydration error.
 * A cookie is sent with the request, so the server renders the right attribute first
 * time: no flash, no mismatch, and nothing to suppress.
 *
 * The values and the cookie parser live in theme-shared.ts because a Server
 * Component cannot import from a "use client" module.
 */

export type { Theme };
export { THEME_COOKIE, THEME_INIT_SCRIPT, themeFromCookie } from "@/lib/theme-shared";

const Ctx = createContext<{ theme: Theme; setTheme: (t: Theme) => void; toggle: () => void }>({
  theme: "light",
  setTheme: () => {},
  toggle: () => {},
});

export function ThemeProvider({ initial, children }: { initial: Theme; children: React.ReactNode }) {
  // Seeded from what the server already rendered, so the first client render agrees
  // with the HTML by construction rather than by luck.
  const [theme, setThemeState] = useState<Theme>(initial);

  // Covers the first-ever visit, where the server had no cookie and the inline
  // script picked from the OS.
  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "dark" || current === "light") setThemeState(current);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    // A year, path=/ so every route sees it, lax so it survives normal navigation.
    document.cookie = `${THEME_COOKIE}=${next};path=/;max-age=31536000;samesite=lax`;
  }, []);

  const toggle = useCallback(() => setTheme(theme === "dark" ? "light" : "dark"), [theme, setTheme]);

  return <Ctx.Provider value={{ theme, setTheme, toggle }}>{children}</Ctx.Provider>;
}

export function useTheme() {
  return useContext(Ctx);
}
