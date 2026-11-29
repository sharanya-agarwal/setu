# Setu

**Demo video (pitch and demo):** https://github.com/sharanya-agarwal/setu/releases/download/demo-video/setu-demo-video.mp4 (full quality; smaller copy on [Google Drive](https://drive.google.com/file/d/1kzWSq65i6mEsSs2am5JhcC3pe-JK5KzD/view))

Setu (सेतु) means "bridge". It is a prototype for one teacher with one problem: many of her
children do not speak the classroom language at home, and when school closes for heat or
floods she loses track of who is still learning. Setu helps her:

1. **Check the hard words before children see them** (word bridge cards, with a clip in the
   children's home language recorded by an adult).
2. **Keep the class going when school is closed** (lessons saved for offline use on a shared
   phone, a parent SMS for each level group, and a list of who has not been reached).
3. **Make reading easier for every child**, without labelling anyone.

It answers an SDG 4 (quality education) brief with three challenges, which the brief numbers
4.1, 4.2 and 4.3. Those are the brief's own labels, not official SDG target numbers.

> **Status: prototype.** Everyone in the demo class is fictional. Anything simulated is
> labelled "Simulated" in the app and in this file. No teacher or parent has been interviewed
> yet; the interview guide is in [`docs/INTERVIEWS.md`](docs/INTERVIEWS.md).

## Who it is for, and why

The language problem is not only an Indian one. UNESCO's 2025 guidance says "Globally, 40% of
learners are not taught in the language they speak and understand fluently". Setu is built so
that any home language can sit on a word card: the language name is free text, and the
home-language word is a clip an adult records, so it works for languages that are mostly
spoken and rarely written.

To keep the build small and honest, we picked **one specific user** where our sources put
all three challenges in the same room:

- **Teacher (primary user, illustrative persona, not a real person):** a Hindi-medium
  government primary teacher in a tribal district of Chhattisgarh, India, teaching Classes 3-5
  in one room. Many of her children speak Halbi or Gondi at home, and she speaks little of
  either. That her room is multi-grade is a **guess**.
- **Children (beneficiaries):** aged about 8-11, usually learning on a parent's shared phone.
- **Parents:** they get the SMS, give consent, and see their own child's progress.

Why her: the state's language-mapping survey found that "close to 95% of students have home
languages that are different from Hindi", and Chhattisgarh extended its 2024 summer break by
10 days because of heat. All numbers, links and exact sentences are in
[`docs/EVIDENCE.md`](docs/EVIDENCE.md).

Why the teacher and not the child is the user: the child rarely owns the phone, and only the
teacher can check that a science word is explained correctly before thirty children see it.

## Run it locally

Needs Node.js 18.18 or newer.

```bash
npm ci
npm run seed:demo   # one fictional class of 12 children, a teacher and a parent
npm run dev         # http://localhost:3400 (the port is set in package.json)
```

- **Demo logins:** `npm run seed:demo` writes them to `data/demo-logins.txt` (git-ignored;
  passwords are random and change on every run). On localhost the home page also has
  one-click "Try as a teacher" and "Try as a student" buttons. That route only works in
  development, only from this machine, and only for seeded demo accounts.
- **Reset before a demo:** run `npm run seed:demo` again. It puts the class back to its
  seeded state.
- **AI (optional):** create `.env.local` (git-ignored) with `GROQ_API_KEY=...`. Without a key
  the app still runs, and every AI step falls back to the teacher writing the text herself.
- **Checks:** `npx tsc --noEmit`, `npm run test:sms`, `npm run validate:checks`.

## Features, by challenge

**REAL** means it works in this build. **SIMULATED** means the logic is real but an outside
service is faked and labelled. **PLANNED** means not built.

### 4.1 Learning in a language you don't speak

| Feature | Status | What it does |
|---|---|---|
| Word bridge cards | REAL | For one lesson, cards are drafted for each key term: the textbook Hindi word, the English word, a plain-Hindi explanation and an everyday example. Drafts come from the AI (when a key works) or from the lesson's own glossary. Every draft is tagged "AI draft, not yet checked" or "Not yet checked". **Nothing reaches a child until the teacher approves it**, and the student API only ever returns approved cards. |
| Home-language clip | REAL | The teacher (or another adult) records up to 10 seconds per card in the browser. The UI says adults only, never a child's voice. Clips are stored per class under `data/` and can be deleted. |
| Class languages | REAL | The teacher sets the class's home language (free text: Halbi, Quechua, Swahili...). It is used on the cards and in the AI prompt. |
| Both-languages view | REAL | For lessons with a Hindi version: Hindi and English side by side, and key terms with an approved card can be tapped. |
| "This reads wrong" flag | REAL | A teacher can flag a part of the Hindi lesson text that reads wrong or is too hard. |
| Machine translation of lessons | **Not built, on purpose** | See [`docs/DECISIONS.md`](docs/DECISIONS.md). |
| Teaching languages other than Hindi | PLANNED | The lesson texts in this build exist in English and Hindi only. The plain-language explanation on a card is in Hindi. A class taught in French or Spanish would need lesson texts and an explanation field in that language. |

### 4.2 When school stops

| Feature | Status | What it does |
|---|---|---|
| Save for offline | REAL | "Save for offline" caches that lesson's text, its Hindi version, approved cards and clips (text only, no video) in a service worker cache. |
| Answer queue | REAL | Answers given offline wait on the phone, each with its own id. `/api/sync` ignores an id it has already stored, so a retried send never counts twice. |
| Shared-phone profiles | REAL | "Who is learning?" on a family phone: each child taps their own name (no password) and goes back to their own lesson. Reading settings are saved per child. |
| Level groups | REAL | The class is grouped by level from each child's last answers, not by class or age. The cut-offs (45% and 70% right) are a **guess**. |
| "Not reached in 7+ days" | REAL | Counts the last time a child synced answers, a parent replied by SMS, or the teacher logged a call. The teacher can log "reached / not reached". |
| School-closed kit | REAL logic, **SIMULATED sending** | One Hindi parent SMS per level group (160-character limit enforced) and a call script per level. No SMS gateway is connected, and every send screen says so. |
| Basic-phone simulator and `/api/sms` | **SIMULATED gateway**, real parser | `/phone` draws a basic phone. Replies such as `1 B` go to `/api/sms` in the form most gateways use (`From`, `Body`). A known parent number records the answer for the right child; anything else gets a help reply and records nothing. |
| Real SMS, IVR or missed-call line | PLANNED | Needs a gateway account, a sender ID and a decision about storing parents' numbers. |

### 4.3 The struggle nobody sees

| Feature | Status | What it does |
|---|---|---|
| Reading comfort, for every child | REAL | Text size, letter and word spacing, a line-focus ruler, shorter chunks, and read-aloud with word highlight using the phone's own voice (so it can work offline). Offered to everyone, named as comfort settings, never as a condition. No "dyslexia font" (the evidence says they don't help). |
| Teacher-only "might help to try" note | **PROTOTYPE on fictional data, not validated** | If a parent has said yes, and a child has answered at least 6 questions with read-aloud and 6 without (on skills classmates have also practised), and gets clearly more right with it on, the teacher alone sees: "It might help to keep read-aloud on and try shorter passages...". It names no condition, shows the child nothing, can be dismissed, and is labelled "Prototype, not validated, not a screening". The thresholds are **guesses** and are named constants in `src/lib/gentle-note.ts`. |
| Parent tips and privacy note | REAL | Three short "you might try" tips in Hindi, plus who can see what. |
| Screening, diagnosis or risk scores | **Never** | Setu does not detect anything. See [`docs/DECISIONS.md`](docs/DECISIONS.md). |

