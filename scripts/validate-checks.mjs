/**
 * Validate the interactive-lesson checks: ONE FILE PER LESSON,
 *   src/content/checks/<subjectId>/<lessonId>.json  (that lesson's LessonChecks object).
 *
 * A check that is wrong teaches the wrong thing, silently, to every student who
 * meets it — so every file is checked mechanically before it ships:
 *
 *   - the tree is well-formed: every folder is a real subject id, every file in
 *     it is <lessonId>.json (ids [a-z0-9-]; index.ts refuses anything else), no
 *     old one-file-per-subject <subject>.json is left, and index.ts still has the
 *     per-lesson loader
 *   - every lesson id exists in that subject (ids are never renamed, so a miss
 *     means a typo or a stale file)
 *   - every sectionIndex points at a real section
 *   - every read card's text (and every worked-example step's revealed text) is
 *     IN the section body, whitespace-normalised — read cards are slices of the
 *     lesson, never new facts
 *   - COVERAGE: a section's read cards plus its step reveals, in order, add up to
 *     the WHOLE section body. The player replaces the full text, so a dropped
 *     sentence, a reordered slice or a card cut mid-word would silently vanish
 *     from the lesson for every student on a converted lesson.
 *   - read parts run 0, 1, 2… per section in order
 *   - no check comes before the first read card for its section (answerable from
 *     the cards before it) — EXCEPT a predict, which exists to be guessed before
 *     the explanation; it must be followed straight away by that section's read card
 *   - mcq/predict/step answers are valid indices; mcq has 3-4 options;
 *     perOptionFeedback (mcq, step) is parallel to the options
 *   - gap answers are lower-case; order has at least 3 items
 *   - every check has an `explain`; no duplicate steps; no emoji
 *   - a read card's figure is well-formed
 *   - manifest.json lists exactly the lesson files (`--write` regenerates it from
 *     the tree)
 *
 * FORMAT 2 (trick / image / video / widget cards; lesson-player/types.ts has the rules):
 *   - a lesson that uses any of them declares `format: 2`
 *   - trick: a style, a short body, and it comes after its section's first read card
 *   - image: alt + caption; a Commons photo/diagram has a complete credit (title,
 *     author, an allowed free licence, the commons.wikimedia.org FILE page) and a
 *     local copy under public/lesson-media/<lessonId>/ that exists, is <= 200 KB and
 *     <= 1000px wide, with width/height matching the file; an Setu diagram is
 *     inline SVG (or a .svg file) that passes a strict element/attribute allow-list
 *     and has no credit
 *   - video: YouTube id, title, channel on the reputable-education list, duration,
 *     a sane clip, and `verified` (written by scripts/verify-lesson-media.mjs after
 *     the oEmbed title and channel matched)
 *   - widget: props valid for its type; a question only on explore widgets, an
 *     explain on task widgets (number-line, sort-groups, label-diagram); both are
 *     checks, so they come after a read card of their section
 *   - widget challenge (explore widgets only): scenario, explain, 2-3 hints (the
 *     first never the answer), a target the widget can reach (in range, on the
 *     slider's step grid, only that widget's fields), and an ask. A typed-number
 *     ask names what it `reads` off the widget, and the answer is RECOMPUTED at the
 *     target (slider-compare per × x + plus, ratio-bar boxes and shares,
 *     fraction-bars decimal / percent) — a mismatch is an error. states-of-matter
 *     and design-cycle challenges are multiple choice. Optional `hi` is display
 *     only; a hints / options list of the wrong length warns (English is shown)
 *   - a check that talks about "the video" / "the picture" has one before it
 *   - files under public/lesson-media/ that nothing uses are reported
 *
 * Warnings (quality, not correctness — see the authoring rules at the top of
 * src/components/lesson-player/types.ts):
 *   - a gap whose answer is printed in the read card right before it (copy-back recall)
 *   - every choice check in a lesson has the same answer index
 *   - the lesson is in the Hindi pack but a read card splits a paragraph and has
 *     no `hi` (Hindi readers would see that card in English)
 *   - an explore widget has no challenge (a real-world problem solved with it)
 *
 * Saved progress is keyed by a hash of each step's content (lesson-player/text.ts
 * stepKey), so editing steps needs no version bump; `version` is informational.
 *
 * It reads the REAL exported SUBJECTS (compiled with the TypeScript already in
 * devDependencies, the same way scripts/content-counts.mjs does) so the lesson
 * text it compares against is exactly what the app serves.
 *
 * Usage:  node scripts/validate-checks.mjs                  (check every lesson)
 *         node scripts/validate-checks.mjs --write          (also regenerate manifest.json)
 *         node scripts/validate-checks.mjs --only a,b       (just lessons a and b)
 *   (`npm run validate:checks -- <flags>` is the same; from PowerShell call node
 *   directly, because the npm shim there can swallow the `--`.)
 *
 * --only validates just the named lessons (ids, or subject/lesson) and their
 * public/lesson-media/<lessonId>/ folders; other lesson files are not even read.
 * The manifest is still compared with the whole tree (a directory listing, so it
 * stays fast), but a mismatch, and any tree problem outside the selection, is
 * only a warning: other authors may be mid-write. Without --only both are errors.
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
import { createRequire } from "node:module";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const require = createRequire(import.meta.url);
const ts = require("typescript");
const CHECKS_DIR = join(root, "src/content/checks");
const WRITE = process.argv.includes("--write");
/** Lesson ids are lower-case words joined by hyphens (index.ts refuses anything else). */
const SAFE_ID = /^[a-z0-9-]+$/;

