// Validate the Hindi lesson packs in src/content/hi/*.json against the English source.
//
// Machine translation of teaching material fails in ways that are invisible when
// you skim the output but fatal in a lesson: a number changes, a **bold** marker
// is dropped, an option list comes back with three items instead of four so the
// labels pair up with the wrong values. None of those throw at runtime — they
// just quietly teach the wrong thing to the students who read Hindi.
//
// So every pack is checked mechanically before it ships.
//
// Usage: node scripts/hi-validate.mjs [subject...]
import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const HI_DIR = path.join(ROOT, "src", "content", "hi");

const SUBJECTS = ["math", "science", "english", "societies", "language", "arts", "phe", "design", "accountancy", "business", "economics"];

const errors = [];
const warns = [];
const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);

/** Every English unit and lesson, keyed by id, across generated + hand-authored content. */
async function loadEnglish() {
  const generated = JSON.parse(await fs.readFile(path.join(ROOT, "src", "content", "generated-units.json"), "utf8"));
  const units = new Map();
  const lessons = new Map();
  const lessonSubject = new Map();

  for (const [subjectId, list] of Object.entries(generated)) {
    for (const u of list) {
      units.set(u.id, u);
      for (const l of u.lessons ?? []) {
        lessons.set(l.id, l);
        lessonSubject.set(l.id, subjectId);
      }
    }
  }
  return { units, lessons, lessonSubject };
}

const DEVANAGARI = /[ऀ-ॿ]/;
/*
 * Integers and decimals. The trailing "." of a sentence is not part of the
 * number because \.\d+ needs a digit after the dot, so "worth 500." yields 500 —
 * an earlier version used a lookahead here that silently dropped every
 * sentence-final number and made this whole check lie.
 */
const NUMBERS = /\d+(?:\.\d+)?/g;
/* A translator may write Devanagari digits; ०-९ mean the same as 0-9. */
const asciiDigits = (s) => String(s).replace(/[०-९]/g, (d) => String("०१२३४५६७८९".indexOf(d)));

/*
 * English number WORDS, which Hindi routinely renders as numerals.
 *
 * "Skip count in threes" is natural English; the Hindi is "3 की छलांग गिनती",
 * because Hindi has no comfortable plural-numeral form like "threes". Without
 * this map that correct translation looks like an invented 3 and gets rejected —
 * it wrongly failed a whole division lesson before this was added.
 *
 * These only ever WIDEN what the English is considered to contain, so adding a
 * word here can remove a false error but can never create a new one.
 */
const WORD_NUMBERS = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8,
  nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
  sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30,
  forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
  hundred: 100, thousand: 1000,
  // the "count in Ns" plurals, which are the ones that actually bite
  twos: 2, threes: 3, fours: 4, fives: 5, sixes: 6, sevens: 7, eights: 8, nines: 9,
  tens: 10, elevens: 11, twelves: 12, twenties: 20, hundreds: 100, thousands: 1000,
  // ordinals and multipliers
  first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7,
  eighth: 8, ninth: 9, tenth: 10, twice: 2, double: 2, triple: 3,
};

const numbersIn = (s) => (asciiDigits(s).match(NUMBERS) ?? []).sort();

/** Numerals the English states, plus the ones it spells out as words. */
function englishNumbers(en) {
  const out = numbersIn(en);
  for (const w of String(en).toLowerCase().match(/[a-z]+/g) ?? []) {
    if (w in WORD_NUMBERS) out.push(String(WORD_NUMBERS[w]));
  }
  return out.sort();
}
const boldCount = (s) => (String(s).match(/\*\*/g) ?? []).length;

/**
 * The checks that catch real damage. `label` identifies the field so a failure
 * points at exactly which string to fix.
 */
function checkString(label, en, hi, { requireHindi = true } = {}) {
  if (hi == null) return;
  if (typeof hi !== "string") {
    err(`${label}: expected a string, got ${typeof hi}`);
    return;
  }
  if (!hi.trim()) {
    err(`${label}: empty translation`);
    return;
  }

  // A string that came back byte-identical was almost certainly not translated.
  // Short numeric or symbolic strings ("4", "607", "10 x 10") legitimately are.
  if (hi === en && requireHindi && en.length > 24 && /[a-z]{4}/i.test(en)) {
    warn(`${label}: identical to English — probably untranslated`);
  } else if (requireHindi && en.length > 24 && /[a-z]{4}/i.test(en) && !DEVANAGARI.test(hi)) {
    err(`${label}: no Devanagari in a translated field`);
  }

  /*
   * The two directions use different pools, because they are asking different
   * questions.
   *
   * "Did the Hindi invent a number?" is checked against numerals AND spelled-out
   * words, since "count in threes" legitimately becomes "3 की छलांग गिनती".
   *
   * "Did the Hindi drop a number?" is checked against literal NUMERALS only. An
   * English word-form that has no Hindi counterpart is not a dropped number, and
   * counting it as one buried the real signal under 900 warnings.
   */
  const invented = [];
  const pool = englishNumbers(en);
  for (const n of numbersIn(hi)) {
    const at = pool.indexOf(n);
    if (at === -1) invented.push(n);
    else pool.splice(at, 1);
  }
  if (invented.length) {
    err(`${label}: Hindi contains number(s) not in the English: [${invented.join(", ")}]`);
  }

  const hiPool = numbersIn(hi);
  const dropped = [];
  for (const n of numbersIn(en)) {
    const at = hiPool.indexOf(n);
    if (at === -1) dropped.push(n);
    else hiPool.splice(at, 1);
  }
  if (dropped.length) {
    warn(`${label}: numeral(s) in English absent from Hindi (spelled as words?): [${dropped.join(", ")}]`);
  }

  // Unbalanced bold renders as literal asterisks in the lesson body.
  if (boldCount(hi) % 2 !== 0) err(`${label}: odd number of ** markers (unclosed bold)`);
  if (boldCount(en) !== boldCount(hi)) {
    warn(`${label}: ${boldCount(en) / 2} bold spans in English, ${boldCount(hi) / 2} in Hindi`);
  }
}

