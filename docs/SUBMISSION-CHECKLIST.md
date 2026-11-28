# Submission checklist

**Deadline: Sunday 29 November 2026, 12:00 IST.** Aim to submit by 10:00 to leave time for
upload problems.

Three things are submitted: one video (2-5 minutes, pitch plus demo), a public GitHub repo, and
the form.

## 1. Video

- [ ] Run `npm run seed:demo` just before recording, so the demo starts clean.
- [ ] Record following [`VIDEO-SCRIPT.md`](VIDEO-SCRIPT.md). Length between 2:00 and 5:00
      (target 4:00-4:30).
- [ ] Use a clean browser profile: no bookmarks, other tabs, notifications, emails or account
      names on screen.
- [ ] Check the recording: "AI draft" and "Simulated" labels readable; only "(Demo)" names; no
      real phone numbers.
- [ ] Upload one of these ways:
  - **YouTube, Unlisted:** Upload -> Visibility -> **Unlisted** (not Private, or judges can't
    open it). The audience question: "No, it's not made for kids" (it is a pitch for adult
    judges).
  - **Google Drive:** upload -> Share -> General access -> **Anyone with the link** -> Viewer.
- [ ] Open the link in a private window, signed out, to check it plays.

## 2. Public GitHub repo

- [ ] Run the checks in section 4 below first.
- [ ] `git status`: confirm `data/`, `.env.local`, `node_modules/` and `.next/` are **not**
      listed (they are in `.gitignore`).
- [ ] Check no secret is in any file that will be pushed:
      `git grep -nIE "gsk_|AIza|sk-ant-|sk-[A-Za-z0-9]{20}"` should print nothing.
- [ ] Create a new **public** repo on GitHub named `setu` (no README, so it doesn't clash).
- [ ] Commit and push.
- [ ] Open the repo page in a private window: README shows, `docs/` is there, no `data/`
      folder.
- [ ] Optional: add a licence file (for example MIT) if you want others to reuse the code. The
      README currently says all rights are reserved until one is added.

## 3. The form

- [ ] Video link (checked signed-out).
- [ ] Repo link (checked signed-out).
- [ ] The one-line problem: a specific user, a specific problem (copy from the README's first
      lines).
- [ ] Say plainly what is simulated (SMS gateway; teacher note on fictional data) and what is
      not built (other teaching languages, real SMS).
- [ ] Submit before 12:00 IST and keep the confirmation.

## 4. Final checks before pushing

- [ ] `npx tsc --noEmit` exits 0.
- [ ] `npm run test:sms` passes.
- [ ] The home page, `/teacher`, `/teacher/class`, the word editor, `/phone` and the water
      lesson all load on `localhost:3400`.
- [ ] Every number in the README and video appears in [`EVIDENCE.md`](EVIDENCE.md) with a
      source, or is called a guess.
- [ ] The "PENDING — founder to confirm" rows in [`DECISIONS.md`](DECISIONS.md) are either
      confirmed by you or left honestly as pending.

## 5. Self-check against the 30-point rubric

Honest status as of 28 Nov. "Gap" means a judge could mark us down here.

### Idea (15)

| Rubric point | Where it is | Status |
|---|---|---|
| A specific user and problem, with evidence; guesses labelled | README "Who it is for"; [`EVIDENCE.md`](EVIDENCE.md) | Done. **Gap:** the user is an illustrative persona; no real teacher interviewed yet. |
| Why this solution vs at least one alternative | [`PLAN.md`](PLAN.md) section 5; video step 2 | Done (machine translation, SMS only, TV/radio, screening, "dyslexia font"). |
| Small, buildable scope | README features tables; PLAN section 6 (out of scope) | Done. One lesson in the demo path. |
| Biggest risk named | PLAN section 7; DECISIONS C4 | Done. **Gap:** the 20-term teacher rating test has not been run. |
| How the idea changed, incl. one AI suggestion accepted / changed / rejected and why | [`DECISIONS.md`](DECISIONS.md) section A | Done (A1 rejected, A2 changed, A5 accepted, and more). **Gap:** most founder sign-offs still say PENDING. Confirm the ones you agree with. |
| Feasibility and adoption risks, and how to investigate | PLAN section 7; [`INTERVIEWS.md`](INTERVIEWS.md) | Done as a plan. **Gap:** no investigation done yet. |
| Most unresolved assumption | [`EVIDENCE.md`](EVIDENCE.md) section 5 | Done, with a test for this week. |

### Build (15)

| Rubric point | Where it is | Status |
|---|---|---|
| Demo of the main task, input to useful output, on a real case | Video step 3 (real lesson, fictional class) | Done. **Gap:** AI drafting was not verified end to end (Groq 403 from this machine). Test it before recording; if it still fails, show the glossary/no-AI path and say so. |
| Says what is planned or simulated | README "REAL / SIMULATED / PLANNED"; labels in the app | Done. |
| One example traced through the logic; tools justified | README "How it works" and "Tools chosen" | Done. |
| Expected vs what happened, normal and edge case | [`TESTING.md`](TESTING.md); DECISIONS "Normal and edge-case checks" | Done. 28 cases; 1 failed, 1 partly passed, both reported. |
| How the AI's work was checked | TESTING "How the AI-written code was checked"; DECISIONS A9 | Done. |
| Decision log (task / AI suggested / founder decided / what was checked) | [`DECISIONS.md`](DECISIONS.md) | Done, 19 rows. |

### Known gaps to say out loud, not hide

- No real interviews yet.
- AI drafting not verified end to end in our test run.
- Lessons exist only in English and Hindi; the language problem is global, but other teaching
  languages are planned, not built.
- SMS is simulated; the teacher note is a prototype on fictional data and has no legal review.
- A new teacher can't create a class yet (demo data only).
- Names written in Devanagari in an SMS reply are not matched.