/**
 * `--only id1,id2` (or `--only id1 id2`, or `--only=id1,id2`; an id may also be
 * written subject/lesson): validate just those lessons. Lessons other authors are
 * still writing are not read, and the manifest check only warns.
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

/** Compile and evaluate one content module, resolving only the imports it really uses. */
const cache = new Map();
function load(file) {
  if (cache.has(file)) return cache.get(file);
  const js = ts.transpileModule(readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText;
  const module = { exports: {} };
  cache.set(file, module.exports);
  const localRequire = (spec) => {
    if (spec.startsWith("@/")) return {};
    const abs = resolve(dirname(file), spec);
    if (spec.endsWith(".json")) return require(abs);
    return load(`${abs}.ts`);
  };
  new Function("exports", "require", "module", "__filename", "__dirname", js)(
    module.exports, localRequire, module, file, dirname(file),
  );
  cache.set(file, module.exports);
  return module.exports;
}

const { SUBJECTS } = load(join(root, "src/content/index.ts"));
const subjectById = new Map(SUBJECTS.map((s) => [s.id, s]));

/** Same lookup as getLesson() in src/content/index.ts: first unit holding the id. */
function findLesson(subject, lessonId) {
  for (const unit of subject.units) {
    const l = unit.lessons.find((x) => x.id === lessonId);
    if (l) return l;
  }
  return null;
}

const errors = [];
const warns = [];
const err = (where, m) => errors.push(`${where}: ${m}`);
const warn = (where, m) => warns.push(`${where}: ${m}`);

const norm = (s) => String(s).replace(/\s+/g, " ").trim();
const isStr = (s) => typeof s === "string" && s.trim().length > 0;
const isInt = (n) => Number.isInteger(n);
const words = (s) => norm(s).split(" ").filter(Boolean).length;
/** Emoji, but not the plain arrows block (U+2190-U+21FF, e.g. "↔" in lesson text): those draw as text glyphs unless forced to emoji with VS16. */
const EMOJI = /(?![←-⇿](?!️))\p{Extended_Pictographic}/u;
/** Lower-case text with markdown-lite removed, for "is the answer printed on the card?" checks. */
const plainLower = (s) =>
  norm(String(s).replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\*([^*]+)\*/g, "$1").replace(/`([^`]+)`/g, "$1")).toLowerCase();
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The Hindi pack's entry for a lesson, if any (positional sections, parallel to the English). */
const hiPacks = new Map();
function hiLesson(subjectId, lessonId) {
  if (!hiPacks.has(subjectId)) {
    let pack = null;
    try {
      pack = JSON.parse(readFileSync(join(root, "src/content/hi", `${subjectId}.json`), "utf8"));
    } catch {}
    hiPacks.set(subjectId, pack);
  }
  return hiPacks.get(subjectId)?.lessons?.[lessonId] ?? null;
}

/** Same rule as hindiForRead() in lesson-player/text.ts: is this card made of whole paragraphs? */
function wholeParagraphs(body, sectionBody) {
  const paras = sectionBody.split(/\n\n+/).map(norm);
  const parts = body.split(/\n\n+/).map(norm);
  const start = paras.indexOf(parts[0]);
  if (start < 0) return false;
  return parts.every((p, k) => paras[start + k] === p);
}

const CHECK_KINDS = new Set(["mcq", "gap", "truefalse", "order", "predict", "reveal", "step"]);
const V2_KINDS = new Set(["trick", "image", "video", "widget"]);

/* ------------------------------------------------------------------ media rules */

const MEDIA_DIR = join(root, "public/lesson-media");
const MAX_IMAGE_BYTES = 200 * 1024;
const MAX_IMAGE_WIDTH = 1000;
/** Free licences only: public domain, CC0, CC BY, CC BY-SA. Never NC / ND / fair use. */
const LICENCE_OK = /^(CC0( 1\.0)?|Public domain|CC BY(-SA)? [1-4]\.0)$/i;
/**
 * YouTube channels Setu takes videos from: established, education-first, and
 * suitable for children. Add a channel here deliberately (it is a content
 * decision), never to make a video pass. Names are oEmbed author_name exactly.
 */
const REPUTABLE_CHANNELS = new Set([
  "Khan Academy",
  "Khan Academy India - English",
  "Khan Academy Hindi",
  "Khan Academy Kids",
  "TED-Ed",
  "Crash Course",
  "CrashCourse", // YouTube's oEmbed spells the channel this way
  "Crash Course Kids",
  "SciShow Kids",
  "Numberphile",
  "Math Antics",
  "corbettmaths",
  "Oak National Academy",
  "National Geographic Kids",
  "BBC Teach",
  "NASA",
  "Royal Institution",
]);
/** Setu diagrams: what inline SVG may contain. Colour comes only from the .setu-svg classes in globals.css. */
const SVG_ELEMENTS = new Set(["svg", "g", "path", "rect", "circle", "ellipse", "line", "polyline", "polygon", "text", "tspan", "title", "desc"]);
const SVG_ATTRS = new Set([
  "xmlns", "viewbox", "role", "aria-hidden", "aria-label", "class", "d", "x", "y", "x1", "y1", "x2", "y2", "cx", "cy", "r", "rx", "ry",
  "width", "height", "points", "transform", "text-anchor", "dominant-baseline", "font-size", "font-weight", "opacity", "fill-opacity",
  "stroke-linecap", "stroke-linejoin", "stroke-dasharray", "stroke-width", "dx", "dy", "fill",
]);
const SVG_CLASSES = new Set(["ink", "muted", "line", "frame", "a1", "a2", "a3", "a4"]);
const TASK_WIDGETS = new Set(["number-line", "sort-groups", "label-diagram"]);
const EXPLORE_WIDGETS = new Set(["ratio-bar", "fraction-bars", "states-of-matter", "design-cycle", "slider-compare"]);
/** Every file a lesson's media uses, so unused files can be reported. */
const usedMedia = new Set();
const isNum = (n) => typeof n === "number" && Number.isFinite(n);

/** Problems with SVG markup against the allow-list (empty = fine). */
function svgProblems(svg) {
  const out = [];
  const s = String(svg).trim();
  if (!/^<svg[\s>]/i.test(s) || !/<\/svg>$/i.test(s)) out.push("must be a single <svg>…</svg> element");
  if (/<!|<\?|&(?!(amp|lt|gt|quot|apos|#\d+);)/i.test(s)) out.push("no comments, doctypes, processing instructions or unusual entities");
  if (!/<svg[^>]*\sviewBox="[\d.\s-]+"/.test(s)) out.push("the <svg> needs a viewBox");
  for (const m of s.matchAll(/<\/?\s*([a-zA-Z][\w:-]*)([^>]*)>/g)) {
    const tag = m[1].toLowerCase();
    if (!SVG_ELEMENTS.has(tag)) {
      out.push(`element <${m[1]}> is not allowed`);
      continue;
    }
    const attrs = m[2].replace(/\/\s*$/, "");
    const rest = attrs.replace(/\s([a-zA-Z][\w:-]*)\s*=\s*"([^"]*)"/g, (all, name, value) => {
      const n = name.toLowerCase();
      if (!SVG_ATTRS.has(n)) out.push(`attribute ${name} on <${m[1]}> is not allowed`);
      if (n === "fill" && value !== "none") out.push(`fill="${value}": colour comes from classes (${[...SVG_CLASSES].join(", ")}); only fill="none" is allowed`);
      if (n === "class") {
        for (const c of value.split(/\s+/).filter(Boolean)) if (!SVG_CLASSES.has(c)) out.push(`class "${c}" is not an Setu diagram class`);
      }
      if (/url\s*\(|javascript:/i.test(value)) out.push(`attribute ${name} has a url()/script value`);
      return "";
    });
    if (rest.trim()) out.push(`unexpected markup in <${m[1]}>: ${JSON.stringify(rest.trim().slice(0, 40))}`);
  }
  return [...new Set(out)];
}

/** Pixel size of a PNG / JPEG / WebP, or null. */
function imageSize(buf) {
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) return null;
      const marker = buf[i + 1];
      const len = buf.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
      }
      i += 2 + len;
    }
    return null;
  }
  if (buf.length > 30 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8 ") return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const b = buf.readUInt32LE(21);
      return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3) };
  }
  return null;
}

/** Check one picture (an image card's, or a label-diagram's). */
function checkImage(where, img, lessonId) {
  if (!img || typeof img !== "object") return err(where, "image must be an object");
  if (!["photo", "diagram", "setu-diagram"].includes(img.kind)) err(where, 'image.kind must be "photo", "diagram" or "setu-diagram"');
  if (!isStr(img.alt)) err(where, "image.alt is empty (screen readers hear this instead of the picture)");
  else if (words(img.alt) < 4) warn(where, "image.alt is very short — say what the picture shows");
  if (!isStr(img.caption)) err(where, "image.caption is empty");
  const setu = img.kind === "setu-diagram";
  if (!!img.src === !!img.svg) return err(where, "image needs exactly one of `src` (a local file) or `svg` (inline Setu markup)");

  if (img.svg !== undefined) {
    if (!setu) err(where, "inline `svg` is for Setu diagrams only");
    for (const p of svgProblems(img.svg)) err(where, `image.svg: ${p}`);
  }

  if (setu) {
    if (img.credit !== undefined) err(where, "an Setu diagram carries no credit (it is shown as \"Setu diagram\")");
  } else {
    const c = img.credit;
    if (!c || typeof c !== "object") err(where, "a Commons image needs credit { title, author, licence, sourceUrl }");
    else {
      for (const f of ["title", "author", "licence", "sourceUrl"]) if (!isStr(c[f])) err(where, `image.credit.${f} is empty`);
      if (isStr(c.licence) && !LICENCE_OK.test(c.licence.trim())) {
        err(where, `image.credit.licence "${c.licence}" is not allowed — only CC0, Public domain, CC BY x.0, CC BY-SA x.0`);
      }
      if (isStr(c.sourceUrl) && !/^https:\/\/commons\.wikimedia\.org\/wiki\/File:[^\s]+$/.test(c.sourceUrl)) {
        err(where, "image.credit.sourceUrl must be the Commons file page (https://commons.wikimedia.org/wiki/File:…)");
      } else if (isStr(c.sourceUrl) && isStr(c.title)) {
        const fromUrl = decodeURIComponent(c.sourceUrl.split("/wiki/")[1]).replace(/_/g, " ");
        if (fromUrl !== c.title.replace(/_/g, " ")) err(where, `image.credit.title "${c.title}" does not match the file page (${fromUrl})`);
      }
    }
    if (!img.src) err(where, "a Commons image must be a local copy (`src`), never hotlinked or inline");
  }

  if (img.src !== undefined) {
    const prefix = `/lesson-media/${lessonId}/`;
    if (typeof img.src !== "string" || !img.src.startsWith(prefix) || !/^[a-z0-9][a-z0-9._-]*\.(png|jpe?g|webp|svg)$/.test(img.src.slice(prefix.length))) {
      return err(where, `image.src must be ${prefix}<lower-case-file>.png|jpg|webp|svg (a local copy, no hotlinking)`);
    }
    const file = join(root, "public", img.src);
    if (!existsSync(file)) return err(where, `image file public${img.src} does not exist`);
    usedMedia.add(file);
    const bytes = statSync(file).size;
    if (bytes > MAX_IMAGE_BYTES) err(where, `public${img.src} is ${Math.round(bytes / 1024)} KB (max 200 KB — resize or recompress)`);
    if (img.src.endsWith(".svg")) {
      for (const p of svgProblems(readFileSync(file, "utf8"))) err(where, `public${img.src}: ${p}`);
    } else {
      const size = imageSize(readFileSync(file));
      if (!size) err(where, `public${img.src}: could not read the image size (is it really a PNG/JPEG/WebP?)`);
      else {
        if (size.w > MAX_IMAGE_WIDTH) err(where, `public${img.src} is ${size.w}px wide (max ${MAX_IMAGE_WIDTH})`);
        if (img.width !== size.w || img.height !== size.h) {
          err(where, `image width/height must match the file: set width: ${size.w}, height: ${size.h}`);
        }
      }
    }
  }
}

function checkVideo(where, s) {
  const v = s.video;
  if (!v || typeof v !== "object") return err(where, "video must be an object");
  if (v.provider !== "youtube") err(where, 'video.provider must be "youtube"');
  if (typeof v.id !== "string" || !/^[A-Za-z0-9_-]{11}$/.test(v.id)) err(where, "video.id must be an 11-character YouTube id");
  if (!isStr(v.title)) err(where, "video.title is empty (it must be the oEmbed title)");
  if (!isStr(v.channel)) err(where, "video.channel is empty (it must be the oEmbed author_name)");
  else if (!REPUTABLE_CHANNELS.has(v.channel)) {
    err(where, `video.channel "${v.channel}" is not on the reputable-education list in validate-checks.mjs`);
  }
  if (!isInt(v.duration) || v.duration < 1) err(where, "video.duration must be the video's length in whole seconds");
  for (const f of ["start", "end"]) if (v[f] !== undefined && (!isInt(v[f]) || v[f] < 0)) err(where, `video.${f} must be whole seconds`);
  const from = v.start ?? 0;
  const to = v.end ?? v.duration;
  if (isInt(from) && isInt(to) && isInt(v.duration)) {
    if (from >= to) err(where, "video.start must be before video.end");
    if (to > v.duration) err(where, "video.end is past the end of the video");
    if (to - from > 480) warn(where, `the video runs ${Math.round((to - from) / 60)} minutes — keep it short (use start / end for a clip)`);
  }
  const ver = v.verified;
  if (!ver || typeof ver !== "object" || ver.method !== "oembed" || !isStr(ver.at) || Number.isNaN(Date.parse(ver.at))) {
    err(where, "video.verified { at, method: \"oembed\" } is missing — run `npm run verify:media -- --write` (never invent a video id)");
  } else if (Date.parse(ver.at) > Date.now() + 86400000) {
    err(where, "video.verified.at is in the future");
  } else if (ver.id !== v.id || ver.title !== v.title || ver.channel !== v.channel) {
    // The stamp is only good for the exact video that was looked up: an edited id,
    // title or channel (or a step copied onto another video) must be re-verified.
    err(where, "video.verified does not match this video's id / title / channel — run `npm run verify:media -- --write` again");
  }
  if (s.caption !== undefined && !isStr(s.caption)) err(where, "video.caption, when present, must be text");
}

function checkWidget(where, s, lessonId) {
  const w = s.widget;
  if (!isStr(s.title)) err(where, "widget.title is empty");
  if (!isStr(s.instructions)) err(where, "widget.instructions is empty (say what to do with it)");
  if (!w || typeof w !== "object") return err(where, "widget.widget must be an object with a type");
  const task = TASK_WIDGETS.has(w.type);
  if (!task && !EXPLORE_WIDGETS.has(w.type)) return err(where, `unknown widget type "${w.type}"`);
  if (task && s.question !== undefined) err(where, `a ${w.type} is itself the check — it takes no question`);
  if (task && !isStr(s.explain)) err(where, `a ${w.type} needs an explain (shown once it is settled)`);
  if (!task && s.explain !== undefined) warn(where, "explain on an explore widget is never shown (put it in the question)");
  const range = (v, lo, hi) => isNum(v) && v >= lo && v <= hi;

  switch (w.type) {
    case "ratio-bar":
      if (!isInt(w.a) || !range(w.a, 1, 9) || !isInt(w.b) || !range(w.b, 1, 9)) err(where, "ratio-bar a and b must be whole numbers 1-9");
      if (!range(w.total, (w.a ?? 1) + (w.b ?? 1), 1000)) err(where, "ratio-bar total must be at least a + b (and at most 1000)");
      if (w.labels !== undefined && (!Array.isArray(w.labels) || w.labels.length !== 2 || w.labels.some((l) => !isStr(l)))) err(where, "ratio-bar labels must be two names");
      if (w.unit !== undefined && (typeof w.unit !== "string" || w.unit.length > 3)) err(where, "ratio-bar unit must be a short prefix like £");
      break;
    case "fraction-bars":
      if (!isInt(w.denominator) || !range(w.denominator, 1, 12)) err(where, "fraction-bars denominator must be 1-12");
      if (!isInt(w.numerator) || !range(w.numerator, 0, w.denominator ?? 12)) err(where, "fraction-bars numerator must be 0…denominator");
      break;
    case "states-of-matter":
      if (w.temperature !== undefined && !range(w.temperature, 0, 100)) err(where, "states-of-matter temperature must be 0-100");
      break;
    case "design-cycle":
      if (w.stage !== undefined && (!isInt(w.stage) || !range(w.stage, 0, 3))) err(where, "design-cycle stage must be 0-3");
      break;
    case "slider-compare": {
      const sl = w.slider;
      if (!sl || !isStr(sl.label) || !isNum(sl.min) || !isNum(sl.max) || sl.min >= sl.max) err(where, "slider-compare slider needs a label and min < max");
      else {
        const step = sl.step ?? 1;
        if (!(step > 0)) err(where, "slider-compare slider.step must be positive");
        else if ((sl.max - sl.min) / step > 200) err(where, "slider-compare slider has more than 200 steps");
        if (!range(sl.start, sl.min, sl.max)) err(where, "slider-compare slider.start must be between min and max");
      }
      if (!Array.isArray(w.bars) || w.bars.length < 1 || w.bars.length > 4) err(where, "slider-compare needs 1-4 bars");
      else if (w.bars.some((b) => !isStr(b?.label) || !isNum(b?.per) || (b.plus !== undefined && !isNum(b.plus)))) {
        err(where, "slider-compare bars each need a label, a number `per` and an optional number `plus`");
      }
      if (w.readout !== undefined) {
        if (!isStr(w.readout)) err(where, "slider-compare readout must be text");
        else for (const m of w.readout.matchAll(/\{(\d+)\}/g)) if (Number(m[1]) >= (w.bars?.length ?? 0)) err(where, `slider-compare readout uses {${m[1]}} but there is no bar ${m[1]}`);
      }
      break;
    }
    case "number-line":
      if (!isNum(w.min) || !isNum(w.max) || w.min >= w.max) err(where, "number-line needs min < max");
      if (!isInt(w.divisions) || !range(w.divisions, 2, 24)) err(where, "number-line divisions must be 2-24");
      // The dot starts on tick 0, so 0 would be a free answer.
      if (!isInt(w.target) || !range(w.target, 1, w.divisions ?? 24)) err(where, "number-line target must be a tick from 1 to divisions");
      if (w.format !== undefined && !["integer", "decimal", "fraction"].includes(w.format)) err(where, 'number-line format must be "integer", "decimal" or "fraction"');
      if (w.format === "fraction" && (w.min !== 0 || w.max !== 1)) err(where, "number-line format \"fraction\" needs min 0 and max 1");
      if (w.labelEvery !== undefined && (!isInt(w.labelEvery) || w.labelEvery < 1)) err(where, "number-line labelEvery must be a positive whole number");
      break;
    case "sort-groups": {
      const groups = Array.isArray(w.groups) ? w.groups : [];
      if (groups.length < 2 || groups.length > 3) err(where, "sort-groups needs 2-3 groups");
      if (groups.some((g) => !isStr(g?.id) || !isStr(g?.label))) err(where, "sort-groups groups each need an id and a label");
      const ids = new Set(groups.map((g) => g?.id));
      if (ids.size !== groups.length) err(where, "sort-groups group ids must be unique");
      const items = Array.isArray(w.items) ? w.items : [];
      if (items.length < 4 || items.length > 10) err(where, "sort-groups needs 4-10 items");
      if (items.some((it) => !isStr(it?.text) || !ids.has(it?.group))) err(where, "sort-groups items each need text and a group that exists");
      if (new Set(items.map((it) => norm(it?.text ?? "").toLowerCase())).size !== items.length) err(where, "sort-groups has duplicate items");
      for (const g of groups) if (!items.some((it) => it?.group === g?.id)) err(where, `sort-groups group "${g?.id}" has no items`);
      break;
    }
    case "label-diagram": {
      checkImage(`${where} (label-diagram image)`, w.image, lessonId);
      const hs = Array.isArray(w.hotspots) ? w.hotspots : [];
      if (hs.length < 2 || hs.length > 6) err(where, "label-diagram needs 2-6 hotspots");
      if (hs.some((h) => !range(h?.x, 3, 97) || !range(h?.y, 3, 97) || !isStr(h?.label))) {
        err(where, "label-diagram hotspots each need x and y (3-97, % of the picture) and a label");
      }
      for (let a = 0; a < hs.length; a++)
        for (let b = a + 1; b < hs.length; b++)
          if (Math.hypot((hs[a]?.x ?? 0) - (hs[b]?.x ?? 0), (hs[a]?.y ?? 0) - (hs[b]?.y ?? 0)) < 9) {
            warn(where, `label-diagram hotspots ${a + 1} and ${b + 1} are very close — hard to tap on a phone`);
          }
      const all = [...hs.map((h) => h?.label), ...(w.distractors ?? [])];
      if (w.distractors !== undefined && (!Array.isArray(w.distractors) || w.distractors.length > 3 || w.distractors.some((d) => !isStr(d)))) {
        err(where, "label-diagram distractors must be up to 3 labels");
      }
      if (new Set(all.map((l) => norm(l ?? "").toLowerCase())).size !== all.length) err(where, "label-diagram labels must all differ");
      break;
    }
  }
}
/* ------------------------------------------------------------- widget challenges */

/** Which target fields each explore widget has (lesson-player/types.ts ChallengeTarget). */
const TARGET_FIELDS = {
  "slider-compare": ["x"],
  "ratio-bar": ["a", "b", "total"],
  "fraction-bars": ["numerator", "denominator"],
  "states-of-matter": ["phase"],
  "design-cycle": ["stage"],
};
const PHASES = ["solid", "liquid", "gas"];
const round2 = (n) => Math.round(n * 100) / 100;

/**
 * The number an explore widget SHOWS for `reads` at the target, computed the way
 * the widget computes it (slider-compare.tsx, ratio-bar.tsx, fraction-bars.tsx;
 * lesson-player/challenge.ts has the matching player side). { value } or { problem }.
 */
function challengeValue(w, t, reads) {
  const missing = (...fields) => {
    const gone = fields.filter((k) => t[k] === undefined);
    return gone.length ? { problem: `reads "${reads}" needs target.${gone.join(" and target.")} (otherwise the number is not fixed)` } : null;
  };
  switch (w.type) {
    case "slider-compare": {
      if (reads === "x") return missing("x") ?? { value: t.x };
      const m = /^bar:(\d+)$/.exec(String(reads));
      if (!m) return { problem: `reads "${reads}" is not a slider-compare number (use "x" or "bar:<i>")` };
      const bar = Array.isArray(w.bars) ? w.bars[Number(m[1])] : undefined;
      if (!bar) return { problem: `reads "${reads}", but the widget has no bar ${m[1]}` };
      return missing("x") ?? { value: round2(bar.per * t.x + (bar.plus ?? 0)) };
    }
    case "ratio-bar": {
      // The widget clamps the total to at least a + b, and shows money rounded to 2 places.
      const total = () => Math.max(t.total, t.a + t.b);
      switch (reads) {
        case "a":
        case "b":
        case "total":
          return missing(reads) ?? { value: reads === "total" ? (t.a !== undefined && t.b !== undefined ? total() : t.total) : t[reads] };
        case "box":
          return missing("a", "b", "total") ?? { value: round2(total() / (t.a + t.b)) };
        case "share:a":
        case "share:b":
          return missing("a", "b", "total") ?? { value: round2((total() / (t.a + t.b)) * (reads === "share:a" ? t.a : t.b)) };
        default:
          return { problem: `reads "${reads}" is not a ratio-bar number (use "a", "b", "total", "box", "share:a" or "share:b")` };
      }
    }
    case "fraction-bars": {
      const n = () => Math.min(t.numerator, t.denominator);
      switch (reads) {
        case "numerator":
        case "denominator":
          return missing(reads) ?? { value: t[reads] };
        case "decimal":
          return missing("numerator", "denominator") ?? { value: Math.round((n() / t.denominator) * 1000) / 1000 };
        case "percent":
          return missing("numerator", "denominator") ?? { value: Math.round((n() / t.denominator) * 1000) / 10 };
        default:
          return { problem: `reads "${reads}" is not a fraction-bars number (use "numerator", "denominator", "decimal" or "percent")` };
      }
    }
    default:
      return { problem: `a ${w.type} shows no number to read` };
  }
}

/** Does this hint text give the answer away? (numbers: as a whole number; options: the option text). */
function hintHasAnswer(hint, ask) {
  const h = norm(hint).toLowerCase().replace(/\*\*/g, "");
  if (Array.isArray(ask.options)) {
    const right = ask.options[ask.answer];
    return isStr(right) && h.includes(norm(right).toLowerCase());
  }
  if (!isNum(ask.answer)) return false;
  return new RegExp(`(^|[^\\d.])${String(ask.answer).replace(".", "\\.")}(?![\\d]|\\.\\d)`).test(h);
}

/**
 * A widget challenge (lesson-player/types.ts WidgetChallenge). Returns the ask's
 * prompt and, for a multiple-choice ask, its answer index (for the lesson-wide checks).
 */
function checkChallenge(where, s) {
  const c = s.challenge;
  const w = s.widget ?? {};
  if (!c || typeof c !== "object" || Array.isArray(c)) return err(where, "challenge must be an object");
  if (TASK_WIDGETS.has(w.type)) return err(where, `a ${w.type} is itself the check — it takes no challenge`);
  if (!EXPLORE_WIDGETS.has(w.type)) return;
  const known = new Set(["scenario", "target", "ask", "hints", "explain", "hi"]);
  for (const k of Object.keys(c)) if (!known.has(k)) err(where, `challenge.${k} is not a challenge field`);
  if (!isStr(c.scenario)) err(where, "challenge.scenario is empty (the real-world problem the widget solves)");
  else if (words(c.scenario) > 60) warn(where, `challenge.scenario is ${words(c.scenario)} words — keep it to 1-3 short sentences`);
  if (!isStr(c.explain)) err(where, "challenge.explain is empty (the worked solution)");

  // ---- target: the setting that solves it, reachable on this widget
  const t = c.target;
  let targetOk = false;
  if (!t || typeof t !== "object" || Array.isArray(t)) err(where, "challenge.target must be an object");
  else {
    const allowed = TARGET_FIELDS[w.type];
    const before = errors.length;
    for (const k of Object.keys(t)) if (!allowed.includes(k)) err(where, `challenge.target.${k} does not apply to a ${w.type} (it has ${allowed.join(", ")})`);
    if (!Object.keys(t).some((k) => allowed.includes(k))) err(where, `challenge.target needs ${allowed.join(" / ")}`);
    const range = (v, lo, hi) => isNum(v) && v >= lo && v <= hi;
    let atStart = false;
    switch (w.type) {
      case "slider-compare": {
        const sl = w.slider ?? {};
        const step = sl.step ?? 1;
        if (t.x !== undefined) {
          if (!range(t.x, sl.min, sl.max)) err(where, `challenge.target.x ${t.x} is off the slider (${sl.min}-${sl.max})`);
          else if (Math.abs((t.x - sl.min) / step - Math.round((t.x - sl.min) / step)) > 1e-9) err(where, `challenge.target.x ${t.x} is between the slider's steps (step ${step} from ${sl.min})`);
          atStart = t.x === sl.start;
        }
        break;
      }
      case "ratio-bar": {
        for (const k of ["a", "b"]) if (t[k] !== undefined && (!isInt(t[k]) || !range(t[k], 1, 9))) err(where, `challenge.target.${k} must be a whole number 1-9 (the ratio sliders)`);
        if (t.total !== undefined) {
          const maxTotal = Math.max(120, w.total ?? 0);
          if (!isInt(t.total) || !range(t.total, (t.a ?? 1) + (t.b ?? 1), maxTotal)) {
            err(where, `challenge.target.total must be a whole number from a + b up to ${maxTotal} (the total slider)`);
          }
        }
        atStart = ["a", "b", "total"].every((k) => t[k] === undefined || t[k] === w[k]);
        break;
      }
      case "fraction-bars":
        if (t.denominator !== undefined && (!isInt(t.denominator) || !range(t.denominator, 1, 12))) err(where, "challenge.target.denominator must be 1-12");
        if (t.numerator !== undefined && (!isInt(t.numerator) || !range(t.numerator, 0, t.denominator ?? 12))) err(where, "challenge.target.numerator must be 0…denominator");
        atStart = ["numerator", "denominator"].every((k) => t[k] === undefined || t[k] === w[k]);
        break;
      case "states-of-matter": {
        if (t.phase !== undefined && !PHASES.includes(t.phase)) err(where, 'challenge.target.phase must be "solid", "liquid" or "gas"');
        const temp = w.temperature ?? 15;
        atStart = t.phase === (temp < 33 ? "solid" : temp < 66 ? "liquid" : "gas");
        break;
      }
      case "design-cycle":
        if (t.stage !== undefined && (!isInt(t.stage) || !range(t.stage, 0, 3))) err(where, "challenge.target.stage must be 0-3 (A-D)");
        atStart = t.stage === (w.stage ?? 0);
        break;
    }
    if (atStart) warn(where, "challenge.target is where the widget already starts — the student never has to move it");
    targetOk = errors.length === before;
  }

  // ---- ask: a number read off the widget at the target, or a choice
  const a = c.ask;
  let choiceAnswer;
  if (!a || typeof a !== "object" || Array.isArray(a)) err(where, "challenge.ask must be an object");
  else {
    if (!isStr(a.prompt)) err(where, "challenge.ask.prompt is empty");
    if (a.options !== undefined) {
      if (!Array.isArray(a.options) || a.options.length < 3 || a.options.length > 4 || a.options.some((o) => !isStr(o))) {
        err(where, "challenge.ask needs 3-4 options");
      } else {
        if (new Set(a.options.map((o) => norm(o).toLowerCase())).size !== a.options.length) err(where, "challenge.ask has duplicate options");
        if (!isInt(a.answer) || a.answer < 0 || a.answer >= a.options.length) err(where, `challenge.ask.answer ${a.answer} is not a valid option index`);
        else choiceAnswer = a.answer;
        if (a.perOptionFeedback !== undefined) {
          if (!Array.isArray(a.perOptionFeedback) || a.perOptionFeedback.length !== a.options.length) err(where, "challenge.ask.perOptionFeedback must be parallel to options");
          else if (a.perOptionFeedback.some((x) => x !== null && typeof x !== "string")) err(where, "challenge.ask.perOptionFeedback entries must be text or null");
        }
      }
      if (a.keepOrder !== undefined && typeof a.keepOrder !== "boolean") err(where, "challenge.ask.keepOrder, when present, must be true or false");
      for (const k of ["unit", "tolerance", "reads"]) if (a[k] !== undefined) warn(where, `challenge.ask.${k} is ignored on a multiple-choice ask`);
    } else if (w.type === "states-of-matter" || w.type === "design-cycle") {
      err(where, `a ${w.type} challenge asks a multiple-choice question (options + answer index): the widget shows no number to read`);
    } else {
      if (!isNum(a.answer)) err(where, "challenge.ask.answer must be a number (or give options and an answer index)");
      if (a.unit !== undefined && !isStr(a.unit)) err(where, "challenge.ask.unit, when present, must be text");
      if (a.tolerance !== undefined && !(isNum(a.tolerance) && a.tolerance >= 0)) err(where, "challenge.ask.tolerance must be a number >= 0");
      if (a.reads === undefined) {
        err(where, `challenge.ask.reads is required on a ${w.type}: name the number on the widget the answer is, so it can be checked`);
      } else if (targetOk && isNum(a.answer)) {
        // The core promise: the answer is exactly what the widget shows at the target.
        const r = challengeValue(w, t, a.reads);
        if (r.problem) err(where, `challenge.ask.${r.problem}`);
        else if (Math.abs(r.value - a.answer) > (a.tolerance ?? 1e-9)) {
          err(where, `challenge.ask.answer is ${a.answer}, but at the target the widget shows ${r.value} for "${a.reads}"`);
        }
      }
    }
  }

  // ---- hints: 2-3, more help each time, the first never the answer
  if (!Array.isArray(c.hints) || c.hints.length < 2 || c.hints.length > 3 || c.hints.some((h) => !isStr(h))) {
    err(where, "challenge.hints must be 2-3 hints, each a bit more help than the last");
  } else {
    if (new Set(c.hints.map((h) => norm(h).toLowerCase())).size !== c.hints.length) err(where, "challenge.hints has duplicates");
    if (a && typeof a === "object") {
      if (hintHasAnswer(c.hints[0], a)) err(where, "challenge.hints[0] gives the answer away — start with a nudge towards the widget");
      for (let k = 1; k < c.hints.length; k++) {
        if (hintHasAnswer(c.hints[k], a)) warn(where, `challenge.hints[${k}] contains the answer — leave the last step to the student (the explain shows it)`);
      }
    }
  }

  // ---- Hindi: display only; anything missing falls back to the English
  if (c.hi !== undefined) {
    const hi = c.hi;
    if (!hi || typeof hi !== "object" || Array.isArray(hi)) err(where, "challenge.hi must be an object");
    else {
      const hiKnown = new Set(["scenario", "prompt", "unit", "options", "hints", "explain"]);
      for (const k of Object.keys(hi)) if (!hiKnown.has(k)) err(where, `challenge.hi.${k} is not a translatable field`);
      for (const k of ["scenario", "prompt", "unit", "explain"]) if (hi[k] !== undefined && !isStr(hi[k])) err(where, `challenge.hi.${k}, when present, must be text`);
      if (hi.hints !== undefined && (!Array.isArray(hi.hints) || hi.hints.length !== (c.hints?.length ?? -1) || hi.hints.some((h) => !isStr(h)))) {
        warn(where, "challenge.hi.hints is not parallel to hints — Hindi readers will see the English hints");
      }
      if (hi.options !== undefined && (!Array.isArray(hi.options) || hi.options.length !== (a?.options?.length ?? -1) || hi.options.some((o) => !isStr(o)))) {
        warn(where, "challenge.hi.options is not parallel to ask.options — Hindi readers will see the English options");
      }
    }
  }
  return { prompt: a?.prompt, choiceAnswer };
}

