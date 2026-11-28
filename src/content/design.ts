import type { Subject } from "@/lib/types";

// IB MYP Design. Criteria: A Inquiring and analysing, B Developing ideas,
// C Creating the solution, D Evaluating. Four units following the design
// cycle: the cycle itself, research & specification, making & materials,
// and digital design & evaluation.
export const design: Subject = {
  id: "design",
  name: "Design",
  tagline: "Inquire, prototype, improve.",
  icon: "💡",
  accent: "#8b5cf6",
  units: [
    // ------------------------------------------------------------------
    // UNIT 1 — THE DESIGN CYCLE
    // ------------------------------------------------------------------
    {
      id: "design-cycle",
      title: "The Design Cycle",
      description: "How designers turn a real-world need into a tested, improved solution.",
      color: "#8b5cf6",
      band: "g6-8",
      lessons: [
        {
          id: "the-design-cycle",
          title: "The Design Cycle",
          minutes: 20,
          objectives: [
            "Name the four stages of the design cycle",
            "Explain why design is a cycle rather than a straight line",
            "Write a simple design specification",
            "Match each stage of the cycle to its assessment criterion",
          ],
          sections: [
            {
              kind: "concept",
              title: "Four Stages",
              body:
                "The **design cycle** has four stages, lettered A to D: **A Inquiring and analysing**, **B Developing ideas**, **C Creating the solution**, and **D Evaluating**. Designers move through them and often loop back.",
            },
            {
              kind: "concept",
              title: "Why a Cycle?",
              body:
                "Design is a **cycle**, not a line, because evaluating a solution usually reveals new problems — which sends you back to inquire and develop again. Each loop makes the product better. This repeated improvement is called **iteration**.",
            },
            {
              kind: "example",
              title: "Design Specification",
              body:
                "A **specification** is a checklist of what a good solution must do — measurable requirements like *must hold 2 kg*, *must cost under ₹500*, *must be waterproof*. You test the final product against the specification to judge success.",
            },
            {
              kind: "tip",
              title: "Know Your Criteria",
              body:
                "A quick way to remember the stages is to follow the story of any project: first you *understand* the problem (**A — inquiring and analysing**), then you *imagine* solutions (**B — developing ideas**), then you *build* the best one (**C — creating the solution**), and finally you *judge* it honestly (**D — evaluating**).\n\nIn many schools, design work is assessed against these same four stages, so labelling each piece of your project folder with its criterion letter keeps your process organised — and makes it obvious to a teacher (or a client) that you followed a real design process rather than jumping straight to making.",
            },
            {
              kind: "realworld",
              title: "The Cycle in the Wild",
              body:
                "Every product you own has been round the design cycle many times. Phone makers release a model, watch how people use it, gather complaints about battery life or camera quality, and feed all of that back into next year's version. Game studios run beta tests for exactly the same reason — evaluation from real players sends them back to developing ideas.\n\nEven recipes work this way: a chef tastes the dish (evaluating), tweaks the seasoning (developing ideas), and cooks it again (creating). Once you know the cycle, you start seeing it everywhere — and you realise that *finished* usually just means *good enough for this loop*.",
            },
          ],
          vocabulary: [
            { term: "design cycle", definition: "The four-stage design process: inquiring & analysing, developing ideas, creating the solution, evaluating." },
            { term: "iteration", definition: "Repeating the cycle to improve a design based on testing and feedback." },
            { term: "specification", definition: "A list of measurable requirements a successful solution must meet." },
            { term: "prototype", definition: "An early, testable version of a design." },
            { term: "criterion", definition: "One of the four stages a design project is assessed on: A inquiring & analysing, B developing ideas, C creating the solution, D evaluating." },
            { term: "design brief", definition: "A short statement of the problem to be solved and who it is for." },
          ],
          questions: [
            {
              id: "de-cyc-1",
              type: "mcq",
              prompt: "Which is the FIRST stage of the design cycle?",
              choices: ["Creating the solution", "Inquiring and analysing", "Evaluating", "Developing ideas"],
              answer: "Inquiring and analysing",
              hints: ["You must understand the problem before solving it.", "It matches Criterion A.", "Research comes first."],
              explanation: "Design begins with **inquiring and analysing** (Criterion A) — understanding the need and researching it — before ideas or making.",
              skill: "Design cycle",
              difficulty: 1,
              misconception: "Jumping straight to making without inquiry.",
            },
            {
              id: "de-cyc-2",
              type: "text",
              prompt: "What word describes repeating the design cycle to improve a product? (one word)",
              answer: "iteration",
              hints: ["It means doing it again, better.", "Related to 'reiterate'.", "Iter…"],
              explanation: "**Iteration** is looping through the cycle again to refine and improve the solution.",
              skill: "Design process",
              difficulty: 2,
            },
            {
              id: "de-cyc-3",
              type: "mcq",
              prompt: "Which is a good, testable specification point?",
              choices: [
                "It should be nice",
                "It must hold at least 2 kg",
                "It should look cool",
                "People will like it",
              ],
              answer: "It must hold at least 2 kg",
              hints: ["A good spec is measurable.", "Could you test it with a yes/no?", "Numbers make it testable."],
              explanation: "**'It must hold at least 2 kg'** is measurable — you can test it objectively. Vague wishes like 'nice' can't be tested.",
              skill: "Specifications",
              difficulty: 2,
            },
            {
              id: "de-cyc-4",
              type: "mcq",
              prompt: "Sketching several possible solutions and choosing the most promising one belongs to which criterion?",
              choices: ["A — Inquiring and analysing", "B — Developing ideas", "C — Creating the solution", "D — Evaluating"],
              answer: "B — Developing ideas",
              hints: [
                "This stage comes after research but before any building.",
                "Sketching, comparing and selecting ideas is the heart of this stage.",
                "It is the second stage of the cycle — criterion B.",
              ],
              explanation:
                "Generating sketches, comparing options and selecting one to develop is **Criterion B — developing ideas**. Research (A) comes before it, and building (C) comes after.",
              skill: "Design cycle",
              difficulty: 1,
              misconception: "Confusing developing ideas (planning on paper) with creating the solution (actually making it).",
            },
            {
              id: "de-cyc-5",
              type: "mcq",
              prompt: "What does a designer actually DO during the evaluating stage (Criterion D)?",
              choices: [
                "Builds the final product carefully",
                "Tests the solution against the specification and suggests improvements",
                "Interviews users about the original problem",
                "Chooses which sketch to develop",
              ],
              answer: "Tests the solution against the specification and suggests improvements",
              hints: [
                "Evaluating means judging how well the solution worked.",
                "The specification written earlier becomes a marking scheme.",
                "Testing against the spec, then recommending changes.",
              ],
              explanation:
                "In **Criterion D — evaluating**, the designer tests the finished solution against the **specification**, gathers user feedback, and recommends improvements for the next iteration. Building belongs to C, interviews to A, and choosing sketches to B.",
              skill: "Design process",
              difficulty: 1,
              misconception: "Treating evaluation as simply saying whether you liked the project, rather than testing against the spec.",
            },
            {
              id: "de-cyc-6",
              type: "text",
              prompt: "Criterion B of the design cycle, where designers sketch and compare possible solutions, is called developing ______. (one word)",
              answer: "ideas",
              acceptable: ["ideas", "idea"],
              hints: [
                "It is the stage between research and making.",
                "You develop several of these, then pick the best.",
                "Sketches, concepts, possibilities — in a word…",
              ],
              explanation:
                "Criterion B is **developing ideas** — producing a range of possible solutions, comparing them against the specification, and selecting one to take forward.",
              skill: "Design cycle",
              difficulty: 2,
            },
            {
              id: "de-cyc-7",
              type: "mcq",
              prompt:
                "A student builds a phone stand, but testing shows it wobbles on a desk. According to the design cycle, what should happen next?",
              choices: [
                "Abandon the project — it failed",
                "Hide the wobble and present the stand anyway",
                "Loop back: analyse why it wobbles, develop a fix, and improve the design",
                "Start an entirely unrelated project",
              ],
              answer: "Loop back: analyse why it wobbles, develop a fix, and improve the design",
              hints: [
                "The cycle is a loop for exactly this situation.",
                "Evaluation revealing a problem is normal — it feeds the next stage.",
                "Iterate: inquire into the cause, develop a fix, create the improved version.",
              ],
              explanation:
                "A flaw found during evaluation is not failure — it is fuel for **iteration**. The designer loops back to analyse the cause, develops an improved idea, and creates the better version. This looping is exactly why design is a cycle and not a line.",
              skill: "Design process",
              difficulty: 3,
              misconception: "Seeing a failed test as the end of a project instead of the start of the next loop.",
            },
            {
              id: "de-cyc-8",
              type: "mcq",
              prompt:
                "A specification for a lunchbox says: 'It should be a good size.' Which rewrite makes this point testable?",
              choices: [
                "It should be a really good size",
                "It must fit a 20 cm × 15 cm sandwich box with the lid closed",
                "It should be big enough for lunch",
                "It must look the right size",
              ],
              answer: "It must fit a 20 cm × 15 cm sandwich box with the lid closed",
              hints: [
                "A testable point can be checked with a clear yes or no.",
                "Look for the option with something you could actually measure.",
                "Only one option contains real measurements.",
              ],
              explanation:
                "**'Must fit a 20 cm × 15 cm sandwich box with the lid closed'** can be tested objectively — the box either fits or it does not. The other options just restate the vague wish in different words, so no test could ever prove them met.",
              skill: "Specifications",
              difficulty: 3,
              misconception: "Rewording a vague requirement without adding anything measurable.",
            },
          ],
        },
        {
          id: "digital-design-basics",
          title: "Designing for a User",
          minutes: 20,
          objectives: [
            "Explain what user-centred design means",
            "Write a simple user need statement",
            "Describe why feedback improves a design",
            "Explain how designers respond when feedback conflicts with their own taste",
          ],
          sections: [
            {
              kind: "concept",
              title: "User-Centred Design",
              body:
                "Good design starts with the **user**, not the designer. **User-centred design** means researching who will use the product, what they need, and testing ideas with them — so the solution fits real people.",
            },
            {
              kind: "example",
              title: "User Need Statements",
              body:
                "A user need is often written as: *[User] needs [need] because [reason]*. Example: *A commuter needs a water bottle that fits a bike frame because they cycle to work daily.* This keeps the design focused.",
            },
            {
              kind: "tip",
              title: "Feedback Is Fuel",
              body:
                "Showing a **prototype** to real users reveals problems you can't see yourself. Acting on honest feedback — even when it stings — is what separates a good designer from a stubborn one.",
            },
            {
              kind: "realworld",
              title: "When Designers Forget the User",
              body:
                "Design history is full of products that pleased their designers and baffled everyone else — doors you push when the handle says pull, video recorders nobody could program, apps with settings buried five menus deep. The designers were not careless; they simply knew their product so well that they could no longer see it with fresh eyes. Researchers call this the **curse of knowledge**.\n\nThe cure is contact with real users. When a designer watches someone struggle with their product — pressing the wrong button, missing the obvious feature — the problem stops being a matter of opinion and becomes a fact to fix. That is why professional teams test with users early and often: it is far cheaper to be embarrassed by a cardboard prototype than by a product recall.",
            },
          ],
          vocabulary: [
            { term: "user-centred design", definition: "Designing around the needs of the people who will use the product." },
            { term: "user need", definition: "A statement of what a user requires and why." },
            { term: "feedback", definition: "Information from users about a design, used to improve it." },
            { term: "target user", definition: "The specific group of people a product is designed for." },
            { term: "empathy", definition: "Understanding a user's situation and feelings well enough to design for them." },
          ],
          questions: [
            {
              id: "de-usr-1",
              type: "mcq",
              prompt: "User-centred design focuses mainly on…",
              choices: ["The designer's taste", "The people who will use the product", "The cheapest materials", "The fastest build"],
              answer: "The people who will use the product",
              hints: ["The clue is in the name.", "Who is the design *for*?", "Not the designer — the …"],
              explanation: "**User-centred design** puts the needs of the actual users first, and tests ideas with them.",
              skill: "User-centred design",
              difficulty: 1,
            },
            {
              id: "de-usr-2",
              type: "mcq",
              prompt: "Why do designers show a prototype to real users?",
              choices: [
                "To sell it immediately",
                "To get feedback and find problems to fix",
                "To skip the evaluation stage",
                "To avoid changing anything",
              ],
              answer: "To get feedback and find problems to fix",
              hints: ["Prototypes are for learning.", "Users notice what designers miss.", "It feeds the next iteration."],
              explanation: "Testing a **prototype** with users surfaces real problems, giving **feedback** that drives improvement.",
              skill: "Prototyping",
              difficulty: 2,
            },
            {
              id: "de-usr-3",
              type: "text",
              prompt: "Fill the blank: 'A [user] ____ [something] because [reason]' is a user ____ statement. (one word)",
              answer: "need",
              acceptable: ["needs"],
              hints: ["It captures what the user requires.", "Same word twice.", "Starts with N."],
              explanation: "A **user need** statement follows *[user] needs [need] because [reason]*, keeping the design focused on real requirements.",
              skill: "User research",
              difficulty: 2,
            },
            {
              id: "de-usr-4",
              type: "mcq",
              prompt: "A student is designing a pencil case for classmates. What is the best FIRST step?",
              choices: [
                "Buy the materials straight away",
                "Ask classmates what problems they have with their current pencil cases",
                "Copy the most popular pencil case in the shops",
                "Choose their own favourite colour scheme",
              ],
              answer: "Ask classmates what problems they have with their current pencil cases",
              hints: [
                "User-centred design starts by understanding the user.",
                "Which option gathers information rather than making decisions?",
                "Talk to the people the product is for — before designing anything.",
              ],
              explanation:
                "The best first step is to **research the users** — asking classmates about their current pencil cases reveals real needs to design for. Buying materials, copying competitors or picking colours all skip the inquiry that Criterion A demands.",
              skill: "User research",
              difficulty: 1,
              misconception: "Starting with making or styling decisions before understanding what users actually need.",
            },
            {
              id: "de-usr-5",
              type: "mcq",
              prompt: "Which of these is a well-written user need statement?",
              choices: [
                "The bag should be blue",
                "A young swimmer needs a bag that keeps wet kit separate because damp clothes soak everything else",
                "Everyone needs a better bag",
                "Bags are important to people",
              ],
              answer: "A young swimmer needs a bag that keeps wet kit separate because damp clothes soak everything else",
              hints: [
                "The pattern is: [user] needs [need] because [reason].",
                "Look for a specific user, a specific need and a clear reason.",
                "Only one option names who, what and why.",
              ],
              explanation:
                "A strong user need statement names a **specific user** (a young swimmer), a **specific need** (keeping wet kit separate) and a **reason** (damp clothes soak everything). 'Everyone needs a better bag' is too vague to design from, and 'the bag should be blue' is a styling choice, not a need.",
              skill: "User-centred design",
              difficulty: 1,
              misconception: "Writing needs that are too vague, or confusing personal styling preferences with genuine user needs.",
            },
            {
              id: "de-usr-6",
              type: "text",
              prompt: "What do we call the information users give a designer about a prototype, which drives the next improvement? (one word)",
              answer: "feedback",
              acceptable: ["feedback", "Feedback"],
              hints: [
                "Designers gather it by testing with real users.",
                "It can be positive or negative — both are useful.",
                "It 'feeds' the next iteration…",
              ],
              explanation:
                "**Feedback** is the information users give about a design. Honest feedback — especially the uncomfortable kind — is what powers each loop of the design cycle.",
              skill: "Prototyping",
              difficulty: 2,
            },
            {
              id: "de-usr-7",
              type: "mcq",
              prompt:
                "A designer loves their bright orange app design, but 9 out of 10 test users say the text is hard to read. What should the designer do?",
              choices: [
                "Keep the design — the designer knows best",
                "Test with different users until someone agrees with the designer",
                "Act on the feedback and improve the readability, even though they liked the original",
                "Remove the text so nobody can complain about it",
              ],
              answer: "Act on the feedback and improve the readability, even though they liked the original",
              hints: [
                "Whose needs come first in user-centred design?",
                "Nine out of ten users reporting the same problem is strong evidence.",
                "A good designer changes the design, not the users.",
              ],
              explanation:
                "In **user-centred design** the users' evidence outweighs the designer's taste. Nine out of ten users struggling to read the text is a clear, consistent finding — the professional response is to improve readability and re-test. Searching for agreeable users is ignoring evidence, not designing.",
              skill: "User-centred design",
              difficulty: 3,
              misconception: "Treating design as personal expression rather than problem-solving for users.",
            },
            {
              id: "de-usr-8",
              type: "mcq",
              prompt:
                "A designer wants to deeply understand why commuters struggle with folding bikes. Which research method gives the RICHEST insight?",
              choices: [
                "Counting how many folding bikes are sold each year",
                "Watching and interviewing commuters as they fold their bikes at the station",
                "Reading the manufacturer's advertising brochure",
                "Asking one friend who once saw a folding bike",
              ],
              answer: "Watching and interviewing commuters as they fold their bikes at the station",
              hints: [
                "Deep understanding comes from real users in their real situation.",
                "Which option lets the designer see actual problems as they happen?",
                "Observation plus interview beats sales figures and adverts for insight.",
              ],
              explanation:
                "**Observing and interviewing real users** in their real context reveals problems as they happen — the fumbled catch, the oily hands, the rush for the train. Sales figures show *what* people buy, not *why* they struggle; brochures show what makers want you to believe; and one second-hand anecdote is not evidence.",
              skill: "User research",
              difficulty: 3,
              misconception: "Assuming any information counts equally as research, regardless of how close it gets to real users.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT 2 — RESEARCH & SPECIFICATION
    // ------------------------------------------------------------------
    {
      id: "research-specification",
      title: "Research & Specification",
      description:
        "Before you design anything, become an expert on the problem. Learn to gather real evidence and turn it into a testable specification.",
      color: "#ec4899",
      band: "g6-8",
      lessons: [
        {
          id: "researching-a-problem",
          title: "Researching a Problem",
          minutes: 25,
          objectives: [
            "Distinguish primary research from secondary research and give examples of each",
            "Choose between surveys, interviews and product analysis for a given research question",
            "Explain why designers analyse existing products before designing new ones",
            "Analyse research findings to identify a genuine design opportunity",
          ],
          sections: [
            {
              kind: "concept",
              title: "Why Research Comes First",
              body:
                "Criterion A of the design cycle — **inquiring and analysing** — asks you to prove that a problem is real before you spend weeks solving it. Research is how you do that. Without it, you are designing for an imaginary user with imaginary problems, and the result usually suits nobody.\n\nGood research answers three questions: *who* has the problem, *what* exactly goes wrong for them, and *what already exists* to help. A designer who can answer all three has earned the right to start sketching. One who cannot is just guessing with expensive materials.",
            },
            {
              kind: "concept",
              title: "Primary vs Secondary Research",
              body:
                "**Primary research** is evidence you gather yourself, first-hand: surveying classmates, interviewing a user, measuring a desk, or taking apart an existing product. It is fresh, specific to your project, and nobody else has it.\n\n**Secondary research** is evidence someone else gathered that you read or reuse: websites, books, published statistics, product reviews. It is fast and broad — you can learn in an hour what took someone else a year to discover — but it was collected for *their* purposes, not yours, so it may not quite fit your question.\n\nStrong projects combine both. Secondary research gives you the big picture quickly; primary research fills the gaps with evidence about *your* users and *your* situation.",
            },
            {
              kind: "example",
              title: "Three Tools: Surveys, Interviews, Product Analysis",
              body:
                "A **survey** asks many people a small number of quick questions. It shines when you need numbers: *how many* students carry laptops, *what percentage* find their bag uncomfortable. Closed questions (yes/no, multiple choice, ratings) make survey results easy to count and compare.\n\nAn **interview** asks a few people deeper, open questions: *tell me about the last time your bag let you down*. You reach fewer people, but you hear stories, reasons and frustrations a tick-box could never capture.\n\n**Product analysis** means studying existing products closely — their function, materials, cost, strengths and weaknesses. Analysing three rival lunchboxes tells you what already works, what everyone gets wrong, and where the gap for your design is.",
            },
            {
              kind: "tip",
              title: "Ask Questions That Don't Lead",
              body:
                "A **leading question** smuggles the answer inside the question: *'Don't you agree this heavy bag is uncomfortable?'* almost forces a yes. The evidence it produces is worthless, because you put the words in the user's mouth.\n\nAsk neutral, open questions instead: *'How do you feel about carrying your bag?'* Then stay quiet and listen. The most valuable research findings are usually the ones you did not expect — and you only hear those when your questions leave room for them.",
            },
            {
              kind: "realworld",
              title: "Research That Changed Products",
              body:
                "When designers at a toothbrush company watched children brush their teeth, they discovered something no survey had shown: children grip the brush in a fist, not with fingertips like adults. That single observation led to the fat, squashy toothbrush handles you see in every supermarket today — a multi-million-pound design decision built on watching a handful of real users.\n\nThis is why professional designers treat research as detective work, not paperwork. The goal is not a thick folder of printouts; it is one or two genuine insights about real people that competitors have missed.",
            },
          ],
          vocabulary: [
            { term: "primary research", definition: "First-hand evidence you gather yourself, such as surveys, interviews and measurements." },
            { term: "secondary research", definition: "Evidence gathered by someone else that you read or reuse, such as websites, books and reviews." },
            { term: "survey", definition: "A set of quick questions asked to many people, usually producing countable results." },
            { term: "interview", definition: "A deeper conversation with one person, using open questions to uncover reasons and stories." },
            { term: "product analysis", definition: "Studying an existing product's function, materials, cost, strengths and weaknesses." },
            { term: "leading question", definition: "A question worded so it pushes the person towards a particular answer, making the evidence unreliable." },
          ],
          questions: [
            {
              id: "de-res-1",
              type: "mcq",
              prompt: "Which of these is PRIMARY research?",
              choices: [
                "Reading a website about backpack design",
                "Surveying your classmates about their school bags",
                "Copying statistics from a published report",
                "Watching a review video someone else made",
              ],
              answer: "Surveying your classmates about their school bags",
              hints: [
                "Primary research is evidence you gather yourself, first-hand.",
                "Three of the options reuse someone else's work.",
                "Which option involves you asking real people directly?",
              ],
              explanation:
                "**Primary research** is first-hand evidence you collect yourself — and surveying your classmates is exactly that. Websites, published reports and other people's videos are all **secondary research**: useful, but gathered by someone else for their own purposes.",
              skill: "Primary vs secondary research",
              difficulty: 1,
              misconception: "Thinking anything found 'by yourself' online counts as primary research — searching is not the same as gathering.",
            },
            {
              id: "de-res-2",
              type: "mcq",
              prompt: "A designer needs to find out quickly how many students in a school of 800 would use a homework app. Which method fits best?",
              choices: [
                "A one-hour interview with one student",
                "A short survey sent to every student",
                "Taking apart an existing app",
                "Reading a book about app design",
              ],
              answer: "A short survey sent to every student",
              hints: [
                "The designer needs a number from a large group.",
                "Which method reaches many people quickly?",
                "Surveys count; interviews explain.",
              ],
              explanation:
                "When you need **numbers from many people**, a **survey** is the right tool — it reaches the whole school quickly and produces countable results. An interview gives depth but only about one person, and the other options answer different questions entirely.",
              skill: "Research methods",
              difficulty: 1,
              misconception: "Choosing interviews for questions of quantity, or surveys for questions needing depth and reasons.",
            },
            {
              id: "de-res-3",
              type: "text",
              prompt: "First-hand evidence a designer gathers themselves — like surveys and interviews — is called ______ research. (one word)",
              answer: "primary",
              acceptable: ["primary", "Primary", "primary research"],
              hints: [
                "It is the opposite of secondary research.",
                "The word means 'first' in origin.",
                "Prim…",
              ],
              explanation:
                "Evidence you gather yourself is **primary** research — first-hand and specific to your project. Evidence someone else gathered is **secondary** research.",
              skill: "Primary vs secondary research",
              difficulty: 1,
            },
            {
              id: "de-res-4",
              type: "mcq",
              prompt: "What is 'product analysis' in design research?",
              choices: [
                "Guessing how much a product might cost",
                "Studying an existing product's function, materials and weaknesses",
                "Advertising a product to new customers",
                "Building the final version of your own product",
              ],
              answer: "Studying an existing product's function, materials and weaknesses",
              hints: [
                "It happens during inquiry, before designing.",
                "The 'product' being analysed already exists — it is not yours.",
                "You examine how it works, what it is made of, and where it falls short.",
              ],
              explanation:
                "**Product analysis** means closely studying products that already exist — how they work, what they are made from, what they cost, and where they fail. It shows a designer what the market already does well and where the gap for something better lies.",
              skill: "Research methods",
              difficulty: 2,
              misconception: "Confusing analysing existing products (research) with evaluating your own finished product (Criterion D).",
            },
            {
              id: "de-res-5",
              type: "numeric",
              prompt:
                "In a survey, 30 out of 40 students said their bag straps dig into their shoulders. What percentage of students reported the problem?",
              answer: "75",
              hints: [
                "Percentage means 'out of 100' — turn the fraction 30/40 into one.",
                "Divide 30 by 40 first, then multiply by 100.",
                "30 ÷ 40 = 0.75 — now convert that to a percentage.",
              ],
              explanation:
                "The fraction reporting the problem is 30/40 = 0.75, which is **75%**. A designer would treat that as strong evidence: three quarters of users share the same complaint, so strap comfort belongs in the specification.",
              skill: "Analysing research",
              difficulty: 2,
              misconception: "Reporting the raw count (30) instead of converting it to a percentage of the whole sample.",
            },
            {
              id: "de-res-6",
              type: "mcq",
              prompt: "Which is the best OPEN interview question for researching school bags?",
              choices: [
                "Don't you think your bag is too heavy?",
                "Is your bag blue?",
                "Describe what annoys you most about carrying your bag.",
                "You'd buy a better bag, wouldn't you?",
              ],
              answer: "Describe what annoys you most about carrying your bag.",
              hints: [
                "Open questions invite a story, not a yes or no.",
                "Two options are leading questions — they push the answer.",
                "Look for the command word that invites detail.",
              ],
              explanation:
                "**'Describe what annoys you most…'** is open and neutral — it invites the user to talk and might reveal problems the designer never imagined. 'Is your bag blue?' closes down to one word, and the other two are **leading questions** that plant the answer in the user's mouth.",
              skill: "Research methods",
              difficulty: 2,
              misconception: "Writing questions that confirm what the designer already believes instead of discovering something new.",
            },
            {
              id: "de-res-7",
              type: "mcq",
              prompt:
                "A student's research folder contains only websites and statistics found online. What is the biggest weakness of this research?",
              choices: [
                "There is too much reading involved",
                "It contains no first-hand evidence about the student's actual users",
                "Websites are always wrong",
                "Statistics are never useful in design",
              ],
              answer: "It contains no first-hand evidence about the student's actual users",
              hints: [
                "Everything in the folder is secondary research.",
                "What kind of research is completely missing?",
                "Who has the student actually spoken to? Nobody.",
              ],
              explanation:
                "The folder is all **secondary research** — useful background, but gathered by other people for other purposes. Without any **primary research** (surveys, interviews, observation), the student has no evidence about their own users' needs, which is exactly what Criterion A asks them to analyse. The fix is not to distrust websites, but to add first-hand evidence.",
              skill: "Primary vs secondary research",
              difficulty: 3,
              misconception: "Believing a thick folder of printouts equals thorough research, regardless of where the evidence came from.",
            },
            {
              id: "de-res-8",
              type: "mcq",
              prompt:
                "A survey says 80% of students want a bigger locker shelf, but interviews reveal students actually struggle because shelves are too FLIMSY, not too small. What should the designer do?",
              choices: [
                "Ignore the interviews — the survey asked more people",
                "Ignore the survey — interviews are always right",
                "Investigate further: the methods point to different problems, so the real need isn't clear yet",
                "Design a shelf that is both bigger and identical to the old one",
              ],
              answer: "Investigate further: the methods point to different problems, so the real need isn't clear yet",
              hints: [
                "Conflicting evidence is a finding in itself.",
                "Surveys tell you what many people tick; interviews tell you why.",
                "A good analyst digs deeper before committing the design.",
              ],
              explanation:
                "When methods disagree, the professional move is to **analyse and investigate further** — perhaps students ticked 'bigger' on the survey because flimsy shelves make them *feel* cramped. Neither method automatically wins: surveys give breadth, interviews give depth, and the truth usually needs both. Committing to a design before the need is clear wastes the whole project.",
              skill: "Analysing research",
              difficulty: 3,
              misconception: "Assuming the method with the larger sample is automatically correct, instead of analysing why findings conflict.",
            },
          ],
        },
        {
          id: "writing-a-design-specification",
          title: "Writing a Design Specification",
          minutes: 25,
          objectives: [
            "Write specification points that are measurable and testable",
            "Distinguish constraints (must-haves) from wishes (nice-to-haves)",
            "Justify each specification point with research evidence",
            "Explain how a specification is used to test the finished solution",
          ],
          sections: [
            {
              kind: "concept",
              title: "From Wish List to Checklist",
              body:
                "A **design specification** turns everything you learned from research into a precise checklist that any solution must pass. Each point should be **measurable** — written so that a stranger could test your finished product and say *yes it meets this* or *no it doesn't* without asking your opinion.\n\nCompare *'the bag should be light'* with *'the bag must weigh under 800 g when empty'*. The first is a hope; the second is a test. Numbers, dimensions, times and clear yes/no conditions are what turn hopes into tests.\n\nThe best specifications also say *why*: **'must weigh under 800 g, because 75% of surveyed students said their current bag is too heavy'**. Linking each point to research evidence is exactly what Criterion A rewards — it proves your requirements come from real users, not thin air.",
            },
            {
              kind: "concept",
              title: "Constraints vs Wishes",
              body:
                "Not all requirements are equal. A **constraint** is a fixed limit the design *must* work within — the budget, the deadline, safety rules, the size of the space it must fit, the materials your workshop actually has. Break a constraint and the project fails, no matter how clever the idea.\n\nA **wish** is a nice-to-have — *it would be great if it also glowed in the dark*. Wishes make a design more attractive, but a solution can succeed without them.\n\nSorting requirements into constraints and wishes protects you later. When time runs short — and it always does — you know exactly what cannot be dropped and what can. Designers often label the two lists 'must' and 'should' for this reason.",
            },
            {
              kind: "example",
              title: "A Specification for a School Bag",
              body:
                "Here is a slice of a strong specification for a school bag, with the evidence that justifies each point:\n\n**Must** weigh under 800 g empty *(survey: 75% said current bags are too heavy)*. **Must** fit an A4 folder and a 15-inch laptop *(measured the largest items students carry)*. **Must** cost under ₹1,500 in materials *(project budget — a constraint)*. **Must** survive a 1.5 m drop onto concrete without the seams splitting *(interviews: bags are thrown onto playgrounds daily)*. **Should** include a separate pocket for a water bottle *(requested by 40% — a wish, not a constraint)*.\n\nNotice the pattern: every point is measurable, every point has a reason, and the constraints are clearly separated from the wishes.",
            },
            {
              kind: "tip",
              title: "The 'Could a Stranger Test It?' Test",
              body:
                "Before you finalise any specification point, run this quick check: *could a stranger, who has never met you, test the finished product against this point and get a clear yes or no?* If they would have to ask what you meant, the point is too vague — sharpen it with a number, a dimension or a condition.\n\n'Easy to use' fails the test. 'A first-time user can open and close it one-handed in under 10 seconds' passes. The stranger test takes thirty seconds now and saves your entire evaluation later, because in Criterion D this same specification becomes your marking scheme.",
            },
            {
              kind: "realworld",
              title: "Specifications Run the World",
              body:
                "Every manufactured object you touch was built to a specification, and the stakes can be enormous. Aircraft parts have specifications covering exact weights, temperatures and forces, tested thousands of times before a single passenger boards. When a games console overheats or a phone battery swells, the post-mortem almost always traces back to a specification that was vague, wrong, or quietly ignored under deadline pressure.\n\nIn 1999, NASA lost the $125 million Mars Climate Orbiter because one engineering team worked in imperial units and another in metric — the specification never pinned the units down. It remains the most expensive reminder in history that 'everyone knows what we mean' is not a specification.",
            },
          ],
          vocabulary: [
            { term: "design specification", definition: "A checklist of measurable requirements a successful solution must meet, each justified by research." },
            { term: "measurable", definition: "Written so it can be tested objectively — with a number, dimension or clear yes/no condition." },
            { term: "constraint", definition: "A fixed limit the design must work within, such as budget, time, size or safety rules." },
            { term: "wish", definition: "A nice-to-have feature that improves a design but is not essential for success." },
            { term: "justification", definition: "The research evidence or reason that explains why a specification point exists." },
            { term: "testing against the spec", definition: "Checking the finished solution against every specification point to judge its success." },
          ],
          questions: [
            {
              id: "de-spc-1",
              type: "mcq",
              prompt: "Which specification point is measurable?",
              choices: [
                "The stool should be comfortable",
                "The stool must support a mass of 100 kg without breaking",
                "The stool should feel sturdy",
                "The stool must be well made",
              ],
              answer: "The stool must support a mass of 100 kg without breaking",
              hints: [
                "Measurable means testable with a clear yes or no.",
                "Look for the option containing an actual number.",
                "Could a stranger test it without asking what you meant?",
              ],
              explanation:
                "**'Must support a mass of 100 kg without breaking'** contains a number and a clear pass/fail condition — you could load the stool and watch. 'Comfortable', 'sturdy' and 'well made' all depend on opinion, so no objective test could ever prove them met.",
              skill: "Writing specifications",
              difficulty: 1,
              misconception: "Believing descriptive words like 'sturdy' are requirements — they are opinions until a number makes them testable.",
            },
            {
              id: "de-spc-2",
              type: "mcq",
              prompt: "A project has a firm materials budget of ₹1,000. In the specification, this is a…",
              choices: ["Wish", "Constraint", "Suggestion", "Decoration"],
              answer: "Constraint",
              hints: [
                "Can the design succeed if it ignores this limit?",
                "Budget, deadline and safety rules all belong to the same category.",
                "It is a fixed limit the design MUST work within.",
              ],
              explanation:
                "A firm budget is a **constraint** — a fixed limit the design must work within. If the solution costs ₹1,400, it fails regardless of how clever it is. Wishes, by contrast, are optional extras a design can succeed without.",
              skill: "Constraints vs wishes",
              difficulty: 1,
              misconception: "Treating the budget as flexible because the idea is exciting — constraints do not bend for enthusiasm.",
            },
            {
              id: "de-spc-3",
              type: "text",
              prompt: "A fixed limit that a design MUST work within — like a budget or deadline — is called a ______. (one word)",
              answer: "constraint",
              acceptable: ["constraint", "constraints", "Constraint"],
              hints: [
                "It is the opposite of a wish.",
                "It restricts or limits what the designer can do.",
                "Con…",
              ],
              explanation:
                "A **constraint** is a fixed limit the design must respect — budget, time, size, safety rules or available materials. Sorting constraints from wishes tells a designer what can never be dropped.",
              skill: "Constraints vs wishes",
              difficulty: 1,
            },
            {
              id: "de-spc-4",
              type: "mcq",
              prompt: "Which rewrite turns 'the torch should be easy to hold' into a testable specification point?",
              choices: [
                "The torch should be very easy to hold",
                "The torch must feel nice in the hand",
                "The torch handle must be 25–35 mm in diameter so a child's hand can grip it fully",
                "The torch should be ergonomic",
              ],
              answer: "The torch handle must be 25–35 mm in diameter so a child's hand can grip it fully",
              hints: [
                "Adding 'very' does not add a test.",
                "'Ergonomic' is just 'easy to hold' in a lab coat.",
                "One option contains real measurements and a clear condition.",
              ],
              explanation:
                "**'Handle must be 25–35 mm in diameter so a child's hand can grip it fully'** is testable with a ruler and a child. The other options reword the vague wish without adding anything measurable — 'ergonomic' sounds technical but tests nothing.",
              skill: "Writing specifications",
              difficulty: 2,
              misconception: "Dressing vague requirements in impressive vocabulary instead of adding measurements.",
            },
            {
              id: "de-spc-5",
              type: "numeric",
              prompt:
                "A specification says the finished lamp must weigh under 250 g. The prototype weighs 320 g. By how many grams does it miss the specification?",
              answer: "70",
              hints: [
                "Compare the actual weight with the maximum allowed.",
                "Subtract the limit from the prototype's weight.",
                "320 − 250 = …",
              ],
              explanation:
                "The prototype exceeds the 250 g limit by 320 − 250 = **70 g**. Testing against the spec gives more than a pass/fail — the size of the miss tells the designer how much material the next iteration needs to shed.",
              skill: "Testing against the spec",
              difficulty: 2,
              misconception: "Reporting only 'fail' without measuring how far off the prototype is — the gap is what guides the redesign.",
            },
            {
              id: "de-spc-6",
              type: "mcq",
              prompt: "Why does a designer test the FINISHED product against the original specification?",
              choices: [
                "To make the project folder look thicker",
                "To judge success objectively, point by point, instead of relying on opinion",
                "Because the specification must be rewritten to match the product",
                "To prove the product is perfect",
              ],
              answer: "To judge success objectively, point by point, instead of relying on opinion",
              hints: [
                "The specification was written to be measurable for exactly this moment.",
                "Evaluation in Criterion D needs evidence, not feelings.",
                "The spec becomes a marking scheme for the product.",
              ],
              explanation:
                "The specification becomes the **marking scheme** for the finished product: each measurable point is tested and recorded as met or missed. This makes the evaluation objective and reveals precisely what the next iteration must fix. Rewriting the spec to match the product would defeat its entire purpose.",
              skill: "Testing against the spec",
              difficulty: 2,
              misconception: "Quietly editing specification points the product failed, instead of reporting the misses honestly.",
            },
            {
              id: "de-spc-7",
              type: "mcq",
              prompt:
                "A finished bike light meets 8 of its 9 specification points but fails 'must be visible from 100 m at night' — its core safety requirement. What is the fairest evaluation?",
              choices: [
                "A success — 8 out of 9 is a high score",
                "A failure overall, because the failed point is a critical constraint the product exists to meet",
                "A success, because visibility is just a wish",
                "Impossible to say without asking the designer's friends",
              ],
              answer: "A failure overall, because the failed point is a critical constraint the product exists to meet",
              hints: [
                "Are all specification points equally important?",
                "Ask what the product is fundamentally FOR.",
                "A bike light that cannot be seen has failed its purpose, whatever else it does well.",
              ],
              explanation:
                "Specification points are not equally weighted: visibility is the **critical constraint** a bike light exists to satisfy, so failing it means the product fails overall — even at 8/9. A thoughtful Criterion D evaluation says exactly this, then recommends how the next iteration can fix visibility while keeping the 8 successes.",
              skill: "Testing against the spec",
              difficulty: 3,
              misconception: "Averaging specification results as if every point mattered equally, instead of weighing constraints above wishes.",
            },
            {
              id: "de-spc-8",
              type: "mcq",
              prompt: "Which specification point is the STRONGEST piece of Criterion A work?",
              choices: [
                "Must be under 800 g, because our survey found 75% of students say their current bag is too heavy",
                "Must be under 800 g",
                "Should be light because heavy bags are bad",
                "Must be the lightest bag ever made",
              ],
              answer: "Must be under 800 g, because our survey found 75% of students say their current bag is too heavy",
              hints: [
                "Strong spec points are measurable AND justified.",
                "Which option links its number to research evidence?",
                "Measurable + evidence-based = full marks.",
              ],
              explanation:
                "The strongest point is **measurable** (under 800 g) *and* **justified by research** (75% of surveyed students). The bare number is testable but unexplained; 'heavy bags are bad' has a reason but no test; and 'lightest ever made' is unmeasurable bravado. Criterion A rewards requirements that visibly grow out of evidence.",
              skill: "Writing specifications",
              difficulty: 3,
              misconception: "Treating justification as optional decoration — in design, the evidence trail is the point.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT 3 — MAKING & MATERIALS
    // ------------------------------------------------------------------
    {
      id: "making-materials",
      title: "Making & Materials",
      description:
        "Ideas become real through materials and models. Learn what things are made of, why designers choose them, and how prototypes find problems early.",
      color: "#f59e0b",
      band: "g6-8",
      lessons: [
        {
          id: "materials-and-properties",
          title: "Materials & Their Properties",
          minutes: 25,
          objectives: [
            "Identify the four main material families: woods, metals, plastics and fabrics",
            "Describe key properties: strength, hardness, flexibility, weight, durability and cost",
            "Choose a suitable material for a product by comparing properties",
            "Evaluate a material choice by considering its sustainability",
          ],
          sections: [
            {
              kind: "concept",
              title: "Four Families of Materials",
              body:
                "Most products are built from four big families. **Woods** split into *hardwoods* like oak and beech (from slow-growing broadleaf trees — dense, hard-wearing, more expensive) and *softwoods* like pine and spruce (from fast-growing conifers — lighter, cheaper, easier to cut). Manufactured boards like plywood and MDF are engineered from wood fibres or layers.\n\n**Metals** split into *ferrous* metals, which contain iron (like steel — strong and cheap, but rusts unless protected), and *non-ferrous* metals like aluminium (light and corrosion-resistant) and copper (an excellent electrical conductor).\n\n**Plastics** split into *thermoplastics* (like PET and HDPE), which soften when heated so they can be reshaped and recycled, and *thermosetting plastics* (like melamine), which set permanently and cannot be remelted. **Fabrics** split into *natural* fibres like cotton and wool and *synthetic* fibres like polyester and nylon.",
            },
            {
              kind: "concept",
              title: "Properties: The Language of Choice",
              body:
                "Designers compare materials using **properties** — words that describe how a material behaves. **Strength** is the ability to withstand force without breaking. **Hardness** is resistance to scratching and denting. **Flexibility** is the ability to bend without snapping. **Durability** is how well the material survives wear and weather over time.\n\nTwo properties are easy to confuse: a material can be *hard* but not *tough*. Glass resists scratches beautifully (hard) yet shatters when dropped (not tough). A phone case made of soft rubbery plastic scratches easily but absorbs drops — the opposite trade-off.\n\nAlongside physical behaviour, designers always weigh **cost** and **weight**. The strongest material in the world is useless for a school project if it blows the budget or makes the product too heavy to carry.",
            },
            {
              kind: "example",
              title: "Choosing a Material for a Hiker's Water Bottle",
              body:
                "Watch the property-by-property thinking. The bottle must be **light** (carried all day), **tough** (dropped on rocks), **waterproof** (obviously) and **affordable**. Now audition the candidates.\n\nSteel? Tough and waterproof, but heavy — a poor fit for all-day carrying, though insulated steel bottles accept the weight to keep drinks cold. Glass? Waterproof and doesn't affect taste, but shatters on rock — rejected on toughness. HDPE plastic? Light, tough, cheap and waterproof — a strong match. Aluminium? Light and tough, slightly pricier, and needs a liner.\n\nThe decision lands between HDPE and aluminium, and the final call might come down to sustainability or style. Notice there was no single 'best material' — only the best match for *this* product's specification.",
            },
            {
              kind: "realworld",
              title: "Sustainability: The Property That Grew Up",
              body:
                "A generation ago, designers chose materials mostly on strength, cost and looks. Today **sustainability** sits beside them: where did the material come from, how much energy did it take to make, and what happens to it when the product dies?\n\nThe questions have real answers. Softwood from managed forests regrows; hardwood from rainforests may not. Aluminium takes huge energy to smelt the first time, but recycling it uses around 95% less. Thermoplastics can be melted and reused, while thermosetting plastics head for landfill. Fast-fashion polyester sheds microplastics with every wash.\n\nGood designers think exactly like this: a material choice is not just an engineering decision but an environmental one, and a strong evaluation weighs both.",
            },
          ],
          vocabulary: [
            { term: "property", definition: "A word describing how a material behaves, such as strength, hardness or flexibility." },
            { term: "strength", definition: "A material's ability to withstand force without breaking." },
            { term: "durability", definition: "How well a material survives wear, knocks and weather over time." },
            { term: "ferrous metal", definition: "A metal containing iron, such as steel — usually strong but prone to rust." },
            { term: "thermoplastic", definition: "A plastic that softens when heated, so it can be reshaped and recycled." },
            { term: "sustainability", definition: "How responsibly a material is sourced, made and disposed of, including its environmental impact." },
          ],
          questions: [
            {
              id: "de-mat-1",
              type: "mcq",
              prompt: "Which of these is a NATURAL fabric?",
              choices: ["Polyester", "Nylon", "Cotton", "Acrylic"],
              answer: "Cotton",
              hints: [
                "Natural fibres come from plants or animals.",
                "Three of the options are made from oil-based chemicals.",
                "This one grows in fields as a fluffy white boll.",
              ],
              explanation:
                "**Cotton** is a natural fibre grown from the cotton plant. Polyester, nylon and acrylic are all **synthetic** fibres, manufactured from oil-based chemicals.",
              skill: "Material families",
              difficulty: 1,
              misconception: "Assuming soft or clothing-like fabrics must be natural — most modern clothing is partly synthetic.",
            },
            {
              id: "de-mat-2",
              type: "mcq",
              prompt: "A material's ability to withstand force without breaking is called its…",
              choices: ["Hardness", "Strength", "Flexibility", "Cost"],
              answer: "Strength",
              hints: [
                "Think about what happens when a heavy load is applied.",
                "Hardness is about scratching; this is about force.",
                "A strong material carries a load without failing.",
              ],
              explanation:
                "**Strength** is the ability to withstand force without breaking. **Hardness** is different — it measures resistance to scratching and denting, which is why glass can be hard yet still shatter under force.",
              skill: "Material properties",
              difficulty: 1,
              misconception: "Using 'strong' and 'hard' interchangeably — glass is hard but not tough under impact.",
            },
            {
              id: "de-mat-3",
              type: "text",
              prompt: "Metals that contain iron — like steel — are called ______ metals. (one word)",
              answer: "ferrous",
              acceptable: ["ferrous", "Ferrous"],
              hints: [
                "The chemical symbol for iron is Fe.",
                "The word comes from the Latin for iron, 'ferrum'.",
                "Ferr…",
              ],
              explanation:
                "Metals containing iron are **ferrous** metals — steel is the most common. They are typically strong and magnetic but rust unless protected. Metals without iron, like aluminium and copper, are **non-ferrous**.",
              skill: "Material families",
              difficulty: 1,
            },
            {
              id: "de-mat-4",
              type: "mcq",
              prompt: "Why are thermoplastics generally easier to recycle than thermosetting plastics?",
              choices: [
                "They are always biodegradable",
                "They soften when heated, so they can be melted down and reshaped",
                "They never wear out",
                "They contain no plastic at all",
              ],
              answer: "They soften when heated, so they can be melted down and reshaped",
              hints: [
                "The clue is in 'thermo' — heat.",
                "What happens to each type of plastic when you heat it?",
                "One type melts and reforms; the other sets permanently.",
              ],
              explanation:
                "**Thermoplastics** soften when heated, so old products can be melted and reshaped into new ones — the basis of most plastic recycling. **Thermosetting plastics** undergo a permanent chemical change when first moulded and cannot be remelted, so they usually end up in landfill.",
              skill: "Material families",
              difficulty: 2,
              misconception: "Believing recyclable means biodegradable — recycled thermoplastic still never rots away.",
            },
            {
              id: "de-mat-5",
              type: "mcq",
              prompt:
                "A designer needs a material for a children's playground climbing grip: it must be tough, weather-resistant, grippy and affordable. Which is the best match?",
              choices: [
                "Untreated mild steel",
                "Glass",
                "Textured tough plastic (e.g. glass-reinforced nylon)",
                "Balsa wood",
              ],
              answer: "Textured tough plastic (e.g. glass-reinforced nylon)",
              hints: [
                "Test each candidate against every requirement, one at a time.",
                "Untreated steel rusts outdoors; glass shatters; balsa is extremely soft.",
                "Which option survives weather, impacts and small fierce hands?",
              ],
              explanation:
                "**Textured tough plastic** meets every requirement: it is tough, unaffected by rain, moulds with a grippy texture, and is affordable at scale — which is why real climbing holds are made this way. Untreated steel rusts, glass fails on toughness catastrophically, and balsa is far too soft and weak.",
              skill: "Choosing materials",
              difficulty: 2,
              misconception: "Choosing the strongest-sounding material instead of testing every requirement in the specification.",
            },
            {
              id: "de-mat-6",
              type: "numeric",
              prompt:
                "Aluminium weighs roughly one third as much as steel for the same-sized part. A steel bracket weighs 600 g. Roughly how many grams would the same bracket weigh in aluminium?",
              answer: "200",
              hints: [
                "One third means dividing by three.",
                "Take the steel weight and divide it by 3.",
                "600 ÷ 3 = …",
              ],
              explanation:
                "One third of 600 g is 600 ÷ 3 = **200 g**. This weight saving is exactly why aircraft, bikes and laptops use aluminium where they can — though the designer must check the lighter part is still strong enough for the job.",
              skill: "Choosing materials",
              difficulty: 2,
              misconception: "Multiplying by 3 instead of dividing — aluminium is lighter than steel, not heavier.",
            },
            {
              id: "de-mat-7",
              type: "mcq",
              prompt:
                "A smartphone screen resists scratches from keys but cracks when the phone is dropped. Which pair of properties explains this behaviour?",
              choices: [
                "It is hard but not tough",
                "It is flexible but not waterproof",
                "It is strong but not hard",
                "It is sustainable but not durable",
              ],
              answer: "It is hard but not tough",
              hints: [
                "Resisting scratches and surviving impacts are two different properties.",
                "Hardness resists scratching; toughness absorbs impact.",
                "Glass is the classic example of having one without the other.",
              ],
              explanation:
                "The screen is **hard** — its surface resists scratching from keys — **but not tough**, because it cannot absorb the sudden energy of a drop without cracking. Hardness and toughness are independent properties, and confusing them is one of the most common mistakes in material selection.",
              skill: "Material properties",
              difficulty: 3,
              misconception: "Assuming a scratch-resistant material must also survive impacts — hardness and toughness are separate properties.",
            },
            {
              id: "de-mat-8",
              type: "mcq",
              prompt:
                "Evaluate this claim: 'Choosing recycled aluminium over new aluminium for a product makes almost no environmental difference.'",
              choices: [
                "True — recycling metals saves no energy",
                "False — recycling aluminium uses around 95% less energy than smelting new aluminium",
                "True — aluminium cannot be recycled",
                "False — but only because recycled aluminium is weaker",
              ],
              answer: "False — recycling aluminium uses around 95% less energy than smelting new aluminium",
              hints: [
                "Think about where new aluminium comes from — ore smelted at huge temperatures.",
                "Melting existing metal takes far less energy than extracting it from rock.",
                "The saving is enormous — close to 95%.",
              ],
              explanation:
                "The claim is **false**: smelting new aluminium from ore is hugely energy-hungry, while remelting existing aluminium uses around **95% less energy** with no loss of quality — recycled aluminium is not weaker. This is why specifying recycled content is one of the highest-impact sustainability choices a designer can make.",
              skill: "Choosing materials",
              difficulty: 3,
              misconception: "Assuming recycled materials are always lower quality, or that recycling savings are trivial.",
            },
          ],
        },
        {
          id: "prototyping",
          title: "Prototyping",
          minutes: 25,
          objectives: [
            "Explain what a prototype is for and why it comes before the final product",
            "Choose between paper prototypes, physical models and CAD for a given purpose",
            "Describe what CAD is and the advantages it gives designers",
            "Explain why failing fast on a cheap prototype saves time and money",
          ],
          sections: [
            {
              kind: "concept",
              title: "A Prototype Is a Question",
              body:
                "A **prototype** is an early, testable version of a design — but the sharpest way to think of one is as a *question made physical*. Will this handle fit a child's hand? Will users find the checkout button? Will the joint take the weight? Each prototype exists to answer a question you cannot answer on paper.\n\nBecause the prototype only needs to answer its question, it does not need to be beautiful or complete. A lump of clay can answer the handle question. A hand-drawn screen can answer the button question. Working out *what you need to learn* before you build is what separates purposeful prototyping from just making a rough version of everything.",
            },
            {
              kind: "example",
              title: "Paper Prototypes and Physical Models",
              body:
                "A **paper prototype** is a set of hand-drawn screens or layouts you put in front of a user: they 'tap' a drawn button with a finger and you slide the next sheet across. In ten minutes, with zero code, you learn whether people understand your app's flow. Professional software teams still start this way.\n\nPhysical products use **models**: quick mock-ups in card, foam or clay to judge size, shape and feel, and **scale models** when the real thing is too big to build — architects rarely construct a trial skyscraper.\n\nDesigners talk about **fidelity**: a low-fidelity model is rough and fast, a high-fidelity one is close to the real product. The rule of thumb is to use the *lowest* fidelity that can still answer your current question — rough and early beats polished and late.",
            },
            {
              kind: "concept",
              title: "CAD: Designing in the Computer",
              body:
                "**CAD** — computer-aided design — means building a precise 2D drawing or 3D model of a product in software. Unlike a sketch, a CAD model knows its exact dimensions, so parts can be checked for fit before anything is made.\n\nCAD's superpower is cheap change: dragging one dimension updates the whole model in seconds, where a physical model would need rebuilding from scratch. Designers can spin the model to view it from any angle, test how parts assemble, and even simulate stresses.\n\nCAD also connects directly to making: the same file can drive a **3D printer** or laser cutter, turning the on-screen model into a physical prototype in hours. This computer-controlled making is called **CAM** — computer-aided manufacture — and the CAD-to-CAM pipeline is how most modern products travel from idea to object.",
            },
            {
              kind: "tip",
              title: "Fail Fast, Fail Cheap",
              body:
                "Every design has hidden problems. The only choice you get is *when* to find them — and early is exponentially cheaper. A flaw found in a paper prototype costs a new sheet of paper. The same flaw found after manufacturing costs a recall.\n\nThis is the logic of **fail fast**: build the cheapest, quickest prototype that can expose your riskiest assumption, and actively try to make it fail. A prototype that collapses in testing is a success — it just saved the real product from collapsing later.\n\nSo do not polish your first prototype. Its job is to be wrong quickly, so your final product can be right.",
            },
            {
              kind: "realworld",
              title: "Five Thousand Failures",
              body:
                "James Dyson built **5,127 prototypes** of his bagless vacuum cleaner over five years before one finally worked. Most were quick, ugly test rigs made from cardboard and workshop scraps — each built to answer one question about airflow, and most answering 'no'. He describes every failed prototype as a lesson that pointed towards the next one.\n\nThe same habit runs through every design-led company: game studios play-test with placeholder graphics, car makers crash full-size clay and foam models, and app teams watch users poke at paper screens. The pattern is always identical — spend pennies on failure early, so the expensive final version succeeds.",
            },
          ],
          vocabulary: [
            { term: "prototype", definition: "An early, testable version of a design, built to answer a specific question." },
            { term: "paper prototype", definition: "Hand-drawn screens or layouts used to test an idea's flow with users before anything is built." },
            { term: "scale model", definition: "A smaller (or larger) model built in proportion to the real product, used when full size is impractical." },
            { term: "fidelity", definition: "How closely a prototype resembles the final product — from rough (low) to near-real (high)." },
            { term: "CAD", definition: "Computer-aided design: creating precise 2D or 3D models of a product in software." },
            { term: "fail fast", definition: "Deliberately testing cheap prototypes early so problems surface while they are still cheap to fix." },
          ],
          questions: [
            {
              id: "de-pro-1",
              type: "mcq",
              prompt: "What is the main purpose of a prototype?",
              choices: [
                "To be sold to customers",
                "To test an idea and find problems before the final product is made",
                "To use up leftover materials",
                "To look impressive in a project folder",
              ],
              answer: "To test an idea and find problems before the final product is made",
              hints: [
                "A prototype comes early in the process, not at the end.",
                "Think of it as a question made physical.",
                "Its job is learning, not selling.",
              ],
              explanation:
                "A **prototype** exists to test an idea and expose problems while they are still cheap to fix. It is a learning tool, not a product — which is why a rough prototype that reveals a flaw has done its job perfectly.",
              skill: "Prototyping",
              difficulty: 1,
              misconception: "Treating the prototype as a mini final product that must look finished and polished.",
            },
            {
              id: "de-pro-2",
              type: "mcq",
              prompt: "A student wants to test whether users can find their way around a quiz app idea — before writing any code. What should they build?",
              choices: [
                "The complete app with all features",
                "A paper prototype of hand-drawn screens users can 'tap' through",
                "A clay model of a phone",
                "A poster advertising the app",
              ],
              answer: "A paper prototype of hand-drawn screens users can 'tap' through",
              hints: [
                "The question is about navigation flow, not appearance or hardware.",
                "What is the cheapest thing that lets a user try the flow?",
                "Professional app teams start with drawings, not code.",
              ],
              explanation:
                "A **paper prototype** answers the navigation question in minutes at almost zero cost: users point at drawn buttons and the designer slides the next screen across. Building the full app first risks weeks of coding on a flow nobody understands, and a clay phone tests nothing about the software.",
              skill: "Modelling methods",
              difficulty: 1,
              misconception: "Believing digital products can only be tested with working code.",
            },
            {
              id: "de-pro-3",
              type: "text",
              prompt: "CAD stands for computer-aided ______. (one word)",
              answer: "design",
              acceptable: ["design", "Design"],
              hints: [
                "It is what designers do all day.",
                "The D in CAD.",
                "Des…",
              ],
              explanation:
                "**CAD** is **computer-aided design** — building precise 2D or 3D models of a product in software. Its cousin **CAM** (computer-aided manufacture) uses those files to drive machines like 3D printers and laser cutters.",
              skill: "Modelling methods",
              difficulty: 1,
            },
            {
              id: "de-pro-4",
              type: "mcq",
              prompt: "Which is a key advantage of a CAD model over a hand-drawn sketch?",
              choices: [
                "It never needs a computer",
                "Dimensions are precise and can be changed in seconds, updating the whole model",
                "It is always faster to learn than sketching",
                "It cannot be shared with anyone",
              ],
              answer: "Dimensions are precise and can be changed in seconds, updating the whole model",
              hints: [
                "Think about what happens when a measurement needs to change.",
                "A sketch must be redrawn; a CAD model just…",
                "Precision plus cheap change is CAD's superpower.",
              ],
              explanation:
                "A CAD model stores **exact dimensions**, and editing one measurement updates the entire model instantly — no redrawing. Parts can be checked for fit, viewed from any angle, and sent straight to a 3D printer. Sketching is still faster for early ideas, which is why designers use both.",
              skill: "Modelling methods",
              difficulty: 2,
              misconception: "Thinking CAD replaces sketching entirely — quick pencil work still wins for early idea generation.",
            },
            {
              id: "de-pro-5",
              type: "numeric",
              prompt:
                "A card model costs ₹200 in materials, while a 3D-printed prototype costs ₹1,800. How many card models can be made for the price of one 3D print?",
              answer: "9",
              hints: [
                "Divide the expensive option by the cheap one.",
                "How many times does 2 go into 18?",
                "18 ÷ 2 = …",
              ],
              explanation:
                "18 ÷ 2 = **9 card models** for the price of one print. This is the economics behind low-fidelity prototyping: nine quick experiments usually teach a designer far more than one polished print — save the printer for when the design has earned it.",
              skill: "Prototyping",
              difficulty: 2,
              misconception: "Assuming the more expensive prototype is always the more useful one.",
            },
            {
              id: "de-pro-6",
              type: "mcq",
              prompt: "Why do designers deliberately try to make early prototypes fail?",
              choices: [
                "To finish the project sooner without testing",
                "Because problems found early are far cheaper to fix than problems found after manufacture",
                "To prove that prototyping is a waste of time",
                "Because failed prototypes can be sold for more money",
              ],
              answer: "Because problems found early are far cheaper to fix than problems found after manufacture",
              hints: [
                "Every design has hidden flaws — the only choice is when you find them.",
                "Compare the cost of a torn paper prototype with a product recall.",
                "Fail fast means fail cheap.",
              ],
              explanation:
                "Hidden flaws surface eventually; **failing fast** makes them surface while the fix costs pennies instead of thousands. A prototype that breaks in testing has succeeded — it protected the real product. This is why Dyson celebrated each of his 5,127 'failed' vacuum prototypes as a step forward.",
              skill: "Iteration",
              difficulty: 2,
              misconception: "Seeing a prototype failure as project failure, rather than as cheap and valuable information.",
            },
            {
              id: "de-pro-7",
              type: "mcq",
              prompt:
                "A student has one week and ₹500 to test whether their bird-feeder idea is the right SIZE for garden birds. Which prototype fits the purpose best?",
              choices: [
                "A full working feeder in stainless steel",
                "A quick full-size card mock-up hung in a garden",
                "A detailed CAD render with realistic textures",
                "A written description of the feeder",
              ],
              answer: "A quick full-size card mock-up hung in a garden",
              hints: [
                "Match the fidelity to the question being asked.",
                "The question is about physical size in a real garden.",
                "What is the cheapest build that real birds can actually visit?",
              ],
              explanation:
                "The question is about **real-world size**, so the prototype must exist at full scale where birds actually are — a **card mock-up** achieves that within the week and the ₹500. Steel wastes money answering a question card can answer; a CAD render, however pretty, cannot be visited by a single bird.",
              skill: "Prototyping",
              difficulty: 3,
              misconception: "Choosing the most impressive prototype instead of the lowest fidelity that answers the current question.",
            },
            {
              id: "de-pro-8",
              type: "mcq",
              prompt:
                "A prototype phone stand collapsed during testing because one leg was too thin. What is the BEST next step in the design cycle?",
              choices: [
                "Abandon phone stands and design something easier",
                "Build the final version anyway and hope the real one is stronger",
                "Analyse the failure, thicken or redesign the leg, and test an improved prototype",
                "Stop testing so nothing else can break",
              ],
              answer: "Analyse the failure, thicken or redesign the leg, and test an improved prototype",
              hints: [
                "The failure has given you precise information — use it.",
                "Iteration means analyse, improve, re-test.",
                "The prototype just told you exactly which part to fix.",
              ],
              explanation:
                "The collapse is **useful data**: it names the weak part before the final product exists. The iterative response is to analyse why the leg failed, redesign it, and **test again** — each loop making the design measurably stronger. Hoping the final version behaves differently ignores the one piece of evidence you have.",
              skill: "Iteration",
              difficulty: 3,
              misconception: "Believing a failed test means a failed project, instead of treating it as the input to the next iteration.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT 4 — DIGITAL DESIGN
    // ------------------------------------------------------------------
    {
      id: "digital-design",
      title: "Digital Design",
      description:
        "Screens are products too. Learn to lay out an app interface people understand instantly — then test and evaluate it like a professional.",
      color: "#06b6d4",
      band: "g6-8",
      lessons: [
        {
          id: "designing-an-app-screen",
          title: "Designing an App Screen",
          minutes: 25,
          objectives: [
            "Use visual hierarchy so users notice the most important element first",
            "Design navigation that always shows users where they are and how to go back",
            "Apply accessibility basics: contrast, text size, touch targets and not relying on colour alone",
            "Evaluate a screen layout and suggest justified improvements",
          ],
          sections: [
            {
              kind: "concept",
              title: "Visual Hierarchy: Guiding the Eye",
              body:
                "When a screen appears, a user's eye does not read it like a book — it jumps to whatever is biggest, boldest or brightest. **Visual hierarchy** is the designer's control over that jumping: deliberately using **size**, **colour**, **contrast** and **position** so the most important element is seen first, the second most important second, and so on.\n\nA well-organised screen has one clear hero: on a music app it might be the play button; on a ticket app, the 'Buy' button. If everything is big, bold and colourful, *nothing* stands out — hierarchy comes from restraint, not decoration.\n\nA quick way to plan hierarchy is to rank your screen's contents: what must users see first, what second, what can stay quiet? Then let size and contrast follow the ranking.",
            },
            {
              kind: "concept",
              title: "Navigation: Never Let Users Get Lost",
              body:
                "**Navigation** is how users move between screens, and its golden rule is simple: users should always know *where they are*, *where they can go*, and *how to get back*. An app that breaks any of the three feels like a maze.\n\nDesigners rely on familiar patterns because users already know them: a **tab bar** along the bottom for an app's main sections, a back arrow at the top left, a magnifying glass for search. Inventing exotic navigation forces users to learn your app before they can use it — and most will simply leave.\n\nDepth matters too. Every extra layer of menus is another place to get lost, so keep important screens within a couple of taps of the start. If a feature is buried five menus deep, to most users it does not exist.",
            },
            {
              kind: "example",
              title: "Accessibility: Designing for Every User",
              body:
                "**Accessibility** means designing so that everyone can use your product — including people with low vision, colour blindness or motor difficulties. Four basics carry most of the weight.\n\n**Contrast**: text must stand out clearly from its background — pale grey text on white looks stylish and excludes millions of readers. **Text size**: body text around 16 px or larger keeps reading comfortable. **Touch targets**: buttons need to be big enough for real fingers — around 44–48 px, roughly a fingertip — with space between them so a tap cannot hit two at once. **Never rely on colour alone**: if an error is shown only by turning a box red, a colour-blind user may never see it; add an icon or message that says so in words.\n\nAround 1 in 12 men have some form of colour blindness — in a school of 800, that is dozens of your users. Accessibility is not an optional extra; it is designing for the users you actually have.",
            },
            {
              kind: "tip",
              title: "The Squint Test",
              body:
                "Here is a designer's trick that costs nothing: lean back and **squint** at your screen until it blurs. Whatever you can still make out — one strong shape, one bright button — is what users will notice first. If the important button vanishes into the blur while a decorative banner dominates, your hierarchy is upside down.\n\nSquinting works because it strips away detail and leaves only size, contrast and position — exactly the ingredients hierarchy is built from. Do it before every design review, and encourage your test users to tell you the *first* thing their eye lands on. If their answer is not your hero element, redesign until it is.",
            },
            {
              kind: "realworld",
              title: "Why the Best Apps Feel Obvious",
              body:
                "Open any app you find effortless and study it coldly: one clear action per screen, familiar navigation exactly where your thumb expects it, text you can read at arm's length. That 'obviousness' is not luck — it is hundreds of hierarchy, navigation and accessibility decisions made deliberately, then tested on real users and refined.\n\nAccessible design also turns out to help everyone. High contrast helps a commuter reading in bright sunlight. Big touch targets help anyone using a phone one-handed on a bus. Captions help viewers in a noisy room. Designers call this the **curb-cut effect**, after pavement ramps built for wheelchairs that ended up helping parents with prams, travellers with suitcases and skateboarders alike.",
            },
          ],
          vocabulary: [
            { term: "layout", definition: "The arrangement of elements — text, images, buttons — on a screen." },
            { term: "visual hierarchy", definition: "Using size, colour, contrast and position so users notice elements in order of importance." },
            { term: "navigation", definition: "How users move between screens; good navigation always shows where you are and how to go back." },
            { term: "accessibility", definition: "Designing so everyone can use a product, including people with vision, hearing or motor impairments." },
            { term: "contrast", definition: "The difference in brightness or colour between an element and its background, crucial for readability." },
            { term: "touch target", definition: "The tappable area of a button or control — around 44–48 px so real fingers can hit it reliably." },
          ],
          questions: [
            {
              id: "de-app-1",
              type: "mcq",
              prompt: "On a ticket-booking screen, the 'Buy ticket' button is the most important element. According to visual hierarchy, it should be…",
              choices: [
                "The same size and colour as every other button",
                "Larger and higher-contrast than surrounding elements",
                "Hidden in a menu to keep the screen tidy",
                "Written in pale grey so it looks elegant",
              ],
              answer: "Larger and higher-contrast than surrounding elements",
              hints: [
                "The eye jumps to whatever is biggest and boldest.",
                "The most important element should be seen first.",
                "Size and contrast are the main levers of hierarchy.",
              ],
              explanation:
                "**Visual hierarchy** says the most important element should draw the eye first — so the 'Buy ticket' button earns extra **size** and **contrast**. Making it match everything else (or hiding it) forces users to hunt for the one thing the screen exists to do.",
              skill: "Visual hierarchy",
              difficulty: 1,
              misconception: "Treating all elements equally so the screen looks 'balanced' — if everything stands out, nothing does.",
            },
            {
              id: "de-app-2",
              type: "mcq",
              prompt: "Which of these is the golden rule of good app navigation?",
              choices: [
                "Users should always know where they are, where they can go, and how to get back",
                "Every app should invent its own unique navigation style",
                "Important features should be at least five menus deep",
                "Back buttons should be removed to keep users in the app",
              ],
              answer: "Users should always know where they are, where they can go, and how to get back",
              hints: [
                "Think about what makes an app feel like a maze.",
                "Three things: where am I, where can I go, how do I return?",
                "Familiarity beats novelty in navigation.",
              ],
              explanation:
                "Good **navigation** keeps users oriented at all times: where they are, where they can go, and how to get back. Familiar patterns like tab bars and back arrows work because users already know them — exotic navigation and buried features make an app feel like a maze.",
              skill: "Navigation",
              difficulty: 1,
              misconception: "Believing original navigation makes an app memorable — it usually just makes it confusing.",
            },
            {
              id: "de-app-3",
              type: "text",
              prompt: "Designing screens so that everyone can use them — including people with low vision or colour blindness — is called ______. (one word)",
              answer: "accessibility",
              acceptable: ["accessibility", "Accessibility", "accessible design"],
              hints: [
                "It is about access for all users.",
                "It covers contrast, text size and touch targets.",
                "Access…",
              ],
              explanation:
                "**Accessibility** is designing so everyone can use a product, whatever their vision, hearing or motor abilities. Its everyday tools are strong contrast, readable text sizes, generous touch targets, and never relying on colour alone.",
              skill: "Accessibility",
              difficulty: 1,
            },
            {
              id: "de-app-4",
              type: "mcq",
              prompt: "A form shows errors ONLY by turning the faulty box red. Why is this an accessibility problem?",
              choices: [
                "Red is an unfashionable colour",
                "Colour-blind users may not see the difference, so the error must also be shown another way",
                "Errors should never be shown to users",
                "Red boxes load more slowly",
              ],
              answer: "Colour-blind users may not see the difference, so the error must also be shown another way",
              hints: [
                "About 1 in 12 men have some form of colour blindness.",
                "What if a user cannot tell red from the normal box colour?",
                "The rule: never rely on colour alone — add an icon or message.",
              ],
              explanation:
                "Relying on **colour alone** excludes colour-blind users — roughly 1 in 12 men — who may see no difference between the red box and a normal one. The fix keeps the red but adds a second signal: an error icon and a message in words, so every user gets the information.",
              skill: "Accessibility",
              difficulty: 2,
              misconception: "Assuming everyone perceives colour the same way the designer does.",
            },
            {
              id: "de-app-5",
              type: "numeric",
              prompt:
                "Design guidelines recommend touch targets of about 48 px. A designer's button is currently 32 px tall. By how many pixels must it grow to meet the guideline?",
              answer: "16",
              hints: [
                "Compare the current size with the recommended size.",
                "Subtract the current height from the target height.",
                "48 − 32 = …",
              ],
              explanation:
                "48 − 32 = **16 px** more are needed. Touch targets around 44–48 px match the size of a real fingertip — smaller buttons cause mis-taps, which frustrate every user and can defeat users with motor difficulties entirely.",
              skill: "Accessibility",
              difficulty: 2,
              misconception: "Sizing buttons for a mouse pointer instead of a fingertip.",
            },
            {
              id: "de-app-6",
              type: "mcq",
              prompt:
                "A recipe app's screen shows twelve equally bold, equally sized elements, and users say they don't know where to look. Which change would strengthen the hierarchy most?",
              choices: [
                "Make all twelve elements bigger",
                "Add three more decorative banners",
                "Choose the single most important action, make it prominent, and visually quieten the rest",
                "Turn everything a brighter shade of orange",
              ],
              answer: "Choose the single most important action, make it prominent, and visually quieten the rest",
              hints: [
                "Hierarchy comes from difference, not volume.",
                "If everything shouts, nothing is heard.",
                "One hero element; supporting cast steps back.",
              ],
              explanation:
                "Hierarchy is built from **contrast between elements** — one hero action made prominent while the rest step back visually. Enlarging or brightening everything just moves the shouting match up a level; the eye still has nowhere to land first.",
              skill: "Visual hierarchy",
              difficulty: 2,
              misconception: "Trying to fix a cluttered screen by making things bigger or brighter, instead of establishing a clear order of importance.",
            },
            {
              id: "de-app-7",
              type: "mcq",
              prompt:
                "In testing, users of a homework app cannot find the 'submit work' feature — it sits five menus deep with no signpost. Evaluate the best fix.",
              choices: [
                "Write a long help document explaining the five menus",
                "Move the feature to the main tab bar, within one or two taps of the home screen",
                "Rename the fifth menu to something mysterious",
                "Tell users to practise until they memorise the route",
              ],
              answer: "Move the feature to the main tab bar, within one or two taps of the home screen",
              hints: [
                "If a feature is buried five menus deep, it may as well not exist.",
                "Fix the design, not the user.",
                "Core actions belong within a couple of taps of the start.",
              ],
              explanation:
                "Submitting work is a **core action**, so it belongs in the primary navigation — one or two taps from home. Help documents and training treat the symptom while leaving the maze intact: when testing shows users cannot find a feature, the professional response is to **fix the design, not the user**.",
              skill: "Navigation",
              difficulty: 3,
              misconception: "Compensating for poor navigation with instructions instead of restructuring the navigation itself.",
            },
            {
              id: "de-app-8",
              type: "mcq",
              prompt:
                "A designer wants users to notice the 'Book now' button the instant the screen loads. Which combination applies visual hierarchy BEST?",
              choices: [
                "Large button, high-contrast colour, placed in the main content area with space around it",
                "Small button, pale grey, tucked in the bottom corner",
                "Same styling as every other button, but with a longer label",
                "Flashing rainbow animation over every element on the screen",
              ],
              answer: "Large button, high-contrast colour, placed in the main content area with space around it",
              hints: [
                "Recall the levers: size, colour, contrast, position.",
                "Space around an element makes it stand out further.",
                "Animating everything is the same mistake as emboldening everything.",
              ],
              explanation:
                "The strongest combination pulls every hierarchy lever at once: **size**, **high contrast**, **prominent position**, and breathing space that isolates the button from competing elements. A pale corner button hides; identical styling gives no signal; and animating the whole screen returns to the everything-shouts problem.",
              skill: "Visual hierarchy",
              difficulty: 3,
              misconception: "Relying on a single weak cue — or on decoration everywhere — instead of combining size, contrast and position deliberately.",
            },
          ],
        },
        {
          id: "evaluating-a-product",
          title: "Evaluating a Product",
          minutes: 25,
          objectives: [
            "Plan a fair usability test with tasks, observation and consistent questions",
            "Write measurable success criteria before testing begins",
            "Analyse test results honestly, including results that disappoint",
            "Recommend specific, justified improvements in the style of Criterion D",
          ],
          sections: [
            {
              kind: "concept",
              title: "Evaluation Is Detective Work",
              body:
                "**Criterion D — evaluating** — is where a designer finds out what is true. Not what they hope is true, not what their friends politely say, but what actually happens when real users meet the product. Done well, evaluation is detective work: gather evidence, weigh it fairly, and report what it shows even when the news is bad.\n\nA strong evaluation rests on three pillars: **success criteria** written *before* testing (so you cannot move the goalposts afterwards), **fair tests** with real users, and **honest analysis** that leads to specific recommendations. Skip any pillar and the evaluation collapses into opinion.\n\nWeak evaluations say *'most people liked it, 8/10'*. Strong ones say *'7 of 9 testers completed the task in under a minute, but 6 pressed the wrong button first — the labels need rewording'*. The difference is evidence.",
            },
            {
              kind: "concept",
              title: "Usability Testing",
              body:
                "A **usability test** puts the product in front of a real user with a realistic task — *'add three items and check out'* — while the designer watches silently and takes notes. The watching is the point: what users *do* is far more truthful than what they *say*. Someone may declare an app 'really easy' moments after you watched them tap the wrong icon four times.\n\nRun the test fairly: give every tester the same tasks in the same words, resist the urge to help or hint, and record what happens — completed or not, time taken, wrong turns, sighs. Ask open questions only at the end, once the evidence is safely captured.\n\nYou need fewer testers than you might think: around **five users** typically expose most of a design's usability problems, because different people keep tripping over the same flaws.",
            },
            {
              kind: "example",
              title: "Testing Against Success Criteria",
              body:
                "Suppose a student's revision app has these success criteria, written before testing: **(1)** 8 of 10 testers can start a quiz within 30 seconds of opening the app; **(2)** average score-lookup time under 15 seconds; **(3)** at least 7 of 10 testers say they would use it weekly.\n\nThe results come in: 9 of 10 started a quiz in time — criterion 1 **met**. Score lookup averaged 24 seconds — criterion 2 **missed**, and observation notes show testers hunting through the settings menu for it. 8 of 10 would use it weekly — criterion 3 **met**.\n\nNow the recommendation writes itself: *move the scores out of settings onto the home screen, because testers averaged 24 s against a 15 s target and observation showed them searching the wrong menu.* Specific, justified, and traceable to evidence — exactly what Criterion D rewards.",
            },
            {
              kind: "tip",
              title: "Beware the Polite Tester",
              body:
                "Friends and family want to encourage you, so they smile and say your design is great — then quietly go back to whatever they used before. Politeness is the enemy of good evaluation, and designers learn to design around it.\n\nThree defences work well. Watch **behaviour**, not compliments: a tester who says 'lovely!' but takes ninety struggling seconds to complete a task has told you the truth with their hands. Ask **specific** questions: *'what was the most annoying moment?'* is harder to answer politely than *'did you like it?'*. And where you can, test with people who **don't know you** — they have no reason to spare your feelings.\n\nRemember: the tester who finds ten problems has given you ten gifts. The one who found none probably wasn't looking.",
            },
            {
              kind: "realworld",
              title: "Recommendations That Reach the Next Version",
              body:
                "In professional teams, an evaluation is judged by what happens next. Every finding feeds a recommendation, recommendations are ranked by impact, and the top ones shape the next release — which is why app update notes so often read like answers to a usability report: *'search moved to the home tab', 'larger buttons', 'clearer error messages'*.\n\nA school design project asks for exactly this habit in miniature. A Criterion D evaluation that ends *'overall I am happy with my product'* has stopped one sentence short of the whole point. End instead with ranked, justified improvements: what to change first, what evidence demands it, and what you would test next time. That final paragraph is the difference between finishing a project and completing a design cycle.",
            },
          ],
          vocabulary: [
            { term: "evaluation", definition: "Judging how well a solution works, using evidence from testing against criteria — Criterion D of the design cycle." },
            { term: "usability test", definition: "Watching a real user attempt realistic tasks with a product, recording what they do and where they struggle." },
            { term: "success criteria", definition: "Measurable targets written before testing that define what a successful product must achieve." },
            { term: "observation", definition: "Recording what users actually do during a test, which is often more truthful than what they say." },
            { term: "recommendation", definition: "A specific, justified suggestion for improving a design, based on evidence from testing." },
            { term: "bias", definition: "Anything that unfairly tilts results, such as polite testers, leading questions or helping during a test." },
          ],
          questions: [
            {
              id: "de-evl-1",
              type: "mcq",
              prompt: "What happens in a usability test?",
              choices: [
                "The designer demonstrates the product's best features to an audience",
                "A real user attempts realistic tasks while the designer watches and records what happens",
                "The product is weighed and measured",
                "Users vote for their favourite colour scheme",
              ],
              answer: "A real user attempts realistic tasks while the designer watches and records what happens",
              hints: [
                "The user does the work, not the designer.",
                "Watching behaviour is the point of the test.",
                "Realistic tasks + silent observation + notes.",
              ],
              explanation:
                "In a **usability test**, a real user attempts realistic tasks — like *'add three items and check out'* — while the designer observes silently and records completions, times and wrong turns. A designer demonstrating the product shows only what already works; watching a user reveals what doesn't.",
              skill: "Usability testing",
              difficulty: 1,
              misconception: "Confusing demonstrating a product with testing it — demos hide exactly the problems tests exist to find.",
            },
            {
              id: "de-evl-2",
              type: "mcq",
              prompt: "Which of these is a measurable success criterion?",
              choices: [
                "The app should be enjoyable",
                "Users should feel positive",
                "8 out of 10 testers can start a quiz within 30 seconds of opening the app",
                "The design should be modern",
              ],
              answer: "8 out of 10 testers can start a quiz within 30 seconds of opening the app",
              hints: [
                "Measurable means numbers and a clear pass/fail.",
                "Which option could you tick or cross after a test?",
                "Look for counts and time limits.",
              ],
              explanation:
                "**'8 out of 10 testers within 30 seconds'** contains a count and a time limit, so a test can prove it met or missed. 'Enjoyable', 'positive' and 'modern' are hopes — worth having, but only measurable once you attach numbers to them.",
              skill: "Success criteria",
              difficulty: 1,
              misconception: "Writing success criteria as feelings instead of measurable targets.",
            },
            {
              id: "de-evl-3",
              type: "numeric",
              prompt:
                "In a usability test, 8 out of 10 testers completed the checkout task successfully. What percentage completed the task?",
              answer: "80",
              hints: [
                "Turn the fraction 8/10 into a percentage.",
                "Divide 8 by 10, then multiply by 100.",
                "8 ÷ 10 = 0.8 — now as a percentage…",
              ],
              explanation:
                "8/10 = 0.8, which is **80%**. Reporting results as percentages lets the designer compare them directly against success criteria — if the criterion was 70% completion, this result clears it with room to spare.",
              skill: "Success criteria",
              difficulty: 1,
              misconception: "Reporting the raw count without converting it to a percentage for comparison against the criterion.",
            },
            {
              id: "de-evl-4",
              type: "mcq",
              prompt: "Why do designers trust what testers DO more than what testers SAY?",
              choices: [
                "Users always lie deliberately",
                "Polite testers often praise a product even after visibly struggling with it",
                "Actions are quicker to write down",
                "Talking during tests is forbidden by law",
              ],
              answer: "Polite testers often praise a product even after visibly struggling with it",
              hints: [
                "Think about how friends behave when asked for an opinion.",
                "A tester can say 'really easy!' right after tapping the wrong icon four times.",
                "Behaviour reveals what politeness hides.",
              ],
              explanation:
                "Testers — especially friends and family — want to be encouraging, so their words drift positive. Their **behaviour** cannot be polite: the wrong taps, the hesitations and the ninety-second struggle are recorded facts. That is why observation is the backbone of usability testing, with questions saved for the end.",
              skill: "Usability testing",
              difficulty: 2,
              misconception: "Treating compliments from friendly testers as evidence that the design works.",
            },
            {
              id: "de-evl-5",
              type: "text",
              prompt: "A specific, justified suggestion for improving a design — based on evidence from testing — is called a ______. (one word)",
              answer: "recommendation",
              acceptable: ["recommendation", "recommendations", "Recommendation"],
              hints: [
                "It is what a Criterion D evaluation should end with.",
                "You recommend it for the next iteration.",
                "Recommend…",
              ],
              explanation:
                "A **recommendation** is a specific, evidence-backed suggestion for the next iteration — *'move scores to the home screen, because testers averaged 24 s against a 15 s target'*. Ending an evaluation with ranked recommendations is what completes the design cycle.",
              skill: "Recommending improvements",
              difficulty: 2,
            },
            {
              id: "de-evl-6",
              type: "mcq",
              prompt: "Which is the STRONGEST recommendation from a usability test of a library app?",
              choices: [
                "Make the app better",
                "Move the search bar to the top of the home screen, because 7 of 9 testers could not find it in the side menu",
                "Change some things users mentioned",
                "The app is fine as it is",
              ],
              answer: "Move the search bar to the top of the home screen, because 7 of 9 testers could not find it in the side menu",
              hints: [
                "Strong recommendations are specific and justified.",
                "Which option says exactly WHAT to change and WHY?",
                "Evidence + action = a real recommendation.",
              ],
              explanation:
                "The strongest recommendation names a **specific change** (move the search bar to the home screen) and **justifies it with evidence** (7 of 9 testers failed to find it). 'Make the app better' gives the next iteration nothing to act on — a recommendation without a *what* and a *why* is just a wish.",
              skill: "Recommending improvements",
              difficulty: 2,
              misconception: "Writing vague recommendations that no one could act on, or skipping the evidence that justifies the change.",
            },
            {
              id: "de-evl-7",
              type: "mcq",
              prompt:
                "A water-bottle design meets every written success criterion, yet testers keep saying they wouldn't actually use it. What should the designer conclude?",
              choices: [
                "The testers are wrong and can be ignored",
                "The success criteria missed something important — investigate what, then improve the criteria and the design",
                "Meeting the criteria proves the product is perfect",
                "Testing should stop before more bad news arrives",
              ],
              answer: "The success criteria missed something important — investigate what, then improve the criteria and the design",
              hints: [
                "Criteria are a tool, not the truth — they can be incomplete.",
                "Real user rejection is evidence, whatever the checklist says.",
                "A good detective asks what the criteria failed to capture.",
              ],
              explanation:
                "When a product passes its checklist but fails with real users, the checklist itself is incomplete — perhaps it measured capacity and weight but never comfort, or how the bottle feels in a bag. The professional response is to **investigate the gap**, write better criteria, and iterate. Evaluation judges the criteria as well as the product.",
              skill: "Usability testing",
              difficulty: 3,
              misconception: "Treating success criteria as the final word instead of a tool that can itself be flawed and improved.",
            },
            {
              id: "de-evl-8",
              type: "mcq",
              prompt: "Which ending makes the STRONGEST final paragraph for a Criterion D evaluation?",
              choices: [
                "Overall I am really happy with my product and my friends liked it too.",
                "The product works. The end.",
                "The design succeeded against 4 of 5 criteria; the priority improvement is a wider base, because 6 of 8 testers knocked the stand over, and the next test should measure stability directly.",
                "I would not change anything because changing things is risky.",
              ],
              answer: "The design succeeded against 4 of 5 criteria; the priority improvement is a wider base, because 6 of 8 testers knocked the stand over, and the next test should measure stability directly.",
              hints: [
                "Criterion D rewards evidence, judgement and next steps.",
                "Look for results against criteria, a justified improvement, and a plan.",
                "Happiness is not evidence.",
              ],
              explanation:
                "The strongest ending does three things: reports results **against the criteria** (4 of 5 met), names a **priority improvement justified by evidence** (wider base — 6 of 8 testers knocked it over), and sets up the **next iteration** (test stability directly). An evaluation that ends at 'I am happy' has stopped one sentence short of the entire point of Criterion D.",
              skill: "Recommending improvements",
              difficulty: 3,
              misconception: "Ending an evaluation with feelings instead of evidence, judgement and a plan for the next loop.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT 5 — COMPUTER APPLICATIONS (JAVA) · ICSE · Grades 9–10
    // ------------------------------------------------------------------
    {
      id: "java-computer-applications",
      title: "Computer Applications — Java",
      description:
        "Java for Grades 9-10: build with classes and objects, then control the flow with decisions, loops and arrays.",
      color: "#16a34a",
      band: "g9-10",
      boards: ["icse"],
      lessons: [
        {
          id: "java-basics-objects",
          title: "Java Basics & Objects",
          minutes: 25,
          objectives: [
            "Explain the difference between a class and an object",
            "Identify Java's main primitive data types and pick the right one for a value",
            "Read a method header to find its name, parameters and return type",
            "Create an object with new and call its methods",
            "Recognise that a String is an object, not a primitive type",
          ],
          sections: [
            {
              kind: "concept",
              title: "Classes and Objects",
              body:
                "In Java, a **class** is a blueprint. It describes what a kind of thing *has* — its data, stored in **fields** — and what it can *do* — its **methods**. A class does not exist as a real thing you can use on its own; it is the plan, like an architect's drawing of a house.\n\nAn **object** is a real thing built from that blueprint. From one `Student` class you can create many student objects — Ravi, Meera, Ali — each with its own name and marks, but all sharing the behaviour the class describes. Making an object from a class is called **instantiation**, and you do it with the `new` keyword: `Student s = new Student();`.\n\nKeeping this distinction clear matters: the class is written once by the programmer, while the objects are created as the program runs, often many of them.",
            },
            {
              kind: "concept",
              title: "Primitive Data Types",
              body:
                "Every value in a Java program has a **type** that tells the computer how much memory it needs and what you can do with it. Java has eight built-in **primitive data types**. The ones you meet most are **int** (whole numbers like 42), **double** (numbers with a decimal point like 3.14), **char** (a single character in single quotes, like 'A') and **boolean** (only `true` or `false`).\n\nThere are also **long** (very large whole numbers) and **float** (smaller decimals), plus **byte** and **short** for small whole numbers. Choosing the right type keeps a program correct and efficient — `int` is natural for a whole number of students, while `double` suits a price or an average.\n\nText of more than one character, like \"hello\", is stored in a **String**. But a String is an *object*, not a primitive — which is exactly why it is written with a capital letter.",
            },
            {
              kind: "example",
              title: "Methods: Named Blocks of Work",
              body:
                "A **method** is a named block of code that does one job. It can take in values through **parameters** and hand a value back through its **return type**. Reading the header tells you both:\n\n`int square(int n) { return n * n; }`\n\nHere the return type is **int**, the method name is **square**, and it has one parameter **n** of type int. Calling `square(5)` runs the code with n = 5 and gives back 25. A method whose return type is **void** does a job but returns nothing — for example, one that just prints a message.\n\nMethods let you write a piece of logic once and reuse it everywhere, which keeps programs short and easy to fix.",
            },
            {
              kind: "tip",
              title: "Making and Using Objects",
              body:
                "Once a class exists, using it becomes a two-step habit. First **create** an object with `new`: `Book b = new Book();`. The variable `b` now refers to a real Book object in memory. Second, **call its methods** with a dot: `b.setTitle(\"Wings of Fire\");` or `b.getTitle();`.\n\nA very common beginner slip is forgetting `new`. Writing `Book b = Book();` will not compile, because `Book()` on its own is not how you construct an object — the `new` keyword is what actually builds the object from the blueprint.\n\nThink of the dot as the word *'s*: `b.getTitle()` means *'the book's title'*. Once that reads naturally, object code stops looking mysterious.",
            },
            {
              kind: "realworld",
              title: "Java Everywhere",
              body:
                "Java is one of the most widely used languages in the world. Most **Android** apps are built with it, huge banking and airline systems run on it, and it powers the game **Minecraft**. Its promise from the start was *'write once, run anywhere'*: the same Java program can run on a Windows laptop, a Mac and a phone, because it runs on a **Java Virtual Machine** rather than talking to each device directly.\n\nIn ICSE Computer Applications you usually write Java in **BlueJ**, an editor built for learning that lets you *see* classes as boxes and create objects by right-clicking. That visual view is not a toy — it mirrors exactly the class-and-object thinking professional Java developers use every day, just with the training wheels left visible.",
            },
          ],
          vocabulary: [
            { term: "class", definition: "A blueprint that defines the fields (data) and methods (behaviour) of a kind of object." },
            { term: "object", definition: "A specific thing created from a class, with its own data; also called an instance." },
            { term: "method", definition: "A named block of code that performs a task, and may take parameters and return a value." },
            { term: "primitive data type", definition: "A basic built-in Java type such as int, double, char or boolean." },
            { term: "return type", definition: "The type of value a method gives back; void means it returns nothing." },
            { term: "instantiation", definition: "Creating an object from a class using the new keyword." },
          ],
          questions: [
            {
              id: "de-java-obj-1",
              type: "mcq",
              prompt: "In Java, what is a class?",
              choices: [
                "A single value stored in memory",
                "A blueprint that defines the data and behaviour of objects",
                "A loop that repeats code a set number of times",
                "A line that prints text to the screen",
              ],
              answer: "A blueprint that defines the data and behaviour of objects",
              hints: [
                "Think of an architect's drawing versus the actual house.",
                "It is written once by the programmer, before any objects exist.",
                "It describes what objects will *have* and what they can *do*.",
              ],
              explanation:
                "A **class** is a blueprint: it defines the fields (data) and methods (behaviour) that its objects will have. It is the plan, not a real thing you use directly — the real things are the **objects** built from it. A value in memory is an object or variable, and loops and printing are actions, not classes.",
              skill: "Classes and objects",
              difficulty: 1,
              misconception: "Confusing a class (the template) with an object (a specific thing built from it).",
            },
            {
              id: "de-java-obj-2",
              type: "mcq",
              prompt: "Which data type is the natural choice for storing a whole number such as 42?",
              choices: ["double", "int", "boolean", "char"],
              answer: "int",
              hints: [
                "A whole number has no decimal point.",
                "double is for numbers that need decimals.",
                "The type's name is short for 'integer'.",
              ],
              explanation:
                "**int** stores whole numbers like 42. **double** is for values with a decimal point (3.14), **boolean** holds only true or false, and **char** holds a single character. Using int for whole numbers is both natural and efficient.",
              skill: "Data types",
              difficulty: 1,
              misconception: "Reaching for double for every number, even whole numbers that never need decimals.",
            },
            {
              id: "de-java-obj-3",
              type: "text",
              prompt: "A specific thing created from a class — such as one particular Student — is called an ______. (one word)",
              answer: "object",
              acceptable: ["object", "objects", "instance", "an object"],
              hints: [
                "It is built from the class using the new keyword.",
                "A single class can produce many of these.",
                "It is also known as an instance.",
              ],
              explanation:
                "An **object** (also called an *instance*) is a specific thing built from a class. One `Student` class can create many student objects, each with its own data but sharing the class's behaviour.",
              skill: "Classes and objects",
              difficulty: 1,
            },
            {
              id: "de-java-obj-4",
              type: "mcq",
              prompt: "Which data type should store whether a switch is on or off?",
              choices: ["int", "char", "boolean", "double"],
              answer: "boolean",
              hints: [
                "There are only two possible states.",
                "The value is either true or false.",
                "The type is named after the true/false algebra of George Boole.",
              ],
              explanation:
                "A value that is only ever on/off — true or false — is a **boolean**. Using int (say 0 and 1) can work but is less clear and less safe; boolean says exactly what is meant and only allows the two valid values.",
              skill: "Data types",
              difficulty: 2,
              misconception: "Using int with 0 and 1 to represent true/false instead of the purpose-built boolean type.",
            },
            {
              id: "de-java-obj-5",
              type: "numeric",
              prompt: "A method is defined as `int cube(int n) { return n * n * n; }`. What value does the call `cube(3)` return?",
              answer: "27",
              acceptable: ["27"],
              hints: [
                "Substitute n = 3 into n × n × n.",
                "Cubing means multiplying the number by itself three times.",
                "Work out 3 × 3, then multiply that result by 3 again.",
              ],
              explanation:
                "The method returns n × n × n. With n = 3 that is 3 × 3 × 3 = **27**. Reading a method header and tracing a call by hand is a core skill: the return type (int) tells you a whole number comes back, and the body tells you it is the cube.",
              skill: "Methods",
              difficulty: 2,
              misconception: "Stopping at 3 × 3 = 9 instead of multiplying by 3 a third time.",
            },
            {
              id: "de-java-obj-6",
              type: "mcq",
              prompt: "In the method header `double area(double w, double h)`, what is the return type?",
              choices: ["area", "double", "w and h", "void"],
              answer: "double",
              hints: [
                "The return type is written just before the method's name.",
                "It is the type of value the method hands back.",
                "It is neither the name nor the parameters.",
              ],
              explanation:
                "The **return type** sits immediately before the method name, so here it is **double** — the method gives back a decimal number. `area` is the method's name, `w` and `h` are its parameters, and `void` would mean it returns nothing at all.",
              skill: "Methods",
              difficulty: 2,
              misconception: "Mistaking the method name or its parameters for the return type.",
            },
            {
              id: "de-java-obj-7",
              type: "mcq",
              prompt: "Which line correctly creates a new object of the class `Book`?",
              choices: [
                "Book b = Book();",
                "Book b = new Book();",
                "new Book b = Book();",
                "Book b == new Book();",
              ],
              answer: "Book b = new Book();",
              hints: [
                "Creating an object needs a special keyword.",
                "One = assigns a value; two == would compare.",
                "The keyword that builds an object from a class is 'new'.",
              ],
              explanation:
                "`Book b = new Book();` declares a variable `b` and builds a real Book object with the **new** keyword. Leaving out `new` (`Book b = Book();`) will not compile, and `==` is comparison, not assignment. The `new` keyword is what actually constructs an object from its class.",
              skill: "Classes and objects",
              difficulty: 3,
              misconception: "Forgetting the new keyword, which is what actually creates the object.",
            },
            {
              id: "de-java-obj-8",
              type: "mcq",
              prompt: "Which of these is NOT a primitive data type in Java?",
              choices: ["int", "double", "String", "char"],
              answer: "String",
              hints: [
                "Primitive types are the small, built-in ones and start with a lowercase letter.",
                "One of these stores a whole piece of text, not a single simple value.",
                "It begins with a capital letter — a clue that it is a class.",
              ],
              explanation:
                "**String** is not primitive — it is a class (a reference type), which is why it is capitalised. `int`, `double` and `char` are all primitive types, each holding a single simple value. A String holds a sequence of characters and comes with methods like `.length()`, something primitives never have.",
              skill: "Data types",
              difficulty: 3,
              misconception: "Assuming String is primitive because it is used as often as int or double.",
            },
          ],
        },
        {
          id: "control-and-iteration",
          title: "Control & Iteration",
          minutes: 25,
          objectives: [
            "Use if, else if and else to make decisions",
            "Compare values correctly with relational operators, and tell = apart from ==",
            "Write for and while loops that repeat the right number of times",
            "Store and read values in an array using indices from 0",
            "Trace a loop or array access to predict its result and spot boundary errors",
          ],
          sections: [
            {
              kind: "concept",
              title: "Making Decisions with if/else",
              body:
                "Programs become useful when they can **make decisions**. An **if statement** runs a block of code only when a **condition** is true. A condition is any expression that evaluates to a boolean — `true` or `false` — usually built with a **relational operator**: `>` (greater than), `<` (less than), `>=`, `<=`, `==` (equal to) and `!=` (not equal to).\n\nYou can add an **else** for what to do when the condition is false, and chain **else if** for several possibilities:\n\n`if (mark >= 40) System.out.println(\"Pass\"); else System.out.println(\"Fail\");`\n\nOne classic trap: `=` **assigns** a value, while `==` **compares** two values. `if (x == 5)` asks *is x five?*; `if (x = 5)` tries to put 5 into x and will not work as a condition. Keeping these two straight prevents a huge share of beginner bugs.",
            },
            {
              kind: "concept",
              title: "Loops: Repeating Work",
              body:
                "A **loop** repeats a block of code so you do not have to write it out again and again. Java's two everyday loops are the **while loop** and the **for loop**.\n\nA **while loop** keeps going as long as its condition stays true: `while (i < 5) { ... i++; }`. It suits situations where you do not know in advance how many repeats you need. A **for loop** packs three things into one line — **initialisation**, **condition** and **update**: `for (int i = 0; i < 5; i++) { ... }`. This runs with i = 0, 1, 2, 3, 4 and is perfect when you *do* know the count.\n\nThe golden rule of any loop is that something inside it must eventually make the condition false. If nothing changes the loop variable, the condition stays true forever and you get an **infinite loop** — the program appears to freeze.",
            },
            {
              kind: "example",
              title: "Arrays: Many Values, One Name",
              body:
                "An **array** stores many values of the same type under one name. Instead of `mark1, mark2, mark3 …`, you write `int[] marks = new int[5];` — one array holding five ints.\n\nEach value sits at an **index**, and Java counts indices from **0**. So `marks[0]` is the first element and `marks[4]` is the fifth and last. The size is fixed once the array is created, and `marks.length` gives that size (here 5). Because counting starts at 0, the last valid index is always `length - 1`.\n\nArrays and loops are natural partners. To add up all the marks:\n\n`int total = 0;`\n`for (int i = 0; i < marks.length; i++) total += marks[i];`\n\nThe loop visits every index from 0 to 4, adding each element to `total`. This 'walk the array with a for loop' pattern appears in almost every program that handles a list.",
            },
            {
              kind: "tip",
              title: "Mind the Boundaries",
              body:
                "Most loop and array bugs live at the **boundaries**. Because indices run from 0 to `length - 1`, an array of 5 has valid indices 0–4. Asking for `marks[5]` reaches past the end, and Java stops the program with an **ArrayIndexOutOfBoundsException**. Always remember: an array of size n has a *last* index of n − 1, not n.\n\nLoops have their own boundary trap called the **off-by-one** error — using `<=` where you meant `<`, and running one time too many. A quick habit fixes most of these: before running, trace the loop by hand for its first and last passes and check the values are what you expect.\n\nAnd never forget the update step. A `while` loop whose counter never changes will spin forever — the commonest cause of a frozen beginner program.",
            },
            {
              kind: "realworld",
              title: "Loops and Arrays Run the Show",
              body:
                "Every time an app shows you a list — messages, songs, leaderboard scores, search results — an array (or a close cousin) is holding those values and a loop is walking through them to put each one on screen. A game checking every enemy each frame, a teacher's program averaging a class's marks, a website counting likes: all of it is loops over arrays.\n\nThat is why these two ideas are worth real practice. Decisions (**if/else**), repetition (**loops**) and collections of data (**arrays**) are three of the handful of building blocks from which essentially all software is assembled. Master them in Java and you have the core of programming in almost any language, because the same three ideas appear — with slightly different spelling — in Python, C++, JavaScript and the rest.",
            },
          ],
          vocabulary: [
            { term: "condition", definition: "An expression that evaluates to true or false, used to decide whether a block of code runs." },
            { term: "relational operator", definition: "A symbol that compares two values, such as >, <, == or !=, giving a boolean result." },
            { term: "for loop", definition: "A loop that combines initialisation, a condition and an update in one line, ideal for a known number of repeats." },
            { term: "while loop", definition: "A loop that repeats a block of code as long as its condition stays true." },
            { term: "array", definition: "A fixed-size collection of values of the same type, stored under one name and reached by index." },
            { term: "index", definition: "The position of an element in an array, counting from 0." },
          ],
          questions: [
            {
              id: "de-java-ctl-1",
              type: "mcq",
              prompt: "Which operator checks whether two values are EQUAL in Java?",
              choices: ["=", "==", "!=", ">="],
              answer: "==",
              hints: [
                "A single = does something different — it stores a value.",
                "You need the doubled version for comparison.",
                "'Not equal' is written !=, so 'equal' is the matching pair.",
              ],
              explanation:
                "**==** compares two values and gives a boolean. A single **=** is assignment (it puts a value into a variable), `!=` means *not equal*, and `>=` means *greater than or equal to*. Mixing up `=` and `==` is one of the most common beginner errors.",
              skill: "Conditionals",
              difficulty: 1,
              misconception: "Using a single = (assignment) where == (comparison) is needed.",
            },
            {
              id: "de-java-ctl-2",
              type: "text",
              prompt: "A loop that keeps repeating as long as its condition stays true, with no built-in counter, is called a ______ loop. (one word)",
              answer: "while",
              acceptable: ["while", "while loop"],
              hints: [
                "It is the partner of the for loop.",
                "Its keyword is an everyday English word meaning 'during the time that'.",
                "You write it as: ____ (condition) { ... }.",
              ],
              explanation:
                "A **while** loop repeats its block as long as the condition is true, and has no built-in initialisation or update, unlike a for loop. It suits cases where you do not know in advance how many repeats you need.",
              skill: "Loops",
              difficulty: 1,
            },
            {
              id: "de-java-ctl-3",
              type: "mcq",
              prompt: "In Java, the first element of an array sits at which index?",
              choices: ["0", "1", "-1", "It depends on the array"],
              answer: "0",
              hints: [
                "Java does not start counting at one.",
                "The very first position has the lowest possible index.",
                "Indices run 0, 1, 2, 3, …",
              ],
              explanation:
                "Java arrays are **zero-indexed**: the first element is at index **0**, the second at 1, and so on. This is why an array of size 5 has valid indices 0 to 4, and its last index is always length − 1.",
              skill: "Arrays",
              difficulty: 1,
              misconception: "Assuming arrays start at index 1, which leads to skipping the first element or running past the end.",
            },
            {
              id: "de-java-ctl-4",
              type: "numeric",
              prompt: "An array is created with `int[] a = new int[6];`. What is the index of its LAST element?",
              answer: "5",
              acceptable: ["5"],
              hints: [
                "The first index is 0, not 1.",
                "The last index is one less than the length.",
                "Length is 6, so count the positions 0, 1, 2, …",
              ],
              explanation:
                "The array has 6 elements at indices 0, 1, 2, 3, 4 and 5, so the last index is **5** — that is, length − 1. Asking for `a[6]` would run past the end and throw an ArrayIndexOutOfBoundsException.",
              skill: "Arrays",
              difficulty: 2,
              misconception: "Thinking the last index equals the length (6) rather than length − 1.",
            },
            {
              id: "de-java-ctl-5",
              type: "numeric",
              prompt: "Starting with `sum = 0`, the loop `for (int i = 1; i <= 5; i++) sum += i;` runs. What is the value of `sum` afterwards?",
              answer: "15",
              acceptable: ["15"],
              hints: [
                "List the values i takes: 1, 2, 3, 4, 5.",
                "sum += i means add each value of i onto sum.",
                "Add the numbers 1 through 5 together.",
              ],
              explanation:
                "The loop runs with i = 1, 2, 3, 4, 5 (it stops when i becomes 6, because 6 <= 5 is false). Each pass adds i to sum: 1 + 2 + 3 + 4 + 5 = **15**. Tracing the first and last passes of a loop is the surest way to predict its result.",
              skill: "Loops",
              difficulty: 2,
              misconception: "Including i = 6 or stopping at i = 4, by misreading the <= condition.",
            },
            {
              id: "de-java-ctl-6",
              type: "mcq",
              prompt:
                "Given `int x = 7;`, what does this code print?\n`if (x > 10) System.out.println(\"big\"); else if (x > 5) System.out.println(\"medium\"); else System.out.println(\"small\");`",
              choices: ["big", "medium", "small", "nothing"],
              answer: "medium",
              hints: [
                "Check each condition in order, from the top.",
                "Is 7 greater than 10? Then is 7 greater than 5?",
                "The first condition that is true wins, and the rest are skipped.",
              ],
              explanation:
                "Java checks the conditions top to bottom. `x > 10` is 7 > 10, which is false, so it moves on. `x > 5` is 7 > 5, which is true, so it prints **medium** and skips the else. Only the first true branch runs.",
              skill: "Conditionals",
              difficulty: 2,
              misconception: "Thinking every matching branch runs, or that checking stops at the first if regardless of its result.",
            },
            {
              id: "de-java-ctl-7",
              type: "mcq",
              prompt: "A programmer writes `int i = 0; while (i < 5) { System.out.println(i); }`. What happens when it runs?",
              choices: [
                "It prints 0 to 4 and stops",
                "It runs forever, because i is never changed inside the loop",
                "It prints nothing at all",
                "It reports a syntax error and will not compile",
              ],
              answer: "It runs forever, because i is never changed inside the loop",
              hints: [
                "Look for what updates the loop variable — is there anything?",
                "If i stays 0, is the condition i < 5 ever false?",
                "A loop whose condition never becomes false does not stop.",
              ],
              explanation:
                "The loop body prints i but never changes it, so `i` stays 0 and the condition `i < 5` is always true — an **infinite loop**. The code is valid Java (no syntax error), so it compiles and then runs forever, appearing to freeze. Adding `i++;` inside the loop fixes it.",
              skill: "Loops",
              difficulty: 3,
              misconception: "Forgetting that a while loop needs its condition variable updated inside the body, or it never ends.",
            },
            {
              id: "de-java-ctl-8",
              type: "mcq",
              prompt: "An array is declared `int[] a = new int[5];`. Which access throws an ArrayIndexOutOfBoundsException?",
              choices: ["a[0]", "a[2]", "a[4]", "a[5]"],
              answer: "a[5]",
              hints: [
                "Valid indices run from 0 up to length − 1.",
                "The array has 5 elements — what is the highest legal index?",
                "Anything from 0 to 4 is fine; one value is just past the end.",
              ],
              explanation:
                "The array has 5 elements at indices 0, 1, 2, 3 and 4. `a[5]` asks for a sixth element that does not exist, so Java throws an **ArrayIndexOutOfBoundsException**. The valid range is always 0 to length − 1, here 0 to 4.",
              skill: "Arrays",
              difficulty: 3,
              misconception: "Believing index 5 is valid for a size-5 array, forgetting that indexing starts at 0.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g3-5) — DESIGN & MAKE · PRIMARY · Grades 3–5
    // ------------------------------------------------------------------
    {
      id: "design-and-make-primary",
      title: "Design & Make",
      description:
        "Become a young designer! Learn how designers solve problems by planning, making and improving — and how to pick the right materials for the job.",
      color: "#4ade80",
      band: "g3-5",
      lessons: [
        {
          id: "what-is-design",
          title: "What Is Design?",
          minutes: 15,
          objectives: [
            "Explain what design means",
            "Understand that designs solve problems",
            "Follow the plan–make–test steps",
            "Know why we test and improve our ideas",
          ],
          sections: [
            {
              kind: "concept",
              title: "Design Solves Problems",
              body:
                "**Design** means planning how to make something to solve a problem or fill a need. A designer looks at a problem and thinks up a clever way to fix it.\n\nEverything made by people was designed by someone — your chair, your toothbrush, your school bag. A designer asked 'what does this need to do?' and then planned it. Design is all around you!",
            },
            {
              kind: "concept",
              title: "The Design Steps",
              body:
                "Designers follow simple steps. First they **think** about the problem and who they are helping. Then they **plan** by drawing their idea. Next they **make** it. Finally they **test** it to see if it works, and **improve** it if needed.\n\nThink–plan–make–test–improve. Following steps like these helps a designer turn a good idea into something that really works.",
            },
            {
              kind: "example",
              title: "Designing a Pencil Case",
              body:
                "Imagine the problem: pencils keep rolling off your desk. A designer might **plan** a pencil case, **draw** how it looks, choose a **material** like fabric, and **make** it.\n\nThen they **test** it: does it hold all the pencils? Is it easy to open? If the zip is too small, they **improve** it. Step by step, a problem becomes a helpful design.",
            },
            {
              kind: "tip",
              title: "Testing Makes It Better",
              body:
                "A first try is called a **prototype** — a model you build to test your idea. Prototypes almost never work perfectly first time, and that is okay!\n\nWhen you **test** a prototype, you learn what to fix. Maybe it is too wobbly, or too small. Each time you test and **improve**, your design gets better. Mistakes are just clues that help you make a great final design.",
            },
            {
              kind: "realworld",
              title: "Designers Everywhere",
              body:
                "Designers create almost everything around us — toys, clothes, phones, playgrounds, even video games. They all start by spotting a problem and planning a smart solution.\n\nYou can be a designer too! Whenever you plan and make something to solve a problem — a den, a card, a paper aeroplane — you are designing. The world is full of problems waiting for clever young designers.",
            },
          ],
          vocabulary: [
            { term: "design", definition: "Planning how to make something to solve a problem." },
            { term: "prototype", definition: "A first model you build to test your idea." },
            { term: "test", definition: "To try out a design to see if it works." },
            { term: "improve", definition: "To make a design better after testing it." },
          ],
          questions: [
            {
              id: "de-p35-wd-q1",
              type: "mcq",
              prompt: "What does 'design' mean?",
              choices: [
                "Planning how to make something to solve a problem",
                "Breaking things on purpose",
                "Only drawing pictures for fun",
                "Doing nothing",
              ],
              answer: "Planning how to make something to solve a problem",
              hints: ["Think about why things are made.", "A designer fixes a need.", "It is about planning a solution."],
              explanation: "**Design** means planning how to make something to solve a problem or need. Everything made by people was designed by someone.",
              skill: "What is design",
              difficulty: 1,
              misconception: "Thinking design is only about how something looks, not solving a problem.",
            },
            {
              id: "de-p35-wd-q2",
              type: "text",
              prompt: "What do we call a first model you build to TEST your idea? (one word)",
              answer: "prototype",
              acceptable: ["prototype", "a prototype"],
              hints: ["It is a first try.", "You build it to test your idea.", "It starts with 'proto'."],
              explanation: "A **prototype** is a first model built to test an idea. It rarely works perfectly first time — and that's fine, because testing shows what to improve.",
              skill: "Prototypes",
              difficulty: 2,
              misconception: "Thinking the first prototype must be perfect.",
            },
            {
              id: "de-p35-wd-q3",
              type: "mcq",
              prompt: "Why do designers TEST their designs?",
              choices: [
                "To see if it works and find what to improve",
                "To waste time",
                "Because they must break it",
                "There is no reason",
              ],
              answer: "To see if it works and find what to improve",
              hints: ["Testing gives you useful clues.", "It shows what to fix.", "It makes the final design better."],
              explanation: "Designers **test to see if a design works and find what to improve**. Each test gives clues that make the next version better.",
              skill: "Testing and improving",
              difficulty: 2,
              misconception: "Seeing a failed test as a disaster rather than helpful information.",
            },
            {
              id: "de-p35-wd-q4",
              type: "mcq",
              prompt: "Which is the best ORDER of design steps?",
              choices: [
                "Plan, make, test, improve",
                "Make, then never check",
                "Test before planning anything",
                "Improve before making",
              ],
              answer: "Plan, make, test, improve",
              hints: ["First you think and plan.", "Then you build it.", "Then check and make it better."],
              explanation: "A good order is **plan, make, test, improve**. Planning first and improving after testing turns an idea into something that really works.",
              skill: "Design steps",
              difficulty: 2,
              misconception: "Jumping straight to making without planning, or never testing.",
            },
            {
              id: "de-p35-wd-q5",
              type: "mcq",
              prompt: "A designer wants to solve the problem of pencils rolling off a desk. What is a good design idea?",
              choices: ["A pencil case to hold them", "A bigger desk only", "Throwing the pencils away", "Ignoring the problem"],
              answer: "A pencil case to hold them",
              hints: ["The design should solve the actual problem.", "What could keep pencils from rolling?", "Think of something to hold them."],
              explanation: "A **pencil case** solves the problem by holding the pencils so they can't roll away. Good design starts with the real problem and plans a solution.",
              skill: "Solving problems",
              difficulty: 1,
              misconception: "Choosing a 'solution' that ignores the actual problem.",
            },
          ],
        },
        {
          id: "materials-and-making",
          title: "Choosing Materials & Making",
          minutes: 15,
          objectives: [
            "Match a material to a job",
            "Explain why the right material matters",
            "Use simple tools safely",
            "Work carefully and tidily",
          ],
          sections: [
            {
              kind: "concept",
              title: "Picking the Right Material",
              body:
                "When you make something, you must choose the right **material**. A material is what you make an object from — like **paper**, **card**, **wood**, **plastic**, **fabric** or **clay**.\n\nEach material is good for different jobs. **Card** is stiff and good for a box; **fabric** is soft and good for a bag; **clay** can be moulded into a pot. Choosing well makes your design work better.",
            },
            {
              kind: "concept",
              title: "Why Materials Matter",
              body:
                "The material must match what the object needs to **do**. You wouldn't make an umbrella out of paper — it would fall apart in the rain! You need something **waterproof**, like plastic.\n\nYou wouldn't make a soft teddy from hard metal, either. Thinking 'what does this need to do?' helps you pick a material that is strong enough, soft enough, or waterproof enough for the job.",
            },
            {
              kind: "example",
              title: "Making a Bridge from Card",
              body:
                "Imagine you must build a little **bridge** for toy cars using only **card**. Flat card bends easily — so a clever designer folds it into shapes, because **folded card is much stronger** than flat card.\n\nYou test it by driving a toy car across. If it sags, you add more folds or supports and try again. The material stays the same, but *how you use it* makes the bridge strong.",
            },
            {
              kind: "tip",
              title: "Working Safely and Neatly",
              body:
                "When making things, use tools **safely**. Point scissors away from your body, ask an adult for help with anything sharp or hot, and keep your fingers clear.\n\nWorking **neatly** helps too — measure before you cut, tidy up glue, and put tools away. Careful, tidy work makes a better design and keeps everyone safe.",
            },
            {
              kind: "realworld",
              title: "Makers and Builders",
              body:
                "Everyone who makes things — builders, carpenters, tailors, engineers — chooses materials carefully. A house needs strong bricks; a raincoat needs waterproof fabric; a spoon needs smooth, safe metal or wood.\n\nWhen you learn to choose materials and make things carefully, you can build, fix and create all sorts of things. Making is a skill that lasts a lifetime.",
            },
          ],
          vocabulary: [
            { term: "material", definition: "What an object is made from, like card, wood or fabric." },
            { term: "waterproof", definition: "Keeps water out; needed for things like umbrellas." },
            { term: "tool", definition: "Something you use to make things, like scissors or a ruler." },
            { term: "strong", definition: "Able to hold weight or not break easily." },
          ],
          questions: [
            {
              id: "de-p35-mm-q1",
              type: "mcq",
              prompt: "Why would paper be a BAD material for an umbrella?",
              choices: [
                "It is not waterproof and would fall apart in the rain",
                "It is too heavy",
                "It is too colourful",
                "It is too strong",
              ],
              answer: "It is not waterproof and would fall apart in the rain",
              hints: ["An umbrella must keep off the rain.", "What happens to paper when it gets wet?", "It needs a waterproof material."],
              explanation: "Paper is **not waterproof**, so it would fall apart in the rain. An umbrella needs a waterproof material like plastic. The material must match the job.",
              skill: "Choosing materials",
              difficulty: 2,
              misconception: "Not matching the material's property (waterproof) to what the object must do.",
            },
            {
              id: "de-p35-mm-q2",
              type: "mcq",
              prompt: "You need to make a soft bag to carry things. Which material is best?",
              choices: ["Fabric", "Hard metal", "Glass", "Stone"],
              answer: "Fabric",
              hints: ["A bag should be soft and bendy.", "Which material is soft?", "Think what real bags are made of."],
              explanation: "**Fabric** is soft and bendy, perfect for a bag. Hard metal, glass or stone would be heavy and uncomfortable. Match the material to the job.",
              skill: "Choosing materials",
              difficulty: 1,
              misconception: "Choosing a hard, heavy material for something that needs to be soft.",
            },
            {
              id: "de-p35-mm-q3",
              type: "mcq",
              prompt: "How can you make flat card STRONGER when building a bridge?",
              choices: ["Fold it into shapes", "Make it thinner", "Get it wet", "Leave it flat"],
              answer: "Fold it into shapes",
              hints: ["Flat card bends easily.", "Changing its shape can help.", "Folds add strength."],
              explanation: "**Folding card into shapes** makes it much stronger than leaving it flat. The material is the same, but *how you use it* makes it strong.",
              skill: "Making things strong",
              difficulty: 3,
              misconception: "Thinking only a different material can add strength, not clever folding.",
            },
            {
              id: "de-p35-mm-q4",
              type: "mcq",
              prompt: "What is the safe way to use scissors?",
              choices: [
                "Point them away from your body and ask an adult for tricky cuts",
                "Run while holding them open",
                "Point them at a friend",
                "Cut as fast as possible",
              ],
              answer: "Point them away from your body and ask an adult for tricky cuts",
              hints: ["Safety first when making things.", "Keep sharp points away from people.", "Ask for help with hard cuts."],
              explanation: "Use scissors safely: **point them away from your body and ask an adult for tricky cuts**. Working safely keeps you and others from getting hurt.",
              skill: "Working safely",
              difficulty: 1,
              misconception: "Being careless with tools instead of following safety rules.",
            },
            {
              id: "de-p35-mm-q5",
              type: "mcq",
              prompt: "Before you cut a piece of card to size, what is the careful thing to do first?",
              choices: ["Measure it", "Cut randomly", "Paint it", "Throw it away"],
              answer: "Measure it",
              hints: ["'Measure twice, cut once' is a saying.", "Careful work needs the right size.", "Do this before cutting."],
              explanation: "**Measure** before you cut — careful, neat work gives a better result. As makers say, 'measure twice, cut once' to avoid mistakes.",
              skill: "Working neatly",
              difficulty: 2,
              misconception: "Cutting first without measuring, then getting the size wrong.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g1-2) — BUILDING & MAKING · PRIMARY · Grades 1–2
    // ------------------------------------------------------------------
    {
      id: "building-making-primary",
      title: "Building & Making",
      description:
        "Become a maker! Find out what things are made from, and learn fun ways to join and stack materials to build your own creations.",
      color: "#86efac",
      band: "g1-2",
      lessons: [
        {
          id: "what-things-are-made-from",
          title: "What Things Are Made From",
          minutes: 12,
          objectives: [
            "Name some materials we make things from",
            "Match an object to its material",
            "Notice materials around you",
            "Enjoy exploring how things are made",
          ],
          sections: [
            {
              kind: "concept",
              title: "Everything Is Made of Something",
              body:
                "Look around — everything is **made** from something! A book is made of **paper**, a window of **glass**, a chair of **wood**, and a toy might be made of **plastic**.\n\nThe stuff something is made from is called its **material**. Learning to spot materials is the first step to becoming a maker and a designer.",
            },
            {
              kind: "concept",
              title: "Different Materials",
              body:
                "There are lots of materials! **Paper** is thin and easy to fold. **Wood** is hard and strong. **Fabric** (cloth) is soft and bendy. **Clay** is squishy and can be moulded. **Plastic** can be hard or bendy and comes in many colours.\n\nEach material feels different and is good for different things. Squishy clay is great for a pot; strong wood is great for a chair.",
            },
            {
              kind: "example",
              title: "Matching Material to Object",
              body:
                "Think about a **teddy bear** — it is soft to cuddle, so it is made of **fabric**. Think about a **water bottle** — it needs to hold water without leaking, so it is made of **plastic**.\n\nDesigners choose a material that suits the job. Soft things use soft materials; strong things use strong materials.",
            },
            {
              kind: "tip",
              title: "Be a Material Detective",
              body:
                "You can be a **material detective**! Pick up objects around you and ask: *what is this made from?* Feel it — is it hard or soft, smooth or rough, bendy or stiff?\n\nThe more you notice materials, the better you understand how things are made. Great makers are always curious about their materials.",
            },
            {
              kind: "realworld",
              title: "Makers Choose Materials",
              body:
                "Everyone who makes things — toymakers, builders, cooks and designers — chooses their materials carefully to suit the job.\n\nWhen you build with blocks, draw on paper, or squish clay, you are being a maker too! Knowing your materials helps you make better, stronger and more fun creations.",
            },
          ],
          vocabulary: [
            { term: "material", definition: "The stuff an object is made from, like wood, paper or plastic." },
            { term: "wood", definition: "A hard, strong material that comes from trees." },
            { term: "fabric", definition: "Soft, bendy cloth used for clothes and teddies." },
            { term: "clay", definition: "A squishy material you can mould into shapes." },
          ],
          questions: [
            {
              id: "de-p12-mt-q1",
              type: "text",
              prompt: "What material is a book usually made from? (one word)",
              answer: "paper",
              acceptable: ["paper"],
              hints: ["It is thin and you can write on it.", "You turn its pages.", "It starts with 'p'."],
              explanation: "A book is made of **paper** — a thin material that is easy to fold and print on.",
              skill: "Materials",
              difficulty: 1,
              misconception: "Naming the wrong material for a familiar object.",
            },
            {
              id: "de-p12-mt-q2",
              type: "mcq",
              prompt: "A soft teddy bear you can cuddle is usually made from which material?",
              choices: ["Fabric", "Glass", "Metal", "Stone"],
              answer: "Fabric",
              hints: ["It needs to be soft.", "Which material is soft cloth?", "Not a hard material."],
              explanation: "A cuddly teddy is made of **fabric** because it is soft. Designers match soft materials to soft, huggable jobs.",
              skill: "Matching materials",
              difficulty: 1,
              misconception: "Choosing a hard material for something meant to be soft.",
            },
            {
              id: "de-p12-mt-q3",
              type: "text",
              prompt: "What squishy material can you mould into a pot or animal shape? (one word)",
              answer: "clay",
              acceptable: ["clay"],
              hints: ["It is squishy and soft.", "You can shape it with your hands.", "It starts with 'c'."],
              explanation: "**Clay** is squishy and can be moulded into shapes like pots and animals. When it dries or is baked, it becomes hard.",
              skill: "Materials",
              difficulty: 2,
              misconception: "Naming a hard material that cannot be moulded by hand.",
            },
            {
              id: "de-p12-mt-q4",
              type: "mcq",
              prompt: "A water bottle needs to hold water without leaking. Which material suits it best?",
              choices: ["Plastic", "Paper", "Fabric", "Clay powder"],
              answer: "Plastic",
              hints: ["It must be waterproof and not soggy.", "Paper would go soggy.", "Think what real bottles are made of."],
              explanation: "A water bottle is best made of **plastic** because it is waterproof and holds water without leaking. Paper would go soggy.",
              skill: "Choosing materials",
              difficulty: 2,
              misconception: "Choosing a material that soaks up water for a job that must be waterproof.",
            },
            {
              id: "de-p12-mt-q5",
              type: "text",
              prompt: "What do we call the stuff an object is made from? (one word)",
              answer: "material",
              acceptable: ["material", "materials", "a material"],
              hints: ["Wood, paper and plastic are all examples.", "It is what something is made of.", "It starts with 'm'."],
              explanation: "The **material** is the stuff an object is made from — like wood, paper, fabric or plastic.",
              skill: "Materials",
              difficulty: 1,
              misconception: "Confusing the material with the object itself.",
            },
          ],
        },
        {
          id: "joining-and-building",
          title: "Joining & Building",
          minutes: 12,
          objectives: [
            "Name ways to join materials",
            "Build a stable tower or model",
            "Test if a build is strong",
            "Improve a model that falls down",
          ],
          sections: [
            {
              kind: "concept",
              title: "Ways to Join Things",
              body:
                "To build something, you often need to **join** pieces together. There are lots of ways! **Glue** sticks things together, **tape** holds them, and a **stapler** or **split pins** can join paper.\n\nYou can also **slot** pieces together or **stack** them. Choosing a good way to join makes your model strong instead of floppy.",
            },
            {
              kind: "concept",
              title: "Building Strong and Steady",
              body:
                "When you build a **tower** or a **model**, you want it to be **stable** — that means it stands up without wobbling or falling over.\n\nA wide, heavy **base** at the bottom helps a tower stand tall. Stacking the biggest blocks at the bottom and smaller ones on top makes it steadier. A wobbly base means a wobbly tower!",
            },
            {
              kind: "example",
              title: "Testing Your Build",
              body:
                "Once you build something, **test** it! Give your tower a gentle tap — does it stand or fall? Try to pick up your model — does it hold together, or come apart?\n\nTesting shows you what works. If your tower falls, that's not a fail — it's a clue about how to build it better next time.",
            },
            {
              kind: "tip",
              title: "Improving Your Model",
              body:
                "If your build falls down, don't worry — just **improve** it! Maybe it needs a **wider base**, more **glue**, or the heavy pieces moved to the **bottom**.\n\nMakers try, test, and try again. Each time you fix a problem, your model gets better and stronger. That is exactly how real designers work!",
            },
            {
              kind: "realworld",
              title: "Builders and Engineers",
              body:
                "Real builders and **engineers** join materials and build strong, stable things every day — houses, bridges and towers. They test their ideas to make sure they are safe and won't fall down.\n\nWhen you build, join and test your own models, you are thinking just like an engineer. Building teaches you to solve problems and never give up!",
            },
          ],
          vocabulary: [
            { term: "join", definition: "To put pieces together, using glue, tape or by slotting them." },
            { term: "stable", definition: "Standing up steadily without wobbling or falling." },
            { term: "base", definition: "The bottom of a build; a wide base helps it stand." },
            { term: "test", definition: "To try out a build to see if it is strong." },
          ],
          questions: [
            {
              id: "de-p12-jb-q1",
              type: "mcq",
              prompt: "Which of these is a way to JOIN two pieces of paper together?",
              choices: ["Glue", "A hammer", "A spoon", "A pillow"],
              answer: "Glue",
              hints: ["It sticks things together.", "Tape and glue both work for paper.", "Not a kitchen or bedroom object."],
              explanation: "**Glue** joins paper together by sticking it. Tape and staples are other ways to join.",
              skill: "Joining materials",
              difficulty: 1,
              misconception: "Choosing an object that cannot join materials.",
            },
            {
              id: "de-p12-jb-q2",
              type: "mcq",
              prompt: "To build a tall tower that stands steady, what kind of base should it have?",
              choices: ["A wide, heavy base", "A tiny, thin base", "No base", "A wobbly base"],
              answer: "A wide, heavy base",
              hints: ["The bottom holds everything up.", "Wide and heavy is steadier.", "A thin base would tip over."],
              explanation: "A **wide, heavy base** helps a tower stand steady. Put the biggest, heaviest blocks at the bottom.",
              skill: "Building stable structures",
              difficulty: 2,
              misconception: "Thinking a thin or small base can hold a tall tower steady.",
            },
            {
              id: "de-p12-jb-q3",
              type: "mcq",
              prompt: "Where should you put the biggest, heaviest blocks when stacking a tower?",
              choices: ["At the bottom", "At the very top", "Floating in the air", "It does not matter"],
              answer: "At the bottom",
              hints: ["Heavy things at the top make it topple.", "A strong bottom holds the rest.", "Think of a steady base."],
              explanation: "Put the **biggest, heaviest blocks at the bottom** — this makes the tower stable. Heavy blocks on top would make it topple.",
              skill: "Building stable structures",
              difficulty: 2,
              misconception: "Placing heavy pieces on top, which makes a build tip over.",
            },
            {
              id: "de-p12-jb-q4",
              type: "mcq",
              prompt: "Your tower falls down when you test it. What is the best thing to do?",
              choices: [
                "Improve it — try a wider base or move heavy blocks down",
                "Give up making things",
                "Leave it broken",
                "Blame the blocks",
              ],
              answer: "Improve it — try a wider base or move heavy blocks down",
              hints: ["A fall is a clue, not a fail.", "Makers try again.", "Fix the problem and rebuild."],
              explanation: "If it falls, **improve it** — a wider base or heavier blocks at the bottom. Makers test, fix and try again. That's how designs get better!",
              skill: "Testing and improving",
              difficulty: 2,
              misconception: "Treating a fallen build as a failure instead of a clue for improving.",
            },
            {
              id: "de-p12-jb-q5",
              type: "text",
              prompt: "What word means your tower stands up steadily without wobbling or falling? (one word)",
              answer: "stable",
              acceptable: ["stable", "steady"],
              hints: ["It is the opposite of wobbly.", "A good base makes a build this.", "It starts with 'st'."],
              explanation: "A **stable** build stands up steadily without wobbling or falling. A wide, heavy base helps make it stable.",
              skill: "Stability",
              difficulty: 2,
              misconception: "Not knowing the word for a steady, non-wobbly structure.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g11-12) — DESIGN THINKING & SUSTAINABILITY · A LEVEL D&T / IB DESIGN · Grades 11–12
    // ------------------------------------------------------------------
    {
      id: "design-thinking-sustainability-senior",
      title: "Design Thinking & Sustainability",
      description:
        "Senior design: solve problems the way professionals do with human-centred design thinking, and create products that are kind to the planet.",
      color: "#16a34a",
      band: "g11-12",
      boards: ["igcse", "ib", "icse"],
      lessons: [
        {
          id: "design-thinking-user",
          title: "Design Thinking & the User",
          minutes: 28,
          objectives: [
            "Describe the stages of the design thinking process",
            "Explain human-centred (user) design",
            "Use ergonomics and anthropometric data",
            "Value iteration and prototyping",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Design Thinking Process",
              body:
                "Professional designers use a structured process often called **design thinking**, with five stages: **Empathise** (understand the users and their needs), **Define** (state the problem clearly), **Ideate** (generate lots of ideas), **Prototype** (build quick models), and **Test** (try them with users and gather feedback).\n\nCrucially, it is **not** a straight line — designers loop back, re-defining the problem or generating new ideas as they learn. This cyclical, user-focused approach is how real products, apps and services are developed.",
            },
            {
              kind: "concept",
              title: "Human-Centred Design",
              body:
                "The heart of design thinking is being **human-centred** (or user-centred): designing *for real people's needs*, not just what looks clever to the designer. This starts with **empathy** — observing and talking to users to understand their problems, frustrations and contexts.\n\nA product can be technically brilliant but fail because it ignores how people actually behave. Designing *with* and *for* the user — testing prototypes with them and acting on feedback — is what makes a design genuinely useful and successful.",
            },
            {
              kind: "example",
              title: "Ergonomics and Anthropometrics",
              body:
                "To design for the human body, designers use **ergonomics** — designing products to be comfortable, safe and efficient for people to use. This relies on **anthropometric data**: measurements of the human body (heights, reach, hand size, etc.).\n\nFor example, a chair's height, a door handle's position, or a phone's size are set using anthropometric data — often the **5th to 95th percentile**, so the design suits the large majority of people. Ergonomics is why a well-designed tool 'just fits' your hand.",
            },
            {
              kind: "tip",
              title: "Iteration and Prototyping",
              body:
                "Great designs are rarely right first time — they are **iterated**: prototyped, tested, improved, and repeated. Each **prototype** (from a rough sketch model to a working version) is a way to *learn* and get feedback cheaply before committing to expensive production.\n\n'Fail early, fail cheap' is the idea: it's far better to find a flaw in a cardboard mock-up than in a finished product. Each iteration should be driven by real **feedback**, moving the design closer to what users truly need.",
            },
            {
              kind: "realworld",
              title: "How Real Products Are Made",
              body:
                "Design thinking is used by tech companies, product designers, architects and even hospitals and governments to solve complex problems. The same human-centred, iterative approach shapes the apps on your phone and the chairs you sit in.\n\nIn A Level Design & Technology and IB Design, you'll run your own version of this process — researching users, generating and testing ideas, and iterating a prototype. It turns design from guesswork into a rigorous, evidence-based discipline.",
            },
          ],
          vocabulary: [
            { term: "design thinking", definition: "A user-centred process: empathise, define, ideate, prototype, test — repeated." },
            { term: "human-centred design", definition: "Designing for real users' needs, based on empathy and testing." },
            { term: "ergonomics", definition: "Designing products to be comfortable, safe and efficient for people to use." },
            { term: "anthropometric data", definition: "Measurements of the human body used to size ergonomic designs." },
            { term: "iteration", definition: "Repeated cycles of prototyping, testing and improving a design." },
          ],
          questions: [
            {
              id: "de-g1112-dt-q1",
              type: "mcq",
              prompt: "Which is the correct rough order of the design thinking stages?",
              choices: [
                "Empathise, Define, Ideate, Prototype, Test",
                "Test, Sell, Forget",
                "Prototype, then never test",
                "Ideate, then stop",
              ],
              answer: "Empathise, Define, Ideate, Prototype, Test",
              hints: ["It starts by understanding users.", "Ideas come before models.", "Testing comes near the end (then loops back)."],
              explanation: "Design thinking runs **Empathise → Define → Ideate → Prototype → Test**, looping back as designers learn. It is user-centred and cyclical.",
              skill: "Design thinking process",
              difficulty: 2,
              misconception: "Treating design as a one-way line rather than a repeating, user-focused cycle.",
            },
            {
              id: "de-g1112-dt-q2",
              type: "mcq",
              prompt: "What does 'human-centred design' mean?",
              choices: [
                "Designing for real users' needs, based on empathy and testing",
                "Designing only what the designer finds clever",
                "Designing without any users in mind",
                "Copying an existing product exactly",
              ],
              answer: "Designing for real users' needs, based on empathy and testing",
              hints: ["The clue is 'human-centred'.", "It starts with empathy for users.", "The user's needs come first."],
              explanation: "**Human-centred design** means designing for real people's needs, grounded in empathy and user testing — not just what seems clever to the designer.",
              skill: "Human-centred design",
              difficulty: 1,
              misconception: "Designing for the designer's taste instead of the user's needs.",
            },
            {
              id: "de-g1112-dt-q3",
              type: "text",
              prompt: "What word means designing products to be comfortable, safe and efficient for people to use? (one word)",
              answer: "ergonomics",
              acceptable: ["ergonomics", "ergonomic"],
              hints: ["It's about fitting the product to the human body.", "A well-designed handle 'just fits' because of it.", "It starts with 'ergo'."],
              explanation: "**Ergonomics** is designing products to be comfortable, safe and efficient for people, using data about the human body.",
              skill: "Ergonomics",
              difficulty: 2,
              misconception: "Confusing ergonomics (fit and comfort) with aesthetics (looks).",
            },
            {
              id: "de-g1112-dt-q4",
              type: "text",
              prompt: "What is the name for measurements of the human body used to size designs (e.g. hand size, reach)? (one word, starts with 'anthro')",
              answer: "anthropometric",
              acceptable: ["anthropometric", "anthropometrics", "anthropometry", "anthropometric data"],
              hints: ["'Anthropo' means human.", "It's the data behind ergonomics.", "Chair heights are set using it."],
              explanation: "**Anthropometric** data are measurements of the human body (heights, reach, hand size) used to size ergonomic designs — often for the 5th–95th percentile of people.",
              skill: "Anthropometrics",
              difficulty: 3,
              misconception: "Confusing anthropometric data (body measurements) with ergonomics (the design approach that uses it).",
            },
            {
              id: "de-g1112-dt-q5",
              type: "mcq",
              prompt: "Why do designers build and test several prototypes ('iterate')?",
              choices: [
                "To learn and improve cheaply before expensive production",
                "To waste materials",
                "Because the first idea is always perfect",
                "To avoid getting any user feedback",
              ],
              answer: "To learn and improve cheaply before expensive production",
              hints: ["'Fail early, fail cheap.'", "A cardboard flaw is cheaper than a factory flaw.", "Each version acts on feedback."],
              explanation: "Designers **iterate** — prototype, test, improve, repeat — to learn and fix flaws **cheaply** before committing to costly production. Each cycle is driven by real feedback.",
              skill: "Iteration and prototyping",
              difficulty: 2,
              misconception: "Assuming a first design is final and skipping prototyping and testing.",
            },
          ],
        },
        {
          id: "sustainable-design",
          title: "Sustainable Design",
          minutes: 26,
          objectives: [
            "Explain why sustainability matters in design",
            "Describe a product's life cycle",
            "Apply the 6 Rs of sustainable design",
            "Evaluate the environmental impact of materials",
          ],
          sections: [
            {
              kind: "concept",
              title: "Why Sustainability Matters",
              body:
                "**Sustainable design** means creating products that meet today's needs **without harming the planet or future generations**. Making, using and throwing away products consumes **finite resources** (like oil and metals) and creates **pollution** and **waste**.\n\nDesigners have huge influence here: an estimated majority of a product's environmental impact is 'locked in' at the **design stage** — the materials, energy and end-of-life are largely decided before anything is manufactured. So designing sustainably is one of the most powerful ways to protect the environment.",
            },
            {
              kind: "concept",
              title: "The Product Life Cycle",
              body:
                "To judge a product's true impact, designers consider its whole **life cycle**: **raw material extraction** → **manufacture** → **distribution/transport** → **use** → **disposal or recycling**. Each stage uses energy and creates emissions and waste.\n\nA **life cycle assessment (LCA)** measures the impact across all these stages. Sometimes a surprising stage dominates — for example, a washing machine's biggest impact is often during **use** (electricity and water), not manufacture. Thinking across the whole life cycle prevents 'solving' one stage while worsening another.",
            },
            {
              kind: "example",
              title: "The 6 Rs of Sustainable Design",
              body:
                "A practical toolkit for designers is the **6 Rs**: **Rethink** (is there a better, less wasteful approach?), **Refuse** (avoid unnecessary materials or products), **Reduce** (use less material and energy), **Reuse** (design so parts or products can be used again), **Repair** (make it easy to fix rather than bin), and **Recycle** (choose materials that can be reprocessed).\n\nApplying the 6 Rs at the design stage — like designing a phone that's easy to repair, or packaging that uses less plastic — cuts waste dramatically over a product's life.",
            },
            {
              kind: "tip",
              title: "Choosing Materials Wisely",
              body:
                "Materials carry very different environmental costs. Consider whether a material is **renewable** (e.g. responsibly-sourced timber) or **finite** (oil-based plastics, metals), how much **energy** it takes to make, whether it's **recyclable** or **biodegradable**, and its **carbon footprint** (the greenhouse gases from its whole life).\n\nBeware **planned obsolescence** — designing products to fail or feel outdated quickly, forcing replacement, which is deeply unsustainable. Good sustainable design does the opposite: durable, repairable, and made from lower-impact materials.",
            },
            {
              kind: "realworld",
              title: "Design for the Planet",
              body:
                "With climate change and resource pressures, sustainable design has moved from 'nice to have' to essential. Companies increasingly compete on **circular economy** ideas — keeping materials in use through reuse and recycling rather than the old 'take, make, dispose' model.\n\nIn A Level D&T and IB Design, evaluating and improving the sustainability of your own products is a core requirement. As a designer, the choices you make about materials, energy and end-of-life genuinely shape the environmental future — a real responsibility and opportunity.",
            },
          ],
          vocabulary: [
            { term: "sustainable design", definition: "Designing to meet needs without harming the planet or future generations." },
            { term: "life cycle", definition: "A product's stages: raw materials, manufacture, distribution, use, disposal/recycling." },
            { term: "life cycle assessment", definition: "Measuring a product's environmental impact across its whole life cycle." },
            { term: "the 6 Rs", definition: "Rethink, Refuse, Reduce, Reuse, Repair, Recycle — a sustainable design toolkit." },
            { term: "planned obsolescence", definition: "Designing products to fail or date quickly, forcing replacement — unsustainable." },
          ],
          questions: [
            {
              id: "de-g1112-su-q1",
              type: "mcq",
              prompt: "What does sustainable design aim to do?",
              choices: [
                "Meet today's needs without harming the planet or future generations",
                "Use as many resources as possible",
                "Make products that break quickly",
                "Ignore the environment",
              ],
              answer: "Meet today's needs without harming the planet or future generations",
              hints: ["Think long-term and the environment.", "It considers future generations.", "The opposite of wasteful."],
              explanation: "**Sustainable design** meets today's needs **without harming the planet or future generations** — reducing resource use, pollution and waste.",
              skill: "Sustainability",
              difficulty: 1,
              misconception: "Thinking sustainability is only about recycling, not the whole design approach.",
            },
            {
              id: "de-g1112-su-q2",
              type: "mcq",
              prompt: "Which is the correct order of a product's life cycle?",
              choices: [
                "Raw materials → manufacture → use → disposal/recycling",
                "Use → raw materials → manufacture",
                "Disposal → manufacture → raw materials",
                "Manufacture → raw materials → use",
              ],
              answer: "Raw materials → manufacture → use → disposal/recycling",
              hints: ["It starts with getting the materials.", "Then making, then using.", "It ends with disposal or recycling."],
              explanation: "A life cycle runs **raw materials → manufacture → distribution → use → disposal/recycling**. Each stage has an environmental impact.",
              skill: "Product life cycle",
              difficulty: 2,
              misconception: "Getting the life-cycle stages out of order or ignoring end-of-life.",
            },
            {
              id: "de-g1112-su-q3",
              type: "mcq",
              prompt: "In the 6 Rs, which R means designing a product so it can be easily fixed rather than thrown away?",
              choices: ["Repair", "Refuse", "Rethink", "Recycle"],
              answer: "Repair",
              hints: ["It's about fixing, not binning.", "Not avoiding or reprocessing.", "A repairable phone lasts longer."],
              explanation: "**Repair** means designing products to be easily fixed rather than discarded, extending their life. The 6 Rs are Rethink, Refuse, Reduce, Reuse, Repair, Recycle.",
              skill: "The 6 Rs",
              difficulty: 2,
              misconception: "Confusing Repair (fixing) with Recycle (reprocessing materials).",
            },
            {
              id: "de-g1112-su-q4",
              type: "text",
              prompt: "What term describes designing products to fail or feel outdated quickly, forcing people to replace them? (two words)",
              answer: "planned obsolescence",
              acceptable: ["planned obsolescence", "planned obsolesence", "obsolescence"],
              hints: ["It's a deliberately short lifespan.", "It forces replacement and creates waste.", "It starts with 'planned'."],
              explanation: "**Planned obsolescence** is designing products to fail or date quickly, forcing replacement — a deeply unsustainable practice good design avoids.",
              skill: "Sustainability issues",
              difficulty: 3,
              misconception: "Not recognising that a short product lifespan can be a deliberate, unsustainable design choice.",
            },
            {
              id: "de-g1112-su-q5",
              type: "mcq",
              prompt: "For a washing machine, which life-cycle stage often has the BIGGEST environmental impact?",
              choices: [
                "Use (electricity and water over years)",
                "The moment of disposal only",
                "Drawing the design sketch",
                "Naming the product",
              ],
              answer: "Use (electricity and water over years)",
              hints: ["Think what a washing machine consumes for years.", "It runs on electricity and water.", "Not just manufacture or disposal."],
              explanation: "A washing machine's **use phase** often dominates its impact, through years of electricity and water — which is why life cycle assessment across all stages matters, not just manufacture.",
              skill: "Life cycle assessment",
              difficulty: 3,
              misconception: "Assuming manufacture or disposal is always the biggest impact, ignoring a long use phase.",
            },
          ],
        },
      ],
    },
  ],
};
