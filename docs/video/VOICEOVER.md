# Voiceover script for setu-final.mp4

This version adds the details that are NOT on screen: the reasons, the numbers and how each part
works. About 740 words, so roughly 4:45 at a steady pace (a little quicker than normal talking).
Record it in one go, or section by section, and send the audio. The video's scenes get stretched
or trimmed to match your voice, keeping the total under 5:00.

---

**1. Title**
Hi, I'm Sharanya, and this is Setu. In Hindi, Setu means bridge: between a child's home and their
classroom.

**2. The problem**
UNESCO estimates up to 40% of learners aren't taught in a language they understand, and the World
Bank links that to more repeated years and dropouts. Then heat closes schools: UNICEF counted at
least 118 million students disrupted in April 2024 alone.

**3. Who it's for**
I built for one person: a primary teacher in tribal Chhattisgarh. About 95% of children there
speak a home language that isn't Hindi, and around a quarter of teachers barely speak those
languages. She's a persona built from research; interviewing real teachers is my next step.

**4. Why not just translate?**
Machine translation sounds easy, but it's weakest on science words, it doesn't cover mostly
spoken languages like Halbi and Gondi, and she can't check a language she doesn't read.

**5. The idea**
So Setu does something smaller that she can trust: explain the hard words, keep children learning
when school shuts, and support every child who finds reading hard.

**6. Into the demo**
Here's the whole journey, on a real science lesson about water.

**7. Teacher: word cards**
Setu takes the key words from the lesson's own word list. Each becomes a card: the Hindi word, the
English word, a plain explanation and an example. AI can draft them, but every draft is marked
unchecked, and the server won't show it to children until the teacher approves it. Today the AI
was unreachable, so she writes the card herself. She can also record the word in the home
language. Only adults record, never children.

**8. Child: the phone**
Now the child, on a parent's phone. In my survey, a shared family phone was the most common
device. Both languages puts the textbook's Hindi next to the English. She taps a hard word, like
jalvashp, water vapour, and gets the card her teacher checked. Reading comfort lets any child
enlarge text, add spacing, focus on one line, or listen. I skipped a "dyslexia font", because
research shows spacing helps and special fonts don't. Every child gets these tools, so no one is
singled out.

**9. Offline**
Without internet, the saved lesson still opens. Answers wait on the phone with unique IDs, so
they're sent exactly once. Offline was the most wanted feature in my survey.

**10. School closed**
When school closes, the teacher sees every child she hasn't heard from in seven days. Her kit
groups children by their answers, not their age, and writes one text under 160 characters for
each group's parents, plus a call script. Nothing is really sent yet: there's no SMS gateway, and
the screen says so.

**11. Basic phone**
A parent with a keypad phone just texts "1 B". Setu reads question one, option B, matches the
parent's number to the right child, and that child leaves the not-reached list. Confusing texts
get simple help, not a guess.

**12. Teacher note**
Setu never screens or labels children. With a parent's consent, after six questions with
read-aloud and six without, the teacher may privately see a note like "read-aloud might help".
It names no condition, the child never sees it, and it's a prototype on made-up data.

**13. The rest of the app**
All this sits on a complete learning app. The home screen puts today's lesson first. There are
real lessons across subjects and classes. Setu Didi reads any lesson aloud. Practice is marked
instantly, with an explanation. Revision brings questions back just before they'd be forgotten,
and a mistake notebook keeps every wrong answer to retry. The library has hands-on explainers,
storybooks, common mistakes and summaries. Settings let each child choose language, reading
comfort and a low-data mode.

**14. A closer look**
Here a child drags a slider and watches a ratio change: learning by doing. She opens a short
picture book and reads it page by page, or listens. And one tap switches the whole app to Hindi,
so parents can follow along.

**15. One word, traced**
Tracing that word: it comes from the lesson, the AI must reply in a strict format, anything
off-topic or not in Hindi is discarded, it's saved as a draft, approved, then cached on the phone.

**16. Testing**
Before each test I wrote down the expected result. Offline answers synced exactly once, even
after a reload. One case failed: a child's name texted in Hindi letters isn't matched yet.

**17. AI and decisions**
AI suggested a dyslexia checklist. I rejected it: about three in four Class 3 children in India
can't yet read a Class 2 text, so it would mostly label children who just haven't been taught.

**18. What's next**
Texting is simulated, and my biggest risk is a wrong explanation, so the teacher approves
everything. Next, I'll time teachers checking cards, have them rate AI cards, and interview
teachers in rural districts.

**19. End**
Thank you. The code, research and evidence are all on GitHub.
