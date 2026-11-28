/**
 * After a deploy, a tab that was already open still runs the old app and asks for
 * script files the new version no longer has. That fails as a "chunk load" error and
 * used to leave the student on an error screen until they refreshed by hand.
 * When the error is that, reload once (a sessionStorage guard stops a reload loop
 * if something else is wrong). Returns true when a reload was started.
 */
const STALE = /ChunkLoadError|Loading chunk [\w-]+ failed|Loading CSS chunk|dynamically imported module|Failed to fetch dynamically|Importing a module script failed/i;
const KEY = "setu.staleReloadAt";

export function reloadIfStaleVersion(error: unknown): boolean {
  if (typeof window === "undefined") return false;
  const text = error instanceof Error ? `${error.name} ${error.message}` : String(error ?? "");
  if (!STALE.test(text)) return false;
  try {
    const last = Number(sessionStorage.getItem(KEY) || 0);
    if (Date.now() - last < 60_000) return false;
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    /* storage blocked: still reload once */
  }
  window.location.reload();
  return true;
}