/* ------------------------------------------------------------- the lesson tree */

/**
 * One file per lesson: src/content/checks/<subjectId>/<lessonId>.json holds that
 * lesson's LessonChecks object. index.ts loads it with a template-string dynamic
 * import, so the tree IS the loader (no per-subject registration to forget).
 */
const LOADER_IMPORT = "import(`./${subjectId}/${lessonId}.json`)";
const loaderSrc = readFileSync(join(CHECKS_DIR, "index.ts"), "utf8");
if (!loaderSrc.includes(LOADER_IMPORT)) {
  err("src/content/checks/index.ts", `the per-lesson loader ${LOADER_IMPORT} is missing — no lesson file would ever load`);
}

/** A tree problem outside the --only selection is another author's work in progress: warn. */
const treeIssue = (where, m, subjectId, lessonId) =>
  (ONLY && !(lessonId && isSelected(subjectId, lessonId)) ? warn : err)(where, m);

/** Every lesson file in the tree, in a stable order. */
const lessonFiles = [];
for (const name of readdirSync(CHECKS_DIR).sort()) {
  const abs = join(CHECKS_DIR, name);
  if (!statSync(abs).isDirectory()) {
    if (name.endsWith(".json") && name !== "manifest.json") {
      err(name, `the one-file-per-subject layout is gone — move each lesson to ${name.replace(/\.json$/, "")}/<lessonId>.json (the LessonChecks object itself, not keyed by lesson id)`);
    }
    continue;
  }
  if (!subjectById.has(name)) {
    treeIssue(`${name}/`, `"${name}" is not a subject id — lesson files go in src/content/checks/<subjectId>/<lessonId>.json`);
    continue;
  }
  for (const f of readdirSync(abs).sort()) {
    const rel = `${name}/${f}`;
    const lessonId = f.replace(/\.json$/, "");
    if (!f.endsWith(".json") || statSync(join(abs, f)).isDirectory()) {
      treeIssue(rel, "only <lessonId>.json files belong in a subject folder", name, lessonId);
    } else if (!SAFE_ID.test(lessonId)) {
      treeIssue(rel, "the file name must be the lesson id (lower-case letters, digits and hyphens only)", name, lessonId);
    } else {
      lessonFiles.push({ subjectId: name, lessonId, rel, abs: join(abs, f) });
    }
  }
}

