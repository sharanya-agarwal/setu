/**
 * Verify lesson media against the real world (validate-checks.mjs is offline and
 * only checks that the fields are complete; this script checks they are TRUE).
 *
 *   - Every video: asks YouTube's oEmbed endpoint
 *       https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<id>&format=json
 *     and requires its title and author_name to match the step's `title` and
 *     `channel` exactly. A video id that does not resolve, or resolves to a
 *     different video, fails — this is what stops an invented id from shipping.
 *     It also reads the video's length from the watch page and compares it with
 *     `duration` (a mismatch is reported; a missing length is not an error).
 *   - Every Commons image credit: asks the Commons API for the file's licence and
 *     author and requires the licence to be a free one (CC0 / public domain /
 *     CC BY / CC BY-SA) matching `credit.licence`, and the author to match.
 *
 * Lessons are one file each: src/content/checks/<subjectId>/<lessonId>.json.
 *
 * Nothing is downloaded or saved except, with --write, the `verified` stamp on
 * videos that matched (and `duration` where it was missing) — written back into
 * that lesson's own file only, keeping its line endings.
 *
 * Usage:  node scripts/verify-lesson-media.mjs                      (check every lesson, read-only)
 *         node scripts/verify-lesson-media.mjs --write              (also stamp verified videos)
 *         node scripts/verify-lesson-media.mjs --only a,b --write   (just lessons a and b)
 *   (`npm run verify:media -- <flags>` is the same; from PowerShell call node
 *   directly, because the npm shim there can swallow the `--`.)
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const CHECKS_DIR = join(root, "src/content/checks");
const WRITE = process.argv.includes("--write");
const UA = { "User-Agent": "SetuLessonMediaCheck/1.0 (local prototype script)", "Accept-Language": "en" };
const LICENCE_OK = /^(CC0( 1\.0)?|Public domain|CC BY(-SA)? [1-4]\.0)$/i;

let problems = 0;
let checked = 0;
const fail = (where, m) => {
  problems++;
  console.log(`FAIL  ${where}: ${m}`);
};
const ok = (where, m) => console.log(`ok    ${where}: ${m}`);
const today = new Date().toISOString().slice(0, 10);
// Commons text arrives HTML-escaped, sometimes twice ("&amp;amp;"), so decode until it settles.
const NAMED_ENTITIES = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " " };
function decodeEntities(s) {
  let out = String(s ?? "");
  for (let i = 0; i < 4; i++) {
    const next = out.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (m, e) => {
      if (e[0] === "#") {
        const code = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : m;
      }
      return NAMED_ENTITIES[e.toLowerCase()] ?? m;
    });
    if (next === out) break;
    out = next;
  }
  return out;
}
const stripHtml = (s) => decodeEntities(String(s ?? "").replace(/<[^>]*>/g, "")).replace(/\s+/g, " ").trim();
const normLicence = (s) => stripHtml(s).replace(/^cc-by/i, "CC BY").replace(/\s+/g, " ").trim().toLowerCase();

async function json(url) {
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

async function verifyVideo(where, step) {
  const v = step.video;
  checked++;
  let meta;
  try {
    meta = await json(`https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${v.id}`)}&format=json`);
  } catch (e) {
    return fail(where, `oEmbed lookup for ${v.id} failed (${e.message}) — the id does not resolve to a public, embeddable video`);
  }
  let good = true;
  if (meta.title !== v.title) {
    good = false;
    fail(where, `title mismatch: oEmbed says ${JSON.stringify(meta.title)}, step says ${JSON.stringify(v.title)}`);
  }
  if (meta.author_name !== v.channel) {
    good = false;
    fail(where, `channel mismatch: oEmbed says ${JSON.stringify(meta.author_name)}, step says ${JSON.stringify(v.channel)}`);
  }
  try {
    const html = await (await fetch(`https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}`, { headers: UA })).text();
    const m = html.match(/"lengthSeconds":"(\d+)"/);
    if (m) {
      const len = Number(m[1]);
      if (v.duration === undefined && WRITE && good) v.duration = len;
      else if (v.duration !== len) {
        good = false;
        fail(where, `duration is ${v.duration}s but the video is ${len}s long`);
      }
    } else {
      console.log(`note  ${where}: could not read the video length from the watch page (not an error)`);
    }
  } catch {
    console.log(`note  ${where}: could not fetch the watch page for the length (not an error)`);
  }
  if (!good) return;
  ok(where, `${v.id} is "${meta.title}" by ${meta.author_name}`);
  // The stamp records WHAT was checked, so validate-checks.mjs can refuse it the moment
  // the id, title or channel is edited (or the step is copied onto another video).
  if (WRITE) step.video.verified = { at: today, method: "oembed", id: v.id, title: v.title, channel: v.channel };
  return true;
}

async function verifyCredit(where, image) {
  const c = image?.credit;
  if (!c || image.kind === "setu-diagram") return;
  checked++;
  let page;
  try {
    const q = await json(
      `https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=extmetadata&format=json&titles=${encodeURIComponent(c.title)}`
    );
    page = Object.values(q?.query?.pages ?? {})[0];
  } catch (e) {
    return fail(where, `Commons lookup for ${c.title} failed (${e.message})`);
  }
  const meta = page?.imageinfo?.[0]?.extmetadata;
  if (!meta) return fail(where, `${c.title} was not found on Wikimedia Commons`);
  const licence = stripHtml(meta.LicenseShortName?.value);
  const artist = stripHtml(meta.Artist?.value);
  if (!LICENCE_OK.test(licence)) fail(where, `Commons licence is "${licence}" — not an allowed free licence`);
  else if (normLicence(licence) !== normLicence(c.licence)) fail(where, `licence mismatch: Commons says "${licence}", credit says "${c.licence}"`);
  else if (artist && !artist.toLowerCase().includes(c.author.toLowerCase()) && !c.author.toLowerCase().includes(artist.toLowerCase())) {
    fail(where, `author mismatch: Commons says "${artist}", credit says "${c.author}"`);
  } else ok(where, `${c.title}: ${licence}, ${artist || "author not stated"}`);
}

/**
 * `--only id1,id2` (or `--only id1 id2`, or `--only=id1,id2`; an id may also be
 * subject/lesson): check, and with --write stamp, only those lessons' files.
 * Same parsing as validate-checks.mjs.
 */
