# Submission: ready-to-paste answers

Copy each answer into the matching box of the submission form. If a box has a word limit, use
the first sentence or two. Every number here is sourced in [EVIDENCE.md](EVIDENCE.md).

## Upload the video (about 5 minutes)

1. The finished video is `docs/video/setu-final.mp4` on the laptop (4:49, 1280x720, captions and
   music, no voiceover). It is kept out of the repository because of its size.
2. Go to youtube.com → **Create** → **Upload video** → choose the file.
3. Title: `Setu: SDG 4 prototype (pitch and demo)`.
4. "Is this video made for kids?" → **No, it's not made for kids** (it is for adult judges).
5. Visibility → **Unlisted** → Save. Not Private, or the judges can't open it.
6. Copy the link. Open it in a private window to check it plays.

(Or Google Drive: upload → Share → General access → **Anyone with the link** → Viewer.)

## Links

- **Video:** paste your YouTube Unlisted link.
- **GitHub repository:** https://github.com/sharanya-agarwal/setu

## Project name

Setu (सेतु, "bridge")

## One-line description

Setu helps a primary teacher keep children learning when they don't speak the classroom
language, when school stops, and when reading is hard, without labelling any child.

## Who is it for, and what problem do they have?

A Hindi-medium government primary teacher in a tribal district of Chhattisgarh, India (an
illustrative persona built from published research; no teacher interviewed yet). About 95% of
children there have a home language that isn't Hindi, and about 27% of teachers barely speak the
tribal languages. In 2024 the state added 10 days to the summer break because of heat. Globally,
up to 40% of people are not taught in a language they understand (UNESCO 2016), and heatwaves
disrupted school for at least 118 million students in April 2024 alone (UNICEF).

## What did you build?

A working web app with three new features:
1. **Word bridge cards:** the hard words of a real lesson become cards (textbook Hindi, English,
   plain explanation, everyday example). AI can draft them, but nothing reaches a child until the
   teacher approves it. An adult can record the word in the children's home language. Any home
   language can be chosen.
2. **School closed kit:** lessons saved for offline use; answers wait on the phone and sync exactly
   once; children grouped by level, not age; one short SMS per group for parents; a basic-phone
   reply ("1 B") is recorded for the right child; a "not reached in 7+ days" list for the teacher.
3. **Reading comfort for every child:** bigger text, more spacing, line focus, read-aloud with
   word highlight. Offered to everyone, so no child is singled out. A teacher-only note can say
   "it might help to try read-aloud"; it never names a condition.

## Why this, and not an alternative?

The obvious alternative is machine translation of whole lessons. We rejected it: translation is
weakest on technical science words, Halbi and Gondi are mostly spoken and not covered by the main
Indian translation model, and the teacher can't check a translation in a language she doesn't
read. Teacher-checked word cards are smaller, checkable and work offline.

## What works, what is simulated, what is planned?

- **Works:** word cards with teacher approval, offline lessons and answer sync, level groups and
  SMS drafts, SMS reply parsing, not-reached list, reading comfort, shared-phone profiles.
- **Simulated:** sending SMS (no gateway connected; messages are logged and shown in a basic-phone
  simulator). The teacher note runs on fictional demo data and is labelled "Prototype, not
  validated, not a screening".
- **Planned:** more home languages in lesson text, matching child names written in Hindi letters
  by SMS, real classroom validation.

## How did you test it?

We wrote the expected result before each test (docs/TESTING.md). Normal case: three answers given
offline sync exactly once when back online (passed). Edge cases: reloading while still offline
(passed); the AI service unreachable, so the teacher writes cards herself (passed, and that is
what the demo video shows); a parent texting a child's name in Hindi letters (failed: only English
letters match yet, still open).

## How did you use AI, and how did you check it?

AI helped write code and research; every decision is logged in docs/DECISIONS.md. Rejected: an
AI-suggested dyslexia screening checklist, because about 3 in 4 Class 3 children in India can't
yet read a Class 2 text (ASER 2024), so it would mostly flag children who haven't been taught
enough, and label them. Changed: the brief's own numbers after checking each source ("40%" became
"up to 40%", "1 in 10" became "about 8% in one India review"). Accepted: AI drafts word cards, but
a teacher approves every one.

## Evidence and primary research

Published sources with exact quotes are in docs/EVIDENCE.md and docs/research/. We also ran an
anonymous bilingual survey (7 adult respondents so far). Honest result: the respondents were urban,
English-medium families with good internet, so they are not our target user. Two findings still
carried over: a shared family smartphone was the most common device (4 of 7), and offline lessons
were the most wanted feature (4 of 7). Nobody wanted SMS on a keypad phone, which is now an open
question for rural families.

## Biggest risk and next steps

Biggest risk: a wrong AI explanation in front of a class, which is why nothing reaches children
unchecked. Biggest open assumption: a busy teacher will spend a few minutes per lesson checking
cards. Next: time one real teacher checking 8 cards; have teachers rate 20 AI cards as correct,
misleading or wrong; do the first 3 interviews with teachers in rural or tribal districts.
