# Setu: build plan

Setu (सेतु, "bridge") helps a teacher keep a class learning when two things go wrong: the children don't fully understand the classroom language, and the school closes for heat or floods. It also offers reading supports to every child, with no labels attached.

This plan covers what we are building, who it is for, the evidence behind it, and what we are leaving out. The research it rests on is in [`docs/research/`](research/). Every number below links to a source we opened, along with the exact sentence we took it from. Anything without a source is marked **guess**.

> The brief numbers its challenges "4.1", "4.2" and "4.3". These are the brief's own labels, not official SDG 4 target numbers.

---

## 1. The user

**Primary user (illustrative persona, not a real person; no teacher has been interviewed yet):**
- A Hindi-medium government primary teacher in a tribal district of Chhattisgarh (for example Bastar).
- She teaches Classes 3 to 5 together in one room. That a multi-grade room is typical is a **guess**. What we do know is that single-teacher schools exist at scale (section 2).
- Many children in her class speak Halbi or Gondi at home, and she speaks little of either.
- In 2024 the state extended the summer break for heat.

**Beneficiary:** the children in that class, aged about 8 to 11. A child usually learns on a parent's phone, shared with the rest of the family.

**Why the teacher and not the child is the user:**
- The child rarely owns a phone.
- The teacher is the only person who can check a technical word before children see it.
- The teacher is the one who notices who has gone quiet during a closure.

### Why this user: three challenges in one classroom
Chhattisgarh is the one place where our sources put the language gap (4.1) and a 2024 heat closure (4.2) in the same classroom. The reading-support need (4.3) applies to the same children.