function parseOnly(argv) {
  const ids = [];
  let on = false;
  let seen = false;
  for (const a of argv) {
    if (a.startsWith("--only=")) {
      seen = true;
      ids.push(...a.slice(7).split(","));
      on = false;
    } else if (a === "--only") {
      seen = on = true;
    } else if (a.startsWith("--")) {
      on = false;
    } else if (on) {
      ids.push(...a.split(","));
    }
  }
  if (!seen) return null;
  const set = new Set(ids.map((s) => s.trim()).filter(Boolean));
  if (!set.size) {
    console.log("--only needs lesson ids, e.g. --only understanding-ratios,ratio-tables");
    process.exit(2);
  }
  return set;
}
const ONLY = parseOnly(process.argv.slice(2));
const isSelected = (subjectId, lessonId) => !ONLY || ONLY.has(lessonId) || ONLY.has(`${subjectId}/${lessonId}`);

/** One file per lesson: src/content/checks/<subjectId>/<lessonId>.json. */
const lessonFiles = [];
for (const subjectId of readdirSync(CHECKS_DIR).sort()) {
  const dir = join(CHECKS_DIR, subjectId);
  if (!statSync(dir).isDirectory()) continue;
  for (const f of readdirSync(dir).sort()) {
    if (!f.endsWith(".json")) continue;
    const lessonId = f.slice(0, -".json".length);
    if (isSelected(subjectId, lessonId)) lessonFiles.push({ subjectId, lessonId, path: join(dir, f) });
  }
}
if (ONLY) {
  for (const id of ONLY) {
    if (!lessonFiles.some((l) => l.lessonId === id || `${l.subjectId}/${l.lessonId}` === id)) {
      fail(id, `--only: there is no lesson file src/content/checks/<subjectId>/${id.split("/").pop()}.json`);
    }
  }
}

for (const { subjectId, lessonId, path } of lessonFiles) {
  let raw;
  let entry;
  try {
    raw = readFileSync(path, "utf8").replace(/^\uFEFF/, "");
    entry = JSON.parse(raw);
  } catch (e) {
    fail(`${subjectId}/${lessonId}`, `could not read the lesson file (${e.message}) — run npm run validate:checks`);
    continue;
  }
  let stamped = false;
  for (const [i, step] of (entry?.steps ?? []).entries()) {
    const where = `${subjectId}/${lessonId} step ${i}`;
    if (step.kind === "video" && step.video) {
      if (await verifyVideo(where, step)) stamped = WRITE || stamped;
    }
    if (step.kind === "image") await verifyCredit(where, step.image);
    if (step.kind === "widget" && step.widget?.type === "label-diagram") await verifyCredit(where, step.widget.image);
  }
  // Rewrites only THIS lesson's file, keeping its line endings, so parallel authors
  // never touch each other's lessons.
  if (WRITE && stamped) {
    const eol = raw.includes("\r\n") ? "\r\n" : "\n";
    writeFileSync(path, (JSON.stringify(entry, null, 2) + "\n").replace(/\n/g, eol));
  }
}

console.log(`\n${lessonFiles.length} lesson file(s), ${checked} media item(s) checked online: ${problems} problem(s).${WRITE ? " Verified videos stamped." : ""}`);
process.exit(problems ? 1 : 0);

