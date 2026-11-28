# Setu: testing log

Run on 28 Nov 2026 against the local dev server (`http://localhost:3400`), using the
fictional demo class from `npm run seed:demo`. Every browser check used a fresh,
headless Chrome context driven by Playwright. Sign-in was through the one-click demo
route (dev only) or the demo logins file, which is git-ignored; no password appears here.

For each case, **Expected** was written down before the case was run.

Screenshots are in [`docs/shots/`](shots/) (`test-*.png`).

## Build checks

| Check | Result |
|---|---|
| `npx tsc --noEmit` | exit 0 (also re-run after the one fix below) |
| `npm run validate:checks` | 243 lessons, 7652 steps: 0 errors, 58 warnings (all "video runs 10+ minutes, use a clip") |
| `npm run test:sms` (parser and 160-character rule) | 29 passed, 0 failed |
| `npx next build` (in a temp copy of the folder, so the running dev server's `.next` was not touched) | exit 0, every route compiled |
| Page crawl: 28 page visits across 4 roles (signed out, student, teacher, parent), at 2 widths (1280, 375) | Every page answered 200. Signed-out visits to `/teacher` and `/phone` went to `/login`. No horizontal scroll at 375 px on any page. No server 5xx. |

## Cases

| # | Challenge | Case | Kind | Expected | What happened | Pass |
|---|---|---|---|---|---|---|
| 1 | journey | Landing page, "Try as a teacher" | normal | Lands on `/teacher` signed in as the demo teacher | Went to `/teacher` | yes |
| 2 | 4.2 | Student saves the water lesson, goes offline, reloads | normal | The lesson opens with no network; status shows "Offline" | Saved 21 files (text only) to one cache. The offline reload showed the full lesson, "Offline" and "Saved offline". [shot](shots/test-offline-lesson-375.png) | yes |
| 3 | 4.1 | Offline, "Both languages", tap जलवाष्प | normal | The teacher-approved card opens, with no network | Card opened with English word, plain-Hindi meaning, example, "Hear it" and the tag "From the lesson glossary, edited and checked by teacher". [shot](shots/test-offline-word-card-375.png) | yes |
| 4 | 4.2 | Answer 3 practice questions offline, then reconnect | normal | 3 answers queued on the phone, then sent once; the server holds exactly 3 | Queue held 3 (`offline: true`); one `/api/sync` after reconnect emptied it; the database had 3 answers for the child, all unique. [shot](shots/test-offline-practice-375.png) | yes |
| 5 | 4.2 | Same as 4, but the page is reloaded while still offline after 2 answers | edge | The 2 queued answers survive the reload; practice resumes at question 3; total of 3 sync once | Queue had 2 after the reload; practice resumed at the third question; 3 answers synced; the database total went from 3 to 6 (3 new, all unique) | yes |
| 6 | 4.2 | Resend the same 3 answer ids to `/api/sync` | edge | All 3 come back as duplicates; nothing new is stored | `accepted: []`, `duplicates: [3 ids]` | yes |
| 7 | 4.2 | SMS `1 B` from a seeded parent number | normal | Recorded for that child, "right answer" reply, marked simulated | `recorded: true`, child Bhola, correct. The child left the "not reached" list (last contact: SMS reply, today) | yes |
| 8 | 4.2 | SMS `hello` (unknown command) | edge | Help reply, nothing recorded | Help text in Hindi and English, `recorded: false` | yes |
| 9 | 4.2 | Keypad simulator: send just `A` | edge | Same help reply on the simulator screen | Help reply shown on the phone. [shot](shots/test-phone-unknown-command-375.png) | yes |
| 10 | 4.2 | SMS from a number not in any class | edge | "Number not linked" reply, nothing recorded | As expected | yes |
| 11 | 4.2 | SMS `2 B` from a phone shared by two children, no name | edge | Asks which child, nothing recorded | "2 children on this phone, add the name", `recorded: false`. `2 b asha` was then recorded for Asha | yes |
| 12 | 4.2 | SMS `३ a` (Devanagari digit) | edge | Read as question 3, option A | Recorded, correct. (A first try with curl from Git Bash failed because the shell garbled the Devanagari; sent again with Node `fetch`, it worked. The parser was also checked directly.) | yes |
| 13 | 4.2 | SMS `1 B आशा` (child's name in Devanagari) on the shared phone | edge | Recorded for Asha | **Not recorded**: names are matched in Roman letters only, so the parent gets "add the child's name". Left open (see below) | no |
| 14 | 4.2 | Same gateway message id sent twice; question 9; option E; empty sender | edge | Duplicate ignored; "question not found"; help; 400 | All four as expected | yes |
| 15 | 4.2 | Teacher logs "Reached" for a child on the not-reached list | normal | The child leaves the list | Lakhan left the list; Ramu (8 days) stayed | yes |
| 16 | 4.2 | School-closed kit opens | normal | One Hindi SMS per level group, each 160 characters or fewer, and a "Simulated" banner | 4 groups, 98-116 characters each, with an "SMS part(s), UCS-2" counter. Banner: "Simulated: no SMS gateway connected…". [shot](shots/test-closure-kit-1280.png) | yes |
| 17 | 4.2 | Kit with a 161-character message, an empty message, someone else's class | edge | 400, 400, 404 | 400 "over 160 characters", 400 "empty", 404 | yes |
| 18 | all | AI unavailable (Groq answers 403 from this machine) | edge | The SMS translation draft fails cleanly; the screen tells the teacher to write it | `/api/teacher/closure/draft` returned 503 `ai_offline`; the kit has a matching "AI is not available right now. Write the message yourself" note | yes |
| 19 | 4.1 | Word bridge on a lesson with **no Hindi version**, AI unavailable | edge | Cards start blank and cannot be approved until the teacher writes the Hindi; children see nothing | 5 blank drafts; approve returned 400 "needs the Hindi word and a plain-Hindi explanation"; the student API returned 0 cards; the page says "This lesson has no Hindi version". [shot](shots/test-word-bridge-no-hindi-375.png) | yes |
| 20 | 4.1 | Press "Draft with AI" when every word already has a card | edge | A message saying nothing new was drafted | **Before fix:** "Drafted 0 cards. Read each one, then approve…" (misleading). **After fix:** "Every word already has a card. To replace unchecked drafts, use Redraft unchecked cards." (Hindi string added). [shot](shots/test-word-bridge-ai-offline-1280.png) | yes (after fix) |
| 21 | 4.1 | Student reads the example lesson's cards; student tries to draft | normal + edge | 8 approved cards with no review fields; drafting returns 403 | 8 cards with only display fields; 403 "Only a teacher can draft word cards" | yes |
| 22 | 4.3 | Teacher's private reading note | normal | Only the teacher sees it; worded as "might help to try"; marked prototype; names no condition | Shown for one fictional child (7 of 8 right with read-aloud, 3 of 8 without), with "Prototype, not validated, not a screening" and "It might help to keep read-aloud on…". [shot](shots/test-teacher-note-1280.png) | yes |
| 23 | 4.3 | A child who never used read-aloud, or has too few answers | edge | No note | The notes API lists exactly one child; no note for the others | yes |
| 24 | 4.3 | Student, parent-less and signed-out calls to the notes, roster and contact APIs | edge | 403 for a student, 401 signed out | 403, 403, 403; 401 signed out | yes |
| 25 | 4.3 | Reading comfort: set "Larger" text, reload | normal | The setting is saved for this child and the lesson text grows | Saved under the child's own key; lesson text was 20.8 px after the reload. [shot](shots/test-reading-comfort-375.png) | yes |
| 26 | 4.3 | Condition words on the child's lesson screen | edge | None of "dyslexia", "disorder", "difficult", "weak", "डिस्लेक्सिया" | None found. "Dyslexia" appears only on the signed-out landing page, as a sourced statistic for adults | yes |
| 27 | all | Hindi UI, phone width 375 (teacher home, class, word editor, phone simulator) | edge | Interface text in Hindi; English only in data (names, lesson titles, language examples) | Teacher home and class: Hindi apart from the demo class name. Word editor: the English parts are the lesson title (shown next to the Hindi title), the language examples and the English terms. [shot](shots/test-teacher-hindi-375.png) | yes |
| 28 | all | Teacher with an **empty class** (a test account made for this run) | edge | Pages load and explain there is no class; nothing crashes | Every teacher page loaded. Drafting returned 400 "You don't have a class yet"; the SMS inbox was empty. But the message tells a teacher to "Run npm run seed:demo", and **a teacher has no way to create a class**. [shot](shots/test-teacher-empty-class-375.png) | partly |

## The one fix made during testing

- `src/app/teacher/lesson/[lesson]/words/page.tsx`: when the draft request had nothing
  to draft (`asked === 0`), the page said "Drafted 0 cards". It now says every word
  already has a card and points to "Redraft unchecked cards". The Hindi string
  `wb.ed.nothingToDraft` is in `src/lib/word-bridge-i18n.ts`. Case 20 was run again
  after the fix, and `tsc` still exits 0.

## How the AI-written code was checked

Most of Setu's code was written with an AI coding assistant. It was checked in these ways:

1. **Types and content.** `tsc --noEmit` (strict) and `validate:checks`, which checks
   all 243 lessons, must both pass. A full production build must also succeed.
2. **The behaviour, not the code.** Each feature was run from the outside through the real
   UI and the real API, as a judge would: for example, the network was really
   switched off and on again, and answers were counted in the database afterwards.
   The AI's own description of what it built was not taken as proof. Several of its
   claims were re-tested here (offline cards, exactly-once sync, the 160-character
   limit, student 403s).
3. **Edge cases chosen by a person.** Wrong input, the wrong role, a missing AI key, an
   empty class, a shared phone and Devanagari input. Two weaknesses were found
   (cases 13 and 20). One was fixed and one is listed below.
4. **AI output itself.** The AI is never trusted to publish to children. Every word
   card stays a draft until the teacher approves it (case 21), and approval is refused
   for an incomplete card (case 19). While the AI was unreachable, the fallback
   path was the one exercised.
5. **Honesty.** Simulated surfaces were checked for their "Simulated" label (cases 16
   and 18). The child's screens were searched for condition words (case 26).

## Not tested, or limits of this run

- **AI drafting end to end.** Groq returned 403 "Access denied" from this machine for
  every model, so no AI-drafted card or AI-translated SMS was produced in this run.
  Only the no-AI paths were verified.
- **Real phones and real SMS.** Offline was simulated with the browser's offline mode
  in headless Chrome, not on a real Android phone on a weak network. No SMS gateway
  exists, so the gateway is simulated.
- **Production offline.** The service worker was tested on the dev server. A
  production build was compiled but was not run.
- **Shared-phone profiles** (two children resuming on one browser) were not re-tested
  in this run.

## Open problems found

1. A parent who writes the child's name in Devanagari on a shared phone (`1 B आशा`) gets
   "add the child's name" instead of a recorded answer. Names are only matched in Roman
   letters (`src/lib/sms-parse.ts`, `firstNameKey`).
2. A new teacher account has no way to create a class. The empty state tells them to run
   `npm run seed:demo`, which is developer wording.
3. When the AI fails on a lesson with no Hindi version, the notice still says "Cards
   start from the lesson glossary", but those cards are blank.
4. The word editor's labels say "Meaning in plain Hindi" even when the class's teaching
   language is set to something else, which works against "any language, not only India".
5. The landing page's three tool cards (Language, School closed, Reading) have no link
   or action of their own. Only the two "Try as…" buttons do anything.
6. Running these tests changed the shared demo data. Bhola and Asha now have SMS replies,
   Lakhan has a logged call, Asha has 6 synced answers, the lesson "Understanding Ratios" has 5 blank drafts,
   and there is one extra teacher account with no class (its login was added to the git-ignored
   `data/demo-logins.txt`). The 4.3 note for the fictional child had
   already been dismissed before this run ("Show again" restores it). Run
   `npm run seed:demo` before recording the video so the demo starts from the seeded
   state (this also resets passwords and any approved cards).
