# Video script (target 4:00-4:30)

Spoken by Sharanya. About 620 spoken words, which is roughly 4 minutes 15 seconds at a calm
pace. Say it in your own words; this is a guide, not a teleprompter.

**Before recording**
1. Run `npm run seed:demo` (resets the demo class; there are no word cards yet).
2. Start the app with `npm run dev` and open `http://localhost:3400`.
3. Use two browser windows: **Window T** (teacher, normal window) and **Window S** (student,
   a private/incognito window). In Window S open DevTools, turn on the phone view (375 px
   wide), and find the Network tab's "Offline" setting.
4. Have `docs/EVIDENCE.md` open in a third tab for step 1.
5. Button labels below are as of 28 Nov. If the landing page or teacher screens change,
   re-check the labels before recording.

---

## Step 1. Problem and evidence (0:00-0:35)

**On screen:** the Setu home page, then `docs/EVIDENCE.md` scrolled to the Chhattisgarh rows.
Put each number on screen as you say it.

**Say:**
> "Hi, I'm Sharanya, and this is Setu. It means 'bridge'.
> UNESCO estimates that up to 40% of people worldwide don't get an education in a language
> they understand. It's a global problem, but I picked one specific user so I could build
> something real: a primary teacher in a tribal district of Chhattisgarh in India. She's an
> illustrative persona, not a real person. I haven't interviewed a teacher yet.
> A state survey found that close to 95% of students there have a home language that isn't
> Hindi, and about 27% of teachers barely speak the tribal languages. In 2024 the state also
> added 10 days to the summer break because of heat. So in one classroom you have
> children who don't speak the classroom language, and then school stops."

## Step 2. The solution, and why not the obvious alternative (0:35-1:00)

**On screen:** the home page's three features (word cards, school closed, reading comfort).

**Say:**
> "The obvious fix is 'just machine-translate the lessons'. I rejected that. Translation is
> weakest on technical science words, Halbi and Gondi are mostly spoken and not covered by the
> main Indian translation model, and the teacher can't check a translation in a language she
> doesn't read. So Setu does something smaller: the teacher checks the hard words herself,
> with a clip in the children's own language. Then it helps her keep the class going when
> school closes, and it gives every child reading supports, without labelling anyone."

## Step 3. Demo: the main task on a real lesson (1:00-2:45)

**Shot list (exact clicks):**

| Time | Window | Click / action | What the viewer should see |
|---|---|---|---|
| 1:00 | T | On `localhost:3400`, click **Try as a teacher** | The teacher's class page, demo class "Classes 3-5, one room" |
| 1:05 | T | Go to `localhost:3400/teacher/lesson/gen-science-g12-food-water-and-air-l3/words` | Word editor for "Water: sources, uses and saving water" |
| 1:10 | T | Click **Draft with AI** | 8 cards, each tagged "AI draft, not yet checked" (or "Not yet checked" if the AI is offline; say which one happened) |
| 1:20 | T | Open the card **जलवाष्प**, change one word in the plain-Hindi explanation, save, approve | Tag changes to "...edited and checked by teacher" |
| 1:30 | T | Approve the other cards | Status "Approved: children can see this" |
| 1:35 | T | On one card, record a short home-language clip (your own voice, an adult), play it back | The clip player; the "adults only" note |
| 1:45 | S | On `localhost:3400`, click **Try as a student** | The demo student's home page |
| 1:50 | S | Go to `localhost:3400/learn/science/gen-science-g12-food-water-and-air-l3`, click **Save for offline** | "Saved offline" |
| 1:55 | S | DevTools: Network -> **Offline**, then reload | The lesson still opens; status shows "Offline" |
| 2:00 | S | Switch to **Both languages**, tap **जलवाष्प** | The approved card opens; play the teacher's clip |
| 2:10 | S | Open **Reading comfort**: larger text, wider spacing, line focus, read-aloud | Text grows and spaces out; read-aloud highlights words |
| 2:20 | S | Answer 3 practice questions | Answers shown as waiting on the phone |
| 2:25 | S | DevTools: turn **Offline** off | Answers sync once; queue empties |
| 2:30 | T | Click **School closed** in the menu (`/teacher/class`) | Level groups, one Hindi SMS per group with a character counter, and the "Simulated: no SMS gateway connected" banner |
| 2:35 | T | Go to `localhost:3400/phone`, choose Bhola's family number, type `1 B`, send | Reply on the basic-phone screen; "Simulated" label |
| 2:40 | T | Back to `/teacher` | "Not reached in 7+ days" list; Bhola is no longer on it. Log a call for Ramu as **Reached**. Show the private note on Chhaya, labelled "Prototype, not validated, not a screening" |