The app also contains the lesson library, practice questions and a Hindi interface that the
features above are built on.

## How it works: one example traced

**The word "जलवाष्प" (water vapour) in the lesson "Water: sources, uses and saving water".**

1. **Input.** The lesson's key terms come from `src/content/generated-units.json` (English)
   and `src/content/hi/science.json` (the Hindi version).
2. **Drafting.** The teacher opens the lesson's word editor
   (`/teacher/lesson/gen-science-g12-food-water-and-air-l3/words`) and presses "Draft with AI".
   `POST /api/word-bridge` sends the terms and up to 2,400 characters of the Hindi lesson text
   to the AI (`src/lib/word-bridge-server.ts`) and asks for JSON only. The reply is checked:
   the term index must be one we asked about, and the explanation must contain Devanagari.
   Anything that fails is dropped and the teacher writes that card. With no AI, the draft
   starts from the lesson glossary instead.
3. **Storage.** Each card is saved in the JSON store with `status: "draft"` and an `origin`
   (ai, lesson or teacher).
4. **Teacher check.** She edits the explanation, approves the card (`PATCH /api/word-bridge`)
   and records a clip (`POST /api/word-bridge/audio`). The tag now reads "AI draft, edited and
   checked by teacher".
5. **Offline.** On the child's profile, "Save for offline" stores the lesson, the Hindi version,
   the approved cards and the clip in the cache `setu-pack-v1` (`public/sw.js`,
   `src/lib/offline.ts`).
