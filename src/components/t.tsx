"use client";

import { useT } from "@/lib/i18n";

/**
 * One translated string inside a server-rendered page. The server HTML (what search
 * engines and link previews read) is the English text; a student reading in Hindi sees
 * the Hindi once the page loads. `vars` fills "{name}" placeholders.
 */
export function T({ k, f, vars }: { k: string; f: string; vars?: Record<string, string | number> }) {
  let s = useT()(k, f);
  for (const [name, v] of Object.entries(vars ?? {})) s = s.replaceAll(`{${name}}`, String(v));
  return <>{s}</>;
}
