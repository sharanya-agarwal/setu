#!/usr/bin/env node
/**
 * Checks for "When school stops": the SMS reply parser, the closure-kit texts, and
 * (with --live) the real routes on a running dev server.
 *
 *   node scripts/test-sms.mjs            parser + kit checks, no server needed
 *   node scripts/test-sms.mjs --live     also: /api/sms, /api/sync and the class roster
 *                                        on http://localhost:3400 (run npm run seed:demo first)
 *
 * The live part signs in with the demo accounts in data/demo-logins.txt (git-ignored,
 * made by the seed). It never prints a password. It writes simulated SMS and synced
 * answers for demo children; re-run the seed to reset them.
 *
 * Needs Node 23.6+ (it loads the TypeScript helpers directly).
 */
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { parseSmsReply } from "../src/lib/sms-parse.ts";
import { KIT_SMS, KIT_SMS_EN, SMS_MAX_CHARS, checkSmsText, smsParts } from "../src/lib/sms-kit.ts";

let failed = 0;
let passed = 0;
function check(name, expected, actual) {
  const ok = JSON.stringify(expected) === JSON.stringify(actual);
  if (ok) passed++;
  else failed++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok ? "" : `\n      expected ${JSON.stringify(expected)}\n      got      ${JSON.stringify(actual)}`}`);
}

// ---------------------------------------------------------------- parser
const P = (s) => {
  const r = parseSmsReply(s);
  return r.ok ? `${r.question}${r.option}${r.name ? " " + r.name : ""}` : `x:${r.reason}`;
};
check("normal: '1 B'", "1B", P("1 B"));
check("normal: '1b' lower case, no space", "1B", P("1b"));
check("normal: '  2 - c ' spacing and dash", "2C", P("  2 - c "));
check("normal: 'Q3 A'", "3A", P("Q3 A"));
check("normal: Devanagari digit '१ B'", "1B", P("१ B"));
check("normal: shared phone '1 B Asha'", "1B ASHA", P("1 B Asha"));
check("edge: empty", "x:empty", P("   "));
check("edge: 'help'", "x:help", P("help"));
check("edge: 'hello' is not an answer", "x:format", P("hello"));
check("edge: 'B 1' wrong order", "x:format", P("B 1"));
check("edge: '1 E' no such option letter", "x:format", P("1 E"));
check("edge: '1 BC' two letters", "x:format", P("1 BC"));
check("edge: '0 B' question 0", "x:format", P("0 B"));

// ---------------------------------------------------------------- kit texts
for (const [lv, t] of Object.entries(KIT_SMS)) {
  check(`kit ${lv} (Hindi) within ${SMS_MAX_CHARS}`, true, t.hi.length <= SMS_MAX_CHARS);
  check(`kit ${lv} (Roman) within ${SMS_MAX_CHARS}`, true, t.roman.length <= SMS_MAX_CHARS);
  check(`kit ${lv} (English) within ${SMS_MAX_CHARS}`, true, KIT_SMS_EN[lv].length <= SMS_MAX_CHARS);
}
check("Devanagari SMS is UCS-2 (70 chars per part)", "UCS-2", smsParts(KIT_SMS.start.hi).encoding);
check("Roman SMS is GSM-7", "GSM-7", smsParts(KIT_SMS.start.roman).encoding);
check("161 characters refused, never cut", "too_long", checkSmsText("a".repeat(161)).error);
check("160 characters allowed", true, checkSmsText("a".repeat(160)).ok);

// ---------------------------------------------------------------- live routes
if (process.argv.includes("--live")) {
  const BASE = process.env.SETU_URL || "http://localhost:3400";
  const logins = {};
  for (const line of readFileSync("data/demo-logins.txt", "utf8").split(/\r?\n/)) {
    const m = /^(educator|student|parent)\s+(.+?)\s{2,}(\S+@setu\.test)\s+(\S+)/.exec(line);
    if (m) logins[m[3]] = m[4];
  }
  async function login(email) {
    const res = await fetch(`${BASE}/api/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password: logins[email] }) });
    const cookie = (res.headers.getSetCookie?.() ?? []).map((c) => c.split(";")[0]).join("; ");
    if (!res.ok || !cookie) throw new Error(`login failed for ${email}: ${res.status}`);
    return cookie;
  }
  const sms = async (From, Body, MessageSid) => {
    const params = { From, Body };
    if (MessageSid) params.MessageSid = MessageSid;
    const res = await fetch(`${BASE}/api/sms`, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(params) });
    return res.json();
  };

  const teacher = await login("teacher.demo@setu.test");
  const phones = (await (await fetch(`${BASE}/api/sms`, { headers: { cookie: teacher } })).json()).phones;
  const single = phones.find((p) => p.children.length === 1 && p.children[0].startsWith("Bhola"));
  const shared = phones.find((p) => p.children.length > 1);
  check("live: seed has Bhola on his own phone and one shared phone", true, !!single && !!shared);

  const sid = `test-${randomUUID()}`;
  const a = await sms(single.phone, "1 B", sid);
  check("live normal: '1 B' from Bhola's family is recorded and right", [true, true], [a.recorded, a.correct]);
  const dup = await sms(single.phone, "1 B", sid);
  check("live edge: same gateway id again is ignored", [false, true], [dup.recorded, !!dup.duplicate]);
  const bad = await sms(single.phone, "hello");
  check("live edge: malformed text gets help, records nothing", false, bad.recorded);
  const unknown = await sms("+91 00000 99999", "1 B");
  check("live edge: unknown number records nothing", false, unknown.recorded);
  const noName = await sms(shared.phone, "1 B");
  check("live edge: shared phone without a name records nothing", false, noName.recorded);
  const first = shared.children[0].split(" ")[0];
  const withName = await sms(shared.phone, `2 A ${first}`);
  check(`live normal: shared phone '2 A ${first}' recorded (wrong answer)`, [true, false, first], [withName.recorded, withName.correct, withName.child]);

  const roster = await (await fetch(`${BASE}/api/teacher/roster`, { headers: { cookie: teacher } })).json();
  const bhola = roster.classes[0].children.find((c) => c.name.startsWith("Bhola"));
  check("live: Bhola leaves 'not reached' after the SMS reply", [false, "sms", 0], [bhola.notReached, bhola.lastContactBy, bhola.daysSinceContact]);

  // Sync: the same uuid twice counts once.
  const asha = await login("asha.demo@setu.test");
  const me = await (await fetch(`${BASE}/api/auth/me`, { headers: { cookie: asha } })).json();
  const id = randomUUID();
  const answer = { id, childId: me.user.id, subjectId: "science", lessonId: "gen-science-g12-food-water-and-air-l3", questionId: "q1", skill: "Water sources", correct: true, at: Date.now() - 60_000, offline: true };
  const post = async (answers) =>
    (await fetch(`${BASE}/api/sync`, { method: "POST", headers: { "Content-Type": "application/json", cookie: asha }, body: JSON.stringify({ answers }) })).json();
  const s1 = await post([answer]);
  const s2 = await post([answer]);
  check("live normal: queued answer accepted once", [[id], []], [s1.accepted, s1.duplicates]);
  check("live edge: the same answer re-sent is a duplicate, not counted", [[], [id]], [s2.accepted, s2.duplicates]);
  const other = await post([{ ...answer, id: randomUUID(), childId: "someone-else" }]);
  check("live edge: another profile's answer is not accepted", [0, 1], [other.accepted.length, other.otherChild.length]);
  const broken = await post([{ ...answer, id: randomUUID(), correct: "yes" }]);
  check("live edge: malformed answer rejected", [0, 1], [broken.accepted.length, broken.rejected.length]);
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
