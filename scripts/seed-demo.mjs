#!/usr/bin/env node
/**
 * npm run seed:demo
 *
 * Creates one fictional demo class in data/setu-db.json:
 *   - a demo teacher (educator account) who owns the class,
 *   - 12 fictional students, Classes 3 to 5, at a spread of levels and last-studied dates,
 *   - a demo parent whose shared phone has two of the children on it.
 *
 * Every name ends in "(Demo)", every email is on the reserved .test domain, and every
 * phone number starts "+91 00000", which no real Indian mobile number does. No real
 * person's data is used anywhere.
 *
 * Logins (random passwords, new on every run) are written to data/demo-logins.txt.
 * data/ is git-ignored, so they never reach the repository.
 *
 * Safe to re-run: earlier demo records (demo: true) are removed first; accounts that are
 * not demo accounts are left untouched.
 */
import { promises as fs } from "fs";
import path from "path";
import { randomBytes, scryptSync } from "crypto";

const ROOT = process.cwd();
const DB_PATH = path.join(ROOT, "data", "setu-db.json");
const LOGINS_PATH = path.join(ROOT, "data", "demo-logins.txt");
const DAY = 86_400_000;
const NOW = Date.now();

const id = () => randomBytes(8).toString("hex");
const password = () => randomBytes(9).toString("base64url");
function hash(pw) {
  const salt = randomBytes(16).toString("hex");
  return { passHash: scryptSync(pw, salt, 64).toString("hex"), salt };
}
/** Local yyyy-mm-dd, the same format the app writes to lastStudyDay. */
function dayKey(ms) {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// The lessons the demo draws on: the beginner science unit that holds the journey lesson
// ("Water: sources, uses and saving water") and one beginner maths unit.
const WATER_LESSON = "gen-science-g12-food-water-and-air-l3";
const LESSONS = [
  { id: "gen-science-g12-food-water-and-air-l1", skills: ["Food groups", "Balanced diet"] },
  { id: "gen-science-g12-food-water-and-air-l2", skills: ["Food sources", "Plant parts we eat"] },
  { id: WATER_LESSON, skills: ["Water sources", "Saving water", "Water uses"] },
  { id: "gen-math-g12-numbers-to-1000-and-place-value-l1", skills: ["Place value places", "Build a number"] },
  { id: "gen-math-g12-numbers-to-1000-and-place-value-l2", skills: ["Read numbers in words", "Zero placeholder"] },
];

/**
 * The class. level = rough share of answers right (0..1); lessons = how many of LESSONS
 * are done; daysAgo = last studied (null = never). consent: whether a parent has said yes
 * to optional features. reading: the read-aloud pattern (see readingAttempts below).
 */
const STUDENTS = [
  { key: "asha", name: "Asha (Demo)", grade: 4, level: 0.85, lessons: 4, daysAgo: 0, consent: true, journey: true, reading: "none" },
  { key: "bhola", name: "Bhola (Demo)", grade: 3, level: 0.35, lessons: 1, daysAgo: 9, consent: true, reading: "none" },
  { key: "chhaya", name: "Chhaya (Demo)", grade: 5, level: 0.55, lessons: 3, daysAgo: 1, consent: true, reading: "gap" },
  { key: "dinesh", name: "Dinesh (Demo)", grade: 5, level: 0.9, lessons: 5, daysAgo: 2, consent: true, reading: "none" },
  { key: "gita", name: "Gita (Demo)", grade: 3, level: 0.45, lessons: 2, daysAgo: 5, consent: false, reading: "few" },
  { key: "hari", name: "Hari (Demo)", grade: 4, level: 0.6, lessons: 2, daysAgo: 6, consent: true, reading: "none" },
  { key: "kamla", name: "Kamla (Demo)", grade: 5, level: 0.75, lessons: 4, daysAgo: 3, consent: true, reading: "none" },
  { key: "lakhan", name: "Lakhan (Demo)", grade: 4, level: 0.3, lessons: 1, daysAgo: 7, consent: true, reading: "none" },
  { key: "meena", name: "Meena (Demo)", grade: 3, level: 0.65, lessons: 3, daysAgo: 4, consent: true, sibling: true, reading: "none" },
  { key: "ramu", name: "Ramu (Demo)", grade: 4, level: 0.5, lessons: 2, daysAgo: 8, consent: false, reading: "gap" },
  { key: "sunita", name: "Sunita (Demo)", grade: 5, level: 0.7, lessons: 3, daysAgo: 0, consent: true, reading: "none" },
  { key: "tulsi", name: "Tulsi (Demo)", grade: 4, level: 0.4, lessons: 0, daysAgo: 2, consent: false, reading: "none" },
];

/**
 * Read-aloud patterns, all made up:
 *   gap  - 8 answers with read-aloud on (7 right) and 8 with it off (3 right) on the
 *          water lesson. With consent (Chhaya) this is the teacher-note case; without
 *          consent (Ramu) the note must not appear.
 *   few  - 3 answers in all: too few for any note (Gita).
 *   none - no read-aloud history.
 */
function readingAttempts(kind, baseMs) {
  const qs = [
    ["q1", "Water sources"],
    ["q3", "Saving water"],
    ["q4", "Water uses"],
    ["q5", "Saving water"],
  ];
  const out = [];
  const add = (i, readAloud, correct) => {
    const [questionId, skill] = qs[i % qs.length];
    out.push({ at: baseMs - (20 - out.length) * 60_000, lessonId: WATER_LESSON, questionId, skill, readAloud, correct });
  };
  if (kind === "gap") {
    for (let i = 0; i < 8; i++) add(i, false, i < 3);
    for (let i = 0; i < 8; i++) add(i, true, i < 7);
  } else if (kind === "few") {
    add(0, true, true);
    add(1, false, false);
    add(2, true, false);
  }
  return out;
}

function stateFor(s) {
  const last = s.daysAgo === null ? null : NOW - s.daysAgo * DAY - 2 * 3600_000;
  const done = LESSONS.slice(0, s.lessons);
  const lessonProgress = {};
  const skillStats = {};
  const mastery = {};
  const lessonsStarted = {};
  const dailyActivity = {};
  done.forEach((l, i) => {
    const at = (last ?? NOW) - (done.length - 1 - i) * 2 * DAY;
    const score = Math.round(s.level * 100);
    lessonProgress[l.id] = { lessonId: l.id, completed: true, bestScore: score, attempts: 1, lastAt: at, completedAt: at };
    lessonsStarted[l.id] = at - 30 * 60_000;
    dailyActivity[dayKey(at)] = (dailyActivity[dayKey(at)] ?? 0) + 20;
    for (const skill of l.skills) {
      const attempts = 4;
      const correct = Math.max(0, Math.min(attempts, Math.round(s.level * attempts)));
      skillStats[skill] = { correct, attempts };
      mastery[skill] = Math.round(s.level * 100);
    }
  });
  const reading = readingAttempts(s.reading, last ?? NOW);
  for (const a of reading) {
    const st = (skillStats[a.skill] ??= { correct: 0, attempts: 0 });
    st.attempts += 1;
    if (a.correct) st.correct += 1;
  }
  return {
    name: s.name,
    grade: `Grade ${s.grade}`,
    onboarded: s.daysAgo !== null,
    goals: [],
    plan: "free",
    xp: s.lessons * 20,
    streak: s.daysAgo === 0 ? 2 : 0,
    lastStudyDay: last === null ? "" : dayKey(last),
    lessonProgress,
    mastery,
    skillStats,
    lessonsStarted,
    dailyActivity,
    ...(s.daysAgo !== null ? { firstRunAt: NOW - 30 * DAY } : {}),
    mistakes: [],
    reviewQueue: [],
    examHistory: [],
    notes: {},
    readingAttempts: reading,
    settings: {},
  };
}

async function readDb() {
  try {
    const parsed = JSON.parse(await fs.readFile(DB_PATH, "utf8"));
    if (!parsed || !Array.isArray(parsed.users)) throw new Error("data/setu-db.json is not a Setu database");
    return parsed;
  } catch (e) {
    if (e?.code === "ENOENT") return { users: [], sessions: {}, states: {}, homework: [], reports: [], schoolClasses: [], notifications: [], activity: [] };
    throw e;
  }
}

async function writeAtomic(file, text) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.${randomBytes(6).toString("hex")}.tmp`;
  await fs.writeFile(tmp, text, "utf8");
  await fs.rename(tmp, file);
}

async function main() {
  const db = await readDb();

  // 1. Remove earlier demo records (and anything that pointed at them).
  const oldDemo = new Set(db.users.filter((u) => u.demo).map((u) => u.id));
  db.users = db.users.filter((u) => !u.demo);
  for (const uid of oldDemo) delete db.states[uid];
  for (const [tok, uid] of Object.entries(db.sessions ?? {})) if (oldDemo.has(uid)) delete db.sessions[tok];
  db.schoolClasses = (db.schoolClasses ?? []).filter((k) => !k.demo);
  db.activity = (db.activity ?? []).filter((a) => !oldDemo.has(a.userId));
  db.notifications = (db.notifications ?? []).filter((n) => !oldDemo.has(n.userId));
  db.consentLog = (db.consentLog ?? []).filter((r) => !oldDemo.has(r.childId));
  db.parentLinkRequests = (db.parentLinkRequests ?? []).filter((r) => !oldDemo.has(r.childId) && !oldDemo.has(r.parentId));
  for (const u of db.users) if (u.children) u.children = u.children.filter((c) => !oldDemo.has(c));

  const logins = [];
  const account = (role, name, email, extra = {}) => {
    const pw = password();
    const u = { id: id(), email, ...hash(pw), name, grade: extra.grade ?? "", goals: [], plan: extra.plan ?? "free", role, createdAt: NOW - 30 * DAY, passwordChangedAt: NOW - 30 * DAY, demo: true, ...extra };
    db.users.push(u);
    logins.push({ role, name, email, pw, journey: !!extra.__journey });
    delete u.__journey;
    return u;
  };

  // 2. Teacher and class.
  const teacher = account("educator", "Demo Teacher", "teacher.demo@setu.test", {
    grade: "",
    educator: { subjects: ["science", "math", "english"], rate: 0, grades: ["g1-2", "g3-5"] },
  });
  const klass = { id: id(), name: "Demo class: Classes 3-5, one room", teacherId: teacher.id, studentIds: [], createdAt: NOW - 30 * DAY, demo: true };
  db.schoolClasses.push(klass);

  // 3. Students. Phone numbers: "+91 00000 0NNNN" is visibly fake. Two children share
  //    one family phone (the demo parent's).
  const FAMILY_PHONE = "+91 00000 01000";
  const birthFor = (grade) => {
    // A child in Class N is roughly N + 5 years old; month fixed so the age is stable.
    const d = new Date(NOW);
    return { birthYear: d.getFullYear() - (grade + 5) - 1, birthMonth: 6 };
  };
  const kids = {};
  STUDENTS.forEach((s, i) => {
    const shared = s.journey || s.sibling;
    const u = account("student", s.name, `${s.key}.demo@setu.test`, {
      grade: `Grade ${s.grade}`,
      classId: klass.id,
      parentPhone: shared ? FAMILY_PHONE : `+91 00000 0${String(1001 + i).padStart(4, "0")}`,
      birth: birthFor(s.grade),
      consent: { status: "pending" },
      __journey: !!s.journey,
    });
    kids[s.key] = { user: u, spec: s };
    klass.studentIds.push(u.id);
    db.states[u.id] = stateFor(s);
    if (s.daysAgo !== null) {
      const at = NOW - s.daysAgo * DAY - 2 * 3600_000;
      db.activity.push({ userId: u.id, day: dayKey(at), minutes: 20, features: s.reading === "gap" || s.reading === "few" ? { lesson: 14, "read-aloud": 6 } : { lesson: 20 }, lastAt: at });
    }
  });

  // 4. The demo parent: the shared family phone holds the journey child and a sibling.
  const parent = account("parent", "Demo Parent", "parent.demo@setu.test", { plan: "family", children: [kids.asha.user.id, kids.meena.user.id] });

  // 5. Consent. Children on the shared phone: given by the demo parent. Other children
  //    with consent: recorded as given by a parent outside the app (no parent account in
  //    the demo), so only the ids and facts are kept. Children without: stay pending.
  db.consentLog ??= [];
  for (const { user, spec } of Object.values(kids)) {
    if (!spec.consent) continue;
    const byParent = user.id === kids.asha.user.id || user.id === kids.meena.user.id;
    user.consent = {
      status: "given",
      ...(byParent ? { parentId: parent.id } : {}),
      givenAt: NOW - 20 * DAY,
      noticeVersion: "2026-11-23",
      method: "linked-parent",
      emailVerified: false,
      sameDevice: byParent,
      features: { analytics: true, readingNote: true },
    };
    db.consentLog.push({ id: id(), childId: user.id, actorId: byParent ? parent.id : "demo-seed", at: NOW - 20 * DAY, action: "given", method: "linked-parent", noticeVersion: "2026-11-23", detail: "demo seed" });
  }

  await writeAtomic(DB_PATH, JSON.stringify(db, null, 2));

  const lines = [
    "Setu demo logins (made by npm run seed:demo; passwords change on every run).",
    "Everything here is fictional demo data. This file is in data/, which is git-ignored.",
    "",
    ...logins.map((l) => `${l.role.padEnd(9)} ${l.name.padEnd(16)} ${l.email.padEnd(26)} ${l.pw}${l.journey ? "   <- journey child" : ""}`),
    "",
  ];
  await writeAtomic(LOGINS_PATH, lines.join("\n"));

  console.log(`Demo class "${klass.name}": ${klass.studentIds.length} fictional students, 1 teacher, 1 parent.`);
  console.log(`Logins written to ${path.relative(ROOT, LOGINS_PATH)} (git-ignored).`);
}

main().catch((e) => {
  console.error(e?.message ?? e);
  process.exit(1);
});
