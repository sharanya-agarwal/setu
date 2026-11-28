/**
 * i18n coverage check.
 *
 * `t(key, fallback)` deliberately falls back to English so a missing translation never
 * blanks the UI — but that also means a typo'd key, or a key with no Hindi, looks
 * completely fine in English and silently stays English in Hindi. This script makes
 * that visible.
 *
 * Usage: node scripts/check-i18n.mjs
 * Exits non-zero if any key used in the app is missing from either dictionary.
 */
import { promises as fs } from "fs";
import path from "path";

const SRC = path.join(process.cwd(), "src");
const I18N = path.join(SRC, "lib", "i18n.tsx");

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    // Only .tsx — translations are UI-only, and scanning .ts files picks up
    // unrelated dotted strings (email domains in lib/email.ts looked like keys).
    else if (/\.tsx$/.test(e.name)) out.push(p);
  }
  return out;
}

/** Pull the keys out of one `const NAME: Record<string, string> = { ... };` block. */
function dictKeys(src, name) {
  const start = src.indexOf(`const ${name}: Record<string, string> = {`);
  if (start < 0) throw new Error(`dictionary ${name} not found`);
  const end = src.indexOf("\n};", start);
  const body = src.slice(start, end);
  return new Set([...body.matchAll(/"([a-zA-Z]+\.[a-zA-Z.]+)":/g)].map((m) => m[1]));
}

const i18nSrc = await fs.readFile(I18N, "utf8");
const en = dictKeys(i18nSrc, "EN");
const hi = dictKeys(i18nSrc, "HI");

// Any dotted string literal that looks like a key counts as a use — keys reach `t()`
// indirectly too (the nav arrays carry them as `k:`, the greeting picks one at runtime),
// so matching only `t("…")` would report those as dead.
const used = new Map(); // key -> files
for (const f of await walk(SRC)) {
  if (f === I18N) continue;
  const src = await fs.readFile(f, "utf8");
  const rel = path.relative(process.cwd(), f).split(path.sep).join("/");
  for (const m of src.matchAll(/"([a-zA-Z]+\.[a-zA-Z.]+)"/g)) {
    const key = m[1];
    // Ignore import paths, file names and other dotted strings that aren't keys.
    if (!en.has(key) && !hi.has(key) && !/^(nav|common|dash|learn|mastery|test|settings)\./.test(key)) continue;
    if (!used.has(key)) used.set(key, new Set());
    used.get(key).add(rel);
  }
}

const missingEn = [...used.keys()].filter((k) => !en.has(k));
const missingHi = [...used.keys()].filter((k) => !hi.has(k));
const enNotHi = [...en].filter((k) => !hi.has(k));
const unused = [...en].filter((k) => !used.has(k));

console.log(`Keys in EN: ${en.size} · in HI: ${hi.size} · used in app: ${used.size}`);

let bad = false;
if (missingEn.length) {
  bad = true;
  console.log(`\nUSED BUT NOT IN EN (${missingEn.length}) — these render the raw key:`);
  for (const k of missingEn) console.log(`  ${k}  <- ${[...used.get(k)].join(", ")}`);
}
if (missingHi.length) {
  bad = true;
  console.log(`\nUSED BUT NOT IN HI (${missingHi.length}) — these stay English when Hindi is on:`);
  for (const k of missingHi) console.log(`  ${k}  <- ${[...used.get(k)].join(", ")}`);
}
if (enNotHi.length) {
  bad = true;
  console.log(`\nIN EN BUT NOT HI (${enNotHi.length}):`);
  for (const k of enNotHi) console.log(`  ${k}`);
}
if (unused.length) {
  console.log(`\nDefined but never used (${unused.length}) — dead weight, or a screen still hardcoded:`);
  for (const k of unused) console.log(`  ${k}`);
}

console.log(bad ? "\nI18N_CHECK_FAILED" : "\nI18N_CHECK_OK");
process.exit(bad ? 1 : 0);
