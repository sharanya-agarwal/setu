# Voiceover script for setu-final.mp4

This version adds the details that are NOT on screen: the reasons, the numbers behind them, and
how each part works. It is about 720 words, roughly 4:45 at a steady pace. Record it in one go
(or section by section) and send the audio; the video's scenes get stretched or trimmed to match
your voice, keeping the total under 5:00. The captions stay on screen as they are.

---

**1. Title**
Hi, I'm Sharanya, and this is Setu. In Hindi, Setu means bridge: a bridge between a child's home
and their classroom.

**2. The problem**
UNESCO estimates that up to 40% of learners aren't taught in a language they understand, and the
World Bank links that to more children repeating years and dropping out. On top of that, UNICEF
found heatwaves disrupted school for at least 118 million students in April 2024 alone, across
India, Bangladesh, Cambodia, the Philippines and Thailand.

**3. Who it's for**
So I built for one specific person: a primary teacher in a tribal district of Chhattisgarh. A
state survey found about 95% of children there speak a language at home that isn't Hindi, the
language they're taught in, and about a quarter of teachers barely speak those home languages.
In 2024, the summer break was also extended by ten days because of the heat. She's a persona
built from this research; interviewing real teachers is my first next step.

**4. Why not just translate?**
The obvious fix is machine translation. But translation is weakest on exactly the science words
children struggle with, languages like Halbi and Gondi are mostly spoken and aren't covered by
the main Indian translation tools, and a teacher can't check a translation in a language she
doesn't read.

**5. The idea**
So Setu does something smaller that she can actually trust. It helps her explain the hard words,
keep children learning when school shuts, and support every child who finds reading hard.

**6. Into the demo**
Here's the whole journey on a real science lesson about water.

**7. Teacher: word cards**
First, the teacher. Setu takes the key words from the lesson's own word list, and each becomes a
card: the textbook Hindi word, the English word, a plain explanation and an everyday example. AI
can draft these in seconds, but every draft is marked unchecked, and the server refuses to show
it to children until the teacher approves it. Today the AI service was unreachable, so you're
seeing the fallback: the card starts from the lesson's glossary and she writes it herself. She can
also record the word in the children's home language. Only adults record; never a child's voice.

**8. Child: the phone**
Now the child, on a parent's phone, which is how most of these families get online. In my own
survey, a shared family smartphone was the most common device. With both languages, the
textbook's Hindi sits next to the English, word for word, with no machine translation. When she
hits a hard word like jalvashp, water vapour, she taps it and gets the card her teacher checked.
Reading comfort lets any child make text bigger, add spacing, focus on one line, or have it read
aloud with each word highlighted. I deliberately didn't add a "dyslexia font": research shows
spacing helps, special fonts don't. And because every child gets these tools, no one is singled
out.

**9. Offline**
If the network drops, the saved lesson still opens from the phone's memory. Her answers wait
in a queue, each with its own ID, so when she's back online they're sent exactly once, never
twice. Offline lessons were also the most wanted feature in my survey.

**10. School closed**
When school closes, the hardest part is knowing who's falling away. So the teacher sees every
child she hasn't heard from in seven days, based on their last lesson, synced answers, a text
reply or a logged call. Her kit then groups children by the level of their answers, not their
age, and writes one short text, under 160 characters, for each group's parents, plus a phone-call
script. In this prototype nothing is actually sent: there's no SMS gateway connected, and the
screen says so.

**11. Basic phone**
Many families only have a basic keypad phone. So a parent can just text back "1 B". Setu reads
that as question one, option B, matches the parent's number to the right child, records it, and
that child leaves the not-reached list. If the message doesn't make sense, Setu replies with
simple help instead of guessing.

**12. Teacher note**
For the hidden struggle, Setu never screens or labels children. If a parent has given consent,
and a child has done at least six questions with read-aloud and six without, the teacher may see
a private note, like "gets more right with read-aloud on, it might help to keep it on". It names
no condition, the child never sees it, and it's clearly marked as a prototype on made-up data.

**13. The rest of the app**
All of this sits on a complete learning app. The child's home puts today's lesson first. There
are real lessons across subjects and classes. Setu Didi reads any lesson aloud for a child who
can't read it yet. Every lesson ends with practice, marked instantly with an explanation.
Spaced revision brings questions back just before they'd be forgotten, and the mistake notebook
saves every wrong answer to try again. The library has hands-on explainers, levelled storybooks,
common mistakes to avoid and one-page summaries. And settings let each child pick their
language, reading comfort and a low-data mode for weak connections.

**14. A closer look**
Here, a child drags a slider and watches a ratio split change: learning by doing. On the reading
shelf, she opens a short illustrated book and reads it page by page, or listens. And with one
tap, the whole app switches to Hindi, so parents who read Hindi can follow along.

**15. One word, traced**
Tracing that one word: it comes from the lesson, the AI is asked for a strict format and
anything off-topic or not in Hindi is thrown away, it's saved as a draft, the teacher approves it,
and only then is it cached on the child's phone.

**16. Testing**
Before every test, I wrote down what should happen. Answers given offline synced exactly once,
even after a reload. One case failed: when a parent texts a child's name in Hindi letters, Setu
can't match it yet.

**17. AI and decisions**
I built this with AI and logged every decision. AI suggested a dyslexia screening checklist. I
rejected it: about three in four Class 3 children in India can't yet read a Class 2 text, so it
would mostly label children who simply haven't been taught enough.

**18. What's real, and what's next**
The texting is simulated, and the teacher note uses made-up data. My biggest risk is a wrong
explanation in front of a class, which is why the teacher approves everything. Next, I'll time a
real teacher checking eight cards, have teachers rate twenty AI cards, and interview teachers in
rural districts.

**19. End**
Thank you. The code, research and evidence are all on GitHub.
