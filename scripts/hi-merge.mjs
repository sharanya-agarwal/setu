// Merge translated lesson files into src/content/hi/<subject>.json.
//
// Input is a directory of <lessonId>.json files, each the Hindi side of one
// lesson as produced by the translation workflow. This is the only place that
// writes the packs, so it is also where the shape is enforced: anything the
// runtime treats as a key — `answer`, `skill`, `id`, `type` — is stripped rather
// than trusted, because a pack that carries a translated `answer` would break
// marking in a way no test in the app would catch.
//
// Usage: node scripts/hi-merge.mjs <inDir>
import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const HI_DIR = path.join(ROOT, "src", "content", "hi");

const IN = process.argv[2];
if (!IN) {
  console.error("usage: node scripts/hi-merge.mjs <inDir>");
  process.exit(1);
}

const generated = JSON.parse(await fs.readFile(path.join(ROOT, "src", "content", "generated-units.json"), "utf8"));

/** lessonId -> subject, and lessonId -> its unit, so a file lands in the right pack. */
const lessonSubject = new Map();
const lessonUnit = new Map();
for (const [subject, units] of Object.entries(generated)) {
  for (const u of units) {
    for (const l of u.lessons ?? []) {
      lessonSubject.set(l.id, subject);
      lessonUnit.set(l.id, u);
    }
  }
}

const str = (v) => (typeof v === "string" && v.trim() ? v : undefined);
const strArr = (v) => (Array.isArray(v) ? v.map(str).filter(Boolean) : undefined);

/** Keep only fields the runtime is allowed to override. */
function cleanQuestion(hq) {
  const out = {};
  if (str(hq.prompt)) out.prompt = hq.prompt;
  if (str(hq.explanation)) out.explanation = hq.explanation;
  if (str(hq.misconception)) out.misconception = hq.misconception;
  const hints = strArr(hq.hints);
  if (hints && hints.length === 3) out.hints = hints;
  const choices = strArr(hq.choices);
  if (choices && choices.length) out.choices = choices;
  const acceptable = strArr(hq.acceptable);
  if (acceptable && acceptable.length) out.acceptable = acceptable;
  // answer / skill / id / type deliberately dropped: they are keys, not prose.
  return Object.keys(out).length ? out : null;
}

const files = (await fs.readdir(IN)).filter((f) => f.endsWith(".json") && !f.startsWith("_"));
const packs = new Map();
const skipped = [];
let merged = 0;

for (const file of files) {
  let doc;
  try {
    doc = JSON.parse(await fs.readFile(path.join(IN, file), "utf8"));
  } catch (e) {
    skipped.push(`${file}: unparseable (${e.message})`);
    continue;
  }

  const lessonId = doc.lessonId ?? doc.lesson?.id ?? path.basename(file, ".json");
  const subject = lessonSubject.get(lessonId);
  if (!subject) {
    skipped.push(`${file}: lesson "${lessonId}" is not in the English content`);
    continue;
  }

  if (!packs.has(subject)) {
    let existing = { units: {}, lessons: {}, skills: {} };
    try {
      existing = { units: {}, lessons: {}, skills: {}, ...JSON.parse(await fs.readFile(path.join(HI_DIR, `${subject}.json`), "utf8")) };
    } catch {
      /* first pack for this subject */
    }
    packs.set(subject, existing);
  }
  const pack = packs.get(subject);

  const hl = {};
  if (str(doc.title)) hl.title = doc.title;
  const objectives = strArr(doc.objectives);
  if (objectives?.length) hl.objectives = objectives;
  if (Array.isArray(doc.sections)) {
    hl.sections = doc.sections.map((s) => ({ title: str(s?.title), body: str(s?.body) }));
  }
  if (Array.isArray(doc.vocabulary)) {
    hl.vocabulary = doc.vocabulary.map((v) => ({ term: str(v?.term), definition: str(v?.definition) }));
  }
  if (doc.questions && typeof doc.questions === "object") {
    const qs = {};
    for (const [qid, hq] of Object.entries(doc.questions)) {
      const c = cleanQuestion(hq ?? {});
      if (c) qs[qid] = c;
    }
    if (Object.keys(qs).length) hl.questions = qs;
  }

  if (!Object.keys(hl).length) {
    skipped.push(`${file}: nothing translatable in it`);
    continue;
  }
  pack.lessons[lessonId] = hl;
  merged++;

  // Unit title/description, if this file carried them.
  const unit = lessonUnit.get(lessonId);
  if (unit && doc.unit && (str(doc.unit.title) || str(doc.unit.description))) {
    pack.units[unit.id] = {
      ...(pack.units[unit.id] ?? {}),
      ...(str(doc.unit.title) ? { title: doc.unit.title } : {}),
      ...(str(doc.unit.description) ? { description: doc.unit.description } : {}),
    };
  }

  // Skill display labels, keyed by the canonical English tag.
  if (doc.skills && typeof doc.skills === "object") {
    for (const [en, hi] of Object.entries(doc.skills)) if (str(hi)) pack.skills[en] = hi;
  }
}

for (const [subject, pack] of packs) {
  if (!Object.keys(pack.skills ?? {}).length) delete pack.skills;
  await fs.writeFile(path.join(HI_DIR, `${subject}.json`), JSON.stringify(pack, null, 1), "utf8");
  console.log(`  ${subject}.json: ${Object.keys(pack.lessons).length} lesson(s), ${Object.keys(pack.units).length} unit(s)`);
}

console.log(`merged ${merged} of ${files.length} file(s)`);
for (const s of skipped) console.log(`  SKIPPED ${s}`);
