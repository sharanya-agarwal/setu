/** Human-readable feature areas, derived from the route. Used for usage statistics. */

export const FEATURE_LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  lessons: "Lessons",
  subjects: "Subjects",
  revision: "Revision",
  library: "Library",
  readers: "Reading shelf",
  tutor: "AI tutor",
  mistakes: "Mistake notebook",
  resources: "Resources",
  parent: "Parent page",
  teacher: "Teacher page",
  settings: "Settings",
  other: "Other",
};

/** Map a pathname to a stable feature key. */
export function featureFromPath(pathname: string): string {
  const p = (pathname || "/").toLowerCase();
  if (p === "/" || p.startsWith("/dashboard")) return "dashboard";
  if (p.startsWith("/learn")) return "lessons";
  if (p.startsWith("/subjects") || p.startsWith("/journey")) return "subjects";
  if (p.startsWith("/revision")) return "revision";
  if (p.startsWith("/library/readers")) return "readers";
  if (p.startsWith("/library")) return "library";
  if (p.startsWith("/mistakes")) return "mistakes";
  if (p.startsWith("/resources")) return "resources";
  if (p.startsWith("/parent")) return "parent";
  if (p.startsWith("/teacher")) return "teacher";
  if (p.startsWith("/settings")) return "settings";
  return "other";
}

export function featureLabel(key: string): string {
  return FEATURE_LABELS[key] ?? key;
}
