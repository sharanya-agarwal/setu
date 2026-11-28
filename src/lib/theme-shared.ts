/**
 * Theme values and pure helpers, usable from BOTH the server and the client.
 *
 * Deliberately not marked "use client". The root layout is a Server Component and
 * has to read the theme cookie to render <html data-theme> correctly; anything
 * exported from a "use client" module cannot be called there — Next throws
 * "Attempted to call themeFromCookie() from the server but themeFromCookie is on
 * the client". So the pure parts live here and the React provider imports them.
 */

export type Theme = "light" | "dark";

export const THEME_COOKIE = "setu-theme";

/** Pull the theme out of a raw cookie string. Returns null when unset or unknown. */
export function themeFromCookie(cookie: string | undefined | null): Theme | null {
  if (!cookie) return null;
  const m = new RegExp(`(?:^|;\\s*)${THEME_COOKIE}=(light|dark)`).exec(cookie);
  return m ? (m[1] as Theme) : null;
}

/**
 * First visit only: match the OS preference before paint and remember it.
 *
 * It bails immediately if the server already rendered data-theme, which is every
 * request after the first, so the normal path does no work at all.
 */
export const THEME_INIT_SCRIPT = `(function(){try{if(document.documentElement.getAttribute("data-theme"))return;var d=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;var t=d?"dark":"light";document.documentElement.setAttribute("data-theme",t);document.cookie="${THEME_COOKIE}="+t+";path=/;max-age=31536000;samesite=lax";}catch(e){}})();`;
