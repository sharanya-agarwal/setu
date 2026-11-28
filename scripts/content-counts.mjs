/**
 * Regenerates src/content/counts.generated.json — the honest size of Setu.
 *
 * The landing page wants to say how much content there is, but it must not
 * import the content to find out: generated-units.json alone is ~4.4MB, and
 * pulling it into the signed-out home page bundle would make the first page a signed-out
 * visitor sees the heaviest one in the app. So the counts are computed here, at
 * author time, into a file small enough to ship anywhere.
 *
 * It counts the REAL exported SUBJECTS rather than reading generated-units.json
 * directly. That distinction matters and was got wrong once: the JSON holds 68
 * units, but src/content/index.ts merges it with eight hand-written subject
 * files under a rule that retires thin primary placeholders, and the merged
 * library the app actually serves is substantially bigger. Counting the JSON
 * understated the product by a wide margin. Rather than reimplement that merge
 * here — a second copy that would silently drift — this compiles the actual
 * modules with the TypeScript already in devDependencies and reads SUBJECTS.
 *
 * Run after adding or editing units:  npm run counts
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
import { createRequire } from "node:module";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const require = createRequire(import.meta.url);
const ts = require("typescript");

/** Compile and evaluate one content module, resolving only the imports it really uses. */
const cache = new Map();
function load(file) {
  if (cache.has(file)) return cache.get(file);
  const js = ts.transpileModule(readFileSync(file, "utf8"), {
    // esModuleInterop matters: index.ts uses a DEFAULT import for the units JSON,
    // and without it the emitted code reads `.default` off a plain object and the
    // merge silently sees no generated units at all.
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText;

  const module = { exports: {} };
  cache.set(file, module.exports);
  const localRequire = (spec) => {
    // `@/lib/types` is imported for types only, so nothing is needed at runtime.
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

const bySubject = {};
let units = 0;
let lessons = 0;
let questions = 0;

for (const subject of SUBJECTS) {
  let l = 0;
  let q = 0;
  for (const unit of subject.units) {
    for (const lesson of unit.lessons) {
      l += 1;
      q += lesson.questions.length;
    }
  }
  bySubject[subject.id] = { name: subject.name, accent: subject.accent, units: subject.units.length, lessons: l, questions: q };
  units += subject.units.length;
  lessons += l;
  questions += q;
}

// Refuse to write a count that is obviously broken. A page that says "0 lessons"
// is worse than one that keeps last week's true number, so fail loudly instead.
// "Subjects" counts only subjects with units in them: the commerce subjects
// (accountancy, business, economics) are registered before their units are
// authored, and an empty subject must not inflate the landing page's number.
const withContent = SUBJECTS.filter((s) => s.units.length > 0).length;
if (SUBJECTS.length < 8 || withContent < 8 || units === 0 || lessons === 0 || questions === 0) {
  console.error(`content-counts: refusing to write a suspicious count (${withContent}/${SUBJECTS.length} subjects, ${lessons} lessons, ${questions} questions)`);
  process.exit(1);
}

const out = { subjects: withContent, units, lessons, questions, bySubject };
writeFileSync(join(root, "src/content/counts.generated.json"), JSON.stringify(out, null, 2) + "\n", "utf8");
console.log(`${out.subjects} subjects, ${out.units} units, ${out.lessons} lessons, ${out.questions} questions`);
for (const [id, s] of Object.entries(bySubject)) {
  console.log(`  ${id.padEnd(10)} ${String(s.units).padStart(3)} units  ${String(s.lessons).padStart(4)} lessons  ${String(s.questions).padStart(5)} questions`);
}