| Claim | Source (opened 2026-11-28) | Exact words |
|---|---|---|
| Most children in Chhattisgarh do not speak Hindi at home | [Language Mapping of Schools in Chhattisgarh, Samagra Shiksha / SCERT with LLF and UNICEF, data Feb-Apr 2022](https://cdnc.heyzine.com/files/uploaded/v2/f54e8b99609b0780b7346da80f7aea65ce130ed4.pdf) | "close to 95% of students have home languages that are different from Hindi." |
| Tribal-language speakers in Grade 1 | same | "close to 49,000 of students in grade 1 (~11%) speak tribal languages such as Gondi, Halbi, Bhatri, Kurukh" |
| Teachers often don't speak those languages | same | "~27% of teachers with minimal proficiency in tribal languages." |
| ...but want to learn them | same | "close to 88% of the teachers said that they were willing to learn" |
| Chhattisgarh lost school days to heat in 2024 | [Mongabay India, 27 Sep 2024](https://india.mongabay.com/2024/09/schools-feel-the-heat-as-closures-increase-with-extreme-weather-events/) | "Chhattisgarh for 10 days" (extension of the summer break) |
| Children mostly use someone else's phone | [ASER 2024 National findings](https://asercentre.org/wp-content/uploads/2022/12/ASER-2024-National-findings.pdf) (rural, ages 14-16) | "Of the children who could use a smartphone, 27% of 14-year-olds and 37.8% of 16-year-olds reported having their own phone." |
| Many children can't yet read a simple text | same | Std III, government schools, reading Std II text: "has increased to 23.4% in 2024." |

**Weak points in this evidence, stated openly:**
- The Chhattisgarh survey asked each teacher for one average rating for her whole class. The report itself says children "may have been over-estimated to have functional proficiency".
- The ASER phone figures cover 14-16-year-olds, not younger children.
- Applying all of this to other states is a **guess**.

---

## 2. The brief's numbers, checked

We use these figures in the pitch and in the app, worded as below.

| Brief | What we will say | Source and exact words |
|---|---|---|
| "~40% can't get education in a language they understand" | "**up to 40%**", attributed to one estimate | [UNESCO GEM Policy Paper 24, 2016](https://www.allinschool.org/media/1986/file/Paper-OOSCI-if%20you-dont-understand-how-can-you-learn-2016-en.pdf): "By one estimate, as much as 40% of the global population does not have access to an education" (in a language they speak or understand) |
| "...and drop out" | Cite the World Bank, not the 2016 paper | [World Bank, 14 July 2021](https://www.worldbank.org/en/news/press-release/2021/07/14/teaching-young-children-in-the-language-they-speak-at-home-is-essential-to-eliminate-learning-poverty): "This contributes to higher dropout rates, repetition rates, higher Learning Poverty, and lower learning overall." |
| "heatwaves disrupted school for at least 118 million children" | "disrupted (closures, shorter days or early vacations) for at least 118 million **students**; UNICEF calls it conservative" | [UNICEF *Learning Interrupted*, ERIC copy](https://files.eric.ed.gov/fulltext/ED672677.pdf): "April saw the highest global climate-related school disruptions, with heatwaves as the leading hazard affecting at least 118 million children in Bangladesh, Cambodia, India..." and "This includes school closures, changes in school timetables that result in shortened schooling hours, advancement of the start of vacation" |
| "about 1 in 10 have dyslexia or other learning differences" | "estimates vary widely; one India meta-analysis pools about 8%" | [Scaria et al. 2023](https://europepmc.org/article/PMC/PMC10159575): "the overall pooled prevalence of SLD in India was 8% (95% CI = 4-11)". It is based on only six studies. |
| "teachers with 40+ students" | We drop it. National figures do not support it; some classrooms may be larger (**guess**) | [UDISE+ 2024-25 PIB release, third-party copy](https://educationforallinindia.com/wp-content/uploads/2025/08/PIB-UDISEPlus-2024-25-Press-Release-August-28-2025.pdf): "The Pupil-Teacher Ratio (PTR) at the Foundational, Preparatory, Middle, and Secondary levels are now reported as 10, 13, 17, and 21 respectively" |

---

## 3. The core journey (what the demo shows, in order)

The demo uses one lesson in both Hindi and English: **"Water: sources, uses and saving water"** (पानी: स्रोत, उपयोग और पानी की बचत), a beginner-level lesson. Starting below grade level is deliberate: most Std III children cannot yet read a Std II text (section 1). It has a key-term list and a Hindi version. We make **no claim** that it matches any board's syllabus.

1. **Teacher prepares the words (4.1).**
   - The teacher opens the lesson and taps *Word bridge*.
   - The AI drafts 8 cards, one for each of the lesson's 8 key terms, for example स्रोत / source and जलवाष्प / water vapour. Each card has the textbook Hindi word, the English word, a short plain-Hindi explanation and an everyday example.
   - Every card is marked **"AI draft, not yet checked"**.
   - The teacher fixes one explanation, approves the rest, and records a 5-second clip of the Halbi word for "well" in her own voice (adults only).
   - Only approved cards reach children.
2. **School closes (4.2).**
   - The teacher taps *School closed*.
   - Setu groups the class **by level from their last answers, not by class or age**.
   - For each group, Setu writes one Hindi SMS for the **parent**, under 160 characters, plus a short phone-call script for that level.
   - Sending is **SIMULATED**: no SMS gateway is connected, and the screen says so.
3. **Child learns on the shared phone, offline (4.1, 4.2, 4.3).**
   - On the parent's phone the child taps their own name (no password), and the lesson resumes where they stopped.
   - Earlier, on Wi-Fi, the lesson was saved for offline use (text only, small download).
   - With data off, the child reads the lesson in *Both languages*, taps "जलवाष्प" and hears the teacher-approved card and the teacher's Halbi clip.
   - The child turns on *Reading comfort*: bigger text, wider spacing, a line-focus ruler, and read-aloud with the word highlighted. This is offered to every child and never presented as a condition.
   - The child answers 3 questions. The answers wait on the phone.
4. **Basic-phone family (4.2).**
   - A second family has only a basic phone.
   - In the on-screen basic-phone simulator, the parent replies `1 B` to the practice SMS.
   - Setu's `/api/sms` endpoint (standard gateway shape, **simulated gateway**) records the answer against that child.
5. **Back online (4.2, 4.3).**
   - The phone reconnects, and the queued answers sync exactly once.
   - The teacher's class view updates. The list **"not reached in 7+ days"** puts the children she still needs to call at the top, and she logs a call as reached.
   - For one child (fictional demo data), the teacher alone sees a private note, for example: *"This child gets more right with read-aloud on. It might help to keep read-aloud on and try shorter passages. If you're still worried, your school's special educator can help."*
   - The note names no condition, shows no score to the child, can be dismissed, and is marked **"prototype, not validated, not a screening"**.

**Main task input to useful output:** a lesson's key terms go in. Out comes a teacher-checked, two-language word card with a home-language clip, available offline on a shared phone. During a closure, the same lesson also produces per-level parent SMS, a call list of who has dropped off, and a "might help to try" note the teacher can act on.

---

## 4. Features

| # | Challenge | Feature | Real or simulated | Acceptance check (done when...) |
|---|---|---|---|---|
| F1 | 4.1 | **Word bridge cards**: AI drafts, teacher edits or approves, then the card is published | Real. AI drafting uses the configured model. If there is no AI key or the call fails, the teacher writes the card by hand. | A draft is never visible in the student view before approval (checked via the API as a student). Each approved card shows Hindi term, English term, plain-Hindi explanation and example, with an "AI draft, checked by teacher" tag. |
| F2 | 4.1 | **Home-language audio slot** on each card | Real (browser recording, stored per class) | The teacher records up to 10 s, the clip plays on the student card (also offline once saved), and *Delete* removes it from the server. The UI says "adults only, never a child's voice". |
| F3 | 4.1 | **Both-languages lesson view** | Real, for lessons with a Hindi version. **No machine translation.** | The toggle shows Hindi and English side by side for the demo lesson. Key terms with an approved card are tappable. |
| F4 | 4.2 | **Save for offline + answer queue** | Real (service worker cache plus an on-device queue; each answer carries a unique id) | With DevTools offline, the lesson opens after reload and 3 answers can be given. Back online, the teacher view shows exactly 3 new answers, none duplicated. |
| F5 | 4.2 | **Shared-phone profiles + resume** | Real | Two children on one browser each resume at their own step, and reading-comfort settings follow the child, not the phone. |
| F6 | 4.2 | **Closure kit**: level groups, a parent SMS per group, a call script per level | Real logic. **Sending is SIMULATED.** | The demo class splits into level groups (not by class). Each SMS is in Hindi and ≤160 characters. Every send screen shows a "Simulated, no SMS gateway connected" banner. |
| F7 | 4.2 | **Basic-phone simulator + `/api/sms` webhook** | **SIMULATED gateway**, real parser | `1 B` from a seeded parent number records an answer for the right child. An unknown number or a malformed reply gets a short help text and records nothing. |
| F8 | 4.2 | **"Not reached in 7+ days" list** | Real (last sync, SMS reply or logged call) | A seeded child last reached 9 days ago is at the top. Logging "reached" moves them down. |
| F9 | 4.3 | **Reading comfort for everyone**: text size, letter and word spacing, line focus, read-aloud with word highlight (device voice), shorter chunks | Real | Available to every student from the lesson toolbar. Settings persist per child. Student-facing text contains no condition words (grep for "dyslexia", "disorder", "डिस्लेक्सिया" in student UI strings = 0). There is **no "dyslexia font"** (section 6). |
| F10 | 4.3 | **Teacher-only "might help to try" note** | **Prototype on fictional demo data; not validated** | Appears only when parent consent is on, there are at least 6 attempts with and 6 without read-aloud on a skill the class has practised, and a clear gap between them (the exact threshold is a **guess** to be tested). The student API never returns it (403 for the student role). A child with too few attempts shows no note. |
| F11 | 4.3 | **Parent tips** in Hindi, plus a privacy note | Real (static text) | The parent page shows 3 "you might try" tips and explains who can see what. |
| F12 | all | **Demo data**: one fictional class, every name tagged "Demo" | Real script | One command creates the class. No real names, numbers or data. Fictional phone numbers are visibly fake. |
| F13 | all | **Honesty labels** | Real | Every simulated surface carries a visible "Simulated" label, and every AI output carries "AI draft". |

---

## 5. Alternatives we considered

| Challenge | Alternative | Why we did not pick it |
|---|---|---|
| 4.1 | **Machine-translate whole lessons** into the child's language | Translation is weakest exactly on technical words. [Shiksha, arXiv:2412.09025](https://arxiv.org/abs/2412.09025): "Translation models thus, in general, struggle with tasks that involve scientific understanding or technical jargon." Halbi, Gondi and Bhili are outside the 22 scheduled languages that [IndicTrans2](https://arxiv.org/abs/2305.16307) covers, and a teacher cannot check output in a language she doesn't read. A few teacher-checked words is a smaller and more trustworthy scope. |
| 4.1 | **"Just use a translate app"** | Same weakness on technical terms. There is no shared glossary either: [National Translation Mission](https://ntm.org.in/languages/english/terminology.aspx): "So far, there is no uniformity in the use of terminology in Indian languages." |
| 4.2 | **Automated SMS only** | Weaker evidence, and not tested in India. [Angrist et al., *Nature* 2026](https://poverty-action.org/sites/default/files/2026-10/s41586-026-10990-x.pdf): "Whereas text messages have mixed results, tutorials conducted via phone call show effectiveness across diverse settings." and "All studies except the trial in India also included an SMS-only treatment arm." That is why the SMS goes to the parent and is paired with a teacher call list and script. |
| 4.2 | **TV / radio / large content apps** | One-to-many, not at the child's level, and the teacher can't see who engaged. The same *Nature* paper reports "few households typically taking up alternative delivery modes such as online, television or radio educational resources." |
| 4.2 | **Grouping by class or age** | [J-PAL, Teaching at the Right Level](https://www.povertyactionlab.org/tarl) groups by "learning level rather than age or grade", and warns that "simply training teachers in the approach or providing the teaching materials alone does not improve learning outcomes". So the teacher's own calls stay central. |
| 4.3 | **A screening checklist** | NCERT's PRASHAST already exists, and its brochure says "It should not be used for certification or labelling" ([PRASHAST brochure](https://ciet.ncert.gov.in/storage/app/public/files/19/Brochure/PRASHAST_Brochure_26_EN.pdf)). Screening also has the highest labelling and false-alarm risk. Setu gives supports instead and never detects anything. |
| 4.3 | **A "dyslexia font" toggle** | [Azzarello et al. 2026 meta-analysis](https://strathprints.strath.ac.uk/97732/): "dyslexia-friendly fonts do not offer substantial benefits over traditional fonts for dyslexic readers." We ship spacing instead. [Hakvoort et al. 2017](https://dare.uva.nl/id/91d8afa0-403c-4532-a551-04114030b29a): "Increased LS resulted in fewer errors, not faster reading rates." The same study found the benefit is not specific to dyslexia, which is why spacing is offered to everyone. |
| 4.3 | **Flagging weak readers** | In India most weak readers have not yet been taught enough. Fewer than 1 in 4 Std III government-school children read a Std II text (ASER 2024, above), against about 8% pooled SLD prevalence. A language gap can also look like a learning difficulty: UNESCO 2016 notes "teachers often mistake a language problem for a learning difficulty". The note in F10 compares the child **with and without read-aloud**, never against classmates, and names no condition. |

---

## 6. Out of scope (deliberately)

- Machine translation of lessons, and any text or speech output in Halbi, Gondi or Bhili. Only adult-recorded clips are used.
- A real SMS gateway, IVR or missed-call line. The webhook is gateway-shaped and simulated.
- Automated phone calls. Setu produces the script and the call list; the teacher makes the call.
- Any screening, diagnosis, risk score or condition name, anywhere.
- A "dyslexia font".
- Recording or storing children's voices.
- More than one lesson in the demo path, and any claim of board or syllabus coverage.
- Claims of legal compliance. The children's-data question in section 7 needs a lawyer.
- Accounts and passwords for children on the shared phone. The child taps a profile picked by the teacher.

---

## 7. Biggest risk and most unresolved assumption

**Biggest risk: a wrong or misleading AI explanation of a technical word in front of the class.** One bad science word costs the teacher's trust, and her trust is the whole product.
- *Mitigation in the build:* nothing an AI writes reaches a child until the teacher approves it, and the tag stays visible.
- *Cheap test, before or right after the demo:* draft cards for about 20 terms from one beginner science chapter. Ask one or two Hindi-medium teachers to mark each card correct, misleading or wrong, and log the counts in `DECISIONS.md`. We have not run this yet, so there is no result to report.

**Other risks, each with a cheap check:**
- **Teacher time during a declared vacation.** Heat closures are often announced as an early summer vacation, so asking teachers to call children then may not be allowed or wanted. *Check:* ask 2 or 3 government teachers, and read one state's 2024 closure order.
- **The phone is not home when the child needs it.** *Check:* ask parents what time the phone is at home.
- **The child can't read the SMS.** That is why it goes to the parent. *Check:* show one message to a parent and child and see who can act on it.
- **Children's data (DPDP).** The Bill text says "A Data Fiduciary shall not undertake tracking or behavioural monitoring of children or targeted advertising directed at children." ([DPDP Bill 2023, PRS copy](https://prsindia.org/files/bills_acts/bills_parliament/2023/Digital%20Personal%20Data%20Protection%20Bill,%202023.pdf); we read the Bill as introduced, not the enacted Act). F10 may count as behavioural monitoring, so it stays a consent-gated prototype on fictional data until a lawyer has looked at it.
- **Hindi device voice missing or poor on a cheap phone.** *Check:* test one Devanagari passage on a low-end Android phone with data off.
- **Parents may prefer Hindi or English over the home language.** *Check:* ask 2 or 3 parents.

**Most unresolved assumption:** that a busy government teacher will spend a few minutes per lesson checking word cards, and some time each week on calls during a closure. Everything in Setu depends on her. The 5-minutes-per-lesson figure is a **guess**, and timing one real teacher is the first thing to do.

---

## 8. How we will check it works (normal case and edge case)

| Feature | Normal case: expected | Edge case: expected |
|---|---|---|
| F1 Word bridge | 8 drafts for the water lesson. The teacher approves 7 and edits 1, and the child sees 8. | AI unavailable (no key or a timeout): the screen says "AI draft not available, write your own". Nothing is published automatically. |
| F4 Offline queue | 3 answers offline, then reconnect: 3 answers on the teacher view, none duplicated. | The page is reloaded while offline before syncing: the answers survive and sync once. |
| F7 SMS webhook | `1 B` from a seeded parent number records an answer for the right child. | `hello` or an unknown number: a help text is sent back and nothing is recorded. |
| F10 Teacher note | A fictional child with 8 + 8 attempts and a clear gap: the note shows for the teacher only. | A child with 3 attempts, or no parent consent: no note. As a student, the API returns 403. |

**How the AI's work is checked:**
- Every AI-drafted card is read and approved by a human before use. The demo cards are checked by the founder, and the teacher rating test is pending.
- Code is checked with `npx tsc --noEmit` and the small scripts behind the table above.
- Results go into the "What was checked" column of [`DECISIONS.md`](DECISIONS.md), with what actually happened next to what was expected.

---

## 9. What the video shows (2 to 5 minutes)

1. **0:00-0:40, the problem.** The teacher persona (labelled illustrative), with the four sourced numbers on screen: up to 40%, about 95% in Chhattisgarh, 10 extra closure days in 2024, and 23.4% of Std III children reading a Std II text. We say what is evidence and what is a guess.
2. **0:40-3:20, the demo.** Journey steps 1 to 5 in section 3 on one laptop: teacher view, the phone viewport in DevTools offline mode, and the basic-phone simulator. The "Simulated" and "AI draft" labels stay visible.
3. **3:20-3:50, one example traced.** The term "जलवाष्प" from key term to AI draft, then teacher edit, approved card, offline cache and child tap. Then the `1 B` reply from webhook to record to teacher list.
4. **3:50-4:30, honesty.** What is real and what is simulated, the biggest risk and its test, the most unresolved assumption, and one AI suggestion the founder changed or rejected, from `DECISIONS.md`.
5. **4:30-4:50, what's next.** The first three interviews and the 20-term teacher rating test.

---

## 10. Built vs planned (fill in after the build)

| Feature | Status | Notes |
|---|---|---|
| F1-F13 | to fill | Real / simulated / not built, plus what the checks showed |
