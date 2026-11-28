/**
 * Copy ONE Wikimedia Commons image into a lesson, licence-checked and credited.
 *
 * Run it only once someone has approved downloading that file. It:
 *   - asks the Commons API for the file's licence, author and file page, and
 *     refuses anything that is not CC0 / public domain / CC BY / CC BY-SA
 *     (the same rule as validate-checks.mjs)
 *   - downloads Commons' own resized thumbnail (<= 900px wide, smaller if the
 *     file would be over 200 KB), so nothing needs resizing locally
 *   - saves it as public/lesson-media/<lessonId>/<name>
 *   - prints the `image` object to paste into the lesson's checks JSON
 *     (fill in `alt` and `caption`; never hotlink, never edit the credit)
 *
 * Then run `npm run validate:checks` and `npm run verify:media`.
 *
 * Usage:  npm run fetch:commons -- "File:MixingConcrete1.jpg" understanding-ratios mixing-concrete.jpg
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const UA = { "User-Agent": "SetuLessonMedia/1.0 (local prototype script)" };
const LICENCE_OK = /^(CC0( 1\.0)?|Public domain|CC BY(-SA)? [1-4]\.0)$/i;
const MAX_BYTES = 200 * 1024;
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

const [title, lessonId, name] = process.argv.slice(2);
if (!/^File:.+/.test(title ?? "") || !/^[a-z0-9-]+$/.test(lessonId ?? "") || !/^[a-z0-9][a-z0-9._-]*\.(png|jpe?g|webp)$/.test(name ?? "")) {
  console.error('Usage: npm run fetch:commons -- "File:<Commons title>" <lessonId> <lower-case-name.jpg|png|webp>');
  process.exit(1);
}

/** Width and height read from a PNG or JPEG file's header (null for anything else). */
function pixelSize(buf) {
  if (buf.length > 24 && buf[0] === 0x89 && buf[1] === 0x50) return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return null;
}

async function info(width) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo" +
    `&iiprop=url|size|mime|extmetadata&iiurlwidth=${width}&titles=${encodeURIComponent(title)}`;
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(`Commons API HTTP ${r.status}`);
  const page = Object.values((await r.json()).query?.pages ?? {})[0];
  const ii = page?.imageinfo?.[0];
  if (!ii) throw new Error(`${title} was not found on Wikimedia Commons`);
  return { page, ii };
}

const { page, ii } = await info(900);
const meta = ii.extmetadata ?? {};
const licence = stripHtml(meta.LicenseShortName?.value);
const author = stripHtml(meta.Artist?.value) || "Unknown author";
if (!LICENCE_OK.test(licence)) {
  console.error(`Refused: ${title} is licensed "${licence}". Only CC0, Public domain, CC BY x.0 and CC BY-SA x.0 are allowed.`);
  process.exit(1);
}
const ext = name.split(".").pop().replace("jpeg", "jpg");
const thumbExt = (ii.thumburl ?? ii.url).split("?")[0].split(".").pop().toLowerCase().replace("jpeg", "jpg");
if (thumbExt !== ext) {
  console.error(`The Commons thumbnail is a .${thumbExt} file; name it .${thumbExt} instead of .${ext}.`);
  process.exit(1);
}

let saved = null;
for (const width of [900, 720, 560, 440]) {
  const { ii: t } = width === 900 ? { ii } : await info(width);
  const src = t.thumburl ?? t.url;
  const r = await fetch(src, { headers: UA });
  if (!r.ok) throw new Error(`download HTTP ${r.status}`);
  const buf = Buffer.from(await r.arrayBuffer());
  if (buf.length <= MAX_BYTES) {
    // Commons serves the original when it is smaller than the asked-for width, while
    // still reporting the asked-for size, so read the real size from the file itself.
    const real = pixelSize(buf);
    saved = { buf, width: real?.width ?? t.thumbwidth ?? t.width, height: real?.height ?? t.thumbheight ?? t.height };
    break;
  }
}
if (!saved) {
  console.error("Every Commons thumbnail of this file is over 200 KB; pick another file.");
  process.exit(1);
}

const dir = join(root, "public/lesson-media", lessonId);
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, name), saved.buf);
const fileTitle = page.title;
const image = {
  kind: "photo",
  src: `/lesson-media/${lessonId}/${name}`,
  width: saved.width,
  height: saved.height,
  alt: "TODO: what the picture shows, for screen readers",
  caption: "TODO: one sentence linking the picture to the lesson",
  credit: {
    title: fileTitle,
    author,
    licence,
    sourceUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(fileTitle.replace(/ /g, "_")).replace(/%3A/g, ":")}`,
  },
};
console.log(`Saved public${image.src} (${saved.width}x${saved.height}, ${Math.round(saved.buf.length / 1024)} KB). Paste this into an image step:\n`);
console.log(JSON.stringify(image, null, 2));