**Say (over the clicks):**
> "I'm the teacher now. Here's a real beginner science lesson about water. I press 'Draft
> with AI', and Setu drafts a card for each key word: the textbook Hindi word, the English
> word, a plain-Hindi explanation and an everyday example. Every card says 'AI draft, not yet
> checked', and none of them reach children until I approve them. I'll fix this explanation
> for jalvashp, water vapour, and approve the rest. And here I can record the word in the
> children's home language. Only adults record, never a child.
> Now I'm a child on a parent's phone. I saved this lesson earlier, so I'll switch the internet
> off and reload. It still opens. I tap jalvashp and get the card my teacher checked, with her
> voice. Reading comfort is for every child: bigger text, more space, a line ruler and
> read-aloud. I answer three questions. They wait on the phone, and when I'm back online
> they're sent exactly once.
> Back to the teacher. When school closes, Setu groups the class by level, not by class or
> age, and writes one short Hindi SMS per group for parents. Sending is simulated, there's no
> real SMS gateway, and the screen says so. This is a basic-phone family: the parent replies
> '1 B', and it's recorded for the right child. At the top, she sees who hasn't been reached
> in a week, so she knows who to call. And for one fictional child, only the teacher sees a
> note: this child gets more right with read-aloud on, it might help to keep it on. It names no
> condition, the child never sees it, and it's clearly marked as a prototype, not a screening."

## Step 4. One example traced through the logic (2:45-3:15)

**On screen:** the README section "How it works: one example traced", scrolled slowly.

**Say:**
> "Let me trace that one word. Jalvashp comes from the lesson's own word list and its Hindi
> version. The server sends the words and the Hindi text to the AI and asks for JSON only. It
> throws away anything that isn't for a word we asked about, or isn't actually in Hindi. The
> card is saved as a draft. I approve it, and only then does the student API return it. Save
> for offline puts the lesson, the cards and the clip in the phone's cache, and that's why it
> opened with no internet. The '1 B' is the same idea: the webhook reads question 1, option B,
> matches the parent's number to the child, records it, and that's why Bhola left the 'not
> reached' list."

## Step 5. Expected vs what happened, normal and edge case (3:15-3:40)

**On screen:** `docs/TESTING.md`, the cases table (rows 4-5 and 13).

**Say:**
> "I wrote down what should happen before every test. Normal case: three offline answers
> should sync exactly once, and they did. Edge case: I reloaded the page while still offline,
> halfway through. The answers survived and still synced once. One edge case failed: if two
> children share a phone and the parent writes the child's name in Hindi letters, Setu asks
> for the name again, because it only matches names in English letters. That's still open.
> And honestly, the AI service was blocked from my laptop during testing, so I tested the
> no-AI path, where the teacher writes the card herself."

## Step 6. AI and decisions (3:40-4:00)

**On screen:** `docs/DECISIONS.md`, rows A1 and A2.

**Say:**
> "I built this with AI, so I kept a decision log. One AI suggestion I rejected: a screening
> checklist to spot children who might have dyslexia. In Indian government schools, three in
> four Class 3 children can't yet read a Class 2 text, so it would mostly flag children who
> just haven't been taught enough, and it would label them. One I changed: the brief's own
> numbers. I checked each source, so it's 'up to 40%', and about 8% in one India review instead
> of 1 in 10."

## Step 7. What's simulated, the risks, and what's next (4:00-4:25)

**On screen:** the README "Features, by challenge" tables, with the SIMULATED and PLANNED rows
visible.

**Say:**
> "To be clear about what's real: the SMS gateway is simulated, the teacher note is a prototype
> on fictional data, and lessons are only in English and Hindi so far. My biggest risk is a
> wrong AI explanation in front of a class, which is why nothing goes out without the teacher.
> My most unresolved assumption is that a busy teacher will actually spend a few minutes per
> lesson on this. So this week I want to time one real teacher checking eight cards, have
> teachers rate twenty AI cards as correct, misleading or wrong, and do my first three
> interviews. Thank you."

---

## Checklist while recording

- The "AI draft" and "Simulated" labels are readable on screen at least once each.
- No real names, phone numbers or emails appear (demo names end in "(Demo)").
- No browser bookmarks, other tabs, notifications or account names are visible. Use a clean
  browser profile.
- Total length under 5:00. Trim step 3 first if it runs long.