function checkLesson(subject, lessonId, en, hi) {
  const at = `${subject}/${lessonId}`;

  checkString(`${at}.title`, en.title, hi.title, { requireHindi: false });

  if (hi.objectives) {
    if (hi.objectives.length !== en.objectives.length) {
      err(`${at}.objectives: ${en.objectives.length} in English, ${hi.objectives.length} in Hindi`);
    } else {
      hi.objectives.forEach((o, i) => checkString(`${at}.objectives[${i}]`, en.objectives[i], o));
    }
  }

  if (hi.sections) {
    if (hi.sections.length !== en.sections.length) {
      err(`${at}.sections: ${en.sections.length} in English, ${hi.sections.length} in Hindi`);
    } else {
      hi.sections.forEach((s, i) => {
        checkString(`${at}.sections[${i}].title`, en.sections[i].title, s.title, { requireHindi: false });
        checkString(`${at}.sections[${i}].body`, en.sections[i].body, s.body);
      });
    }
  }

  if (hi.vocabulary) {
    const envocab = en.vocabulary ?? [];
    if (hi.vocabulary.length !== envocab.length) {
      err(`${at}.vocabulary: ${envocab.length} in English, ${hi.vocabulary.length} in Hindi`);
    } else {
      hi.vocabulary.forEach((v, i) => {
        checkString(`${at}.vocabulary[${i}].term`, envocab[i].term, v.term, { requireHindi: false });
        checkString(`${at}.vocabulary[${i}].definition`, envocab[i].definition, v.definition);
      });
    }
  }

  for (const [qid, hq] of Object.entries(hi.questions ?? {})) {
    const eq = en.questions.find((q) => q.id === qid);
    if (!eq) {
      err(`${at}: question "${qid}" does not exist in the English lesson`);
      continue;
    }
    const qat = `${at}/${qid}`;

    checkString(`${qat}.prompt`, eq.prompt, hq.prompt);
    checkString(`${qat}.explanation`, eq.explanation, hq.explanation);
    if (hq.misconception) checkString(`${qat}.misconception`, eq.misconception ?? "", hq.misconception, { requireHindi: false });

    if (hq.hints) {
      if (hq.hints.length !== 3) err(`${qat}.hints: must be exactly 3, got ${hq.hints.length}`);
      else hq.hints.forEach((h, i) => checkString(`${qat}.hints[${i}]`, eq.hints[i], h));
    }

    // Display labels are positional against the English options. A different
    // length means label i would be shown for value i of a different list.
    if (hq.choices) {
      if (eq.type !== "mcq") err(`${qat}.choices: supplied for a ${eq.type} question`);
      else if (hq.choices.length !== (eq.choices ?? []).length) {
        err(`${qat}.choices: ${(eq.choices ?? []).length} in English, ${hq.choices.length} in Hindi — labels would mispair`);
      }
    }

    // The canonical answer must never be translated: marking.ts compares against
    // the English value server-side.
    if ("answer" in hq) err(`${qat}: packs must not contain "answer" — it is the canonical value`);
    if ("skill" in hq) err(`${qat}: packs must not contain "skill" — mastery is keyed on it`);

    if (hq.acceptable && eq.type === "mcq") {
      warn(`${qat}.acceptable: ignored for mcq (the option is submitted, not typed)`);
    }
  }
}

const wanted = process.argv.slice(2).length ? process.argv.slice(2) : SUBJECTS;
const { units, lessons, lessonSubject } = await loadEnglish();

let packed = 0;
for (const subject of wanted) {
  const file = path.join(HI_DIR, `${subject}.json`);
  let pack;
  try {
    pack = JSON.parse(await fs.readFile(file, "utf8"));
  } catch (e) {
    err(`${subject}.json: cannot read or parse — ${e.message}`);
    continue;
  }

  for (const [unitId, hu] of Object.entries(pack.units ?? {})) {
    const eu = units.get(unitId);
    if (!eu) {
      err(`${subject}: unit "${unitId}" does not exist in the English content`);
      continue;
    }
    checkString(`${subject}/${unitId}.title`, eu.title, hu.title, { requireHindi: false });
    checkString(`${subject}/${unitId}.description`, eu.description, hu.description);
  }

  for (const [lessonId, hl] of Object.entries(pack.lessons ?? {})) {
    const el = lessons.get(lessonId);
    if (!el) {
      err(`${subject}: lesson "${lessonId}" does not exist in the English content`);
      continue;
    }
    if (lessonSubject.get(lessonId) !== subject) {
      err(`${subject}: lesson "${lessonId}" belongs to ${lessonSubject.get(lessonId)}, not ${subject}`);
      continue;
    }
    packed++;
    checkLesson(subject, lessonId, el, hl);
  }
}

const totalLessons = lessons.size;
console.log(`Hindi packs: ${packed} of ${totalLessons} generated lessons translated (${((packed / totalLessons) * 100).toFixed(1)}%)`);
for (const w of warns) console.log(`  WARN  ${w}`);
for (const e of errors) console.log(`  ERROR ${e}`);
console.log(errors.length ? `\nFAILED with ${errors.length} error(s), ${warns.length} warning(s)` : `\nOK — ${warns.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
