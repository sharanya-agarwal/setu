# Decision log

Each row is one decision made while building Setu: the task, what AI suggested, what was
decided, and what we actually checked. Most of Setu's research, planning and code was done
with AI tools, so most rows start from an AI suggestion.

How to read the "Decided" column:
- **ACCEPTED / CHANGED / REJECTED** says what the build does today with the AI's suggestion.
- **"PENDING — founder to confirm"** means the founder has not signed off on it yet. She fills
  these in herself.
- **"Founder decided"** means the founder gave the direction herself.

Research behind these rows: [`research/`](research/). Numbers and sources:
[`EVIDENCE.md`](EVIDENCE.md). Tests: [`TESTING.md`](TESTING.md).

## A. Decisions where AI was accepted, changed or rejected

These are the clearest examples for the video.

| # | Task | What AI suggested | Decided | Why | What was checked |
|---|---|---|---|---|---|
| A1 | Challenge 4.3: how to help children with learning differences | A research pass listed a **digital screening checklist** as one option: the app would spot children who might have dyslexia. | **REJECTED.** Founder sign-off: PENDING — founder to confirm | It would label children, and false alarms would be common: most weak readers in Indian government schools have not yet been taught enough. India already has an official screening tool (PRASHAST), and its own brochure warns against labelling. Setu gives supports to every child instead and never detects anything. | ASER 2024: 23.4% of Std III government-school children read a Std II text, against about 8% pooled SLD prevalence (Scaria et al. 2023). PRASHAST: "It should not be used for certification or labelling". Our own arithmetic on one Indian teacher screen (sensitivity 90.4%, specificity 94.7%, prevalence 1.58%): only about 1 in 5 flagged children would actually have SLD. |
| A2 | Using the brief's numbers in the pitch | The first plan copied the brief: "~40%", "1 in 10", "118 million children", "40+ students". | **CHANGED** after checking each source. Founder sign-off: PENDING — founder to confirm | Three of the four were worded more strongly than their sources, and one had no source. Now: "up to 40%" (the source says "by one estimate, as much as"); "estimates vary, one India review pools about 8%"; "disrupted (closures, shorter days or early vacations) for at least 118 million students"; "40+ students" dropped. | UNESCO 2016, Scaria et al. 2023, Dyslexia Action 2023 ("difficult to trace"), UNICEF *Learning Interrupted*, UDISE+ 2024-25 (primary PTR 20). All in [`EVIDENCE.md`](EVIDENCE.md). |
| A3 | The teacher-only note (4.3) | The research suggested a note when a child "keeps making the same kind of error even with supports on". | **CHANGED.** Founder sign-off: PENDING — founder to confirm | "Same kind of error" compares a child with what we expect, so it drifts towards labelling. The built note compares the child **with themself**: answers with read-aloud vs without. It also needs parent consent, at least 6 answers each way, and only counts skills classmates have practised (so "not taught yet" doesn't count). It is teacher-only, names no condition, and is labelled "prototype, not validated, not a screening". | UNESCO 2016: "teachers often mistake a language problem for a learning difficulty". DPDP Bill clause 9(3) on behavioural monitoring (needs a lawyer). Tests 22-24 in [`TESTING.md`](TESTING.md): note shows for the one fictional child with the pattern, not for others, and the student API gets 403. |
| A4 | Challenge 4.1: how to handle the language gap | An early plan included machine-translating lesson parts that had no Hindi version, labelled "machine translated". | **REJECTED.** Founder sign-off: PENDING — founder to confirm | Translation is weakest on exactly the technical words that matter, Halbi and Gondi are outside the main Indian model's coverage, and the teacher can't check output in a language she doesn't read. Teacher-approved word cards with a spoken clip are smaller and more trustworthy. | Shiksha (arXiv:2412.09025) on technical jargon; IndicTrans2 covers the 22 scheduled languages only. Not tested: whether teachers would trust a labelled machine translation. |
| A5 | Real SMS gateway or simulated | Simulate it: a gateway-shaped `/api/sms` plus an on-screen basic phone, labelled "Simulated" everywhere. | **ACCEPTED.** Founder sign-off: PENDING — founder to confirm | No gateway account or sender ID exists, and parents' numbers are children's personal data. A real parser behind a fake gateway shows the logic honestly. | Tests 7-14: `1 B` recorded for the right child; `hello`, an unknown number and a shared phone without a name record nothing. Test 16: "Simulated" banner on the kit. |
| A6 | Who the closure SMS goes to | First idea: practice SMS to the child. Research suggested sending it to the **parent**, with a teacher call list and call script. | **ACCEPTED** (changed from the first idea). Founder sign-off: PENDING — founder to confirm | Most Class 3 children can't yet read a text easily, and calls have stronger evidence than SMS. SMS alone was never tested in India. | *Nature* 2026 (Angrist et al.): "Whereas text messages have mixed results, tutorials conducted via phone call show effectiveness across diverse settings"; "All studies except the trial in India also included an SMS-only treatment arm." |
| A7 | How to group a mixed class | Research suggested the 5 arithmetic levels used in the phone-tutoring trials (none, add, subtract, multiply, divide). | **CHANGED.** Founder sign-off: PENDING — founder to confirm | Setu's lessons are not only arithmetic, so those levels don't fit. The build groups by each child's recent share of right answers (under 45%, 45-70%, over 70%, or "new" with fewer than 4 answers), never by class or age. The cut-offs are a guess, named in `src/lib/levels.ts`. | J-PAL TaRL: groups by "learning level rather than age or grade". Test 16: the demo class splits into 4 groups. |
| A8 | "Dyslexia font" toggle | A common suggestion for 4.3. | **REJECTED.** Founder sign-off: PENDING — founder to confirm | A 2026 meta-analysis found no real benefit. Spacing has better evidence and helps many readers, so spacing is offered to everyone. | Azzarello et al. 2026; Hakvoort et al. 2017 ("fewer errors, not faster reading rates"). All studies used Latin script; none used Devanagari. |
| A9 | Checking the AI-written code | The AI coding assistant reported the word editor as finished. | **CHANGED** after testing. | Pressing "Draft with AI" when every word already had a card said "Drafted 0 cards. Read each one, then approve...", which is misleading. It now says every word already has a card and points to "Redraft unchecked cards". | Test 20 in [`TESTING.md`](TESTING.md), run before and after the fix; `tsc` still exits 0. |
| A10 | Read-aloud voice | Use the phone's own voice (`speechSynthesis`), not a server voice. | **ACCEPTED.** Founder sign-off: PENDING — founder to confirm | Works offline and costs nothing. | Not yet tested on a low-end Android phone with data off. Planned check in [`PLAN.md`](PLAN.md) section 7. |

## B. Directions from the founder

| # | Task | What the founder decided | What was checked |
|---|---|---|---|
| B1 | The landing page | **Founder decided (28 Nov 2026):** the landing page was too confusing. The three tool cards had no action of their own, which matched open problem 5 in [`TESTING.md`](TESTING.md). It should lead with the new features (word cards, school-closed kit, reading comfort), with the lesson library only backing them up. | To fill after the landing page rework: does each tool card open the feature it describes? |
| B2 | What a teacher sees | **Founder decided (28 Nov 2026):** a teacher has no reason to "learn a topic". Her lesson screens should be for preparing them (checking word cards, recording clips, flagging Hindi text), not for taking the lesson as a student. | To fill after the teacher screens are reworked. |
| B3 | Who the language problem is for | **Founder decided (28 Nov 2026):** language barriers affect children everywhere, not only in India. Docs and UI should say so. The specific persona stays in Chhattisgarh because that is where our evidence is. | The global figures used are UNESCO 2025 ("Globally, 40% of learners...") and World Bank 2021 (37% in low- and middle-income countries). The class home language is free text, and the examples list covers several continents (`src/lib/class-language.ts`). Honest limit: lesson texts exist only in English and Hindi, and the card explanation is in Hindi. |

## C. Earlier planning decisions waiting for the founder

| # | Task | What AI suggested | What the founder decided | What was checked |
|---|---|---|---|---|
| C1 | Choose one specific user | Primary user: a Hindi-medium government primary teacher (Classes 3-5) in a tribal district of Chhattisgarh. The child is the beneficiary. | PENDING — founder to confirm | Chhattisgarh language mapping: "close to 95% of students have home languages that are different from Hindi"; "~27% of teachers with minimal proficiency in tribal languages". Mongabay: 10 extra days of summer break in 2024. No teacher interviewed yet, so the persona is labelled illustrative. |
| C2 | Age of the child | An earlier draft used a Class 6 student; the research pass suggested Classes 3-5 with a beginner lesson. | PENDING — founder to confirm | ASER 2024: 23.4% of Std III government-school children read a Std II text, so a below-grade lesson suits most of the class. |
| C3 | Who records home-language audio | Adults only. Never a child's voice. Clips per class, deletable. | PENDING — founder to confirm | Our own rule, not from a source. UNESCO 2025 on missing written forms supports a spoken clip. |
| C4 | Biggest risk | A wrong or misleading AI explanation of a technical word, shown to the class. Mitigation: nothing reaches a child without teacher approval. Test: about 20 terms rated by 1-2 teachers. | PENDING — founder to confirm | **Not run yet.** Record here: date, who rated (role only), and counts of correct / misleading / wrong. |
| C5 | Demo cards for the water lesson | 8 cards, drafted live in the demo: by the AI if a key works, otherwise from the lesson glossary (AI drafting was unavailable from this machine during testing). `npm run seed:demo` starts with no cards. | PENDING — founder to review each card and record edits here | To fill: how many cards she approved unchanged, edited or rejected, and why. |
| C6 | Most unresolved assumption | That a busy teacher will spend a few minutes per lesson on cards and some time each week on calls. | PENDING — founder to confirm | Untested. Plan to test it this week: [`EVIDENCE.md`](EVIDENCE.md) section 5. |

## Interviews

None yet. Guide and results table: [`INTERVIEWS.md`](INTERVIEWS.md). If an interview
changes a decision above, add a row here saying what changed and why.

## Normal and edge-case checks

From the test run on 28 Nov 2026. Full details in [`TESTING.md`](TESTING.md).

| Feature | Expected | What happened | Date |
|---|---|---|---|
| Word bridge: student view | Only approved cards; drafting refused for a student | 8 approved cards with display fields only; drafting returned 403 | 2026-11-28 |
| Word bridge: AI unavailable, lesson with no Hindi version | Blank drafts that can't be approved until the teacher writes the Hindi; children see nothing | As expected: approval returned 400, the student API returned 0 cards | 2026-11-28 |
| Word bridge: AI drafting end to end | 8 AI drafts for the water lesson | **Not verified.** Groq answered 403 from this machine for every model | 2026-11-28 |
| Offline queue: normal | 3 offline answers sync once | 3 queued, one sync, 3 unique answers stored | 2026-11-28 |
| Offline queue: reload while offline | Answers survive, sync once | 2 survived the reload, practice resumed at question 3, 3 synced once | 2026-11-28 |
| SMS: `1 B` from a known number | Answer recorded for the right child | Recorded; the child left the "not reached" list | 2026-11-28 |
| SMS: unknown number or `hello` | Help text, nothing recorded | As expected | 2026-11-28 |
| SMS: `1 B आशा` (name in Devanagari) on a shared phone | Recorded for that child | **Failed:** names are matched in Roman letters only. Still open | 2026-11-28 |
| Teacher note: enough answers, consent on | Note visible to the teacher only | Shown for one fictional child (7 of 8 right with read-aloud, 3 of 8 without) | 2026-11-28 |
| Teacher note: too few answers, or student role | No note; 403 for the student | As expected | 2026-11-28 |
