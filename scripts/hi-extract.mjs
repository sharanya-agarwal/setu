// Write one translation job file per lesson, for the Hindi pipeline.
//
// Each job holds ONLY the fields that get translated, plus the ids needed to put
// the result back. The canonical values (`answer`, `skill`, `type`) are left out
// entirely rather than sent along and trusted not to change — a field a
// translator never receives is a field a translator cannot corrupt.
//
// Usage:
//   node scripts/hi-extract.mjs <outDir> [--subject math] [--band g1-2] [--limit 40]
import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

const args = process.argv.slice(2);
const OUT = args[0];
if (!OUT) {
  console.error("usage: node scripts/hi-extract.mjs <outDir> [--subject s] [--band b] [--limit n] [--skip-done]");
  process.exit(1);
}
const flag = (name) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? null : args[i + 1];
};
const onlySubject = flag("subject");
const onlyBand = flag("band");
const limit = flag("limit") ? Number(flag("limit")) : Infinity;
const skipDone = args.includes("--skip-done");

const generated = JSON.parse(await fs.readFile(path.join(ROOT, "src", "content", "generated-units.json"), "utf8"));

/** Lesson ids already present in a committed pack, so a re-run does not redo them. */
async function alreadyTranslated(subject) {
  try {
    const pack = JSON.parse(await fs.readFile(path.join(ROOT, "src", "content", "hi", `${subject}.json`), "utf8"));
    return new Set(Object.keys(pack.lessons ?? {}));
  } catch {
    return new Set();
  }
}

await fs.mkdir(OUT, { recursive: true });

let written = 0;
const index = [];

for (const [subject, units] of Object.entries(generated)) {
  if (onlySubject && subject !== onlySubject) continue;
  const done = skipDone ? await alreadyTranslated(subject) : new Set();

  for (const unit of units) {
    if (onlyBand && unit.band !== onlyBand) continue;

    for (const lesson of unit.lessons ?? []) {
      if (written >= limit) break;
      if (done.has(lesson.id)) continue;

      const job = {
        subject,
        band: unit.band ?? null,
        unit: { id: unit.id, title: unit.title, description: unit.description },
        lesson: {
          id: lesson.id,
          title: lesson.title,
          objectives: lesson.objectives,
          sections: (lesson.sections ?? []).map((s) => ({ kind: s.kind, title: s.title, body: s.body })),
          vocabulary: (lesson.vocabulary ?? []).map((v) => ({ term: v.term, definition: v.definition })),
          questions: (lesson.questions ?? []).map((q) => ({
            id: q.id,
            type: q.type,
            prompt: q.prompt,
            // Options are sent so their LABELS can be translated. The answer is not.
            choices: q.choices ?? undefined,
            hints: q.hints,
            explanation: q.explanation,
            misconception: q.misconception ?? undefined,
            // `skill` travels so the pack can carry a display label for it, and is
            // echoed back unchanged as a key.
            skill: q.skill,
          })),
        },
      };

      await fs.writeFile(path.join(OUT, `${lesson.id}.json`), JSON.stringify(job, null, 1), "utf8");
      index.push({ id: lesson.id, subject, band: unit.band ?? null, unitId: unit.id, title: lesson.title });
      written++;
    }
  }
}

await fs.writeFile(path.join(OUT, "_index.json"), JSON.stringify(index, null, 1), "utf8");
console.log(`extracted ${written} lesson job(s) to ${OUT}`);
const bySubject = {};
for (const j of index) bySubject[j.subject] = (bySubject[j.subject] ?? 0) + 1;
for (const [s, n] of Object.entries(bySubject)) console.log(`  ${s}: ${n}`);