6. **Output.** With data off, the child opens "Both languages", taps जलवाष्प, and sees the card
   and hears the teacher's clip.

**A second trace, the SMS reply `1 B`:** the simulator posts `From=+91 00000 0...&Body=1 B`
to `/api/sms` -> `parseSmsReply` reads question 1, option B (it also accepts `1b`, `Q1 B` and
Devanagari digits) -> the number is matched to a child in the teacher's class -> the answer
and "last contact: SMS reply" are recorded -> a reply is shown on the simulator (never sent)
-> that child leaves the teacher's "not reached" list.

### Tools chosen, and why

| Tool | Why | Limits we know about |
|---|---|---|
| Next.js 15, React 19, TypeScript (strict) | One codebase for pages and API routes; quick to build in a weekend | Needs a Node server; not a native app |
| JSON file store (`src/lib/db.ts` -> `data/setu-db.json`) | No database to install, easy to reset for a demo | One server, small data only. Writes are atomic and locked, but this would not scale to many schools |
| Groq API (`openai/gpt-oss-120b`, then `openai/gpt-oss-20b`) for drafting | Fast and cheap; the code also accepts Gemini, Anthropic or OpenAI keys | Hosted models can be withdrawn, so models are an ordered fallback list. Free tiers are rate-limited. **In our test run Groq answered 403 from this machine, so AI drafting was not verified end to end** (see [`docs/TESTING.md`](docs/TESTING.md)) |
| Browser `speechSynthesis` (device voice, `hi-IN` / `en-IN`) for read-aloud | Free and works offline once the phone has the voice | Quality and whether a Hindi voice exists at all depend on the phone. Not yet tested on a low-end Android phone |
| Browser `MediaRecorder` for clips | No app to install | Up to 10 s, about 400 KB per clip; needs microphone permission |
| Service worker cache | Lessons open with no network | Caches only lessons the child saved. Navigation is network-first, so a stale copy cannot lock anyone out. Storage can be cleared by the browser. Tested in desktop Chrome's offline mode, not on a real weak network |
| Gateway-shaped `/api/sms` | Swapping in a real gateway later should only need a signature check | No gateway is connected. Accepts posts only outside production or with a shared secret |

## Testing

Full log with expected vs what happened: [`docs/TESTING.md`](docs/TESTING.md).

- `npx tsc --noEmit` exits 0. `npm run test:sms`: 29 checks pass. `npm run validate:checks`:
  0 errors.
- 28 cases were run through the real UI and API, each with the expected result written down
  first: 26 passed, 1 passed only in part (a new teacher has no way to create a class), and
  1 failed (a parent who writes the child's name in Devanagari on a shared phone is asked to
  add the name). One more bug was found and fixed during testing.
- **Not tested:** AI drafting end to end (see above), real phones, real SMS, and a production
  build running offline.

## Media licences

Subject and lesson photos are files from Wikimedia Commons under the free licence shown next
to each one, with the author credited. The full list is at `/credits` in the app. Videos are
embedded from YouTube, not copied. The code itself has no licence file yet, so all rights are
reserved until one is added.

## Privacy

- Everything in the demo is fictional. Names end in "(Demo)", emails are on the reserved
  `.test` domain, and phone numbers start `+91 00000`, which no real Indian mobile number
  does.
- Parents give consent for under-18s before optional features (including the teacher note)
  turn on. **No legal review has been done, and Setu does not claim to comply with any law**,
  including India's DPDP Act.
- Clips are adult voices only. Nothing records a child's voice.
- The teacher note is visible only to that child's teacher; the student API answers 403.
- `data/` (the database, demo logins and clips) and `.env.local` (AI keys) are git-ignored.

## More

- **Demo video (pitch and demo):** https://github.com/sharanya-agarwal/setu/releases/download/demo-video/setu-demo-video.mp4 (full quality; smaller copy on [Google Drive](https://drive.google.com/file/d/1kzWSq65i6mEsSs2am5JhcC3pe-JK5KzD/view))
- [`docs/PLAN.md`](docs/PLAN.md): the plan, the user and the scope
- [`docs/EVIDENCE.md`](docs/EVIDENCE.md): every number with its source and exact sentence
- [`docs/DECISIONS.md`](docs/DECISIONS.md): decision log
- [`docs/TESTING.md`](docs/TESTING.md): testing log
- [`docs/INTERVIEWS.md`](docs/INTERVIEWS.md): interview guide
- [`docs/research/`](docs/research/): research notes
- `DESIGN.md`: design system
