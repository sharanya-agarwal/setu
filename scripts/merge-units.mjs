// Merge authored unit JSON (scripts/authored/*.json) into src/content/generated-units.json.
// Assigns collision-proof ids, injects band + colors, and validates grading rules.
// Usage: node scripts/merge-units.mjs
import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const AUTHORED = path.join(__dirname, "authored");
const OUT = path.join(ROOT, "src", "content", "generated-units.json");

const PALETTE = ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b", "#22c55e", "#06b6d4", "#ef4444", "#14b8a6"];
const slug = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
const norm = (s) => String(s).trim().toLowerCase().replace(/\s+/g, " ");

const errors = [];
const warns = [];

function fixQuestion(q, lessonId, qi) {
  const id = `q${qi + 1}`;
  const out = { id, type: q.type, prompt: q.prompt, answer: String(q.answer), hints: q.hints, explanation: q.explanation, skill: q.skill, difficulty: q.difficulty };
  if (Array.isArray(q.acceptable) && q.acceptable.length) out.acceptable = q.acceptable.map(String);
  if (q.misconception) out.misconception = q.misconception;
  if (!Array.isArray(q.hints) || q.hints.length !== 3) { errors.push(`${lessonId}/${id}: hints must be 3`); return null; }
  if (![1, 2, 3].includes(q.difficulty)) out.difficulty = Math.min(3, Math.max(1, Number(q.difficulty) || 2));
  if (q.type === "mcq") {
    if (!Array.isArray(q.choices) || q.choices.length < 3) { errors.push(`${lessonId}/${id}: mcq needs 3-4 choices`); return null; }
    out.choices = q.choices.map(String);
    if (!out.choices.includes(out.answer)) {
      const m = out.choices.find((c) => norm(c) === norm(out.answer));
      if (m) out.answer = m;
      else { errors.push(`${lessonId}/${id}: mcq answer "${out.answer}" not in choices [${out.choices.join(" | ")}]`); return null; }
    }
  } else if (q.type === "numeric") {
    // Normalize Unicode minus/dashes (− U+2212, – U+2013, — U+2014) to ASCII "-" so parseFloat works.
    out.answer = out.answer.replace(/[−–—]/g, "-");
    if (isNaN(parseFloat(out.answer.replace(/[, ]/g, "")))) { errors.push(`${lessonId}/${id}: numeric answer not a number: "${out.answer}"`); return null; }
  } else if (q.type === "text") {
    if (!out.answer.trim()) { errors.push(`${lessonId}/${id}: empty text answer`); return null; }
  } else { errors.push(`${lessonId}/${id}: bad type ${q.type}`); return null; }
  return out;
}

function buildUnit(raw, subjectId, band, colorIdx) {
  const bandShort = String(band).replace(/-/g, "");
  const unitId = `gen-${subjectId}-${bandShort}-${slug(raw.title)}`;
  const lessons = (raw.lessons || []).map((l, li) => {
    const lessonId = `${unitId}-l${li + 1}`;
    const questions = (l.questions || []).map((q, qi) => fixQuestion(q, lessonId, qi)).filter(Boolean);
    if (questions.length < 5) warns.push(`${lessonId}: only ${questions.length} valid questions`);
    return {
      id: lessonId,
      title: l.title,
      minutes: Math.min(35, Math.max(8, Number(l.minutes) || 18)),
      objectives: l.objectives || [],
      sections: (l.sections || []).map((s) => ({ kind: s.kind, title: s.title, body: s.body })),
      questions,
      vocabulary: (l.vocabulary || []).map((v) => ({ term: v.term, definition: v.definition })),
    };
  });
  return {
    id: unitId,
    title: raw.title,
    description: raw.description,
    color: PALETTE[colorIdx % PALETTE.length],
    band,
    lessons,
    // Language Acquisition units say which language they TEACH (spanish / french / ...).
    // Without this tag a French unit would show to every student whatever they picked.
    ...(raw.language ? { language: raw.language } : {}),
  };
}

async function main() {
  let files = [];
  try { files = (await fs.readdir(AUTHORED)).filter((f) => f.endsWith(".json")); } catch { files = []; }
  files.sort();
  const bySubject = {};
  const seenUnitIds = new Set();
  let unitCount = 0, lessonCount = 0, qCount = 0;

  for (const f of files) {
    const data = JSON.parse(await fs.readFile(path.join(AUTHORED, f), "utf8"));
    const { subjectId, band, units } = data;
    if (!subjectId || !band || !Array.isArray(units)) { errors.push(`${f}: bad shape`); continue; }
    bySubject[subjectId] ??= [];
    units.forEach((raw, i) => {
      const u = buildUnit(raw, subjectId, band, bySubject[subjectId].length);
      if (seenUnitIds.has(u.id)) { warns.push(`dup unit id ${u.id} (skipped)`); return; }
      seenUnitIds.add(u.id);
      bySubject[subjectId].push(u);
      unitCount++; lessonCount += u.lessons.length; qCount += u.lessons.reduce((n, l) => n + l.questions.length, 0);
    });
  }

  await fs.writeFile(OUT, JSON.stringify(bySubject, null, 2) + "\n", "utf8");
  console.log(`merged ${files.length} files -> ${unitCount} units, ${lessonCount} lessons, ${qCount} questions`);
  console.log("subjects:", Object.fromEntries(Object.entries(bySubject).map(([k, v]) => [k, v.length + " units"])));
  if (warns.length) console.log(`\nWARNINGS (${warns.length}):\n` + warns.slice(0, 40).join("\n"));
  if (errors.length) { console.log(`\nERRORS (${errors.length}):\n` + errors.slice(0, 60).join("\n")); }
  else console.log("\nno validation errors ✓");
}
main().catch((e) => { console.error(e); process.exit(1); });
