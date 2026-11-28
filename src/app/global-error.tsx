"use client";

import { useEffect } from "react";
import { reloadIfStaleVersion } from "@/lib/stale-version";

/**
 * The root layout itself threw.
 *
 * This is the last line of defence: error.tsx sits inside the layout, so if the
 * layout is what failed, only this file runs. It has to render its own <html>
 * and <body>, and it cannot rely on ANYTHING the app provides — not the theme
 * provider, not i18n, not the design system, not even globals.css, because the
 * failure may be in whatever loads them.
 *
 * So everything here is inline and self-contained, English-only, with the light
 * and dark palettes hard-coded off prefers-color-scheme rather than the usual
 * data-theme attribute. It is deliberately plain: the one job is to say the app
 * broke, avoid leaking the error text, and give a way back.
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    if (reloadIfStaleVersion(error)) return;
    console.error("Setu root error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <style>{`
          .ge-root {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            background: #faf9f7;
            color: #16151a;
            font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
            -webkit-font-smoothing: antialiased;
          }
          .ge-card {
            max-width: 32rem;
            width: 100%;
            text-align: center;
            border: 1px solid rgba(0,0,0,0.08);
            border-radius: 1.25rem;
            padding: 3rem 2rem;
            background: #ffffff;
            box-shadow: 0 1px 2px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06);
          }
          .ge-title { font-size: 1.5rem; font-weight: 700; letter-spacing: -0.02em; margin: 0 0 0.75rem; }
          .ge-body { font-size: 0.9375rem; line-height: 1.65; color: #5d5c69; margin: 0 0 1.75rem; }
          .ge-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; }
          .ge-btn {
            font: inherit; font-size: 0.9375rem; font-weight: 600; cursor: pointer;
            padding: 0.75rem 1.5rem; border-radius: 0.75rem; border: 1px solid transparent;
            background: #7c3aed; color: #ffffff; text-decoration: none; display: inline-block;
          }
          .ge-btn-ghost { background: transparent; color: inherit; border-color: rgba(0,0,0,0.14); }
          .ge-ref { font-size: 0.8125rem; color: #9a99a5; margin: 1.75rem 0 0; font-variant-numeric: tabular-nums; }
          @media (prefers-color-scheme: dark) {
            .ge-root { background: #0a0a12; color: #f5f5f7; }
            .ge-card { background: #0f0f1a; border-color: rgba(255,255,255,0.1);
                       box-shadow: 0 1px 2px rgba(0,0,0,0.5), 0 12px 32px rgba(0,0,0,0.45); }
            .ge-body { color: #a0a0ad; }
            .ge-btn-ghost { border-color: rgba(255,255,255,0.18); }
            .ge-ref { color: #6b6a78; }
          }
        `}</style>
        <div className="ge-root">
          <div className="ge-card">
            <h1 className="ge-title">Setu didn&apos;t load</h1>
            <p className="ge-body">
              Something went wrong before the app could start. Your account and your progress are safe —
              this is a problem on our side. Reloading usually fixes it.
            </p>
            <div className="ge-actions">
              <button className="ge-btn" onClick={reset}>
                Reload Setu
              </button>
              <a className="ge-btn ge-btn-ghost" href="/">
                Go to the dashboard
              </a>
            </div>
            {error.digest && <p className="ge-ref">Reference: {error.digest}</p>}
          </div>
        </div>
      </body>
    </html>
  );
}
