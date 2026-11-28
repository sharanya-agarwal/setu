import type { LessonChecks } from "@/components/lesson-player/types";
import type { SubjectId } from "@/lib/types";
import manifest from "./manifest.json";

/**
 * Interactive-lesson checks, ONE FILE PER LESSON, loaded on demand:
 *
 *   src/content/checks/<subjectId>/<lessonId>.json   (one LessonChecks object)
 *
 * The step data is the heavy part (read cards, checks, media credits), so it is
 * never bundled. The import below is a template-string dynamic import, which
 * webpack turns into a lazy "context": every file matching ./<dir>/<file>.json
 * in this folder becomes its OWN chunk, and only a small id -> chunk map sits
 * next to this module. Nothing lands in the landing page or the global bundle,
 * and a student downloads exactly the one lesson they opened. (manifest.json
 * and this file sit at the top level, so the ./x/y.json pattern never matches
 * them.) One file per lesson also lets many authors work in parallel without
 * ever touching the same file.
 *
 * The tiny manifest IS bundled, on purpose. It lets the lesson page know
 * synchronously whether a lesson has been converted, so an unconverted lesson
 * renders the classic page immediately instead of waiting on a chunk that will
 * only say "nothing here". It is also the allow-list for the import: only a
 * listed lesson is ever requested. scripts/validate-checks.mjs fails if the
 * manifest and the lesson files disagree (and `--write` regenerates it).
 */

const CONVERTED = manifest as Partial<Record<SubjectId, string[]>>;

/** Ids are lower-case words joined by hyphens: nothing else may reach the import path. */
const SAFE_ID = /^[a-z0-9-]+$/;

export function hasChecks(subjectId: string | undefined, lessonId: string | undefined): boolean {
  if (!subjectId || !lessonId) return false;
  return !!CONVERTED[subjectId as SubjectId]?.includes(lessonId);
}

const cache = new Map<string, LessonChecks>();
const inflight = new Map<string, Promise<LessonChecks | null>>();
const keyOf = (subjectId: string, lessonId: string) => `${subjectId}/${lessonId}`;

export function cachedChecks(subjectId: string, lessonId: string): LessonChecks | null {
  return cache.get(keyOf(subjectId, lessonId)) ?? null;
}

export async function loadChecks(subjectId: string, lessonId: string): Promise<LessonChecks | null> {
  if (!SAFE_ID.test(subjectId) || !SAFE_ID.test(lessonId) || !hasChecks(subjectId, lessonId)) return null;
  const key = keyOf(subjectId, lessonId);
  const hit = cache.get(key);
  if (hit) return hit;

  // Two components mounting the same lesson at once must not fetch twice.
  const pending = inflight.get(key);
  if (pending) return pending;

  const p = import(`./${subjectId}/${lessonId}.json`)
    .then((m: { default?: unknown }) => {
      const data = (m.default ?? m) as LessonChecks;
      inflight.delete(key);
      if (!data || !Array.isArray(data.steps)) return null;
      cache.set(key, data);
      return data;
    })
    .catch(() => {
      // A broken or missing chunk must never take the lesson down: the classic
      // page still works. Not cached, so a later visit tries again.
      inflight.delete(key);
      return null;
    });
  inflight.set(key, p);
  return p;
}