/** What manifest.json must say: every lesson file, by subject. */
const manifest = {};
for (const { subjectId, lessonId } of lessonFiles) (manifest[subjectId] ??= []).push(lessonId);

const selected = ONLY ? lessonFiles.filter((l) => isSelected(l.subjectId, l.lessonId)) : lessonFiles;
if (ONLY) {
  for (const id of ONLY) {
    if (!lessonFiles.some((l) => l.lessonId === id || `${l.subjectId}/${l.lessonId}` === id)) {
      err(id, `--only: there is no lesson file src/content/checks/<subjectId>/${id.split("/").pop()}.json`);
    }
  }
}

let lessonCount = 0;
let stepCount = 0;

function validateLesson(subject, subjectId, lessonId, entry) {
  const where0 = `${subjectId}/${lessonId}`;
  const lesson = findLesson(subject, lessonId);
  if (!lesson) {
    err(where0, "lesson id does not exist in this subject (the file name must be the lesson's id)");
    return;
  }
  lessonCount++;
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
    err(where0, "the file must hold one LessonChecks object { version, format, steps }");
    return;
  }
  if (entry.steps === undefined && entry[lessonId] && typeof entry[lessonId] === "object") {
    err(where0, `the file wraps the lesson in { "${lessonId}": … } — store the LessonChecks object itself`);
    return;
  }
  if (!isInt(entry.version) || entry.version < 1) err(where0, "version must be a positive integer");
  if (!Array.isArray(entry.steps) || entry.steps.length === 0) {
    err(where0, "steps must be a non-empty array");
    return;
  }

  const sections = lesson.sections;
  const hi = hiLesson(subjectId, lessonId);
  const nextPart = new Map(); // sectionIndex -> expected next part
  const seenSteps = new Set();
  const seenPrompts = new Set();
  const readSections = new Set();
  const checkedSections = new Set();
  /** sectionIndex -> the lesson text shown for it, in step order (read bodies + step reveals). */
  const slices = new Map();
  const addSlice = (si, text) => {
    if (!slices.has(si)) slices.set(si, []);
    slices.get(si).push(norm(text));
  };
  let lastReadBody = "";
  const choiceAnswers = [];
  let usesV2 = false;
  /** Media kinds already shown in this lesson ("image", "video", "widget"). */
  const seenMedia = new Set();
  /** A check that talks about the video / the picture needs one to have been shown. */
  const referencesMedia = (where, text) => {
    if (/\b(the|this) (video|clip)\b/i.test(text) && !seenMedia.has("video")) {
      err(where, "refers to a video, but no video card comes before it");
    }
    if (/\b(the|this) (picture|photo|image|diagram)\b/i.test(text) && !seenMedia.has("image")) {
      err(where, "refers to a picture, but no image card comes before it");
    }
  };

  entry.steps.forEach((s, i) => {
    const where = `${where0} step ${i}`;
    stepCount++;
    if (!s || typeof s !== "object") return err(where, "step must be an object");

    // Same signature as stepKey (text.ts): a widget card's challenge is not part of its key.
    let keyed = s;
    if (s.kind === "widget" && "challenge" in s) {
      const { challenge: _challenge, ...rest } = s;
      keyed = rest;
    }
    const sig = JSON.stringify(keyed);
    if (seenSteps.has(sig)) err(where, "duplicate step");
    seenSteps.add(sig);
    if (EMOJI.test(JSON.stringify(s))) err(where, "contains an emoji (Setu is emoji-free)");

    if (!isInt(s.sectionIndex) || s.sectionIndex < 0 || s.sectionIndex >= sections.length) {
      return err(where, `sectionIndex ${s.sectionIndex} is out of range (lesson has ${sections.length} sections)`);
    }
    const section = sections[s.sectionIndex];
    const secBody = norm(section.body);

    if (s.kind === "read") {
      if (!isInt(s.part) || s.part < 0) err(where, "read.part must be a 0-based integer");
      const expected = nextPart.get(s.sectionIndex) ?? 0;
      if (s.part !== expected) err(where, `read.part ${s.part} out of order for section ${s.sectionIndex} (expected ${expected})`);
      nextPart.set(s.sectionIndex, expected + 1);
      if (!isStr(s.body)) return err(where, "read.body is empty");
      if (!secBody.includes(norm(s.body))) {
        err(where, `read.body is not contained in section ${s.sectionIndex} ("${section.title}") — read cards must be slices of the lesson text`);
      }
      const w = words(s.body);
      if (w < 12 || w > 110) warn(where, `read card is ${w} words (aim for ~40-80)`);
      if (s.title !== undefined && !isStr(s.title)) err(where, "read.title, when present, must be text");
      if (s.hi !== undefined && !isStr(s.hi)) err(where, "read.hi, when present, must be text");
      if (s.figure !== undefined) {
        const f = s.figure;
        if (!f || f.kind !== "bar" || !Array.isArray(f.parts) || f.parts.length < 2 || f.parts.length > 4) {
          err(where, 'figure must be { kind: "bar", parts: [2-4 x { label, count }] }');
        } else if (f.parts.some((p) => !isStr(p?.label) || !isInt(p?.count) || p.count < 1 || p.count > 12)) {
          err(where, "figure.parts each need a label and a whole-number count from 1 to 12");
        }
      }
      const hiSec = hi?.sections?.[s.sectionIndex]?.body;
      if (isStr(hiSec) && !isStr(s.hi)) {
        const sameParaCount = section.body.split(/\n\n+/).length === hiSec.split(/\n\n+/).length;
        if (!sameParaCount || !wholeParagraphs(s.body, section.body)) {
          warn(where, "this lesson is in the Hindi pack, but this card splits a paragraph and has no `hi` — Hindi readers will see it in English (cut on paragraph boundaries or add `hi`)");
        }
      }
      addSlice(s.sectionIndex, s.body);
      lastReadBody = plainLower(s.body);
      readSections.add(s.sectionIndex);
      return;
    }

    if (V2_KINDS.has(s.kind)) {
      usesV2 = true;
      const afterRead = readSections.has(s.sectionIndex);
      switch (s.kind) {
        case "trick": {
          if (!["shortcut", "memory", "mistake"].includes(s.style)) err(where, 'trick.style must be "shortcut", "memory" or "mistake"');
          if (!isStr(s.body)) err(where, "trick.body is empty");
          else if (words(s.body) > 70) err(where, `trick is ${words(s.body)} words — a trick is short (aim for under 50)`);
          if (s.title !== undefined && !isStr(s.title)) err(where, "trick.title, when present, must be text");
          if (s.hi !== undefined && !isStr(s.hi)) err(where, "trick.hi, when present, must be text");
          if (!afterRead) err(where, `trick on section ${s.sectionIndex} comes before that section is taught — put it after a read card`);
          break;
        }
        case "image":
          // Rule: picture cards show REAL images from the internet (free-licence,
          // credited), never pictures drawn by Setu. Drawn markup stays allowed only
          // inside interactive widgets such as label-diagram.
          if (s.image?.kind === "setu-diagram") err(where, 'image cards must be real, credited images (npm run fetch:commons), not "setu-diagram"');
          checkImage(where, s.image, lessonId);
          seenMedia.add("image");
          break;
        case "video":
          checkVideo(where, s);
          seenMedia.add("video");
          break;
        case "widget": {
          checkWidget(where, s, lessonId);
          const type = s.widget?.type;
          if (type === "label-diagram") seenMedia.add("image");
          seenMedia.add("widget");
          const gated = TASK_WIDGETS.has(type) || s.question !== undefined || s.challenge !== undefined;
          if (gated) {
            if (!afterRead) err(where, `widget on section ${s.sectionIndex} asks something before any read card for that section`);
            checkedSections.add(s.sectionIndex);
            referencesMedia(where, `${s.instructions ?? ""} ${s.question?.prompt ?? ""} ${s.challenge?.scenario ?? ""} ${s.challenge?.ask?.prompt ?? ""}`, i);
          }
          if (s.challenge !== undefined) {
            const got = checkChallenge(where, s);
            if (got && isStr(got.prompt)) {
              const key = norm(got.prompt).toLowerCase();
              if (seenPrompts.has(key)) err(where, "duplicate check prompt (challenge.ask.prompt)");
              seenPrompts.add(key);
            }
            if (got && got.choiceAnswer !== undefined) choiceAnswers.push(got.choiceAnswer);
          } else if (EXPLORE_WIDGETS.has(type)) {
            warn(where, `${type} has no challenge — add a real-world problem solved with the widget (lesson-player/types.ts WidgetChallenge)`);
          }
          if (s.question !== undefined) {
            const q = s.question;
            if (!q || typeof q !== "object") {
              err(where, "widget.question must be an object");
              break;
            }
            if (!isStr(q.prompt)) err(where, "widget.question.prompt is empty");
            else {
              const key = norm(q.prompt).toLowerCase();
              if (seenPrompts.has(key)) err(where, "duplicate check prompt");
              seenPrompts.add(key);
            }
            if (!isStr(q.explain)) err(where, "widget.question has no explain");
            if (!Array.isArray(q.options) || q.options.length < 3 || q.options.length > 4 || q.options.some((o) => !isStr(o))) {
              err(where, "widget.question needs 3-4 options");
            } else {
              if (new Set(q.options.map((o) => norm(o).toLowerCase())).size !== q.options.length) err(where, "widget.question has duplicate options");
              if (!isInt(q.answer) || q.answer < 0 || q.answer >= q.options.length) err(where, `widget.question.answer ${q.answer} is not a valid option index`);
              else choiceAnswers.push(q.answer);
              if (q.perOptionFeedback !== undefined) {
                if (!Array.isArray(q.perOptionFeedback) || q.perOptionFeedback.length !== q.options.length) {
                  err(where, "widget.question.perOptionFeedback must be parallel to options");
                } else if (q.perOptionFeedback.some((f) => f !== null && typeof f !== "string")) {
                  err(where, "widget.question.perOptionFeedback entries must be text or null");
                }
              }
            }
          }
          break;
        }
      }
      if (s.say !== undefined && !isStr(s.say)) err(where, "say, when present, must be text");
      return;
    }

    if (!CHECK_KINDS.has(s.kind)) return err(where, `unknown kind "${s.kind}"`);
    if (!isStr(s.explain)) err(where, `${s.kind} has no explain`);
    referencesMedia(where, `${s.prompt ?? ""} ${s.statement ?? ""}`, i);
    if (!readSections.has(s.sectionIndex)) {
      if (s.kind === "predict") {
        // A prediction belongs BEFORE the explanation — which must then come straight after it.
        const nxt = entry.steps[i + 1];
        if (!nxt || nxt.kind !== "read" || nxt.sectionIndex !== s.sectionIndex) {
          err(where, `a predict before section ${s.sectionIndex}'s first read card must be followed straight away by that read card`);
        }
      } else {
        err(where, `check on section ${s.sectionIndex} comes before any read card for that section — it must be answerable from the cards before it (only a predict may come first)`);
      }
    }
    checkedSections.add(s.sectionIndex);

    const prompt = s.prompt ?? s.statement;
    if (isStr(prompt)) {
      const key = norm(prompt).toLowerCase();
      if (seenPrompts.has(key)) err(where, "duplicate check prompt");
      seenPrompts.add(key);
    }

    const choice = (minOpts, maxOpts) => {
      if (!isStr(s.prompt)) err(where, `${s.kind}.prompt is empty`);
      if (!Array.isArray(s.options) || s.options.length < minOpts || s.options.length > maxOpts) {
        return err(where, `${s.kind} needs ${minOpts}-${maxOpts} options`);
      }
      if (s.options.some((o) => !isStr(o))) err(where, `${s.kind} has an empty option`);
      if (new Set(s.options.map((o) => norm(o).toLowerCase())).size !== s.options.length) err(where, `${s.kind} has duplicate options`);
      if (!isInt(s.answer) || s.answer < 0 || s.answer >= s.options.length) {
        err(where, `${s.kind}.answer ${s.answer} is not a valid option index`);
      } else {
        choiceAnswers.push(s.answer);
      }
    };
    const feedback = () => {
      if (s.perOptionFeedback === undefined) return;
      if (!Array.isArray(s.perOptionFeedback) || s.perOptionFeedback.length !== (s.options?.length ?? -1)) {
        err(where, "perOptionFeedback must be parallel to options");
      } else if (s.perOptionFeedback.some((f) => f !== null && typeof f !== "string")) {
        err(where, "perOptionFeedback entries must be text or null");
      } else if (isInt(s.answer) && s.perOptionFeedback[s.answer] !== null) {
        warn(where, "perOptionFeedback has text for the RIGHT option — it is never shown (use null)");
      }
    };

    switch (s.kind) {
      case "mcq":
        choice(3, 4);
        feedback();
        break;
      case "predict":
        choice(2, 4);
        if (!isStr(s.reveal)) err(where, "predict.reveal is empty");
        break;
      case "step":
        choice(2, 4);
        feedback();
        if (!isStr(s.reveal)) err(where, "step.reveal is empty");
        else {
          if (!secBody.includes(norm(s.reveal))) {
            err(where, `step.reveal is not contained in section ${s.sectionIndex} — the revealed step must be the worked example's own text`);
          }
          addSlice(s.sectionIndex, s.reveal);
        }
        if (section.kind !== "example") warn(where, `step check on a "${section.kind}" section (meant for worked examples)`);
        break;
      case "gap":
        if (!isStr(s.prompt) || !/_{3,}/.test(s.prompt)) err(where, "gap.prompt must contain ___");
        if (!Array.isArray(s.accepted) || s.accepted.length === 0 || s.accepted.some((a) => !isStr(a))) {
          err(where, "gap.accepted must be a non-empty list of answers");
        } else {
          if (s.accepted.some((a) => a !== a.toLowerCase())) err(where, "gap.accepted answers must be lower-case");
          if (lastReadBody) {
            const lifted = s.accepted.find((a) =>
              new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRe(plainLower(a))}($|[^\\p{L}\\p{N}])`, "u").test(lastReadBody)
            );
            if (lifted) warn(where, `gap answer "${lifted}" is printed in the read card right before it — that is copy-back recall; use new numbers or a new context`);
          }
        }
        if (s.tolerance !== undefined && !(typeof s.tolerance === "number" && s.tolerance >= 0)) err(where, "gap.tolerance must be a non-negative number");
        break;
      case "truefalse":
        if (!isStr(s.statement)) err(where, "truefalse.statement is empty");
        if (typeof s.answer !== "boolean") err(where, "truefalse.answer must be true or false");
        if (!isStr(s.why)) err(where, "truefalse.why is empty");
        break;
      case "order":
        if (!isStr(s.prompt)) err(where, "order.prompt is empty");
        if (!Array.isArray(s.items) || s.items.length < 3) err(where, "order needs at least 3 items");
        else if (new Set(s.items.map((x) => norm(x).toLowerCase())).size !== s.items.length) err(where, "order has duplicate items");
        break;
      case "reveal":
        if (!isStr(s.prompt)) err(where, "reveal.prompt is empty");
        if (!isStr(s.answer)) err(where, "reveal.answer is empty");
        break;
    }
  });

  if (entry.format !== undefined && entry.format !== 1 && entry.format !== 2) err(where0, "format must be 1 or 2");
  if (usesV2 && entry.format !== 2) err(where0, "uses trick / image / video / widget cards — declare `format: 2`");

  if (choiceAnswers.length >= 3 && choiceAnswers.every((a) => a === choiceAnswers[0])) {
    warn(where0, `every choice check has answer index ${choiceAnswers[0]} — vary where the right option is authored`);
  }

  sections.forEach((sec, si) => {
    if (!readSections.has(si)) warn(where0, `section ${si} ("${sec.title}") has no read card — the player would skip it`);
    if ((sec.kind === "concept" || sec.kind === "example") && !checkedSections.has(si)) {
      warn(where0, `${sec.kind} section ${si} ("${sec.title}") has no check`);
    }
    const got = slices.get(si);
    if (!got) return;
    // The interactive view replaces the full text: everything in the section
    // must be shown, once, in order, cut only between words.
    const want = norm(sec.body);
    const have = got.join(" ");
    if (have !== want) {
      let at = 0;
      while (at < want.length && want[at] === have[at]) at++;
      const around = (t) => JSON.stringify(t.slice(Math.max(0, at - 30), at + 40));
      err(
        where0,
        `section ${si} ("${sec.title}"): the read cards (plus step reveals) do not add up to the whole section — they part at character ${at}: lesson ${around(want)} vs cards ${around(have)}. Every sentence must appear once, in order, cut between words.`
      );
    }
  });
}

for (const l of selected) {
  let raw;
  try {
    raw = readFileSync(l.abs, "utf8");
  } catch (e) {
    err(l.rel, `could not read: ${e.message}`);
    continue;
  }
  if (raw.charCodeAt(0) === 0xfeff) {
    warn(l.rel, "starts with a byte-order mark — save it as plain UTF-8");
    raw = raw.slice(1);
  }
  let entry;
  try {
    entry = JSON.parse(raw);
  } catch (e) {
    err(l.rel, `invalid JSON: ${e.message}`);
    continue;
  }
  validateLesson(subjectById.get(l.subjectId), l.subjectId, l.lessonId, entry);
}

// Lesson media nobody uses: a stale copy is still served, and still has to be licensed.
// With --only, just the selected lessons' folders (only their cards were read).
const selectedIds = new Set(selected.map((l) => l.lessonId));
if (existsSync(MEDIA_DIR)) {
  const converted = new Set(Object.values(manifest).flat());
  for (const dir of readdirSync(MEDIA_DIR)) {
    if (ONLY && !selectedIds.has(dir)) continue;
    const abs = join(MEDIA_DIR, dir);
    if (!statSync(abs).isDirectory()) {
      warn("public/lesson-media", `${dir} is not in a lesson folder (public/lesson-media/<lessonId>/)`);
      continue;
    }
    if (!converted.has(dir)) warn("public/lesson-media", `${dir}/ does not belong to any converted lesson`);
    for (const f of readdirSync(abs)) {
      if (!usedMedia.has(join(abs, f))) warn("public/lesson-media", `${dir}/${f} is not used by any card — delete it or use it`);
    }
  }
}

// Manifest: tiny, bundled, tells the page which lessons are converted (and is the
// allow-list index.ts imports from). Always compared against the WHOLE tree — that
// is only a directory listing, so it stays fast with --only.
const manifestPath = join(CHECKS_DIR, "manifest.json");
const wanted = JSON.stringify(manifest, null, 2) + "\n";
let current = "";
try {
  current = readFileSync(manifestPath, "utf8");
} catch {}
if (WRITE) {
  // Keep the file's existing line endings (the repo is mostly CRLF).
  const eol = current.includes("\r\n") ? "\r\n" : "\n";
  if (current.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n") !== wanted) writeFileSync(manifestPath, wanted.replace(/\n/g, eol));
} else {
  let parsed = null;
  try {
    parsed = JSON.parse(current.replace(/^\uFEFF/, ""));
  } catch {}
  const listed = new Set();
  if (parsed && typeof parsed === "object") {
    for (const [sid, ids] of Object.entries(parsed)) if (Array.isArray(ids)) for (const id of ids) listed.add(`${sid}/${id}`);
  }
  const onDisk = new Set(lessonFiles.map((l) => `${l.subjectId}/${l.lessonId}`));
  const missing = [...onDisk].filter((k) => !listed.has(k));
  const extra = [...listed].filter((k) => !onDisk.has(k));
  if (!parsed || missing.length || extra.length) {
    const detail = !parsed
      ? "it is missing or not valid JSON"
      : [missing.length && `not listed: ${missing.join(", ")}`, extra.length && `listed but no file: ${extra.join(", ")}`].filter(Boolean).join("; ");
    // With --only, other lessons may be mid-write: the full run (and --write) settles it.
    (ONLY ? warn : err)("manifest.json", `does not match the lesson files (${detail}) — run \`npm run validate:checks -- --write\`${ONLY ? " once every lesson in this batch is written" : ""}`);
  }
}

for (const w of warns) console.log(`warn  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
const scope = ONLY ? `${selected.length} of ${lessonFiles.length} lesson file(s) (--only)` : `${lessonFiles.length} lesson file(s)`;
console.log(`\n${scope}, ${lessonCount} lesson(s) validated, ${stepCount} step(s): ${errors.length} error(s), ${warns.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
