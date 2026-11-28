import type { Subject } from "@/lib/types";

export const english: Subject = {
  id: "english",
  name: "English",
  tagline: "Read. Write. Express.",
  icon: "✒️",
  accent: "#a78bfa",
  units: [
    {
      id: "sentence-craft-grammar",
      title: "Sentence Craft & Grammar",
      description:
        "Build sentences with confidence: master clauses, take control of your punctuation and choose the voice that puts your meaning centre stage.",
      color: "#a78bfa",
      band: "g6-8",
      lessons: [
        {
          id: "clauses-sentence-types",
          title: "Clauses & Sentence Types",
          minutes: 15,
          objectives: [
            "Identify independent and dependent (subordinate) clauses in a sentence",
            "Classify sentences as simple, compound, complex or compound-complex",
            "Combine short sentences using conjunctions to add variety",
            "Spot and repair run-on sentences and comma splices",
          ],
          sections: [
            {
              kind: "concept",
              title: "What is a clause?",
              body:
                "A **clause** is a group of words with a subject and a verb. An **independent clause** can stand alone as a complete sentence: *The kettle boiled.* A **dependent clause** cannot stand alone because it starts with a word like *because*, *although*, *when* or *if* that leaves the reader hanging: *Because the kettle boiled...* — because the kettle boiled, **what happened**?\n\nThat hanging feeling is your test. If you read a clause aloud and your listener would say 'and then what?', it is dependent. It needs an independent clause to lean on.",
            },
            {
              kind: "concept",
              title: "The four sentence types",
              body:
                "A **simple sentence** is one independent clause: *The storm arrived.* A **compound sentence** joins two independent clauses with a comma plus a conjunction such as *and*, *but* or *so*: *The storm arrived, and the picnic was ruined.* A **complex sentence** pairs an independent clause with at least one dependent clause: *When the storm arrived, everyone ran inside.* A **compound-complex sentence** has at least two independent clauses **and** at least one dependent clause: *When the storm arrived, everyone ran inside, but Sam stayed to watch the lightning.*\n\nNotice that the labels are about **structure**, not length. A long sentence can still be simple, and a short one can be complex.",
            },
            {
              kind: "example",
              title: "Building up a sentence",
              body:
                "Start simple: *Amira trained.* Add a second independent clause to make it compound: *Amira trained, and her times improved.* Swap in a dependent clause to make it complex: *Because Amira trained every morning, her times improved.*\n\nEach version is grammatically correct, but they feel different. The complex version tells the reader **why** the times improved, so it does more work in the same space. Writers choose sentence types the way chefs choose knives: the right tool for the job.",
            },
            {
              kind: "tip",
              title: "Watch out for the comma splice",
              body:
                "A **comma splice** happens when two independent clauses are joined with only a comma: *The bell rang, we sprinted to the field.* A comma alone is too weak for that job. You can fix a splice three ways: add a conjunction (*The bell rang, so we sprinted to the field*), use a semicolon (*The bell rang; we sprinted to the field*), or make two sentences.\n\nQuick check: cover each half with your hand. If both halves could stand alone as sentences, a lonely comma between them is a splice.",
            },
            {
              kind: "realworld",
              title: "Why writers care",
              body:
                "Read any page of a novel you enjoy and count the sentence types. You will almost never find a full page of simple sentences, because rhythm keeps readers awake. Thriller writers use short simple sentences to make action feel fast. Travel writers stretch out complex sentences to make a description unfold slowly.\n\nTeachers notice this too: using a range of sentence structures for effect is one of the first things they look for when they mark a piece of writing.",
            },
          ],
          questions: [
            {
              id: "cst-q1",
              type: "mcq",
              prompt:
                "Look at this group of words: *Because the rain hammered on the roof.* What is it?",
              choices: [
                "A complete simple sentence",
                "A dependent clause standing alone (a fragment)",
                "A compound sentence",
                "An independent clause",
              ],
              answer: "A dependent clause standing alone (a fragment)",
              hints: [
                "Ask yourself: does this feel finished, or does it leave you waiting for more?",
                "The word *because* changes what the clause can do on its own.",
                "It has a subject and a verb, but the opening word means it cannot stand alone — so what do we call it when it tries to?",
              ],
              explanation:
                "The word *because* makes this a **dependent clause**: it has a subject (*the rain*) and a verb (*hammered*), but *because* promises a consequence that never arrives. On its own it is a sentence **fragment**. Attach it to an independent clause to complete it: *Because the rain hammered on the roof, we cancelled the barbecue.*",
              skill: "Identifying clauses",
              difficulty: 1,
              misconception:
                "Assuming any word group with a subject and a verb must be a complete sentence.",
            },
            {
              id: "cst-q2",
              type: "mcq",
              prompt:
                "What type of sentence is this? *The match ended, and the crowd streamed out of the stadium.*",
              choices: ["Simple", "Compound", "Complex", "Compound-complex"],
              answer: "Compound",
              hints: [
                "Count the clauses first, then decide whether each one could stand alone.",
                "*The match ended* and *the crowd streamed out of the stadium* — test each half separately.",
                "Two independent clauses joined by a comma and *and* — which sentence type joins equals with equals?",
              ],
              explanation:
                "Both halves are **independent clauses**: *The match ended* and *the crowd streamed out of the stadium* could each be a sentence on its own. They are joined by a comma plus the coordinating conjunction *and*, which is exactly the recipe for a **compound sentence**. There is no dependent clause, so it cannot be complex.",
              skill: "Sentence variety",
              difficulty: 1,
              misconception:
                "Calling any sentence with two clauses 'complex' without checking whether one clause is dependent.",
            },
            {
              id: "cst-q3",
              type: "numeric",
              prompt:
                "How many **independent clauses** are in this sentence? *The lights flickered, the music stopped, and everyone froze.* Give your answer as a number.",
              answer: "3",
              hints: [
                "An independent clause has its own subject and verb and could stand alone.",
                "Split the sentence at the commas and test each piece: could it be a sentence by itself?",
                "*The lights flickered.* *The music stopped.* *Everyone froze.* Count how many of those pass the stand-alone test.",
              ],
              explanation:
                "Each part has its own subject and verb and could stand alone: *The lights flickered.* *The music stopped.* *Everyone froze.* That makes **3** independent clauses joined in a list with a final *and*. None of them begins with a subordinating word like *because* or *when*, so none is dependent.",
              skill: "Identifying clauses",
              difficulty: 2,
              misconception:
                "Counting the sentence as one clause because it is written as one sentence.",
            },
            {
              id: "cst-q4",
              type: "mcq",
              prompt:
                "What type of sentence is this? *Although Maya practised every day, she still felt nervous before the audition.*",
              choices: ["Simple", "Compound", "Complex", "Compound-complex"],
              answer: "Complex",
              hints: [
                "Look at the very first word of the sentence — what does it do to the clause that follows?",
                "*Although Maya practised every day* cannot stand alone; *she still felt nervous before the audition* can.",
                "One dependent clause plus one independent clause — which sentence type is that combination?",
              ],
              explanation:
                "*Although* is a subordinating conjunction, so *Although Maya practised every day* is a **dependent clause** — read alone, it leaves you waiting. The second half, *she still felt nervous before the audition*, is independent. One dependent clause attached to one independent clause makes a **complex sentence**.",
              skill: "Sentence variety",
              difficulty: 2,
              misconception:
                "Thinking the comma in the middle automatically signals a compound sentence.",
            },
            {
              id: "cst-q5",
              type: "text",
              prompt:
                "In the sentence *When the bell rang, the students packed their bags*, one single word makes the first clause dependent. Type that word.",
              answer: "When",
              acceptable: ["when"],
              hints: [
                "Dependent clauses are usually created by a subordinating conjunction at the start of the clause.",
                "Remove the first word of the sentence and read what is left: *the bell rang* suddenly stands alone.",
                "It is the very first word of the sentence, and it tells you about time.",
              ],
              explanation:
                "The subordinating conjunction *when* turns *the bell rang* into a dependent clause: *When the bell rang* makes the reader wait to find out what happened next. Words like *when*, *because*, *although*, *if* and *while* all work this way — they hook one clause onto another and create complex sentences.",
              skill: "Identifying clauses",
              difficulty: 2,
              misconception:
                "Choosing the verb *rang* because it feels like the most important word in the clause.",
            },
            {
              id: "cst-q6",
              type: "mcq",
              prompt:
                "This sentence contains a comma splice: *The bus was late, we missed the first lesson.* Which revision fixes it correctly?",
              choices: [
                "The bus was late, so we missed the first lesson.",
                "The bus was late we missed the first lesson.",
                "The bus was late so, we missed the first lesson.",
                "The bus, was late, we missed the first lesson.",
              ],
              answer: "The bus was late, so we missed the first lesson.",
              hints: [
                "A comma on its own is too weak to join two independent clauses — something must be added or changed.",
                "One reliable fix is a comma **plus** a coordinating conjunction such as *so*, *and* or *but*.",
                "Check the position carefully: the comma belongs before the conjunction, not after it.",
              ],
              explanation:
                "Two independent clauses need more than a comma between them. Adding the coordinating conjunction *so* after the comma creates a correct **compound sentence**: *The bus was late, so we missed the first lesson.* Removing the comma entirely creates a run-on, and placing the comma after *so* puts the pause in the wrong place. A semicolon would also have worked: *The bus was late; we missed the first lesson.*",
              skill: "Punctuation rules",
              difficulty: 2,
              misconception:
                "Believing a comma alone is strong enough to join two complete sentences.",
            },
            {
              id: "cst-q7",
              type: "mcq",
              prompt:
                "What type of sentence is this? *Although the storm had passed, the roads were flooded, and the buses stayed in the depot.*",
              choices: ["Simple", "Compound", "Complex", "Compound-complex"],
              answer: "Compound-complex",
              hints: [
                "Count the clauses, then sort them: which are independent and which are dependent?",
                "*Although the storm had passed* cannot stand alone — but test the other two clauses.",
                "You should find one dependent clause and two independent clauses. Which sentence type needs both of those things?",
              ],
              explanation:
                "There are three clauses here. *Although the storm had passed* is **dependent** because of *although*. *The roads were flooded* and *the buses stayed in the depot* are both **independent** and are joined by a comma plus *and*. Two or more independent clauses combined with at least one dependent clause is the definition of a **compound-complex sentence**.",
              skill: "Sentence variety",
              difficulty: 3,
              misconception:
                "Stopping at 'complex' after spotting the dependent clause, without checking how many independent clauses there are.",
            },
          ],
          vocabulary: [
            {
              term: "clause",
              definition: "A group of words containing a subject and a verb.",
            },
            {
              term: "independent clause",
              definition:
                "A clause that expresses a complete thought and can stand alone as a sentence.",
            },
            {
              term: "dependent clause",
              definition:
                "A clause that begins with a subordinating word (because, when, although...) and cannot stand alone.",
            },
            {
              term: "conjunction",
              definition:
                "A joining word. Coordinating conjunctions (and, but, so) join equals; subordinating conjunctions (because, although) attach a dependent clause.",
            },
            {
              term: "comma splice",
              definition:
                "The error of joining two independent clauses with only a comma.",
            },
          ],
        },
        {
          id: "punctuation-power",
          title: "Punctuation Power (commas, apostrophes, semicolons)",
          minutes: 15,
          objectives: [
            "Use commas correctly in lists, after fronted clauses and around extra information",
            "Use apostrophes for contraction and possession, and recognise where they do not belong",
            "Join two closely related independent clauses with a semicolon",
            "Proofread short passages and correct common punctuation errors",
          ],
          sections: [
            {
              kind: "concept",
              title: "The three main jobs of the comma",
              body:
                "Commas separate items in a list: *We packed sandwiches, apples and a torch.* They follow a fronted (opening) dependent clause or phrase: *After the concert finished, we waited by the stage door.* And they work in pairs to fence off extra, drop-in information: *Mr Osei, our football coach, never misses training.*\n\nIf you removed the words between the paired commas, the sentence should still make complete sense — that is how you know the commas are in the right place.",
            },
            {
              kind: "concept",
              title: "Apostrophes: two jobs only",
              body:
                "Apostrophes show **contraction** (missing letters): *do not* becomes *don't*, *it is* becomes *it's*. They also show **possession**: *the girl's coat* (one girl), *the girls' coats* (more than one girl). For plurals ending in *s*, the apostrophe sits **after** the *s*.\n\nThe famous trap is *its* versus *it's*. *It's* always means *it is* or *it has*. The possessive is plain *its*, with no apostrophe at all: *The robot lowered its arm.* Apostrophes are **never** used just to make a word plural — *banana's* on a market stall is a classic error.",
            },
            {
              kind: "concept",
              title: "The semicolon: a hinge between equals",
              body:
                "A semicolon joins two independent clauses that are closely related in meaning: *The sky darkened; the first drops began to fall.* Both sides must be able to stand alone as sentences. The semicolon whispers to the reader: *these two ideas belong together.*\n\nA semicolon also teams up with linking adverbs like *however* and *therefore*: *The trail was steep; however, the view was worth it.* Notice the pattern — semicolon before the linking word, comma after it.",
            },
            {
              kind: "tip",
              title: "Proofread with your ears and a swap test",
              body:
                "Read your work aloud. A short breath usually means a comma; a full stop-sized pause between two complete ideas means a full stop or semicolon.\n\nFor *its* and *it's*, use the swap test: replace the word with *it is*. If the sentence still makes sense (*it is going to rain*), you need the apostrophe. If it sounds wrong (*the dog wagged it is tail*), you need plain *its*.",
            },
            {
              kind: "realworld",
              title: "Punctuation in the wild",
              body:
                "Punctuation errors change meaning in real life. A sign reading *Residents refuse to be put in bins* means something very different from *Residents' refuse to be put in bins* — the apostrophe turns angry neighbours into rubbish. Legal contracts have been fought over a single missing comma: in 2018 a dairy company in the USA agreed to pay its delivery drivers 5 million dollars to settle a court case that hinged on one missing comma in a law.\n\nWhen you punctuate carefully, you are not following fussy rules — you are protecting your meaning.",
            },
          ],
          questions: [
            {
              id: "pp-q1",
              type: "mcq",
              prompt:
                "Which sentence punctuates the list correctly?",
              choices: [
                "We packed sandwiches, apples and a torch.",
                "We packed sandwiches apples and a torch.",
                "We packed, sandwiches, apples and a torch.",
                "We packed sandwiches, apples, and, a torch.",
              ],
              answer: "We packed sandwiches, apples and a torch.",
              hints: [
                "Commas in a list separate the items from each other — not the verb from the list.",
                "Find the three items being packed, then check where the separating commas should sit.",
                "No comma is needed straight after *packed*, and no comma should follow the word *and*.",
              ],
              explanation:
                "List commas go **between items**: *sandwiches, apples and a torch*. There is no comma after the verb *packed*, because the verb is not an item in the list, and a comma never follows *and* in a simple list. British style usually omits the comma before *and*, though adding one (the Oxford comma) is also acceptable when it prevents confusion.",
              skill: "Punctuation rules",
              difficulty: 1,
              misconception:
                "Sprinkling commas wherever a pause might go, including after the verb that introduces the list.",
            },
            {
              id: "pp-q2",
              type: "mcq",
              prompt:
                "Choose the correct word for the gap: *The robot lowered ___ arm and powered down.*",
              choices: ["its", "it's", "its'", "it is"],
              answer: "its",
              hints: [
                "Decide first whether the gap shows possession or is short for *it is*.",
                "Try the swap test: does *The robot lowered it is arm* make sense?",
                "The arm belongs to the robot — and the possessive form of *it* takes no apostrophe at all.",
              ],
              explanation:
                "The arm belongs to the robot, so we need the **possessive** form, which is plain *its* with no apostrophe. *It's* always means *it is* or *it has*, and the swap test proves it fails here: *The robot lowered it is arm* is nonsense. The form *its'* does not exist in English.",
              skill: "Punctuation rules",
              difficulty: 1,
              misconception:
                "Adding an apostrophe to *its* because most possessives have one.",
            },
            {
              id: "pp-q3",
              type: "text",
              prompt:
                "This sentence is missing a possessive apostrophe: *The two dogs bowls were empty by breakfast.* Type the word `dogs` with the apostrophe in the correct place.",
              answer: "dogs'",
              acceptable: ["dogs'", "Dogs'"],
              hints: [
                "First decide how many dogs there are — the sentence tells you directly.",
                "For a plural word that already ends in *s*, the possessive apostrophe does not go before the *s*.",
                "Write the plural word first, then attach the apostrophe at the very end.",
              ],
              explanation:
                "The sentence says *two dogs*, so the owner is plural. Plural nouns that already end in *s* take the apostrophe **after** the *s*: *dogs'*. If there had been just one dog, it would be *the dog's bowl*. Placement matters because the apostrophe tells the reader exactly how many owners there are.",
              skill: "Punctuation rules",
              difficulty: 2,
              misconception:
                "Writing *dog's* for a plural owner, which would mean only one dog.",
            },
            {
              id: "pp-q4",
              type: "mcq",
              prompt: "Which sentence uses the semicolon correctly?",
              choices: [
                "The sky darkened; the first drops began to fall.",
                "I love hiking; because it clears my head.",
                "We visited Paris; and Rome.",
                "She bought; pens, pencils and ink.",
              ],
              answer: "The sky darkened; the first drops began to fall.",
              hints: [
                "A semicolon joins two word groups that could each stand alone as full sentences.",
                "Test both sides of each semicolon: is each side an independent clause?",
                "Only one option has a complete sentence on both sides of the semicolon.",
              ],
              explanation:
                "A semicolon must have an **independent clause on both sides**. *The sky darkened* and *the first drops began to fall* both pass the stand-alone test, and the ideas are closely related, so the semicolon is perfect. *Because it clears my head* is a dependent clause, *and Rome* is a fragment, and a semicolon never introduces a list after a verb.",
              skill: "Punctuation rules",
              difficulty: 2,
              misconception:
                "Treating the semicolon as a fancy comma that can go anywhere a pause is felt.",
            },
            {
              id: "pp-q5",
              type: "mcq",
              prompt:
                "Where should a comma be added? *After the concert finished we waited by the stage door.*",
              choices: [
                "After the word *finished*",
                "After the word *concert*",
                "After the word *waited*",
                "No comma is needed",
              ],
              answer: "After the word *finished*",
              hints: [
                "The sentence opens with a dependent clause — find where that clause ends.",
                "Read aloud: where does the opening 'scene-setting' part stop and the main action begin?",
                "The comma marks the boundary between the fronted clause and the main clause.",
              ],
              explanation:
                "*After the concert finished* is a fronted dependent clause, and a comma should mark where it hands over to the main clause: *After the concert finished, we waited by the stage door.* The rule is reliable: when a dependent clause comes **first**, follow it with a comma; when it comes second (*We waited by the stage door after the concert finished*), no comma is usually needed.",
              skill: "Punctuation rules",
              difficulty: 2,
              misconception:
                "Placing the comma after *concert*, splitting the dependent clause in half.",
            },
            {
              id: "pp-q6",
              type: "mcq",
              prompt: "Which sentence is punctuated correctly?",
              choices: [
                "The teacher marked the boys' books.",
                "Banana's are on sale today.",
                "Whos jacket is this?",
                "Its going to rain later.",
              ],
              answer: "The teacher marked the boys' books.",
              hints: [
                "Remember the two legal jobs of an apostrophe: contraction and possession. Plurals are neither.",
                "Check each option: is the apostrophe showing ownership, showing missing letters, or just decorating a plural?",
                "Three of these sentences are missing an apostrophe or using one where it does not belong — only one uses possession correctly.",
              ],
              explanation:
                "*The boys' books* correctly uses a plural possessive: the books belong to the boys, and since *boys* ends in *s*, the apostrophe follows it. *Banana's* wrongly uses an apostrophe for a plain plural. *Whos* should be *Whose* (possessive question word), and *Its going to rain* needs *It's*, the contraction of *it is*.",
              skill: "Punctuation rules",
              difficulty: 2,
              misconception:
                "Using an apostrophe to form plurals, the so-called greengrocer's apostrophe.",
            },
            {
              id: "pp-q7",
              type: "numeric",
              prompt:
                "How many apostrophes are missing from this sentence? *Its a shame that Jamies bike wasnt fixed before the weekends race.* Give your answer as a number.",
              answer: "4",
              hints: [
                "Hunt for two kinds of gap: contractions with missing letters, and nouns that own something.",
                "Test the first word with the swap test, then check each name and noun for ownership.",
                "You are looking for one *it is* contraction, one *was not* contraction, and two possessives.",
              ],
              explanation:
                "Four apostrophes are needed: *It's* (contraction of *it is*), *Jamie's* (the bike belongs to Jamie), *wasn't* (contraction of *was not*) and *weekend's* (the race belongs to the weekend). Corrected: *It's a shame that Jamie's bike wasn't fixed before the weekend's race.* Notice how each apostrophe is doing one of the two legal jobs: contraction or possession.",
              skill: "Punctuation rules",
              difficulty: 3,
              misconception:
                "Missing *weekend's* because time expressions (a day's work, the weekend's race) do not look like ordinary ownership.",
            },
            {
              id: "pp-q8",
              type: "mcq",
              prompt:
                "Which version punctuates the linking word *however* correctly?",
              choices: [
                "The trail was steep; however, the view was worth it.",
                "The trail was steep, however, the view was worth it.",
                "The trail was steep however the view was worth it.",
                "The trail was steep; however the view, was worth it.",
              ],
              answer: "The trail was steep; however, the view was worth it.",
              hints: [
                "*However* is joining two complete sentences here, so a comma alone before it is too weak.",
                "The pattern is: strong stop before the linking word, small pause after it.",
                "Semicolon before *however*, comma after — then check no stray comma interrupts the second clause.",
              ],
              explanation:
                "When *however* links two independent clauses, it needs a **semicolon before it and a comma after it**: *The trail was steep; however, the view was worth it.* Using only commas creates a comma splice, because *however* is an adverb, not a conjunction like *but* — it is not strong enough to glue two sentences together on its own.",
              skill: "Punctuation rules",
              difficulty: 3,
              misconception:
                "Treating *however* like *but* and joining two sentences with just a comma.",
            },
          ],
          vocabulary: [
            {
              term: "contraction",
              definition:
                "A shortened form where an apostrophe replaces missing letters, e.g. don't, it's, wasn't.",
            },
            {
              term: "possessive apostrophe",
              definition:
                "An apostrophe showing ownership: the girl's coat (one girl), the girls' coats (several girls).",
            },
            {
              term: "semicolon",
              definition:
                "The mark ; used to join two closely related independent clauses.",
            },
            {
              term: "fronted clause",
              definition:
                "A dependent clause or phrase placed at the start of a sentence, usually followed by a comma.",
            },
            {
              term: "greengrocer's apostrophe",
              definition:
                "The common error of using an apostrophe to make a plural, e.g. banana's for bananas.",
            },
          ],
        },
        {
          id: "active-passive-voice",
          title: "Active vs Passive Voice",
          minutes: 12,
          objectives: [
            "Identify whether a sentence is written in the active or passive voice",
            "Convert sentences accurately between active and passive voice",
            "Explain why a writer might deliberately choose the passive voice",
            "Select the voice that best suits a text's purpose and audience",
          ],
          sections: [
            {
              kind: "concept",
              title: "Who is doing what?",
              body:
                "In the **active voice**, the subject performs the action: *Priya painted the mural.* Priya is the doer, and she stands at the front of the sentence. In the **passive voice**, the subject receives the action: *The mural was painted by Priya.* Now the mural has moved to the front, and Priya trails behind in a *by* phrase — or vanishes completely: *The mural was painted.*\n\nThe passive is built from a form of the verb *to be* (was, were, is, has been) plus a past participle (painted, broken, taken). Spot that pattern and you have spotted the passive.",
            },
            {
              kind: "example",
              title: "Flipping a sentence",
              body:
                "Active: *The judges announced the winners.* To make it passive, promote the receiver of the action to the front, add a form of *to be*, and demote the doer: *The winners were announced by the judges.*\n\nGoing the other way, take the passive *The final scene was rehearsed by the whole cast* and ask: who actually did the rehearsing? Move them to the front: *The whole cast rehearsed the final scene.* The meaning stays the same — only the **spotlight** moves.",
            },
            {
              kind: "tip",
              title: "The 'by zombies' test",
              body:
                "Not sure if a sentence is passive? Try adding *by zombies* after the verb. If the sentence still works, it is passive: *The window was broken... by zombies.* Passive confirmed. *Priya painted... by zombies* makes no sense, so that sentence is active.\n\nThis works because the passive always leaves a slot open for a *by* phrase naming the doer, even when the writer chooses to leave it empty.",
            },
            {
              kind: "realworld",
              title: "When the passive is the right choice",
              body:
                "The passive is not an error — it is a tool. Scientists write *The mixture was heated to 100 degrees* because the experiment matters more than the person holding the beaker. News reports use it when the doer is unknown: *The shop was broken into overnight.* And people use it, sometimes sneakily, to dodge blame: *Mistakes were made* names no one at all.\n\nAs a writer, choose actively: use the active voice for energy and clarity, and reach for the passive when you genuinely want the focus on the action or its receiver.",
            },
          ],
          questions: [
            {
              id: "apv-q1",
              type: "mcq",
              prompt:
                "Which voice is this sentence written in? *The window was broken by a stray football.*",
              choices: [
                "Passive — the subject receives the action",
                "Active — the subject performs the action",
                "Neither — the sentence has no verb",
                "Both voices at the same time",
              ],
              answer: "Passive — the subject receives the action",
              hints: [
                "Find the grammatical subject, then ask: is it doing the action or having the action done to it?",
                "Look for the tell-tale pattern: a form of *to be* plus a past participle, often followed by *by*.",
                "*The window* did not do the breaking — so what does that tell you about the voice?",
              ],
              explanation:
                "The subject, *the window*, is not doing anything — it is **receiving** the action of being broken. The pattern *was broken* (a form of *to be* plus a past participle) plus the *by* phrase naming the doer confirms this is **passive voice**. The active version would be: *A stray football broke the window.*",
              skill: "Active & passive voice",
              difficulty: 1,
              misconception:
                "Assuming the first noun in a sentence must be the doer of the action.",
            },
            {
              id: "apv-q2",
              type: "mcq",
              prompt:
                "Which voice is this sentence written in? *Priya painted the mural on the library wall.*",
              choices: [
                "Active — the subject performs the action",
                "Passive — the subject receives the action",
                "Passive — because the mural comes last",
                "Neither — it is a question",
              ],
              answer: "Active — the subject performs the action",
              hints: [
                "Identify the subject and the verb, then ask who is doing the painting.",
                "Is there a form of *to be* plus a past participle here, or just a plain past-tense verb?",
                "Try the *by zombies* test after the verb — does it fit?",
              ],
              explanation:
                "The subject *Priya* performs the action *painted*, so the sentence is **active**. There is no *to be* + past participle pattern and no room for a *by* phrase — *Priya painted by zombies the mural* is nonsense. Active sentences like this one are direct and easy to follow, which is why most of your writing should favour them.",
              skill: "Active & passive voice",
              difficulty: 1,
              misconception:
                "Confusing word order with voice — where the object sits does not decide active or passive.",
            },
            {
              id: "apv-q3",
              type: "mcq",
              prompt:
                "Convert this active sentence into the passive voice: *The judges announced the winners.*",
              choices: [
                "The winners were announced by the judges.",
                "The winners announced the judges.",
                "The winners are announcing the judges.",
                "The judges were announced by the winners.",
              ],
              answer: "The winners were announced by the judges.",
              hints: [
                "In the passive, the receiver of the action moves to the front of the sentence.",
                "Who receives the announcing? Start your new sentence with them, then add a form of *to be*.",
                "Keep the meaning identical: the judges must still be the ones doing the announcing, just tucked into a *by* phrase.",
              ],
              explanation:
                "To form the passive, promote the receiver (*the winners*) to the subject position, add the correct form of *to be* with the past participle (*were announced*), and place the original doer in a *by* phrase: *The winners were announced by the judges.* The wrong options either swap who did what — changing the meaning — or shift the tense.",
              skill: "Active & passive voice",
              difficulty: 2,
              misconception:
                "Swapping the two nouns without adding *were... by*, which reverses the meaning instead of the voice.",
            },
            {
              id: "apv-q4",
              type: "text",
              prompt:
                "Read this line from a science report: *The samples were heated to 100 degrees.* Is the voice active or passive? Answer with one word.",
              answer: "passive",
              acceptable: ["Passive", "passive voice", "the passive"],
              hints: [
                "Ask whether the subject, *the samples*, is doing the heating or being heated.",
                "Check the verb phrase: is there a form of *to be* plus a past participle?",
                "Would *by the technician* (or even *by zombies*) fit naturally after the verb?",
              ],
              explanation:
                "The samples are not doing anything — they are **being heated** by someone unnamed. The verb phrase *were heated* follows the passive pattern (form of *to be* + past participle), and you could add *by the technician* without breaking the sentence. Science writing often uses the passive so the focus stays on the experiment rather than the experimenter.",
              skill: "Active & passive voice",
              difficulty: 2,
              misconception:
                "Labelling the sentence active because it describes an action happening.",
            },
            {
              id: "apv-q5",
              type: "mcq",
              prompt:
                "A science report says *The mixture was stirred for two minutes* rather than *I stirred the mixture for two minutes*. What is the most likely reason?",
              choices: [
                "The passive keeps the focus on the experiment, not the person doing it",
                "The passive voice is always shorter than the active voice",
                "The active voice is grammatically wrong in science writing",
                "The passive voice makes the experiment sound more exciting",
              ],
              answer:
                "The passive keeps the focus on the experiment, not the person doing it",
              hints: [
                "Think about what a science report wants the reader to concentrate on.",
                "In a method section, does it matter *who* stirred the mixture, or *what was done* to it?",
                "The passive moves the receiver of the action into the spotlight — why would that suit a lab report?",
              ],
              explanation:
                "Science reports aim to be objective and repeatable, so the **procedure** matters more than the person performing it. The passive puts the mixture — the thing any reader could work with — in the spotlight and quietly drops the *I*. The active voice is not grammatically wrong in science; it is simply a different stylistic choice, and the passive is often no shorter.",
              skill: "Active & passive voice",
              difficulty: 2,
              misconception:
                "Believing the passive is a strict grammar rule in science rather than a deliberate stylistic choice.",
            },
            {
              id: "apv-q6",
              type: "mcq",
              prompt:
                "Convert this passive sentence into the active voice: *The final scene was rehearsed by the whole cast.*",
              choices: [
                "The whole cast rehearsed the final scene.",
                "The final scene rehearsed the whole cast.",
                "The whole cast was rehearsed by the final scene.",
                "The final scene was rehearsing the whole cast.",
              ],
              answer: "The whole cast rehearsed the final scene.",
              hints: [
                "Find the real doer of the action — it is hiding in the *by* phrase.",
                "Move the doer to the front of the sentence and let it drive the verb directly.",
                "The cast does the rehearsing; the scene is what gets rehearsed. Keep those roles the same.",
              ],
              explanation:
                "The *by* phrase reveals the true doer: *the whole cast*. In the active version, the doer becomes the subject and the verb loses its *to be* helper: *The whole cast rehearsed the final scene.* The other options scramble who is doing what — a scene cannot rehearse people — which shows why voice conversion must preserve meaning, not just shuffle words.",
              skill: "Active & passive voice",
              difficulty: 2,
              misconception:
                "Moving words around without checking that the doer and receiver keep their original roles.",
            },
            {
              id: "apv-q7",
              type: "mcq",
              prompt:
                "A politician says: *Mistakes were made.* Why might they choose this passive construction?",
              choices: [
                "The passive hides who was responsible for the mistakes",
                "The passive is required after the word *mistakes*",
                "The passive shows the mistakes happened long ago",
                "The passive makes the sentence more emotional",
              ],
              answer: "The passive hides who was responsible for the mistakes",
              hints: [
                "Compare it with the active version: *We made mistakes.* What information disappears in the passive?",
                "The passive lets a writer drop the *by* phrase entirely — who is missing from this sentence?",
                "Think about what a speaker gains by never naming the doer of an embarrassing action.",
              ],
              explanation:
                "The passive allows the doer to vanish: *Mistakes were made* — by whom? The sentence never says. The active version, *We made mistakes*, would pin responsibility on the speaker. This 'agentless passive' is a classic evasion technique, and recognising it makes you a sharper reader of political speech, advertising and news.",
              skill: "Active & passive voice",
              difficulty: 3,
              misconception:
                "Thinking the passive only changes style, not the information a sentence reveals.",
            },
          ],
          vocabulary: [
            {
              term: "active voice",
              definition:
                "A sentence structure where the subject performs the action: Priya painted the mural.",
            },
            {
              term: "passive voice",
              definition:
                "A sentence structure where the subject receives the action: The mural was painted (by Priya).",
            },
            {
              term: "agent",
              definition:
                "The doer of the action; in a passive sentence it appears in a by phrase or is left out.",
            },
            {
              term: "past participle",
              definition:
                "The verb form used with to be in the passive: broken, painted, taken, heated.",
            },
          ],
        },
      ],
    },
    {
      id: "reading-like-a-writer",
      title: "Reading Like a Writer",
      description:
        "Read with a writer's eye: spot the devices, feel the mood shift and back up every idea with well-chosen, well-explained evidence.",
      color: "#f472b6",
      band: "g6-8",
      lessons: [
        {
          id: "literary-devices",
          title: "Literary Devices (metaphor, simile, personification...)",
          minutes: 15,
          objectives: [
            "Define and identify simile, metaphor, personification, hyperbole, alliteration and onomatopoeia",
            "Distinguish metaphor from simile in unseen lines",
            "Explain the effect a device creates for the reader",
            "Experiment with devices in your own descriptive writing",
          ],
          sections: [
            {
              kind: "concept",
              title: "Comparisons: simile and metaphor",
              body:
                "A **simile** compares two things using *like* or *as*: *Her laugh was like wind chimes.* A **metaphor** goes further and says one thing **is** another: *The classroom was a furnace.* The classroom is not literally a furnace — the metaphor asks the reader to borrow everything they know about furnaces (heat, discomfort, no escape) and apply it in one flash.\n\nThat is why metaphors often feel bolder than similes: a simile keeps a polite distance with *like*, while a metaphor fuses the two ideas together.",
            },
            {
              kind: "concept",
              title: "Giving life: personification and hyperbole",
              body:
                "**Personification** gives human qualities to non-human things: *The old gate groaned and complained.* Gates cannot complain, but the device makes the reader hear the gate as a grumpy old character. **Hyperbole** is deliberate, obvious exaggeration: *I've told you a million times.* Nobody counts to a million — the exaggeration carries the speaker's frustration.\n\nBoth devices work because the reader knows they are not literal. The gap between what is said and what is real is where the effect lives.",
            },
            {
              kind: "concept",
              title: "Sound effects: alliteration and onomatopoeia",
              body:
                "**Alliteration** repeats the same starting sound across nearby words: *the slippery snake slid silently south.* **Onomatopoeia** uses words that imitate the sound they name: *crackle*, *pop*, *thud*, *buzz*.\n\nSound devices matter most when writing is read aloud, which is why you find them everywhere in poetry, advertising slogans and picture books. They make language physically pleasurable to say — and memorable to hear.",
            },
            {
              kind: "tip",
              title: "Name it, then explain it",
              body:
                "Spotting a device earns you half the marks; explaining its **effect** earns the rest. Use a two-step habit: first name the device precisely (*this is personification*), then answer the question *what does it make the reader think, feel or imagine?*\n\nAvoid empty effects like 'it makes the writing more interesting'. Be specific: *the personification of the waves as clawing makes the sea feel predatory, as if it wants to drag something back with it.*",
            },
            {
              kind: "realworld",
              title: "Devices sell things",
              body:
                "Advertisers pay for the same tricks poets use free of charge. Slogans lean on alliteration because repeated sounds stick in memory. Sports brands use metaphor to turn shoes into wings and drinks into rocket fuel. Next time an advert catches your ear, pause and name the device — you will start seeing that persuasive language is engineered, not accidental.",
            },
          ],
          questions: [
            {
              id: "ld-q1",
              type: "mcq",
              prompt:
                "Which device is used here? *The classroom was a furnace by midday.*",
              choices: ["Metaphor", "Simile", "Personification", "Onomatopoeia"],
              answer: "Metaphor",
              hints: [
                "Is the comparison signalled with *like* or *as*, or is it stated directly?",
                "The sentence says the classroom **was** a furnace — not that it was *like* one.",
                "A direct 'X is Y' comparison between two unlike things has a specific name.",
              ],
              explanation:
                "The sentence states that the classroom **was** a furnace — a direct comparison with no *like* or *as* — which makes it a **metaphor**. If it had read *the classroom was like a furnace*, it would be a simile. The metaphor works by transferring the qualities of a furnace (trapped, intense heat) straight onto the room.",
              skill: "Spotting literary devices",
              difficulty: 1,
              misconception:
                "Calling every comparison a simile, whether or not it uses like or as.",
            },
            {
              id: "ld-q2",
              type: "mcq",
              prompt:
                "Which device is used here? *Her laugh was like wind chimes in a summer breeze.*",
              choices: ["Simile", "Metaphor", "Hyperbole", "Alliteration"],
              answer: "Simile",
              hints: [
                "Look for a small signal word that announces a comparison.",
                "The word *like* is doing important work in this sentence.",
                "A comparison using *like* or *as* has its own name — and it is not metaphor.",
              ],
              explanation:
                "The comparison is made with the word *like*, which is the signature of a **simile**: the laugh is compared to wind chimes without claiming to *be* wind chimes. The simile suggests the laugh is light, musical and pleasant. Change it to *her laugh was wind chimes* and it would become a metaphor.",
              skill: "Spotting literary devices",
              difficulty: 1,
              misconception:
                "Confusing simile and metaphor because both compare two things.",
            },
            {
              id: "ld-q3",
              type: "mcq",
              prompt:
                "Which device is used here? *The old gate groaned and complained every time we pushed it open.*",
              choices: ["Personification", "Simile", "Onomatopoeia", "Hyperbole"],
              answer: "Personification",
              hints: [
                "Ask what kind of thing a gate is — and what kind of thing can groan and complain.",
                "The verbs *groaned* and *complained* usually belong to living beings.",
                "Giving human behaviour to an object has a specific name.",
              ],
              explanation:
                "Gates cannot literally *complain* — complaining is a human behaviour. Giving human actions or feelings to a non-human thing is **personification**. Here it turns the gate into a grumpy character and makes the scene feel lived-in and slightly comic. Although *groaned* hints at sound, the human quality of *complained* is what defines the device.",
              skill: "Spotting literary devices",
              difficulty: 2,
              misconception:
                "Choosing onomatopoeia because groaning is a sound, and missing the human quality being transferred.",
            },
            {
              id: "ld-q4",
              type: "text",
              prompt:
                "*The crisps crackled and popped as she opened the packet.* Which sound device do the words *crackled* and *popped* use? Answer with one word.",
              answer: "onomatopoeia",
              acceptable: ["Onomatopoeia", "onomatopeia", "onomatopoeia."],
              hints: [
                "Say the two verbs aloud — what do you notice about how they sound?",
                "These words do not just describe the sound; they imitate it.",
                "It is the device where a word's sound echoes its meaning, and its name comes from Greek.",
              ],
              explanation:
                "*Crackled* and *popped* imitate the actual sounds they describe — say them aloud and you can hear the crisps. Words whose sound echoes their meaning are examples of **onomatopoeia**. Writers use it to pull readers into the sensory world of a scene, letting them hear it rather than just read about it.",
              skill: "Spotting literary devices",
              difficulty: 1,
              misconception:
                "Answering alliteration because the two verbs appear close together.",
            },
            {
              id: "ld-q5",
              type: "mcq",
              prompt:
                "Which device is used here? *I've told you a million times to shut the door.*",
              choices: ["Hyperbole", "Metaphor", "Simile", "Personification"],
              answer: "Hyperbole",
              hints: [
                "Is the speaker being literal? Could this statement actually be true?",
                "Think about what the impossible number is doing for the speaker's message.",
                "Deliberate, obvious exaggeration for effect has its own name.",
              ],
              explanation:
                "Nobody has literally given the same instruction a million times — the number is a deliberate, obvious exaggeration, which is the definition of **hyperbole**. The device works because both speaker and listener know it is not literal: the exaggeration communicates the *feeling* of endless repetition and frustration far better than an accurate count would.",
              skill: "Spotting literary devices",
              difficulty: 2,
              misconception:
                "Treating hyperbole as lying rather than as exaggeration both sides understand.",
            },
            {
              id: "ld-q6",
              type: "mcq",
              prompt:
                "*The waves clawed at the shore, dragging pebbles back into the dark.* What effect does the personification create?",
              choices: [
                "It makes the sea seem predatory and threatening, like a creature with intent",
                "It explains the science of tides for the reader",
                "It makes the waves seem gentle and playful",
                "It shows that the beach is crowded with swimmers",
              ],
              answer:
                "It makes the sea seem predatory and threatening, like a creature with intent",
              hints: [
                "Focus on the verb *clawed* — what kind of creature claws at things?",
                "Ask what the reader is invited to feel about this sea: safe or unsafe?",
                "Combine the clawing with *dragging... into the dark* — what mood do those choices build together?",
              ],
              explanation:
                "*Clawed* belongs to animals with claws and intent — predators. Transferring that action to the waves makes the sea feel alive and hostile, and *dragging pebbles back into the dark* adds a sense of things being taken. Good effect analysis names the device **and** the specific feeling it builds; 'it makes the sea threatening, like a predator' does both.",
              skill: "Analysing tone & mood",
              difficulty: 2,
              misconception:
                "Describing the effect vaguely ('it makes it interesting') instead of naming the specific feeling created.",
            },
            {
              id: "ld-q7",
              type: "mcq",
              prompt:
                "Which line contains a **metaphor** rather than a simile?",
              choices: [
                "The moon was a silver coin dropped into the lake.",
                "The moon glowed like a lantern.",
                "The moon was as pale as chalk.",
                "The moon seemed to drift like a boat.",
              ],
              answer: "The moon was a silver coin dropped into the lake.",
              hints: [
                "Scan each line for the signal words *like* or *as*.",
                "Three of these lines announce their comparison openly; one states it directly.",
                "A metaphor says X **is** Y — find the line that makes that direct claim.",
              ],
              explanation:
                "Three of the lines use *like* or *as*, marking them as similes. Only *The moon was a silver coin dropped into the lake* makes the direct claim that the moon **was** something else — a metaphor. The image also carries a second layer: a coin dropped in water sinks and shimmers, suggesting the moon's reflection rippling on the lake.",
              skill: "Spotting literary devices",
              difficulty: 3,
              misconception:
                "Picking any vivid image as the metaphor without checking for the like/as signal words.",
            },
            {
              id: "ld-q8",
              type: "mcq",
              prompt:
                "Which device dominates this line? *The slippery snake slid silently south.*",
              choices: ["Alliteration", "Onomatopoeia", "Metaphor", "Hyperbole"],
              answer: "Alliteration",
              hints: [
                "Read the line aloud slowly and listen to the beginnings of the words.",
                "Five words in this line share something at their start.",
                "Repetition of the same initial sound across neighbouring words has a specific name.",
              ],
              explanation:
                "Nearly every word begins with the *s* sound: *slippery*, *snake*, *slid*, *silently*, *south*. Repeating an initial sound across nearby words is **alliteration**. Here the hissing *s* sounds also happen to suit a snake perfectly, showing how sound devices can reinforce meaning, not just decorate it.",
              skill: "Spotting literary devices",
              difficulty: 2,
              misconception:
                "Choosing onomatopoeia because the s-sounds feel snake-like, when no word actually imitates a noise.",
            },
          ],
          vocabulary: [
            {
              term: "simile",
              definition:
                "A comparison using like or as: her laugh was like wind chimes.",
            },
            {
              term: "metaphor",
              definition:
                "A direct comparison stating one thing is another: the classroom was a furnace.",
            },
            {
              term: "personification",
              definition:
                "Giving human qualities or behaviour to non-human things: the gate complained.",
            },
            {
              term: "hyperbole",
              definition:
                "Deliberate, obvious exaggeration for effect: I've told you a million times.",
            },
            {
              term: "alliteration",
              definition:
                "Repetition of the same starting sound in nearby words: slippery snake slid silently.",
            },
            {
              term: "onomatopoeia",
              definition:
                "A word that imitates the sound it names: crackle, pop, thud, buzz.",
            },
          ],
        },
        {
          id: "tone-and-mood",
          title: "Tone & Mood",
          minutes: 12,
          objectives: [
            "Explain the difference between tone (the writer's attitude) and mood (the reader's feeling)",
            "Identify tone and mood in short unseen passages",
            "Analyse how word choice and connotation build a particular mood",
            "Describe how and why tone shifts within a passage",
          ],
          sections: [
            {
              kind: "concept",
              title: "Tone vs mood: two sides of one coin",
              body:
                "**Tone** is the writer's or speaker's attitude towards the subject — sarcastic, affectionate, formal, mocking, urgent. **Mood** (sometimes called atmosphere) is the feeling the text creates in the **reader** — tense, cosy, eerie, joyful.\n\nAn easy way to keep them apart: tone belongs to the *voice*, mood belongs to the *room*. A comedian can use a cheerful tone to describe a disaster, and the mood the audience feels might be nervous laughter — tone and mood are related, but they are not the same thing.",
            },
            {
              kind: "concept",
              title: "Diction: the mood machine",
              body:
                "Mood is built word by word through **diction** — the writer's word choices — and especially through **connotation**, the emotional charge a word carries beyond its dictionary meaning. *Stroll*, *march*, *creep* and *swarm* all mean 'move', but each drags a different feeling behind it.\n\nCompare *the crowd drifted towards the gates* with *the crowd swarmed towards the gates*. Same event; completely different mood. *Drifted* is calm and aimless, while *swarmed* borrows the menace of insects.",
            },
            {
              kind: "example",
              title: "One event, two moods",
              body:
                "Version one: *The cottage nestled snugly between the hills, its windows glowing amber in the dusk.* Version two: *The cottage crouched between the hills, its windows glaring yellow through the gloom.*\n\nNothing about the cottage has changed — only the diction. *Nestled snugly* and *glowing amber* build a safe, welcoming mood; *crouched* and *glaring* make the same building feel like something waiting to pounce. When you analyse mood, point at the exact words doing the work.",
            },
            {
              kind: "tip",
              title: "Build a tone-word bank",
              body:
                "'Happy' and 'sad' will only take you so far. Collect precise tone and mood words: *wistful, menacing, playful, bitter, reverent, detached, tense, celebratory, ominous, tender*. Keep the list somewhere visible and add to it whenever you meet a new one in your reading.\n\nIn assessments, a precise word plus evidence (*the tone is bitter, shown by...*) scores far better than a vague one, because precision proves you actually felt the difference.",
            },
            {
              kind: "realworld",
              title: "Tone check before you press send",
              body:
                "Tone misfires cause real friction online, because messages carry words without facial expressions. *Fine.* reads very differently from *Fine!* — and both differ from *That works well, thanks!* Before sending anything important, reread it as if you were the receiver and ask what tone the words alone carry.\n\nProfessional writers do a 'tone pass' on emails, adverts and speeches for exactly this reason: the words must do all the emotional work on their own.",
            },
          ],
          questions: [
            {
              id: "tm-q1",
              type: "mcq",
              prompt: "Which statement best defines **tone**?",
              choices: [
                "The writer's attitude towards the subject, shown through word choice",
                "The feeling a text creates in the reader",
                "The sequence of events in a story",
                "The time and place where a story happens",
              ],
              answer:
                "The writer's attitude towards the subject, shown through word choice",
              hints: [
                "Remember the pairing: one term belongs to the writer, the other belongs to the reader.",
                "Tone is about *attitude* — whose attitude comes through the words?",
                "Tone belongs to the voice; mood belongs to the room. Which definition matches the voice?",
              ],
              explanation:
                "**Tone** is the writer's or speaker's attitude towards their subject — sarcastic, warm, formal, scornful — revealed through their word choices. The feeling created in the *reader* is **mood**. The sequence of events is plot, and the time and place is setting. Keeping tone and mood apart is the foundation of this whole topic.",
              skill: "Analysing tone & mood",
              difficulty: 1,
              misconception:
                "Swapping the definitions of tone and mood, since both involve feelings.",
            },
            {
              id: "tm-q2",
              type: "mcq",
              prompt:
                "Read this passage: *The corridor stretched ahead, silent except for the buzz of a dying light. Ranjit's footsteps sounded far too loud.* What is the mood?",
              choices: ["Tense and uneasy", "Cheerful and festive", "Romantic and dreamy", "Humorous and light"],
              answer: "Tense and uneasy",
              hints: [
                "Gather the loaded words first: *silent*, *dying*, *far too loud*.",
                "Ask what a reader's body would feel walking down this corridor.",
                "Notice how even ordinary footsteps have become alarming — what feeling does that build?",
              ],
              explanation:
                "The diction stacks up in one direction: *silent* isolates Ranjit, *dying light* suggests failing safety, and footsteps that sound *far too loud* signal fear of being noticed. Together these choices create a **tense, uneasy mood**. Notice that no single word says 'scary' — the mood emerges from the accumulation of small choices.",
              skill: "Analysing tone & mood",
              difficulty: 2,
              misconception:
                "Looking for a single emotion word instead of reading the combined effect of the diction.",
            },
            {
              id: "tm-q3",
              type: "mcq",
              prompt:
                "Read this line: *Oh, brilliant — another Monday, another maths test, another chance to forget everything I revised.* What is the speaker's tone?",
              choices: ["Sarcastic", "Sincerely enthusiastic", "Terrified", "Formal and respectful"],
              answer: "Sarcastic",
              hints: [
                "Compare the positive word at the start with everything that follows it.",
                "Does the speaker genuinely think the day is *brilliant*? What clues say otherwise?",
                "When words say one thing but clearly mean the opposite, the tone has a specific name.",
              ],
              explanation:
                "*Brilliant* is a positive word, but everything after it is negative — a dreaded test and expected failure. When the literal words and the intended meaning point in opposite directions, the tone is **sarcastic**. The repetition of *another... another... another* piles on the weary irritation. Sarcasm is a tone, not a mood: it is the speaker's attitude leaking through the words.",
              skill: "Analysing tone & mood",
              difficulty: 2,
              misconception:
                "Reading *brilliant* literally and labelling the tone enthusiastic.",
            },
            {
              id: "tm-q4",
              type: "text",
              prompt:
                "In the sentence *The cottage nestled snugly between the hills*, does the word *nestled* help create a **cosy** mood or a **threatening** mood? Answer with one word.",
              answer: "cosy",
              acceptable: ["Cosy", "cozy", "cosy mood"],
              hints: [
                "Picture what *nestles*: think of animals settling somewhere safe.",
                "Connotation is the feeling a word carries — is *nestled* warm or cold?",
                "Pair it with *snugly* and ask which of the two moods those words build together.",
              ],
              explanation:
                "*Nestled* carries the connotation of settling in safely and comfortably — think of a bird nestling into its nest — and *snugly* doubles down on the warmth. Together they build a **cosy** mood. Swap in *crouched* or *lurked* and the identical cottage would instantly feel sinister, which shows how much mood depends on connotation.",
              skill: "Analysing tone & mood",
              difficulty: 2,
              misconception:
                "Judging mood from the scene described rather than from the connotations of the chosen words.",
            },
            {
              id: "tm-q5",
              type: "mcq",
              prompt:
                "A writer wants the crowd to feel **menacing**. Which word best fills the gap? *The crowd ___ towards the gates.*",
              choices: ["swarmed", "strolled", "wandered", "drifted"],
              answer: "swarmed",
              hints: [
                "All four words mean roughly 'moved' — the difference is in their connotations.",
                "Which word borrows its feeling from insects moving in a mass?",
                "Three of the options feel calm, slow or aimless. One feels like a threat.",
              ],
              explanation:
                "*Swarmed* carries the connotation of insects moving as a single relentless mass — it makes the crowd feel inhuman and unstoppable, which is exactly the menace the writer wants. *Strolled*, *wandered* and *drifted* all suggest calm, unhurried movement. Choosing between near-synonyms by their connotation is the core skill of controlling mood.",
              skill: "Analysing tone & mood",
              difficulty: 2,
              misconception:
                "Treating synonyms as interchangeable because their dictionary meanings overlap.",
            },
            {
              id: "tm-q6",
              type: "mcq",
              prompt:
                "Read this passage: *We joked all the way up the mountain path, daring each other to race to the next bend. Then the fog rolled in, and nobody said a word.* What happens to the mood?",
              choices: [
                "It shifts from light-hearted to ominous",
                "It stays cheerful throughout",
                "It shifts from frightening to funny",
                "It stays tense from the first sentence",
              ],
              answer: "It shifts from light-hearted to ominous",
              hints: [
                "Read the two sentences separately and name the feeling of each one.",
                "The word *Then* marks a turning point — what changes on either side of it?",
                "Joking and daring versus fog and sudden silence: track the direction of the change.",
              ],
              explanation:
                "The first sentence is full of play: *joked*, *daring*, *race*. The second removes all of it — fog closes in and the silence of *nobody said a word* replaces the banter. The mood **shifts from light-hearted to ominous**, and the pivot word *Then* marks the exact turning point. Writers engineer shifts like this to unsettle readers, and examiners love it when you can locate the pivot.",
              skill: "Analysing tone & mood",
              difficulty: 3,
              misconception:
                "Assigning one mood to a whole passage instead of tracking how it changes.",
            },
            {
              id: "tm-q7",
              type: "mcq",
              prompt:
                "A book reviewer writes: *This so-called thriller sends readers to sleep faster than warm milk.* What is the reviewer's tone?",
              choices: ["Mocking and critical", "Admiring and warm", "Neutral and factual", "Fearful and anxious"],
              answer: "Mocking and critical",
              hints: [
                "What does the phrase *so-called* signal about the reviewer's opinion of the label 'thriller'?",
                "A thriller is supposed to thrill — what is the reviewer claiming it does instead?",
                "The comparison to warm milk is a joke at the book's expense. What tone does that create?",
              ],
              explanation:
                "*So-called* signals doubt that the book deserves the name 'thriller', and comparing it to *warm milk* — famous for helping people sleep — turns the criticism into a joke at the book's expense. The tone is **mocking and critical**. Note the craft: the reviewer never says 'this book is boring' directly; the sarcastic comparison does the work.",
              skill: "Analysing tone & mood",
              difficulty: 2,
              misconception:
                "Missing the signal phrase so-called and reading the witty comparison as friendly humour.",
            },
          ],
          vocabulary: [
            {
              term: "tone",
              definition:
                "The writer's or speaker's attitude towards the subject, revealed through word choice.",
            },
            {
              term: "mood",
              definition:
                "The feeling or atmosphere a text creates in the reader.",
            },
            {
              term: "diction",
              definition: "A writer's deliberate choice of words.",
            },
            {
              term: "connotation",
              definition:
                "The emotional associations a word carries beyond its literal meaning.",
            },
            {
              term: "atmosphere",
              definition:
                "Another word for mood: the overall feeling of a scene or text.",
            },
          ],
        },
        {
          id: "peel-paragraphs",
          title: "PEEL Paragraphs & Using Evidence",
          minutes: 15,
          objectives: [
            "Name the four parts of a PEEL paragraph and explain the job of each",
            "Select short, relevant quotations as evidence for a point",
            "Embed quotations smoothly inside your own sentences",
            "Write explanations that analyse the evidence rather than retell the story",
            "Link the end of a paragraph back to the question",
          ],
          sections: [
            {
              kind: "concept",
              title: "What PEEL stands for",
              body:
                "**P** is your **Point**: one clear, arguable claim that answers the question. **E** is your **Evidence**: a short quotation or precise detail from the text that supports the point. The second **E** is your **Explanation**: analysis of *how* the evidence proves the point, zooming in on specific words. **L** is your **Link**: a closing sentence that connects back to the question or steps towards your next idea.\n\nPEEL is not a cage — strong writers loop through evidence and explanation more than once — but it guarantees your paragraph argues instead of just describing.",
            },
            {
              kind: "concept",
              title: "Choosing and embedding evidence",
              body:
                "Good evidence is **short** and **specific**. A three-word quotation you can analyse deeply beats a three-line quotation you merely repeat. Choose the words that carry the most weight — usually the ones with strong connotations.\n\n**Embedding** means folding the quotation into your own sentence so it reads smoothly: *The writer describes the city as one that 'never sleeps', suggesting restless, round-the-clock energy.* Compare that with dropping the whole line in cold and hoping the reader connects it — embedded evidence flows; dumped evidence sits there.",
            },
            {
              kind: "example",
              title: "A model PEEL paragraph",
              body:
                "Question: how does the writer present the forest? *The writer presents the forest as a place of hidden threat. This is clear when the narrator describes branches that 'snatched at our sleeves' as the children pass. The verb 'snatched' personifies the branches as grasping hands, suggesting the forest itself wants to seize the children and hold them back. This supports the idea that the forest is presented less as scenery and more as an active enemy.*\n\nSpot the four parts: a clear point, a four-word quotation embedded in a sentence, an explanation that zooms in on the single verb, and a link back to the question's focus on *presentation*.",
            },
            {
              kind: "tip",
              title: "Explain, don't retell",
              body:
                "The most common weakness in analysis is retelling: *this shows the branches touched their sleeves* just repeats the quotation in different words. Explanation digs into **how language works**: name the device, unpack the connotations, and say what the reader is made to feel.\n\nA quick self-test: does your explanation mention a specific word or technique from the evidence? If you could have written the same sentence without reading the quotation, it is retelling, not analysis.",
            },
            {
              kind: "realworld",
              title: "PEEL beyond English lessons",
              body:
                "PEEL is really the shape of every convincing argument. A lawyer makes a point, cites evidence, explains why it matters and links back to the case. A scientist's conclusion states a claim, points to the data, interprets it and connects it to the hypothesis. Even a strong complaint email follows the pattern: what went wrong, proof, why it matters, what should happen next.\n\nMaster the structure now and you will reuse it in essays, debates, interviews and reports for the rest of your life.",
            },
          ],
          questions: [
            {
              id: "peel-q1",
              type: "mcq",
              prompt: "In a PEEL paragraph, what does the **first E** stand for?",
              choices: ["Evidence", "Explanation", "Emphasis", "Ending"],
              answer: "Evidence",
              hints: [
                "Think about the natural order of an argument: claim first, then what?",
                "Straight after making a point, you need to prove it — what proves a point?",
                "The second E is the analysis; the first E is what the analysis works on.",
              ],
              explanation:
                "PEEL runs Point, **Evidence**, Explanation, Link. The first E is **Evidence** — the quotation or detail that supports your point — because a claim must be backed up before it can be analysed. The second E, Explanation, then unpacks how that evidence proves the point. The order matters: analysis without evidence is just opinion.",
              skill: "Building PEEL arguments",
              difficulty: 1,
              misconception:
                "Mixing up the two Es and putting analysis before any evidence has been given.",
            },
            {
              id: "peel-q2",
              type: "mcq",
              prompt:
                "Which of these sentences would work best as the **Point** of a PEEL paragraph about a story's main character?",
              choices: [
                "The writer presents Kess as someone who hides her fear behind humour.",
                "Kess is a character in the story who goes to the market.",
                "The story was written quite recently and is set in a city.",
                "In this paragraph I am going to write about Kess.",
              ],
              answer:
                "The writer presents Kess as someone who hides her fear behind humour.",
              hints: [
                "A point must be arguable — something you could prove or challenge with evidence.",
                "Which sentence makes a claim about *how* the character is presented, rather than stating a plain fact or an intention?",
                "Eliminate the sentences that no evidence could ever be needed for.",
              ],
              explanation:
                "A strong point is a **specific, arguable claim**: *Kess hides her fear behind humour* can be supported or challenged with quotations, which is exactly what the rest of the paragraph will do. The other options are a plain plot fact, background information, and an announcement of intent — none of them gives the paragraph anything to argue.",
              skill: "Building PEEL arguments",
              difficulty: 2,
              misconception:
                "Opening paragraphs with announcements like 'I am going to write about...' instead of a claim.",
            },
            {
              id: "peel-q3",
              type: "mcq",
              prompt:
                "A story contains the line *The city never sleeps; it just changes shifts.* Which option **embeds** this evidence most smoothly?",
              choices: [
                "The writer suggests the city is endlessly busy, describing it as a place that 'never sleeps' but simply 'changes shifts'.",
                "The city never sleeps; it just changes shifts. This is evidence.",
                "Here is my quote: 'The city never sleeps; it just changes shifts.' It shows the city.",
                "The writer says a lot of interesting things about the city being busy at night and in the day too.",
              ],
              answer:
                "The writer suggests the city is endlessly busy, describing it as a place that 'never sleeps' but simply 'changes shifts'.",
              hints: [
                "Embedded evidence sits inside your own sentence, not on its own line with a label.",
                "Check which option would still read as one flowing sentence if you read it aloud.",
                "The best option quotes only the strongest few words and wraps your own analysis around them.",
              ],
              explanation:
                "Embedding means weaving short quoted phrases into your own grammatically complete sentence, and the correct option does exactly that: the writer's words *never sleeps* and *changes shifts* sit inside the student's own analytical sentence. Dumping the full line and labelling it 'evidence' breaks the flow, and the final option paraphrases so loosely that the evidence disappears altogether.",
              skill: "Using evidence",
              difficulty: 2,
              misconception:
                "Believing longer quotations are automatically stronger evidence.",
            },
            {
              id: "peel-q4",
              type: "mcq",
              prompt:
                "A student is analysing the line *The branches snatched at our sleeves.* Which sentence is genuine **analysis** rather than retelling?",
              choices: [
                "The verb 'snatched' personifies the branches as grasping hands, making the forest seem hostile.",
                "This shows that the branches caught on their sleeves as they walked.",
                "The children were walking through the forest when this happened.",
                "This quotation is about branches and sleeves.",
              ],
              answer:
                "The verb 'snatched' personifies the branches as grasping hands, making the forest seem hostile.",
              hints: [
                "Retelling repeats what happened; analysis explains how the language works on the reader.",
                "Which option names a technique and zooms in on a single powerful word?",
                "If a sentence could be written without noticing the word *snatched*, it is not analysis.",
              ],
              explanation:
                "Real analysis does three things the correct option does: it isolates a specific word (*snatched*), names the technique (personification) and states the effect (the forest seems hostile). The other options merely repeat the event or describe the quotation from the outside. The retelling trap is sneaky because retelling *sounds* relevant — but it adds nothing the quotation had not already said.",
              skill: "Building PEEL arguments",
              difficulty: 2,
              misconception:
                "Believing that rephrasing the quotation in your own words counts as explanation.",
            },
            {
              id: "peel-q5",
              type: "text",
              prompt:
                "Which part of PEEL reminds you to connect the end of your paragraph back to the question? Answer with the single word that the letter L stands for.",
              answer: "Link",
              acceptable: ["link", "Link.", "the link"],
              hints: [
                "It is the final letter of the acronym, so think about what a paragraph should do last.",
                "Its job is to tie your paragraph back to the question, like closing a loop.",
                "The word also describes what joins two things together — a chain is made of them.",
              ],
              explanation:
                "The **L** stands for **Link** — the closing sentence that ties your analysis back to the exact wording of the question, or bridges into your next paragraph. Without it, a paragraph can be full of good analysis yet still drift away from what was actually asked. Examiners often check the first and last sentences of each paragraph to see whether the argument stays on target.",
              skill: "Building PEEL arguments",
              difficulty: 1,
              misconception:
                "Treating the final sentence as a summary of the story rather than a connection to the question.",
            },
            {
              id: "peel-q6",
              type: "mcq",
              prompt:
                "A student's point is: *The writer presents the storm as an attacking army.* Their evidence is the line *Thunder bombarded the valley while rain strafed the rooftops.* Which explanation sentence is the **strongest**?",
              choices: [
                "The military verbs 'bombarded' and 'strafed' turn the weather into a coordinated assault, making the valley's people seem like civilians under attack.",
                "This shows that there was thunder and rain in the valley, which is like an army.",
                "The weather in the valley was very bad, and the writer describes it in an interesting and effective way.",
                "Storms can be dangerous, and armies are also dangerous, so the comparison makes sense.",
              ],
              answer:
                "The military verbs 'bombarded' and 'strafed' turn the weather into a coordinated assault, making the valley's people seem like civilians under attack.",
              hints: [
                "The strongest explanation zooms in on the specific words that carry the military meaning.",
                "Look for the option that names word classes or techniques and then states a precise effect on the reader.",
                "Vague praise like 'interesting and effective' earns nothing — find the option that proves its claims with the writer's own words.",
              ],
              explanation:
                "The strongest option quotes the two military verbs, identifies what they do (turn weather into an assault) and extends to a precise effect (the people become civilians under attack) — evidence, technique and effect in one sentence. The others retell, offer empty praise, or reason about storms in general without touching the writer's actual language. Depth of analysis, not length, is what separates the top answer.",
              skill: "Building PEEL arguments",
              difficulty: 3,
              misconception:
                "Praising the writing as 'effective' without explaining what the specific words actually do.",
            },
            {
              id: "peel-q7",
              type: "mcq",
              prompt:
                "Your point is: *The writer presents the forest as dangerous.* Which quotation is the **best** evidence to support it?",
              choices: [
                "'roots coiled across the path like tripwires'",
                "'sunlight dappled the ferns by the stream'",
                "'the forest was several miles from the village'",
                "'birdsong drifted lazily between the trees'",
              ],
              answer: "'roots coiled across the path like tripwires'",
              hints: [
                "Match the connotations of each quotation to the exact word in your point: *dangerous*.",
                "Two of the quotations are peaceful and one is a plain fact — which one carries threat?",
                "Look for an image borrowed from something designed to hurt people.",
              ],
              explanation:
                "The simile *like tripwires* compares the roots to devices designed to bring people down — a direct hit on the point about danger, with *coiled* adding a snake-like menace. The dappled sunlight and lazy birdsong build a peaceful mood that would actually undermine the point, and the distance from the village is a neutral fact with no connotations to analyse. Evidence must match the claim, not just the topic.",
              skill: "Using evidence",
              difficulty: 2,
              misconception:
                "Choosing any quotation about the forest instead of one whose connotations support the specific claim.",
            },
          ],
          vocabulary: [
            {
              term: "PEEL",
              definition:
                "A paragraph structure: Point, Evidence, Explanation, Link.",
            },
            {
              term: "quotation",
              definition:
                "The exact words from a text, placed inside quotation marks and used as evidence.",
            },
            {
              term: "embedding",
              definition:
                "Weaving a short quotation smoothly into your own sentence.",
            },
            {
              term: "analysis",
              definition:
                "Explaining how specific words and techniques create meaning and effects, rather than retelling.",
            },
            {
              term: "topic sentence",
              definition:
                "The opening sentence of a paragraph that states its main point.",
            },
          ],
        },
      ],
    },
    {
      id: "writing-with-purpose",
      title: "Writing with Purpose",
      description:
        "Write to move an audience: build persuasive arguments that land, then craft narratives that show rather than tell and pull readers into the scene.",
      color: "#fb923c",
      band: "g6-8",
      lessons: [
        {
          id: "persuasive-writing",
          title: "Persuasive writing",
          minutes: 22,
          objectives: [
            "Explain the three rhetorical appeals — ethos, pathos and logos — in your own words",
            "Identify persuasive techniques such as direct address, rhetorical questions and the rule of three",
            "Explain why addressing a counter-argument strengthens your own case",
            "Choose persuasive techniques that suit a particular audience and purpose",
          ],
          sections: [
            {
              kind: "concept",
              title: "The three appeals: ethos, pathos, logos",
              body:
                "Ancient Greek thinkers noticed that speakers persuade in three main ways, and the labels have stuck for over two thousand years. **Ethos** is an appeal to *trust*: the writer convinces you they are credible and worth believing — *As a nurse of twenty years, I have seen what fizzy drinks do to young teeth.* **Pathos** is an appeal to *emotion*: it makes you feel something — pity, anger, hope or fear. **Logos** is an appeal to *logic*: facts, statistics and reasoned steps that make the argument add up.\n\nStrong persuasion usually blends all three. An argument that is pure emotion feels manipulative; one that is pure logic feels cold. The art is balancing the head (logos), the heart (pathos) and the handshake (ethos).",
            },
            {
              kind: "concept",
              title: "Speaking straight to the reader",
              body:
                "**Direct address** speaks to the reader as *you*, pulling them into the argument and making it personal: *You already know how it feels to be ignored.* It is hard to stay neutral when a writer is talking straight to you. A **rhetorical question** is a question asked for effect, not for an answer: *How much longer can we pretend this is fine?* The reader supplies the answer in their own head, so they feel they reached the conclusion themselves.\n\nBoth techniques close the gap between writer and reader. Used sparingly they feel powerful; used constantly they feel like nagging, so choose your moments with care.",
            },
            {
              kind: "concept",
              title: "Patterns that persuade: the rule of three",
              body:
                "The **rule of three** groups ideas in threes, because a trio feels complete, balanced and memorable: *this plan is unfair, unaffordable and unnecessary.* Politicians and advertisers lean on it constantly because our ears seem to love the rhythm of three.\n\nRepetition more broadly hammers a phrase home — *We will not wait. We will not be silent. We will not back down.* — combining the rule of three with a repeated opening. Notice how the pattern itself carries force, almost before you register what is being said.",
            },
            {
              kind: "tip",
              title: "Answer the other side",
              body:
                "A **counter-argument** is the opposing view, and weaving one in actually makes *your* case stronger, not weaker. When you write *Some will argue that a longer school day is exhausting — and they have a point — but a timetable with real breaks solves that*, you show the reader you have thought fairly and left no obvious gap for them to poke.\n\nThe move has two steps: name the objection honestly, then answer it (this reply is called a rebuttal). Ignoring the other side leaves your argument looking one-sided; facing it head-on makes you look reasonable and in control.",
            },
            {
              kind: "realworld",
              title: "Persuasion is everywhere",
              body:
                "Once you can name these techniques, you cannot un-see them. Charity appeals stack pathos (one child's story) on top of logos (the statistic underneath). Adverts borrow ethos by hiring a doctor or a champion athlete to vouch for a product. Political speeches roll out the rule of three and answer their critics before the critics can speak.\n\nThis makes you a sharper writer and a safer reader. The same skills that help you win a debate or write a strong letter also help you recognise when someone is trying to steer you — and decide whether to let them.",
            },
          ],
          questions: [
            {
              id: "en-persuade-q1",
              type: "mcq",
              prompt:
                "State which rhetorical appeal is used here: *Imagine your little sister going to bed hungry tonight, through no fault of her own.*",
              choices: [
                "Pathos — an appeal to emotion",
                "Logos — an appeal to logic",
                "Ethos — an appeal to trust",
                "None of the three appeals",
              ],
              answer: "Pathos — an appeal to emotion",
              hints: [
                "Ask what the sentence is trying to make you feel, rather than think.",
                "The image of a hungry child is designed to stir a strong emotion.",
                "An appeal that targets the heart — pity, fear, hope — has a specific Greek name.",
              ],
              explanation:
                "The sentence works by stirring **emotion** — pity and worry for a hungry child — rather than by offering facts or credentials. An appeal to the reader's feelings is **pathos**. Logos would use statistics, and ethos would build the writer's trustworthiness. Writers often open with pathos to hook the reader before the logic arrives.",
              skill: "Rhetorical appeals",
              difficulty: 1,
              misconception:
                "Assuming any persuasive sentence must be logos because it is trying to convince you.",
            },
            {
              id: "en-persuade-q2",
              type: "mcq",
              prompt:
                "State which rhetorical appeal is used here: *As a firefighter with fifteen years on the job, I can tell you these alarms save lives.*",
              choices: [
                "Ethos — an appeal to trust",
                "Pathos — an appeal to emotion",
                "Logos — an appeal to logic",
                "The rule of three",
              ],
              answer: "Ethos — an appeal to trust",
              hints: [
                "Ask why the speaker mentions their job before making the claim.",
                "The fifteen years of experience is there to make you believe the speaker.",
                "An appeal built on the writer's credibility and character has its own Greek name.",
              ],
              explanation:
                "By stating their experience — *fifteen years* as a *firefighter* — the speaker builds **credibility** so the reader will trust the claim that follows. An appeal based on the writer's authority and character is **ethos**. There is no statistic (logos) and no emotive image (pathos); the persuasion rests entirely on *who is speaking*.",
              skill: "Rhetorical appeals",
              difficulty: 1,
              misconception:
                "Confusing ethos with logos because talk of experience sounds factual.",
            },
            {
              id: "en-persuade-q3",
              type: "mcq",
              prompt:
                "Which persuasive technique is used here? *This plan is unfair, it is unaffordable, and it is unnecessary.*",
              choices: [
                "The rule of three",
                "Rhetorical question",
                "Counter-argument",
                "Direct address",
              ],
              answer: "The rule of three",
              hints: [
                "Count the criticisms the writer lists against the plan.",
                "Three balanced phrases in a row create a deliberate rhythm.",
                "Grouping ideas in a memorable trio has a well-known name.",
              ],
              explanation:
                "The sentence lists **three** balanced criticisms — *unfair*, *unaffordable*, *unnecessary* — which is the **rule of three**. Trios feel complete and stick in the memory, and here the shared *un-* prefix adds extra punch. There is no question, no opposing view and no *you*, so the other options do not fit.",
              skill: "Persuasive techniques",
              difficulty: 2,
              misconception:
                "Mislabelling any repeated structure as a rhetorical question.",
            },
            {
              id: "en-persuade-q4",
              type: "text",
              prompt:
                "Name the persuasive technique in this line, where the writer speaks straight to the reader: *You already know, deep down, that we can do better than this.* Answer with two words.",
              answer: "direct address",
              acceptable: ["Direct address", "direct-address", "addressing the reader"],
              hints: [
                "Look at the pronoun the writer uses to talk to the reader.",
                "The word *you* is doing the persuasive work here.",
                "When a writer talks straight to *you*, the technique's name has two words.",
              ],
              explanation:
                "The writer speaks straight to the reader with the pronoun *you*, which is **direct address**. It makes the argument feel personal and hard to ignore, as though the writer is looking you in the eye. Combined with *deep down*, it also flatters the reader into feeling they already agree.",
              skill: "Persuasive techniques",
              difficulty: 1,
              misconception:
                "Answering 'rhetorical question' because the sentence feels as if it is challenging the reader.",
            },
            {
              id: "en-persuade-q5",
              type: "mcq",
              prompt:
                "Explain why a persuasive writer might include a sentence like *Of course, some people say a phone ban is too strict.* What is its main purpose?",
              choices: [
                "To acknowledge the opposing view before answering it, making the argument seem fair",
                "To change sides and agree with the opponent",
                "To confuse the reader with too much information",
                "To fill space when the writer runs out of ideas",
              ],
              answer:
                "To acknowledge the opposing view before answering it, making the argument seem fair",
              hints: [
                "Think about what usually comes straight after a phrase like *some people say...*",
                "Naming the other side is only step one — what does a skilled writer do next?",
                "Showing you have considered both sides makes you look reasonable rather than one-sided.",
              ],
              explanation:
                "Naming the opposing view is a **counter-argument**, and skilled writers raise one so they can knock it down (a rebuttal) in the next sentence. It makes the writer seem fair and thorough, closing off the reader's likely objection before they can raise it. Far from weakening the case, a well-answered counter-argument strengthens it.",
              skill: "Building an argument",
              difficulty: 2,
              misconception:
                "Believing that mentioning the other side means surrendering the argument.",
            },
            {
              id: "en-persuade-q6",
              type: "mcq",
              prompt:
                "State which rhetorical appeal is used here: *Since the new crossing was built, road accidents on that street have fallen by 61 per cent.*",
              choices: [
                "Logos — an appeal to logic",
                "Pathos — an appeal to emotion",
                "Ethos — an appeal to trust",
                "Direct address",
              ],
              answer: "Logos — an appeal to logic",
              hints: [
                "Ask what kind of evidence the sentence offers — a feeling, a person, or a figure?",
                "The statistic is the clue to which appeal is at work.",
                "An appeal built on facts, data and reasoning has a specific Greek name.",
              ],
              explanation:
                "The persuasion rests on a **statistic** — a 61 per cent fall in accidents — which is evidence and reasoning, not emotion or personal authority. An appeal built on facts and logic is **logos**. Statistics feel objective and hard to argue with, which is why logos is the backbone of most serious arguments.",
              skill: "Rhetorical appeals",
              difficulty: 2,
              misconception:
                "Calling a statistic 'ethos' because it makes the writer sound knowledgeable.",
            },
            {
              id: "en-persuade-q7",
              type: "mcq",
              prompt:
                "You are writing to your head teacher to argue for a later school start. Which opening is most likely to persuade this particular audience?",
              choices: [
                "A sleep-science study showing teenagers concentrate better after 9 a.m.",
                "A furious rant about how tired everyone is all the time",
                "A joke about teachers also hating early mornings",
                "A threat to skip the first lesson in protest",
              ],
              answer:
                "A sleep-science study showing teenagers concentrate better after 9 a.m.",
              hints: [
                "Think about what a head teacher values most: evidence, or raw emotion?",
                "Match the technique to the audience — what would a busy, results-focused adult respond to?",
                "One option uses logos to reach a professional decision-maker; the others risk annoying them.",
              ],
              explanation:
                "Persuasion must fit the **audience**. A head teacher makes decisions on evidence and outcomes, so a credible **logos** appeal — a sleep-science study linked to concentration — respects how they think. A rant (uncontrolled pathos), a joke or a threat would all read as disrespectful and weaken your case, however real the underlying feeling. Choosing the right appeal for the right reader is the heart of persuasive skill.",
              skill: "Building an argument",
              difficulty: 3,
              misconception:
                "Assuming the most emotional or forceful option is always the most persuasive, whatever the audience.",
            },
            {
              id: "en-persuade-q8",
              type: "mcq",
              prompt:
                "Analyse the effect of the repeated opening in this appeal: *We can end this. We can fund the shelter. We can bring them home.*",
              choices: [
                "The repeated 'We can' builds momentum and unites writer and reader in a shared, achievable mission",
                "The repetition proves the argument with hard evidence",
                "The repetition shows the writer has run out of things to say",
                "The repetition makes the passage sound uncertain and hesitant",
              ],
              answer:
                "The repeated 'We can' builds momentum and unites writer and reader in a shared, achievable mission",
              hints: [
                "Read the three sentences aloud and notice the drumbeat of the repeated words.",
                "Focus on the pronoun *we* — who does it include?",
                "Combine the rule of three with the repeated *We can*: what feeling grows across the three lines?",
              ],
              explanation:
                "The passage combines the **rule of three** with a repeated opening (*We can... We can... We can...*), a pattern called anaphora. The repetition builds a rising momentum, while *we* binds writer and reader into a single team with a shared, achievable goal. Strong effect analysis names the technique **and** the precise feeling it creates.",
              skill: "Persuasive techniques",
              difficulty: 3,
              misconception:
                "Treating repetition as a sign of weak writing rather than a deliberate rhetorical device.",
            },
          ],
          vocabulary: [
            {
              term: "ethos",
              definition:
                "An appeal to trust, built on the writer's credibility, authority or character.",
            },
            {
              term: "pathos",
              definition:
                "An appeal to the reader's emotions, such as pity, anger, hope or fear.",
            },
            {
              term: "logos",
              definition:
                "An appeal to logic, using facts, statistics and reasoned steps.",
            },
            {
              term: "direct address",
              definition:
                "Speaking straight to the reader as 'you' to make an argument feel personal.",
            },
            {
              term: "rule of three",
              definition:
                "Grouping words or ideas in threes for a balanced, memorable effect.",
            },
            {
              term: "counter-argument",
              definition:
                "The opposing view, raised so the writer can answer it and appear fair.",
            },
          ],
        },
        {
          id: "narrative-craft",
          title: "Narrative craft",
          minutes: 22,
          objectives: [
            "Turn flat 'telling' sentences into vivid 'showing' description",
            "Map a narrative onto a five-part structure, from exposition to resolution",
            "Punctuate direct speech accurately",
            "Craft an opening hook that makes a reader want to continue",
          ],
          sections: [
            {
              kind: "concept",
              title: "Show, don't tell",
              body:
                "**Telling** states a fact flatly: *Sam was nervous.* **Showing** lets the reader work it out from evidence: *Sam's knee bounced under the desk, and he read the same line four times without taking it in.* We never say *nervous*, yet the reader feels it — which is far more convincing than being told.\n\nShowing works because it trusts the reader and makes them do a little detective work. The trick is to turn an emotion into its **symptoms**: what would a nervous person's hands, breathing, eyes or thoughts actually do? Show the big emotional moments and tell the small linking ones, so your writing never slows to a crawl.",
            },
            {
              kind: "example",
              title: "Turning telling into showing",
              body:
                "Start with a flat telling sentence: *The room was messy.* Now show it: *Clothes spilled off the chair, a half-eaten toast crust balanced on a stack of comics, and the carpet had not seen daylight in weeks.* The reader pictures the mess instead of being handed a label.\n\nDo the same with feelings. *She was excited* becomes *She could not keep still, and the words tumbled out faster than she could shape them.* Notice you often need a few more words to show than to tell — that is the trade. You spend words to buy the reader a vivid, believable picture.",
            },
            {
              kind: "concept",
              title: "The shape of a story",
              body:
                "Most narratives follow a five-part arc. **Exposition** introduces the characters and setting. **Rising action** stacks up complications and tension. The **climax** is the turning point — the moment of highest tension, where everything tips. **Falling action** deals with the aftermath, and the **resolution** settles the story into its new normal.\n\nThink of it as a mountain: you climb through the rising action, stand at the peak (climax), then come down the other side. A common mistake is spending too long in exposition and rushing the climax. Get to the mountain quickly, and give the peak the space it deserves.",
            },
            {
              kind: "concept",
              title: "Punctuating dialogue",
              body:
                "Direct speech follows firm rules. Put **speech marks** around the exact words spoken, and start a **new paragraph each time a new person speaks**. The punctuation that ends the speech goes **inside** the closing speech marks: *\"Watch out!\" she yelled.*\n\nWhen a speech tag such as *he said* follows, the speech ends with a comma (inside the marks) rather than a full stop: *\"I'm not going,\" he muttered.* If the speech carries on after the tag, it picks up again with a lower-case letter: *\"I'm not going,\" he muttered, \"until you say sorry.\"* Getting these small details right instantly makes writing look controlled and professional.",
            },
            {
              kind: "tip",
              title: "Hook them from the first line",
              body:
                "Readers decide fast, so an **opening hook** must earn the second sentence. Strong hooks drop us straight into a moment (*The lift stopped between floors at 3 a.m.*), raise a question (*Nobody warned me the house came with a thirteenth room.*), or unsettle an everyday image (*My grandmother kept her secrets in the freezer.*). Avoid slow warm-ups about waking up and eating breakfast.\n\nOnce you have drafted, read your work aloud. Your ear catches clumsy dialogue, missing showing and a limp opening far better than your eye does — the same read-aloud test that catches punctuation errors also catches flat storytelling.",
            },
          ],
          questions: [
            {
              id: "en-narrative-q1",
              type: "mcq",
              prompt:
                "Which sentence **shows** that a character is frightened, rather than simply telling us?",
              choices: [
                "Her breath came in short gasps and she pressed her back hard against the wall.",
                "She was very frightened by the noise.",
                "The girl felt scared and afraid at the same time.",
                "It was a frightening situation for her to be in.",
              ],
              answer:
                "Her breath came in short gasps and she pressed her back hard against the wall.",
              hints: [
                "Telling names the emotion directly; showing gives you the evidence instead.",
                "Three options use words like *frightened*, *scared* or *frightening*. Which one never does?",
                "Look for the sentence that describes the body's reaction and lets you infer the fear.",
              ],
              explanation:
                "The winning sentence never uses the word *frightened*; instead it gives the physical **symptoms** — *short gasps*, a back pressed *hard against the wall* — and lets the reader conclude she is afraid. That is **showing**. The other three all *tell* by naming the emotion outright, which is flatter and less convincing.",
              skill: "Showing not telling",
              difficulty: 1,
              misconception:
                "Thinking that adding more emotion words (scared, afraid, frightening) counts as showing.",
            },
            {
              id: "en-narrative-q2",
              type: "text",
              prompt:
                "Writers are often advised to reveal emotion through actions and details instead of naming it. Complete the well-known three-word phrase for this advice: *Show, don't ___.*",
              answer: "tell",
              acceptable: ["Tell", "tell.", "telling"],
              hints: [
                "It is the opposite of *show*.",
                "The phrase contrasts giving evidence with simply stating a fact.",
                "The missing word means to state something directly rather than demonstrate it.",
              ],
              explanation:
                "The phrase is **show, don't tell**. *Showing* dramatises an emotion through actions, senses and details so the reader experiences it; *telling* just labels it. Both have their place — you tell the small connecting moments and show the big ones — but the advice reminds writers not to hand readers a label when a vivid picture would do more.",
              skill: "Showing not telling",
              difficulty: 1,
              misconception:
                "Guessing an unrelated word because the phrase is only half-remembered.",
            },
            {
              id: "en-narrative-q3",
              type: "mcq",
              prompt:
                "In the five-part story arc, which term names the turning point of highest tension?",
              choices: ["Climax", "Exposition", "Resolution", "Falling action"],
              answer: "Climax",
              hints: [
                "Picture the story as a mountain — which part is the peak?",
                "This is the moment where everything tips and the outcome is decided.",
                "It comes after the rising action and before the falling action.",
              ],
              explanation:
                "The **climax** is the peak of the mountain-shaped arc: the turning point of highest tension where the central conflict comes to a head. **Exposition** sets the scene at the start, **falling action** deals with the aftermath, and the **resolution** settles the story at the end. Placing the climax too early, or rushing past it, is a common structural weakness.",
              skill: "Narrative structure",
              difficulty: 2,
              misconception:
                "Confusing the climax (the peak) with the resolution (the ending).",
            },
            {
              id: "en-narrative-q4",
              type: "mcq",
              prompt:
                "A story opens by introducing the main character, her village and the drought that threatens it. Which part of the narrative structure is this?",
              choices: ["Exposition", "Climax", "Falling action", "Resolution"],
              answer: "Exposition",
              hints: [
                "Which stage comes first and sets everything up?",
                "Introducing characters and setting is the job of one particular stage.",
                "The tension has not yet built — the reader is still being oriented.",
              ],
              explanation:
                "Introducing the characters, the setting (the village) and the initial situation (the drought) is the job of the **exposition**, the opening stage of the arc. The tension will build later in the rising action and peak at the climax. Good exposition is efficient — it orients the reader quickly so the story can start moving up the mountain.",
              skill: "Narrative structure",
              difficulty: 2,
              misconception:
                "Labelling any early detail as the climax before the rising action has even begun.",
            },
            {
              id: "en-narrative-q5",
              type: "mcq",
              prompt: "Which line of dialogue is punctuated correctly?",
              choices: [
                "\"I'm not going,\" he muttered.",
                "\"I'm not going\", he muttered.",
                "\"I'm not going.\" he muttered.",
                "\"I'm not going\" he muttered.",
              ],
              answer: "\"I'm not going,\" he muttered.",
              hints: [
                "The punctuation that ends the speech belongs inside the closing speech marks.",
                "Before a speech tag like *he muttered*, the spoken words end with a comma, not a full stop.",
                "Check both the type of punctuation and whether it sits inside or outside the marks.",
              ],
              explanation:
                "When a speech tag follows, the speech ends with a **comma inside the closing speech marks**: *\"I'm not going,\" he muttered.* A full stop would wrongly close the sentence before the tag, while a comma placed outside the marks, or no comma at all, both break the rule that the end punctuation stays inside. These small details are what make dialogue look controlled.",
              skill: "Punctuating dialogue",
              difficulty: 1,
              misconception:
                "Placing the comma or full stop outside the closing speech marks.",
            },
            {
              id: "en-narrative-q6",
              type: "mcq",
              prompt:
                "When you are writing a conversation between two characters, what should you do each time a different person begins to speak?",
              choices: [
                "Start a new paragraph",
                "Add an exclamation mark",
                "Write their name in capitals",
                "Underline the speech",
              ],
              answer: "Start a new paragraph",
              hints: [
                "Think about how conversations are laid out on the page in the books you read.",
                "The rule helps the reader keep track of who is talking without getting lost.",
                "It is about where the new speech sits on the page, not about extra punctuation.",
              ],
              explanation:
                "The convention is **new speaker, new paragraph** (a new line, usually indented). This visual signal lets the reader follow a conversation even when speech tags are dropped, because each change of line means a change of voice. Exclamation marks, capitals and underlining are not part of the rule and would just add clutter.",
              skill: "Punctuating dialogue",
              difficulty: 2,
              misconception:
                "Running two speakers' lines together in one paragraph, so it is unclear who is talking.",
            },
            {
              id: "en-narrative-q7",
              type: "mcq",
              prompt:
                "A student wants to *show* that a character is exhausted. Which sentence does this most effectively?",
              choices: [
                "His legs had turned to concrete, and it took two attempts just to lift his head off the desk.",
                "He was really, really tired after the long day.",
                "He felt exhausted and worn out and sleepy.",
                "Being so tired, he was very exhausted indeed.",
              ],
              answer:
                "His legs had turned to concrete, and it took two attempts just to lift his head off the desk.",
              hints: [
                "Showing turns the feeling into concrete, physical evidence the reader can picture.",
                "Notice which option uses a vivid image (legs like concrete) instead of the word *tired*.",
                "Ignore the options that simply pile up synonyms for exhausted — that is still telling.",
              ],
              explanation:
                "The strongest option **shows** exhaustion through vivid physical evidence — legs *turned to concrete*, needing *two attempts* to lift his head — including a metaphor that lets the reader feel the heaviness. The other options merely *tell*, and stacking synonyms (*tired... exhausted... worn out... sleepy*) or intensifiers (*really, really*) does not fix telling; it just repeats the label louder.",
              skill: "Showing not telling",
              difficulty: 3,
              misconception:
                "Believing that piling up adjectives and intensifiers turns telling into showing.",
            },
            {
              id: "en-narrative-q8",
              type: "mcq",
              prompt:
                "Evaluate these four story openings. Which works best as an **opening hook** that makes a reader want to continue?",
              choices: [
                "The freezer was the one place my grandmother never let us look.",
                "Hello, my name is Dev and I am going to tell you a story about my holiday.",
                "It was a normal day and I woke up and had my breakfast as usual.",
                "This story is set in a town and has some characters in it.",
              ],
              answer:
                "The freezer was the one place my grandmother never let us look.",
              hints: [
                "A hook should raise a question the reader needs answered.",
                "Which opening makes you curious about a secret, rather than easing you in slowly?",
                "Rule out the openings that announce the story or describe an ordinary, uneventful morning.",
              ],
              explanation:
                "A strong **opening hook** creates instant curiosity, and *the freezer was the one place my grandmother never let us look* plants a question — why not? — that pulls the reader forward. The others break the story's spell: announcing *I am going to tell you a story*, describing an ordinary breakfast, or flatly stating there are *some characters* all give the reader no reason to read on. Hooks should drop us into intrigue, not warm up slowly.",
              skill: "Narrative structure",
              difficulty: 3,
              misconception:
                "Beginning a story with a slow, ordinary warm-up (waking up, having breakfast) instead of a hook.",
            },
          ],
          vocabulary: [
            {
              term: "show, don't tell",
              definition:
                "Revealing emotion through actions, senses and details instead of naming it directly.",
            },
            {
              term: "exposition",
              definition:
                "The opening stage of a story that introduces the characters and setting.",
            },
            {
              term: "climax",
              definition:
                "The turning point of highest tension, where the central conflict comes to a head.",
            },
            {
              term: "resolution",
              definition:
                "The closing stage that settles the story into its new normal.",
            },
            {
              term: "dialogue",
              definition:
                "The words characters speak, marked with speech marks and set out with a new paragraph per speaker.",
            },
            {
              term: "opening hook",
              definition:
                "A first line or two designed to grab the reader's attention and raise a question.",
            },
          ],
        },
      ],
    },
    {
      id: "poetry-and-analysis",
      title: "Poetry & Analysis",
      description:
        "Read poems with a critical eye: name the devices in a poet's toolkit, then trace form, structure and mood into a confident PEE analytical paragraph.",
      color: "#34d399",
      band: "g6-8",
      lessons: [
        {
          id: "poets-toolkit",
          title: "The poet's toolkit",
          minutes: 20,
          objectives: [
            "Define imagery and explain how it appeals to the five senses",
            "Identify metaphor, simile and personification in unseen lines",
            "Recognise the sound devices alliteration and onomatopoeia in poetry",
            "Explain the effect a chosen device creates for the reader",
          ],
          sections: [
            {
              kind: "concept",
              title: "Imagery: painting with words",
              body:
                "**Imagery** is descriptive language that appeals to the **senses** — sight, sound, smell, taste and touch — so the reader experiences a scene rather than just reading about it. A line like *the frost stitched silver lace across the window* makes you *see* the pattern and almost feel the cold. Poets prize imagery because a picture in the mind lasts far longer than a plain statement.\n\nStrong imagery is often built from the other devices in this lesson: a metaphor, a simile or a burst of sound can each create an image. Think of imagery as the goal, and the specific devices as the tools that get you there.",
            },
            {
              kind: "concept",
              title: "Comparisons that create pictures",
              body:
                "A **simile** compares two things using *like* or *as*: *the moon hung like a lantern.* A **metaphor** claims one thing *is* another: *the night was a black river.* And **personification** gives human qualities to something non-human: *the wind whispered through the reeds.*\n\nEach device forces two ideas together so the reader sees one thing in terms of another. The test for metaphor versus simile is simple: look for *like* or *as*. If they are there, it is a simile; if the poem states the comparison directly, it is a metaphor. Personification is easy to spot too — ask whether a non-human thing has been given a human action or feeling.",
            },
            {
              kind: "concept",
              title: "The music of a poem",
              body:
                "Poetry is meant to be heard, so **sound devices** matter. **Alliteration** repeats the same starting sound in nearby words: *the wild waves whispered.* **Onomatopoeia** uses words that imitate the sounds they name: *hiss*, *clang*, *murmur*, *thud*.\n\nSound can echo meaning. Soft, repeated *s* and *w* sounds can feel gentle or sinister; hard *c* and *k* sounds can feel harsh or sudden. When you analyse, listen for whether the *sound* of the words supports what the words are *saying* — that link between sound and sense is where a poem feels crafted rather than accidental.",
            },
            {
              kind: "tip",
              title: "Name the device, then explain the effect",
              body:
                "Spotting a device is only half the marks; the rest comes from explaining its **effect**. Build a two-step habit: name the device precisely (*this is a metaphor*), then answer *what does it make the reader picture, feel or understand?*\n\nPush past empty phrases like 'it makes it more descriptive'. Be specific: *comparing the city to a black river suggests it is dark, deep and moving in currents the speaker cannot control.* Always tie the effect back to a particular word, because the exact word is where the meaning lives.",
            },
            {
              kind: "realworld",
              title: "Why poets pack so much in",
              body:
                "Poems are short, so every word has to work hard — which is exactly why poets lean on these devices. The same tools power song lyrics, film scripts and advertising slogans, where a single vivid image has to land in seconds. When a song compares heartbreak to a *storm*, or a slogan alliterates to stick in your memory, you are meeting the poet's toolkit out in the wild.\n\nLearning to name and explain these devices does two things: it sharpens your own descriptive writing, and it lets you unlock how any crafted piece of language is working on you.",
            },
          ],
          questions: [
            {
              id: "en-poet-q1",
              type: "mcq",
              prompt:
                "State the device used in this line: *The wind whispered secrets through the reeds.*",
              choices: ["Personification", "Simile", "Onomatopoeia", "Hyperbole"],
              answer: "Personification",
              hints: [
                "Ask what kind of thing can *whisper secrets* — is the wind alive?",
                "The wind is being given a very human ability.",
                "Giving human actions or feelings to a non-human thing has a specific name.",
              ],
              explanation:
                "Wind cannot literally *whisper secrets* — whispering is a human action. Giving a human quality to a non-human thing is **personification**, and here it makes the wind feel alive, gentle and slightly mysterious. Although *whispered* also hints at a soft sound, it is the human behaviour that defines the device.",
              skill: "Naming poetic devices",
              difficulty: 1,
              misconception:
                "Choosing onomatopoeia because whispering is a sound, and missing the human quality given to the wind.",
            },
            {
              id: "en-poet-q2",
              type: "mcq",
              prompt:
                "State the device used in this line: *The frozen pond gleamed like a sheet of glass.*",
              choices: ["Simile", "Metaphor", "Personification", "Alliteration"],
              answer: "Simile",
              hints: [
                "Look for a small word that signals a comparison.",
                "The word *like* is the clue here.",
                "A comparison using *like* or *as* has its own name — and it is not metaphor.",
              ],
              explanation:
                "The comparison is made with the word *like*, which is the signature of a **simile**: the pond is compared to glass without claiming to *be* glass. The image suggests the ice is smooth, hard and clear. Rewrite it as *the frozen pond was a sheet of glass* and it would become a metaphor.",
              skill: "Naming poetic devices",
              difficulty: 1,
              misconception:
                "Confusing simile and metaphor because both make a comparison.",
            },
            {
              id: "en-poet-q3",
              type: "mcq",
              prompt: "Which line contains a **metaphor** rather than a simile?",
              choices: [
                "Grief was a locked room she could not leave.",
                "Her voice was as soft as falling snow.",
                "The clouds drifted like tired sheep.",
                "He ran as fast as a startled deer.",
              ],
              answer: "Grief was a locked room she could not leave.",
              hints: [
                "Scan each line for the signal words *like* or *as*.",
                "Three lines announce their comparison openly; one states it directly.",
                "A metaphor claims X **is** Y — find the line that makes that direct claim.",
              ],
              explanation:
                "Three of the lines use *like* or *as*, marking them as similes. Only *Grief was a locked room she could not leave* makes the direct claim that grief **is** a room — a **metaphor**. The image is powerful: it suggests grief is confining and inescapable, something the speaker is trapped inside rather than simply feeling.",
              skill: "Naming poetic devices",
              difficulty: 2,
              misconception:
                "Picking any vivid line as the metaphor without checking for the like/as signal words.",
            },
            {
              id: "en-poet-q4",
              type: "text",
              prompt:
                "Read this image: *the kitchen breathed out cinnamon and warm bread.* Which one of the five senses does it most strongly appeal to? Answer with one word.",
              answer: "smell",
              acceptable: ["Smell", "smell.", "the sense of smell", "scent"],
              hints: [
                "Ask which sense *cinnamon and warm bread* would trigger first.",
                "You are not seeing or hearing these things — you are picking up their scent.",
                "It is the sense most closely linked to memory, and its name has one syllable.",
              ],
              explanation:
                "*Cinnamon* and *warm bread* are things we experience through our nose, so the image appeals most strongly to the sense of **smell**. Imagery works by targeting the senses, and naming which sense a line activates is the first step in explaining why the image feels so vivid. Smell is especially powerful because it is tightly linked to memory.",
              skill: "Imagery and the senses",
              difficulty: 2,
              misconception:
                "Answering 'taste' or 'sight' without noticing that the line describes a scent drifting through the air.",
            },
            {
              id: "en-poet-q5",
              type: "mcq",
              prompt:
                "State the sound device used by the words *crunched* and *crackled*: *The dry leaves crunched and crackled underfoot.*",
              choices: ["Onomatopoeia", "Simile", "Personification", "Metaphor"],
              answer: "Onomatopoeia",
              hints: [
                "Say the two words aloud — what do you notice about how they sound?",
                "These words do not just describe a sound; they imitate it.",
                "It is the device where a word's sound echoes its meaning.",
              ],
              explanation:
                "*Crunched* and *crackled* imitate the actual sounds of dry leaves — say them aloud and you can almost hear them. Words whose sound echoes their meaning are **onomatopoeia**. In poetry this pulls the reader into the physical experience of a scene, letting them hear it rather than just picture it.",
              skill: "Naming poetic devices",
              difficulty: 1,
              misconception:
                "Answering alliteration because both words begin with the same letters, when the point is that they imitate a sound.",
            },
            {
              id: "en-poet-q6",
              type: "mcq",
              prompt:
                "Analyse the effect of the alliteration in this line: *The wild waves wrestled with the wailing wind.*",
              choices: [
                "The repeated 'w' sound imitates the rush of wind and water, making the storm feel relentless",
                "The repeated 'w' sound proves the poet used a dictionary",
                "The repeated 'w' sound makes the line calm and restful",
                "The repeated 'w' sound has no effect on the meaning at all",
              ],
              answer:
                "The repeated 'w' sound imitates the rush of wind and water, making the storm feel relentless",
              hints: [
                "Say the line aloud and listen to how the repeated sound feels.",
                "Link the *w* sound to the thing being described — wind and waves.",
                "Good effect analysis connects the sound of the words to their meaning.",
              ],
              explanation:
                "The line repeats the *w* sound five times — **alliteration** — and that breathy, rushing sound echoes the wind and water being described, so the sound reinforces the meaning. The effect is a storm that feels continuous and **relentless**. Strong analysis always links the device to a precise effect, rather than just labelling it.",
              skill: "Explaining poetic effect",
              difficulty: 2,
              misconception:
                "Naming the device correctly but stopping there, without saying what effect the sound creates.",
            },
            {
              id: "en-poet-q7",
              type: "mcq",
              prompt:
                "Analyse the effect of the metaphor in this line: *Time was a thief that emptied her days.*",
              choices: [
                "Comparing time to a thief suggests her days are being stolen from her against her will, creating a sense of loss",
                "Comparing time to a thief proves that a crime has taken place in the poem",
                "Comparing time to a thief makes the poem sound cheerful and hopeful",
                "Comparing time to a thief simply means the poem is about clocks",
              ],
              answer:
                "Comparing time to a thief suggests her days are being stolen from her against her will, creating a sense of loss",
              hints: [
                "Think about everything a *thief* does: takes what is not theirs, without permission.",
                "Transfer those qualities onto *time* — what does that suggest about her days?",
                "The best answer names the specific feeling the metaphor builds, not just the topic.",
              ],
              explanation:
                "The metaphor borrows everything we associate with a **thief** — taking what is not theirs, secretly and without consent — and applies it to time. This suggests her days are being **stolen** from her against her will, creating a mood of helpless loss. A strong explanation unpacks the connotations of the compared thing (*thief*) rather than just identifying the device.",
              skill: "Explaining poetic effect",
              difficulty: 3,
              misconception:
                "Reading the metaphor literally instead of transferring the thief's qualities onto time.",
            },
            {
              id: "en-poet-q8",
              type: "mcq",
              prompt:
                "A song lyric runs: *your goodbye still rings like a slammed door in my chest.* Which two devices combine to create the image, and what do they suggest?",
              choices: [
                "A simile ('like a slammed door') and onomatopoeia ('slammed', 'rings'), suggesting the goodbye was sudden, harsh and still echoing",
                "Only alliteration, suggesting the singer is completely calm",
                "A metaphor with no comparison words, suggesting nothing in particular",
                "Personification of the chest, suggesting the door is a living creature",
              ],
              answer:
                "A simile ('like a slammed door') and onomatopoeia ('slammed', 'rings'), suggesting the goodbye was sudden, harsh and still echoing",
              hints: [
                "Look first for the comparison word *like* — what device does that signal?",
                "Now say *slammed* and *rings* aloud — do they imitate sounds?",
                "Combine the two devices: what feeling do a slamming door and a lingering ring create together?",
              ],
              explanation:
                "The comparison *like a slammed door* is a **simile**, while *slammed* and *rings* are **onomatopoeia** that let us hear the harsh, echoing sound. Together they suggest the goodbye was sudden, violent and still reverberating inside the singer. Real song lyrics use the poet's toolkit constantly, which is why naming and combining devices helps you analyse any crafted language.",
              skill: "Imagery and the senses",
              difficulty: 3,
              misconception:
                "Spotting only one device and missing how poets layer several to build a single image.",
            },
          ],
          vocabulary: [
            {
              term: "imagery",
              definition:
                "Descriptive language that appeals to the senses so the reader experiences a scene.",
            },
            {
              term: "simile",
              definition:
                "A comparison using like or as: the moon hung like a lantern.",
            },
            {
              term: "metaphor",
              definition:
                "A direct comparison stating one thing is another: the night was a black river.",
            },
            {
              term: "personification",
              definition:
                "Giving human qualities or actions to something non-human: the wind whispered.",
            },
            {
              term: "alliteration",
              definition:
                "Repetition of the same starting sound in nearby words: the wild waves whispered.",
            },
            {
              term: "onomatopoeia",
              definition:
                "A word that imitates the sound it names: hiss, clang, murmur, thud.",
            },
          ],
        },
        {
          id: "analysing-a-poem",
          title: "Analysing a poem",
          minutes: 22,
          objectives: [
            "Describe a poem's form, including stanzas and rhyme scheme",
            "Explain how a poem's structure shapes its meaning",
            "Identify the mood and tone of a poem from its word choices",
            "Write a short analytical paragraph using the PEE / PEEL structure",
          ],
          sections: [
            {
              kind: "concept",
              title: "Form: how a poem is built",
              body:
                "**Form** is the shape a poem takes on the page. A **stanza** is a group of lines, the poem's equivalent of a paragraph. Poems may **rhyme** or be written in **free verse** (no fixed rhyme or rhythm). We describe rhyme with a **rhyme scheme**, using letters for the sound at the end of each line: a four-line stanza rhyming *day / night / play / light* has the scheme *ABAB*.\n\nForm is never just decoration. A tight, regular form can feel controlled or trapped; free verse can feel natural, breathless or chaotic. When you analyse, always ask what the *choice* of form does — not just what the form is.",
            },
            {
              kind: "concept",
              title: "Structure: the poem's journey",
              body:
                "**Structure** is the order in which a poem unfolds — how it begins, develops and ends. Look for a **turn** (sometimes called a *volta*), a point where the poem changes direction: the mood darkens, the argument flips, or the speaker realises something. A poem that opens in sunshine and closes in shadow has used structure to carry meaning.\n\nUseful questions: where does the poem's energy rise or fall? Does the last line answer the first, or undercut it? Structure works like the plot of a story — the journey from the first word to the last is part of what the poem *means*.",
            },
            {
              kind: "concept",
              title: "Mood and tone in poetry",
              body:
                "Just as in prose, **tone** is the speaker's attitude (bitter, tender, defiant) and **mood** is the feeling created in the reader (peaceful, uneasy, hopeful). In a poem these are built from **diction** — the poet's precise word choices — and their **connotations**, the feelings words carry beyond their literal meaning.\n\nBecause poems are short, a single word can tip the whole mood. Swap *the light faded* for *the light died* and a gentle dusk turns ominous. When you write about mood and tone, always point to the exact words doing the work, and name the feeling precisely — *wistful* or *menacing* beats a vague *sad* or *scary*.",
            },
            {
              kind: "example",
              title: "A model PEE paragraph",
              body:
                "**PEE** stands for **Point**, **Evidence** and **Explanation** (PEEL adds a **Link** back to the question). Here is a model paragraph on an imagined line, *the streetlamp stooped like a tired old man*:\n\n*The poet presents the city as weary and worn down (**Point**). This is clear when the streetlamp is described as stooping 'like a tired old man' (**Evidence**). The simile lends the lamp the exhaustion of old age, suggesting the whole city is ageing and drained of energy; the verb 'stooped' adds a sense of something bent under a weight it can no longer carry (**Explanation**).* Notice how the explanation zooms in on single words and never just retells the line.",
            },
            {
              kind: "tip",
              title: "Turn your notes into analysis",
              body:
                "When you meet an unseen poem, annotate before you write: circle strong words, mark the rhyme scheme, and note where the mood shifts. Then turn those notes into PEE paragraphs — each strong annotation is really a *point* waiting for its evidence and explanation.\n\nThe commonest weakness is **retelling** — saying what a line means in your own words instead of analysing *how* it works. A quick test: does your explanation name a device or a specific word and state its effect? If you could have written it without reading the poem closely, it is retelling, not analysis.",
            },
          ],
          questions: [
            {
              id: "en-analyse-q1",
              type: "mcq",
              prompt:
                "State the correct term for a group of lines in a poem, set apart from other groups — the poetic equivalent of a paragraph.",
              choices: ["Stanza", "Syllable", "Sonnet", "Simile"],
              answer: "Stanza",
              hints: [
                "It is the unit larger than a single line but smaller than the whole poem.",
                "Think of the prose equivalent: a paragraph groups sentences; this groups lines.",
                "The word begins with the letters 'st'.",
              ],
              explanation:
                "A **stanza** is a group of lines in a poem, separated from other groups by a space — the poem's version of a paragraph. A *syllable* is a unit of sound, a *sonnet* is a specific 14-line poem, and a *simile* is a comparison. Naming the stanza correctly is a basic building block of writing about form.",
              skill: "Poetic form and structure",
              difficulty: 1,
              misconception:
                "Confusing stanza with other 's' terms such as syllable or sonnet.",
            },
            {
              id: "en-analyse-q2",
              type: "mcq",
              prompt:
                "A stanza ends its lines with the words *sky, ground, high, sound*. State its rhyme scheme.",
              choices: ["ABAB", "AABB", "ABBA", "AAAA"],
              answer: "ABAB",
              hints: [
                "Give each new end sound a new letter, starting with A.",
                "*sky* and *high* share a sound; *ground* and *sound* share a different one.",
                "Work line by line: sky (A), ground (B), high (A), sound (B).",
              ],
              explanation:
                "Label each end sound with a letter: *sky* = A, *ground* = B, *high* rhymes with *sky* = A, and *sound* rhymes with *ground* = B. That gives **ABAB**, an alternating rhyme scheme. Reading a rhyme scheme is a precise, evidence-based skill — you are simply matching sounds and labelling them.",
              skill: "Poetic form and structure",
              difficulty: 2,
              misconception:
                "Labelling every rhyming stanza AABB without checking which lines actually rhyme.",
            },
            {
              id: "en-analyse-q3",
              type: "mcq",
              prompt:
                "State the term for poetry written with no fixed rhyme scheme or regular rhythm.",
              choices: ["Free verse", "Rhyming couplet", "Rhyme scheme", "Stanza"],
              answer: "Free verse",
              hints: [
                "The name itself hints that the poem is not bound by rhyme or metre.",
                "It is the opposite of a strict, regular form.",
                "Two words: the first means 'not fixed'.",
              ],
              explanation:
                "**Free verse** is poetry that does not follow a fixed rhyme scheme or regular rhythm, giving it a natural, speech-like flow. It is not the same as having no structure — free-verse poets still control line breaks and stanza shape for effect. A *rhyming couplet* is two rhyming lines, the opposite idea.",
              skill: "Poetic form and structure",
              difficulty: 1,
              misconception:
                "Assuming free verse means the poem has no structure or craft at all.",
            },
            {
              id: "en-analyse-q4",
              type: "mcq",
              prompt:
                "A poem spends three stanzas celebrating a summer garden, then in the final stanza the frost arrives and everything dies. State the term for this turning point in a poem.",
              choices: [
                "The volta (a turn)",
                "The stanza",
                "The rhyme scheme",
                "The syllable",
              ],
              answer: "The volta (a turn)",
              hints: [
                "You are looking for the word that names a *change of direction* in a poem.",
                "It is the moment the mood or the argument flips.",
                "The term comes from Italian and also goes by the plain English word 'turn'.",
              ],
              explanation:
                "A **volta**, or **turn**, is the point where a poem changes direction — here, from summer celebration to the killing frost. Spotting the volta is powerful in analysis, because the *contrast* on either side of it usually carries the poem's meaning. The other options name features of form, not this shift.",
              skill: "Poetic form and structure",
              difficulty: 2,
              misconception:
                "Overlooking the turn and treating a poem as if its mood never changes.",
            },
            {
              id: "en-analyse-q5",
              type: "mcq",
              prompt:
                "Read these lines: *Rain needled the tin roof all night long, and the empty chair rocked in the draught.* What is the mood?",
              choices: [
                "Lonely and unsettling",
                "Warm and celebratory",
                "Playful and comic",
                "Proud and triumphant",
              ],
              answer: "Lonely and unsettling",
              hints: [
                "Gather the loaded details first: *needled*, *empty chair*, *draught*.",
                "Ask what feeling an *empty chair* rocking by itself creates.",
                "Notice there are no people here — only an empty seat moving on its own.",
              ],
              explanation:
                "The diction points one way: *needled* makes the rain feel sharp and relentless, while an *empty chair* rocking in a *draught* suggests absence and something moving where no one is — a quietly **lonely and unsettling** mood. No single word says 'lonely'; the mood grows from the accumulation of details, which is what your analysis should trace.",
              skill: "Mood and tone in poetry",
              difficulty: 2,
              misconception:
                "Looking for a single mood word instead of reading the combined effect of the images.",
            },
            {
              id: "en-analyse-q6",
              type: "mcq",
              prompt:
                "In the line *The light did not fade at dusk; it died*, how does the poet's choice of the word *died* affect the mood?",
              choices: [
                "It makes the dusk feel ominous and final, hinting at death rather than a gentle ending",
                "It makes the dusk feel calm and reassuring",
                "It makes the poem funnier",
                "It has no real effect, because *died* and *faded* mean exactly the same thing",
              ],
              answer:
                "It makes the dusk feel ominous and final, hinting at death rather than a gentle ending",
              hints: [
                "Compare the connotations of *faded* and *died* — do they carry the same feeling?",
                "The poet actually rejects *fade* in favour of *died*. Why choose the stronger word?",
                "Think about what *died* borrows from — what feeling does it bring into a simple sunset?",
              ],
              explanation:
                "*Faded* is gentle, but **died** carries the connotations of death — it is final, and a little frightening. By rejecting *fade* and choosing *died*, the poet turns an ordinary sunset **ominous**. This shows how mood in poetry can hinge on a single word's connotation, which is exactly the kind of detail your analysis should seize on.",
              skill: "Mood and tone in poetry",
              difficulty: 2,
              misconception:
                "Treating near-synonyms like *faded* and *died* as interchangeable, ignoring their connotations.",
            },
            {
              id: "en-analyse-q7",
              type: "text",
              prompt:
                "In the analytical structure PEE, the letters stand for Point, Evidence and one more step that unpacks how the evidence works. State that third word.",
              answer: "Explanation",
              acceptable: ["explanation", "Explain", "explanation.", "explain"],
              hints: [
                "After giving a point and quoting evidence, what must you still do with the quotation?",
                "It is the step where you analyse *how* the words create meaning.",
                "The word begins with the same letter as *evidence* but means to make something clear.",
              ],
              explanation:
                "PEE stands for Point, Evidence and **Explanation**. The explanation is where the real analysis happens: you unpack *how* the evidence proves your point, zooming in on specific words and devices. PEEL simply adds a **Link** back to the question. Without explanation, a paragraph only describes; with it, the paragraph argues.",
              skill: "Writing PEE analysis",
              difficulty: 1,
              misconception:
                "Stopping after quoting evidence, without explaining how it supports the point.",
            },
            {
              id: "en-analyse-q8",
              type: "mcq",
              prompt:
                "A student is analysing the line *the streetlamp stooped like a tired old man.* Which sentence is genuine **explanation** rather than retelling?",
              choices: [
                "The simile compares the lamp to an exhausted old man, suggesting the whole street feels worn down and drained of energy",
                "This tells us that the streetlamp was bent over a bit like a person",
                "The line is about a streetlamp that looks like an old man",
                "There is a streetlamp in the poem and it is being described",
              ],
              answer:
                "The simile compares the lamp to an exhausted old man, suggesting the whole street feels worn down and drained of energy",
              hints: [
                "Retelling repeats what the line says; explanation says how the language works and what it makes the reader feel.",
                "Which option names the device and states a precise effect?",
                "If a sentence just rephrases the line, it is retelling, not analysis.",
              ],
              explanation:
                "Genuine **explanation** names the device (a simile) and states its effect (the street feels worn down and drained of energy). The other options merely restate the image in different words — the retelling trap. Retelling sounds relevant but adds nothing the line had not already said, which is why examiners reward explanation instead.",
              skill: "Writing PEE analysis",
              difficulty: 3,
              misconception:
                "Believing that rephrasing a line in your own words counts as explanation.",
            },
            {
              id: "en-analyse-q9",
              type: "mcq",
              prompt:
                "Your point is: *The poet presents the morning as full of hope.* Which quoted line is the **best** evidence for it?",
              choices: [
                "'the first light spilled gold across the waking fields'",
                "'the gutters choked on last night's rain'",
                "'the town lay several miles from the coast'",
                "'a single crow screamed from the dead oak'",
              ],
              answer: "'the first light spilled gold across the waking fields'",
              hints: [
                "Match the connotations of each line to the exact word in your point: *hope*.",
                "Two of the lines feel bleak and one is a plain fact — which one feels hopeful?",
                "Look for warm, positive images of light and new beginnings.",
              ],
              explanation:
                "*The first light spilled gold across the waking fields* is rich with hopeful connotations — *first light*, *gold* and *waking* all suggest a fresh, promising start, a direct hit on the point about **hope**. The choked gutters and screaming crow build a bleak mood that would undermine the point, and the distance from the coast is a neutral fact with nothing to analyse. Evidence must match the specific claim, not just the topic.",
              skill: "Writing PEE analysis",
              difficulty: 3,
              misconception:
                "Choosing any line from the poem instead of one whose connotations support the specific claim.",
            },
          ],
          vocabulary: [
            {
              term: "form",
              definition:
                "The overall shape of a poem on the page, including stanzas and rhyme.",
            },
            {
              term: "stanza",
              definition:
                "A group of lines in a poem, set apart like a paragraph.",
            },
            {
              term: "rhyme scheme",
              definition:
                "The pattern of end rhymes in a poem, labelled with letters such as ABAB.",
            },
            {
              term: "free verse",
              definition:
                "Poetry with no fixed rhyme scheme or regular rhythm.",
            },
            {
              term: "volta",
              definition:
                "A turn or change of direction in a poem, where the mood or argument shifts.",
            },
            {
              term: "PEE",
              definition:
                "A structure for analytical paragraphs: Point, Evidence, Explanation (PEEL adds Link).",
            },
          ],
        },
      ],
    },
    {
      id: "exam-reading-writing",
      title: "Exam Reading & Writing",
      description:
        "Sharpen the exam-room skills that carry the most marks: read unseen texts quickly and closely, then shape directed and discursive writing for the reader in front of you.",
      color: "#2dd4bf",
      band: "g9-10",
      lessons: [
        {
          id: "unseen-comprehension",
          title: "Unseen comprehension",
          minutes: 25,
          objectives: [
            "Skim a text quickly to grasp its overall gist, purpose and structure",
            "Scan a text to locate specific details such as names, dates and figures",
            "Draw inferences by reading between the lines, always anchored to evidence",
            "Answer in context: obey the command word and let the marks set the length",
            "Reword ideas 'in your own words' rather than copying from the text",
          ],
          sections: [
            {
              kind: "concept",
              title: "Two speeds: skimming and scanning",
              body:
                "Good exam readers change speed on purpose. **Skimming** means reading fast to catch the overall gist: your eyes glide over titles, opening sentences and any words in bold, so that within a minute you know what the piece is about, who wrote it and roughly how it is organised. You are not trying to understand every word — you are building a map.\n\n**Scanning** is a different kind of speed. Once a question sends you looking for one specific thing — a name, a date, a figure, a single phrase — you sweep the page for that target and ignore everything else, the way you hunt for one friend's face in a crowd. The reliable order is: skim first to build the map, then scan to find the exact spot you need.",
            },
            {
              kind: "concept",
              title: "Reading between the lines: inference",
              body:
                "Some answers are stated **explicitly** — the text says them in so many words, and you can point to the sentence. Others are only **implicit**: the writer hints, and you must work them out. An **inference** is a sensible conclusion you draw from evidence in the text combined with your own reasoning.\n\nSuppose a character 'zipped up her coat and glanced at the darkening sky'. The text never says it is about to rain, yet you can infer it. The trick to scoring inference marks is to keep one foot on the text: always be ready to answer 'how do you know?' with a specific word or detail. An inference with no evidence is just a guess, and a guess earns nothing.",
            },
            {
              kind: "tip",
              title: "Answer the question that was actually asked",
              body:
                "Comprehension marks are lost more often to careless answering than to careless reading. First, obey the **command word**: *identify* or *state* wants a quick fact; *explain* wants a reason; *'in your own words'* means you must not simply copy a phrase from the text. Second, let the marks set the length — a rough rule is one clear point per mark, so a 3-mark question needs three distinct points, not one point stretched thin.\n\nBefore you write, underline exactly what the question is asking about. A brilliant answer to a question nobody asked still scores zero.",
            },
            {
              kind: "example",
              title: "An inference worked through",
              body:
                "Read this: *The kitchen light was still on at 3 a.m. Two mugs sat in the sink, and the back door was unlocked.* A question asks: what can you infer about what happened here?\n\nWork it step by step. The light on at 3 a.m. suggests someone was awake very late. *Two* mugs suggest a visitor, not a person alone. The unlocked door hints that someone left in a hurry or expected to return soon. A strong answer states the inference and pins it to evidence: *Someone had a late-night visitor and then left unexpectedly, shown by the two mugs and the door left unlocked.* Notice how every claim is tied to a detail — that is what turns a guess into an inference.",
            },
            {
              kind: "realworld",
              title: "Comprehension after the exam",
              body:
                "These are not just exam skills. You skim a news headline and first line to decide whether an article is worth your time; you scan a train timetable for the one departure you need; you infer the tone of a text message from a friend and read what is *not* said.\n\nThe stakes can be high. Reading a phone contract or a tenancy agreement well — spotting the clause that is only implied, questioning the claim with no evidence behind it — protects your money and your rights. A reader who can tell what a text actually says from what it merely wants you to assume is much harder to mislead.",
            },
          ],
          questions: [
            {
              id: "en-exam-uc-q1",
              type: "mcq",
              prompt:
                "You have ninety seconds to get a general sense of a two-page article before the detailed questions begin. Which reading technique fits this moment best?",
              choices: [
                "Skimming — reading quickly to grasp the overall gist and structure",
                "Scanning — sweeping the page to find one specific date",
                "Close-reading every sentence slowly and in order",
                "Reading only the very last paragraph",
              ],
              answer: "Skimming — reading quickly to grasp the overall gist and structure",
              hints: [
                "Think about your goal here: a broad overview, or one exact detail?",
                "One technique builds a general 'map' of a text; the other hunts for a single target.",
                "You want the gist of the whole article fast — which named technique is designed for exactly that?",
              ],
              explanation:
                "**Skimming** is the fast, overview reading that lets you grasp a text's gist, purpose and structure in under a minute — perfect for a first pass before the questions. **Scanning** is for hunting a single detail, so it does not fit a 'general sense' task. Close-reading every sentence would eat your whole ninety seconds, and reading only the last paragraph would miss most of the article.",
              skill: "Skimming & scanning",
              difficulty: 1,
              misconception:
                "Treating skimming and scanning as the same thing, rather than two techniques for two different goals.",
            },
            {
              id: "en-exam-uc-q2",
              type: "mcq",
              prompt:
                "A question asks: 'In which year did the lighthouse stop being staffed?' The year appears just once, buried in a long paragraph. What is the most efficient way to find it?",
              choices: [
                "Scan for the target — sweep the text looking only for a four-digit year",
                "Skim the whole text again for its general gist",
                "Read every paragraph slowly from the beginning",
                "Guess a year that sounds about right",
              ],
              answer: "Scan for the target — sweep the text looking only for a four-digit year",
              hints: [
                "You already know the general content; now you need one precise fact.",
                "There is a technique for hunting a single target while ignoring everything else.",
                "You are looking for one four-digit number — which named technique zeroes in on a specific detail?",
              ],
              explanation:
                "You need one specific detail — a date — so the efficient move is to **scan**: sweep the page for a four-digit year and ignore the rest, the way you would search a timetable for one departure. Skimming again wastes time on the gist you already have, reading slowly from the start is far too slow under exam pressure, and guessing simply throws marks away.",
              skill: "Skimming & scanning",
              difficulty: 1,
              misconception:
                "Re-reading the whole passage in full when only one detail is needed.",
            },
            {
              id: "en-exam-uc-q3",
              type: "numeric",
              prompt:
                "A comprehension question is worth 4 marks and asks you to give reasons. As a rough guide, how many separate points should you aim to make? Give your answer as a number.",
              answer: "4",
              acceptable: ["four"],
              hints: [
                "Exam mark schemes usually reward one idea at a time.",
                "There is a simple rule linking the number of marks to the number of points.",
                "The guide is roughly one distinct point for each available mark — so how many for four marks?",
              ],
              explanation:
                "A reliable rule of thumb is **one clear point per mark**, so a 4-mark question needs about **4** distinct points, each a separate reason rather than the same idea reworded. Making only one or two points leaves marks on the table, while the number of marks is really the examiner quietly telling you how much to write.",
              skill: "Answering in context",
              difficulty: 1,
              misconception:
                "Writing one long point for a high-mark question instead of several separate ones.",
            },
            {
              id: "en-exam-uc-q4",
              type: "mcq",
              prompt:
                "Read this: *Maya read the letter twice, folded it into a tiny square and pushed it to the very bottom of her bag. She said nothing about it at dinner.* What is the best inference about the letter?",
              choices: [
                "Maya wants to keep the letter's contents private",
                "Maya has completely forgotten the letter already",
                "Maya is proud of the letter and eager to show it off",
                "The letter is an ordinary shopping list",
              ],
              answer: "Maya wants to keep the letter's contents private",
              hints: [
                "Gather the small actions: hiding it deep in her bag, staying silent at dinner.",
                "Ask what those choices suggest about whether she wants others to see or discuss the letter.",
                "Each detail points the same way — towards keeping something to herself. Which option matches that?",
              ],
              explanation:
                "Every detail points one way: reading it *twice* shows it matters, hiding it at the *very bottom* of her bag conceals it, and saying *nothing* at dinner keeps others out. Together they support the inference that Maya wants to keep the letter **private**. The text never states this outright, which is exactly why it is an inference — a conclusion built from evidence rather than a copied sentence.",
              skill: "Inference & deduction",
              difficulty: 2,
              misconception:
                "Ignoring the clues and choosing an option the text gives no evidence for.",
            },
            {
              id: "en-exam-uc-q5",
              type: "mcq",
              prompt:
                "Read this: *Sam checked his phone for the fifth time, then straightened his tie in the dark window of the office building.* Which of these is a valid inference supported by the text?",
              choices: [
                "Sam is nervous and waiting for something important",
                "Sam owns the office building he is standing outside",
                "Sam is late for a train that has already left",
                "Sam dislikes the person he is about to meet",
              ],
              answer: "Sam is nervous and waiting for something important",
              hints: [
                "A valid inference must be backed by something actually in the text.",
                "Look at the repeated phone-checking and the tie-straightening — what feeling do those habits suggest?",
                "Three options add details the text never hints at; only one is grounded in the evidence given.",
              ],
              explanation:
                "Repeatedly checking his phone and straightening his tie are classic signs of **nerves and anticipation**, so 'nervous and waiting for something important' is well supported. The other options overreach: nothing says Sam *owns* the building (he only uses its window as a mirror), nothing mentions a train, and nothing reveals his feelings about anyone. A valid inference stays tethered to the evidence; the rest are guesses dressed up as inferences.",
              skill: "Inference & deduction",
              difficulty: 2,
              misconception:
                "Confusing an unsupported assumption with a genuine inference drawn from the text.",
            },
            {
              id: "en-exam-uc-q6",
              type: "text",
              prompt:
                "The text says a shop 'had clearly seen better days'. A question asks, *in your own words*, what this suggests about the shop. Which single word best captures the meaning: thriving, run-down, or expensive? Type your answer.",
              answer: "run-down",
              acceptable: ["run down", "rundown", "Run-down"],
              hints: [
                "'Seen better days' is an idiom — the good days are in the past, not now.",
                "Decide whether the phrase is a compliment or a gentle criticism of the shop's current state.",
                "It describes something once better but now worn out — which of the three offered words matches?",
              ],
              explanation:
                "'Seen better days' is a polite idiom meaning something is now **run-down** — its best days are behind it. Because the question says *in your own words*, copying the phrase itself would earn nothing; you must show you understood it by rewording. *Thriving* is the opposite, and *expensive* is unrelated, so 'run-down' is the meaning the writer implies.",
              skill: "Answering in context",
              difficulty: 2,
              misconception:
                "Copying the original phrase instead of rewording it when told to answer in your own words.",
            },
            {
              id: "en-exam-uc-q7",
              type: "mcq",
              prompt:
                "Read this: *'What a lovely surprise,' said Mr Blake flatly, without looking up from his newspaper.* What does the writer imply about Mr Blake's real feelings?",
              choices: [
                "He is not actually pleased, despite his polite words",
                "He is genuinely delighted by the surprise",
                "He cannot see who has arrived",
                "He is frightened of the visitor",
              ],
              answer: "He is not actually pleased, despite his polite words",
              hints: [
                "Notice the gap between what Mr Blake *says* and how he says it.",
                "The words 'flatly' and 'without looking up' pull against the cheerful line of dialogue.",
                "When the manner contradicts the words, the writer is usually hinting the words are not sincere. Which option captures that?",
              ],
              explanation:
                "The dialogue is warm, but the description undercuts it: saying something *flatly* and *without looking up* signals a complete lack of enthusiasm. The writer wants us to infer that Mr Blake is **not really pleased** — his politeness is hollow. This is inference from tone: the clash between the words and the way they are delivered carries the real meaning, and there is no evidence of fear or of him being unable to see.",
              skill: "Inference & deduction",
              difficulty: 3,
              misconception:
                "Taking the dialogue at face value and ignoring the contradicting description of how it was said.",
            },
            {
              id: "en-exam-uc-q8",
              type: "text",
              prompt:
                "A 1-mark question says: 'Quote a single word from the line that shows the sea is dangerous.' The line reads: *The savage sea hurled the boat against the rocks.* Type the one word you would quote.",
              answer: "savage",
              acceptable: ["hurled", "Savage"],
              hints: [
                "The command word is 'Quote', so pick a word actually printed in the line — do not invent your own.",
                "You need exactly ONE word, and it must carry the idea of danger or violence.",
                "Look for the word that describes the sea itself as fierce or brutal.",
              ],
              explanation:
                "Obeying the command word matters: 'Quote' means lift a word straight from the text, and 'a single word' means exactly one. **Savage** describes the sea as fierce and dangerous, so it earns the mark; the violent verb *hurled* would also be accepted. Copying a whole phrase, or choosing a neutral word like *boat*, would score zero — precise answering is as important as accurate reading.",
              skill: "Answering in context",
              difficulty: 3,
              misconception:
                "Quoting a whole phrase when the question asks for a single word, or choosing a word that carries no sense of danger.",
            },
          ],
          vocabulary: [
            {
              term: "skimming",
              definition:
                "Reading quickly to grasp the overall gist, purpose and structure of a text.",
            },
            {
              term: "scanning",
              definition:
                "Sweeping a text to locate a specific detail, such as a name, date or figure.",
            },
            {
              term: "inference",
              definition:
                "A conclusion drawn from evidence in the text combined with reasoning, rather than stated outright.",
            },
            {
              term: "explicit",
              definition:
                "Stated directly in the text, so you can point to the exact words.",
            },
            {
              term: "implicit",
              definition:
                "Suggested or hinted at rather than stated, so the reader has to work it out.",
            },
            {
              term: "command word",
              definition:
                "The instruction verb in a question (identify, explain, describe) that tells you what kind of answer to give.",
            },
          ],
        },
        {
          id: "directed-discursive-writing",
          title: "Directed & discursive writing",
          minutes: 28,
          objectives: [
            "Tell directed writing (a set form for a set reader) apart from discursive writing (a balanced exploration)",
            "Lay out and pitch a formal letter and an article for the right audience",
            "Structure a response with an introduction, balanced body paragraphs and a reasoned conclusion",
            "Use discourse markers to signal the direction of an argument",
            "Match register — formal or informal — to the task's purpose and reader",
          ],
          sections: [
            {
              kind: "concept",
              title: "Directed and discursive: two different jobs",
              body:
                "Exam writing tasks come in two broad families. **Directed writing** gives you a *form* and a *reader*: write a letter, an article, a speech, a leaflet or an email for a named audience and purpose. Your job is to hit the conventions of that form and pitch it correctly — a letter to a head teacher does not sound like a text to a friend.\n\n**Discursive writing** asks you to *explore an issue*, usually weighing more than one side before reaching a measured view: *'Discuss the arguments for and against school uniforms.'* Here the marks come from balance and organisation, not from letter layout. A close cousin is **argumentative** writing, which openly pushes one side. Read the task twice and decide which family it belongs to before you plan — answering the wrong kind of question is the most expensive mistake in the paper.",
            },
            {
              kind: "concept",
              title: "Formats: letters and articles",
              body:
                "A **formal letter** follows conventions: a greeting, or **salutation** (*Dear Sir or Madam* when you do not know the name, *Dear Mrs Okafor* when you do), a clear opening that states your purpose, organised paragraphs, and a matching sign-off. The pairing is a fixed rule in British English: *Dear Sir or Madam* closes with *Yours faithfully*, while a named *Dear Mrs Okafor* closes with *Yours sincerely*. An easy memory hook is that you never place two capital letters together, so 'Sir' never pairs with 'Sincerely'.\n\nAn **article** looks and sounds different. It opens with a **headline** to grab attention, often adds a subheading and a **byline** naming the writer, and speaks more directly to its readers. A lively magazine article can use humour, rhetorical questions and a personal voice that a formal complaint letter never would.",
            },
            {
              kind: "concept",
              title: "Structuring an argument",
              body:
                "Whether you are arguing one side or discussing several, structure carries the reader. Open with an **introduction** that frames the issue and, for an argument, states your **thesis** — your overall position in a sentence. Then give each idea its own paragraph.\n\nA dependable paragraph shape is **PEEL**: make your *Point* in a topic sentence, give *Evidence* or an example, *Explain* how it supports your case, and *Link* to what comes next. In a discursive piece you deal fairly with both sides before your **conclusion**, which weighs everything up and gives your considered view. In an argumentative piece you still raise the opposing view — then answer it — because facing the counter-argument makes you look reasonable, not weak.",
            },
            {
              kind: "tip",
              title: "Discourse markers: signposts for the reader",
              body:
                "**Discourse markers** are the words and phrases that signal where your argument is going, like road signs for the reader. Some add to a point (*furthermore*, *in addition*, *moreover*); some introduce a contrast or the other side (*however*, *on the other hand*, *nevertheless*); some give examples (*for instance*, *for example*); and some signal the end (*in conclusion*, *to sum up*).\n\nUse them deliberately. If you write *however*, the reader braces for a change of direction, so make sure one actually follows. Well-placed markers make an essay feel organised and easy to follow — a quality every mark scheme rewards under 'structure' or 'organisation'.",
            },
            {
              kind: "realworld",
              title: "These formats still matter",
              body:
                "Directed writing is not an artificial exam game. A strong **cover letter** can win you a job or a work-experience place; a clear, calm **letter of complaint** is far more likely to get a refund than an angry rant; an **opinion article** or blog post can change how people vote or shop.\n\nThe underlying skill — choosing the right **register** and structure for a specific reader — travels everywhere. Someone who can switch smoothly from a formal email to a chatty caption, and back again, tends to be trusted with more, because they can be relied on to say the right thing to the right audience in the right way.",
            },
          ],
          questions: [
            {
              id: "en-exam-dw-q1",
              type: "mcq",
              prompt:
                "Which of these tasks is **discursive** rather than directed?",
              choices: [
                "Discuss the arguments for and against banning mobile phones in schools",
                "Write a letter to your head teacher requesting a later start time",
                "Write an article for the school magazine about sports day",
                "Write a formal email complaining about a faulty pair of headphones",
              ],
              answer: "Discuss the arguments for and against banning mobile phones in schools",
              hints: [
                "Directed tasks name a form and a reader; discursive tasks ask you to explore an issue.",
                "Three of these tell you exactly what document to produce and who will read it.",
                "Which task has no set format and instead asks you to weigh a question from more than one angle?",
              ],
              explanation:
                "**Discursive** writing explores an issue by weighing different views, which is exactly what 'discuss the arguments for and against...' asks for — there is no fixed layout, and the marks come from balance and organisation. The other three are **directed**: each names a specific form (letter, article, email) and a specific reader, so success depends on hitting that form's conventions.",
              skill: "Directed writing formats",
              difficulty: 1,
              misconception:
                "Assuming every writing task is directed because it tells you to 'write' something.",
            },
            {
              id: "en-exam-dw-q2",
              type: "mcq",
              prompt:
                "You are writing a formal letter to a company and begin with *Dear Sir or Madam* because you do not know the reader's name. Which sign-off is correct in British English?",
              choices: [
                "Yours faithfully",
                "Yours sincerely",
                "Lots of love",
                "Cheers",
              ],
              answer: "Yours faithfully",
              hints: [
                "British letters follow a fixed pairing between the greeting and the sign-off.",
                "One memory hook: you never place two capital letters together across the greeting and the sign-off.",
                "'Sir or Madam' names no one, so it does not take 'Sincerely' — what is left?",
              ],
              explanation:
                "In British English, an unnamed greeting (*Dear Sir or Madam*) is paired with **Yours faithfully**; a named greeting (*Dear Mrs Okafor*) takes *Yours sincerely*. The memory hook is that you never get two capital letters together, so 'Sir' does not pair with 'Sincerely'. *Lots of love* and *Cheers* are far too informal for a formal letter, so they misjudge the register.",
              skill: "Register & audience",
              difficulty: 1,
              misconception:
                "Pairing 'Dear Sir or Madam' with 'Yours sincerely' by mixing up the two conventions.",
            },
            {
              id: "en-exam-dw-q3",
              type: "mcq",
              prompt:
                "Which sentence has the right **register** for a formal letter of complaint?",
              choices: [
                "I am writing to express my dissatisfaction with a recent purchase.",
                "OK so basically your product is rubbish and I'm fuming.",
                "Hiya! Just wanted a quick word about my order lol.",
                "Sort this out ASAP or else, thanks.",
              ],
              answer: "I am writing to express my dissatisfaction with a recent purchase.",
              hints: [
                "Register is the level of formality — a complaint to a company should sound calm and professional.",
                "Look for slang, abbreviations and emotional outbursts, and rule those options out.",
                "Which single option avoids slang and keeps a measured, businesslike tone?",
              ],
              explanation:
                "A formal complaint needs a calm, professional **register**: *I am writing to express my dissatisfaction with a recent purchase* is polite, clear and businesslike. The others misjudge the audience — 'rubbish and I'm fuming', 'Hiya!... lol' and 'or else' use slang, abbreviations or threats that would weaken the complaint and make it easier to dismiss. Staying formal keeps you in control and more likely to get a result.",
              skill: "Register & audience",
              difficulty: 1,
              misconception:
                "Letting anger set the tone, so the register slides into slang and threats.",
            },
            {
              id: "en-exam-dw-q4",
              type: "text",
              prompt:
                "In a discursive essay, what is the name of the final paragraph, where the writer weighs up both sides and gives an overall judgement? Answer with one word.",
              answer: "conclusion",
              acceptable: ["Conclusion", "the conclusion"],
              hints: [
                "Think about the standard three-part shape: an opening, a middle, and a closing.",
                "This paragraph comes last and should not add brand-new arguments.",
                "It 'concludes' the essay by summing up and giving your final view — what is it called?",
              ],
              explanation:
                "The final paragraph is the **conclusion**. Its job is to draw the threads together — weighing the arguments already made and giving a measured overall view — rather than introducing fresh points. A discursive essay runs introduction, then balanced body paragraphs, then this conclusion, so the reader is led to a clear judgement at the end.",
              skill: "Structuring an argument",
              difficulty: 2,
              misconception:
                "Using the conclusion to introduce a brand-new argument instead of summing up.",
            },
            {
              id: "en-exam-dw-q5",
              type: "mcq",
              prompt:
                "You have just given several arguments in favour of longer school holidays and now want to introduce the opposing view. Which discourse marker signals this best?",
              choices: [
                "However,",
                "Furthermore,",
                "For example,",
                "Similarly,",
              ],
              answer: "However,",
              hints: [
                "You need a signpost that warns the reader you are about to change direction.",
                "Some markers *add* to a point; you want one that introduces a *contrast*.",
                "Which of these tells the reader 'here comes the other side'?",
              ],
              explanation:
                "**However** signals a change of direction, warning the reader that the opposing view is coming — exactly what you need when pivoting from one side to the other. *Furthermore* and *Similarly* add to or echo the previous point, and *For example* introduces evidence for it, so all three would mislead the reader by promising more of the same when you actually mean to contrast.",
              skill: "Structuring an argument",
              difficulty: 2,
              misconception:
                "Using an addition marker like 'furthermore' where a contrast marker is needed, blurring the argument's direction.",
            },
            {
              id: "en-exam-dw-q6",
              type: "numeric",
              prompt:
                "A task says: 'Discuss both the benefits and the drawbacks of homework before giving your own view.' Before your conclusion, how many sides of the issue must your essay cover? Give your answer as a number.",
              answer: "2",
              acceptable: ["two"],
              hints: [
                "The word 'discursive' comes from covering more than one viewpoint.",
                "Read the task: it names the benefits and the drawbacks — count them.",
                "'Both' is the key word here: it tells you the minimum number of sides.",
              ],
              explanation:
                "The task uses the word *both* and names the *benefits* and the *drawbacks*, so a proper discursive answer must cover **2** sides before the conclusion gives your own view. Covering only one side turns a discursive task into a one-sided argument and loses the marks for balance, which is precisely what a discursive question rewards.",
              skill: "Structuring an argument",
              difficulty: 2,
              misconception:
                "Answering a 'discuss both sides' task with only one side, ignoring the balance it demands.",
            },
            {
              id: "en-exam-dw-q7",
              type: "mcq",
              prompt:
                "A student is asked to write a lively **article** for a teen magazine but produces a piece that opens *Dear Editor* and closes *Yours faithfully*. What is the main problem?",
              choices: [
                "They have used letter conventions for a task that needs article conventions such as a headline",
                "They have written far too formally to ever be published",
                "They have forgotten to include their home address at the top",
                "They have used too many discourse markers",
              ],
              answer: "They have used letter conventions for a task that needs article conventions such as a headline",
              hints: [
                "Check whether the features used actually belong to the form the task asked for.",
                "'Dear Editor' and 'Yours faithfully' are the furniture of a *letter*, not an article.",
                "The task named one form but the student built another — which option names that mismatch?",
              ],
              explanation:
                "The task asked for an **article**, which needs article conventions — a catchy headline, perhaps a subheading and byline, and a lively voice aimed at readers. Opening with *Dear Editor* and closing *Yours faithfully* borrows **letter** conventions, so the student has answered in the wrong form and would lose format marks. A missing home address is irrelevant (articles do not need one), and the register is a secondary issue next to the wrong form.",
              skill: "Directed writing formats",
              difficulty: 3,
              misconception:
                "Mixing the conventions of one form (a letter) into another (an article) without noticing the mismatch.",
            },
            {
              id: "en-exam-dw-q8",
              type: "mcq",
              prompt:
                "A task says: 'Discuss both sides of whether homework should be scrapped, then give your view.' A student writes four paragraphs, all arguing that homework is harmful, ending with 'so it should be scrapped'. What is the biggest weakness?",
              choices: [
                "It is not balanced — it ignores the arguments in favour, which the task requires",
                "It uses too many paragraphs for the time available",
                "It is written in a clear, organised style",
                "It reaches a conclusion at the end",
              ],
              answer: "It is not balanced — it ignores the arguments in favour, which the task requires",
              hints: [
                "Compare what the task asked for with what the student actually delivered.",
                "The task contained the word 'both' — did the essay honour it?",
                "One whole side of the debate is missing. Which option names that gap?",
              ],
              explanation:
                "The task demanded *both sides*, but the student argues only that homework is harmful, so the response is **unbalanced** and drops the marks reserved for exploring the opposing view. Reaching a conclusion and writing clearly are strengths, not weaknesses, and four paragraphs is a sensible length — the single fatal flaw is answering a discursive question as if it were one-sided.",
              skill: "Structuring an argument",
              difficulty: 3,
              misconception:
                "Treating a 'discuss both sides' task as an invitation to argue only the side you personally prefer.",
            },
          ],
          vocabulary: [
            {
              term: "directed writing",
              definition:
                "Writing in a set form (letter, article, speech) for a specified audience and purpose.",
            },
            {
              term: "discursive writing",
              definition:
                "Writing that explores an issue by weighing more than one side before reaching a measured view.",
            },
            {
              term: "register",
              definition:
                "The level of formality and style chosen to suit a particular audience and purpose.",
            },
            {
              term: "discourse marker",
              definition:
                "A word or phrase (however, furthermore, in conclusion) that signals the direction of an argument.",
            },
            {
              term: "salutation",
              definition:
                "The greeting that opens a letter, such as 'Dear Sir or Madam' or 'Dear Mrs Okafor'.",
            },
            {
              term: "byline",
              definition:
                "The line naming the author of an article, usually placed near the headline.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g11-12) — CRITICAL ANALYSIS & ARGUMENT · CBSE / ISC / IB DP / A LEVEL · Grades 11–12
    // ------------------------------------------------------------------
    {
      id: "critical-analysis-argument",
      title: "Critical Analysis & Argument",
      description:
        "Senior literature and language: read a text closely for how it creates meaning, and build a persuasive, well-evidenced argument of your own.",
      color: "#f472b6",
      band: "g11-12",
      boards: ["cbse", "icse", "ib", "igcse"],
      lessons: [
        {
          id: "close-reading-literary-analysis",
          title: "Close Reading & Literary Analysis",
          minutes: 30,
          objectives: [
            "Analyse how diction, imagery and tone shape a text's meaning",
            "Distinguish analysis from mere summary",
            "Identify and name common literary and rhetorical devices",
            "Support a reading with precise textual evidence",
          ],
          sections: [
            {
              kind: "concept",
              title: "Analysis, Not Summary",
              body:
                "Senior English rewards **analysis** — explaining *how* and *why* a text works — not **summary**, which only retells *what* happens. A summary says 'the poem is about grief'; analysis says 'the poet's clipped, monosyllabic lines *enact* the numbness of grief, refusing the comfort of flowing rhythm.'\n\nThe move from summary to analysis is the single biggest jump in marks at this level. The test is simple: if a sentence could be written by someone who had only skimmed the plot, it is summary. If it explains a *choice the writer made* and its *effect on the reader*, it is analysis.\n\nAlways keep the writer visible in your sentences — 'the author uses…', 'this creates…' — so the focus stays on craft, not events.",
            },
            {
              kind: "concept",
              title: "Diction, Imagery and Tone",
              body:
                "Three lenses unlock most texts. **Diction** is word choice: is it formal or colloquial, harsh or gentle, concrete or abstract? A writer who calls a soldier's death a 'waste' rather than a 'sacrifice' reveals an attitude in one word.\n\n**Imagery** is language that appeals to the senses, often through comparison. **Tone** is the writer's attitude toward the subject — bitter, reverent, ironic, tender — built up from diction and imagery together.\n\nStrong analysis names the specific feature, quotes it briefly, and then explains its effect: *feature → evidence → effect*. That three-part habit turns a vague impression ('it feels sad') into a precise, markable point.",
            },
            {
              kind: "example",
              title: "Naming the Devices",
              body:
                "A shared vocabulary lets you analyse efficiently. Key devices include:\n\n• **Metaphor** — a direct comparison ('the classroom was a zoo'); **simile** — a comparison using *like* or *as* ('quiet as a grave').\n• **Personification** — giving human qualities to non-human things ('the wind screamed').\n• **Alliteration** — repeated initial sounds ('wild and windy'); **imagery** — sensory description.\n• **Irony** — a gap between what is said and what is meant, or expected and actual.\n\nNaming a device is only step one, though. 'This is a metaphor' earns little; 'this metaphor casting the classroom as a zoo suggests chaos beyond the teacher's control' earns the marks. The device is the *evidence*; the *effect* is the analysis.",
            },
            {
              kind: "tip",
              title: "The PEEL / PETAL Paragraph",
              body:
                "A reliable structure for analytical paragraphs is **PEEL**: **Point** (your claim), **Evidence** (a short quotation), **Explain** (how the evidence proves the point, naming devices and effects), **Link** (back to the question or on to the next idea). Some boards teach **PETAL**, adding **Technique** and **Analysis** explicitly.\n\nThe golden rule is to **embed quotations** — weave short quotes into your own sentence rather than dropping in whole lines. Compare 'The imagery of decay (\"rotting\", \"rust\") builds a sense of neglect' with a clumsy block quotation. Tight, embedded evidence keeps the analysis flowing and shows real control of the text.",
            },
            {
              kind: "realworld",
              title: "Why Close Reading Matters",
              body:
                "Close reading is not only for exams — it is a life skill in an age drowning in text. The same attention that unpacks a poem's diction lets you spot the loaded language of an **advertisement**, the framing of a **news headline**, or the rhetorical tricks of a **political speech**.\n\nLawyers read contracts for the effect of a single word; journalists analyse what a source *chose not* to say; anyone scrolling a feed benefits from asking *why is this written this way, and what response is it trying to produce in me?* Learning to read for craft and intention is really learning not to be manipulated — a defence as valuable outside the classroom as within it.",
            },
          ],
          vocabulary: [
            { term: "analysis", definition: "Explaining how and why a text creates meaning and effect, as opposed to summarising its content." },
            { term: "diction", definition: "A writer's choice of words and the connotations they carry." },
            { term: "tone", definition: "The writer's attitude toward the subject, conveyed through diction and imagery." },
            { term: "metaphor", definition: "A direct comparison stating one thing is another, without 'like' or 'as'." },
            { term: "PEEL", definition: "A paragraph structure: Point, Evidence, Explain, Link." },
            { term: "embedded quotation", definition: "A short quote woven smoothly into your own sentence rather than dropped in whole." },
          ],
          questions: [
            {
              id: "en-crit-ca-q1",
              type: "mcq",
              prompt: "Which sentence is ANALYSIS rather than summary?",
              choices: [
                "The poem describes a soldier dying in a war.",
                "The poet's bitter diction ('waste', 'nothing') exposes the futility of the war.",
                "The soldier is young and far from home.",
                "The poem has four stanzas and rhymes.",
              ],
              answer: "The poet's bitter diction ('waste', 'nothing') exposes the futility of the war.",
              hints: [
                "Analysis explains how and why, not just what happens.",
                "Look for a sentence that names a writer's choice and its effect.",
                "Summary just retells the content or lists features.",
              ],
              explanation:
                "The correct option names a **writer's choice** (bitter diction), quotes **evidence**, and explains the **effect** (exposing futility) — that is analysis. The others merely retell content or list features, which is summary.",
              skill: "Analysis vs summary",
              difficulty: 2,
              misconception: "Believing that spotting a feature (four stanzas, a rhyme) is analysis; you must also explain its effect.",
            },
            {
              id: "en-crit-ca-q2",
              type: "text",
              prompt:
                "Name the device in 'the wind screamed through the trees', where the wind is given a human action. (one word)",
              answer: "personification",
              acceptable: ["personification", "personify", "personifying"],
              hints: [
                "A non-human thing is given a human quality or action.",
                "Wind cannot literally scream — only people can.",
                "The term starts with 'person-'.",
              ],
              explanation:
                "Giving the human action of screaming to the wind is **personification** — attributing human qualities to something non-human, here making the storm feel violent and alive.",
              skill: "Literary devices",
              difficulty: 1,
              misconception: "Calling it a metaphor; personification is the more precise term when human traits are given to non-human things.",
            },
            {
              id: "en-crit-ca-q3",
              type: "mcq",
              prompt: "'Quiet as a grave' is an example of which device?",
              choices: ["Metaphor", "Simile", "Alliteration", "Personification"],
              answer: "Simile",
              hints: [
                "Look at the linking word 'as'.",
                "A comparison using 'like' or 'as' has a specific name.",
                "A metaphor would say something *is* another thing, with no 'as'.",
              ],
              explanation:
                "'Quiet **as** a grave' compares using 'as', so it is a **simile**. A metaphor would omit the 'like'/'as' and state the comparison directly.",
              skill: "Literary devices",
              difficulty: 1,
              misconception: "Confusing simile (uses like/as) with metaphor (a direct comparison without them).",
            },
            {
              id: "en-crit-ca-q4",
              type: "text",
              prompt:
                "The four-part analytical paragraph structure Point–Evidence–Explain–Link is known by which acronym? (one word)",
              answer: "PEEL",
              acceptable: ["PEEL", "peel"],
              hints: [
                "It spells a common word — the skin of an orange.",
                "P is for Point, E for Evidence…",
                "Four letters.",
              ],
              explanation:
                "**PEEL** — Point, Evidence, Explain, Link — is the standard structure for an analytical paragraph, keeping a claim tied to evidence and its effect.",
              skill: "Paragraph structure",
              difficulty: 1,
              misconception: "Mixing up the order or forgetting the 'Explain' step, which is where the actual analysis lives.",
            },
            {
              id: "en-crit-ca-q5",
              type: "mcq",
              prompt: "What is the main advantage of embedding a short quotation into your own sentence?",
              choices: [
                "It makes the essay longer",
                "It keeps the analysis flowing and shows control of the text",
                "It lets you avoid explaining the quotation",
                "It replaces the need for a point",
              ],
              answer: "It keeps the analysis flowing and shows control of the text",
              hints: [
                "Compare a smoothly woven quote with a dropped-in whole line.",
                "Embedding shows you can select the exact words that matter.",
                "It is about fluency and precision, not length.",
              ],
              explanation:
                "**Embedding** a short quote into your sentence keeps the writing fluent and demonstrates precise control — you have selected exactly the words that prove your point, rather than dropping in a whole line to be explained afterwards.",
              skill: "Using evidence",
              difficulty: 2,
              misconception: "Thinking longer block quotations are more impressive than tightly embedded evidence.",
            },
            {
              id: "en-crit-ca-q6",
              type: "text",
              prompt:
                "A writer's overall attitude toward the subject — bitter, tender, ironic — is called the ______. (one word)",
              answer: "tone",
              acceptable: ["tone", "the tone"],
              hints: [
                "It is built up from diction and imagery.",
                "In speech it would be your 'tone of voice'.",
                "One short word.",
              ],
              explanation:
                "**Tone** is the writer's attitude toward the subject, created through diction and imagery — recognising it (bitter, reverent, ironic) is central to interpreting a text.",
              skill: "Tone",
              difficulty: 2,
              misconception: "Confusing tone (the writer's attitude) with mood (the feeling created in the reader).",
            },
          ],
        },
        {
          id: "argumentative-essay",
          title: "The Argumentative Essay",
          minutes: 30,
          objectives: [
            "Write a clear, arguable thesis statement",
            "Structure an argument with topic sentences and evidence",
            "Address a counter-argument to strengthen your case",
            "Use rhetorical appeals (ethos, pathos, logos) responsibly",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Thesis: Your Whole Argument in One Sentence",
              body:
                "Every strong argumentative essay is built on a **thesis statement** — a single sentence stating the claim you will defend. A good thesis is **arguable** (a reasonable person could disagree), **specific**, and **focused** enough to prove in the space you have.\n\n'Pollution is bad' is not a thesis — nobody disagrees, and it is impossibly broad. 'Cities should ban private cars from centres because the health gains outweigh the inconvenience' *is* a thesis: it takes a contestable position and previews the reasoning.\n\nEverything else in the essay exists to support this one sentence. If a paragraph does not advance the thesis, it does not belong. Write the thesis first, and let it govern the whole piece.",
            },
            {
              kind: "concept",
              title: "Structure: Guiding the Reader",
              body:
                "A classic argument has a clear shape. The **introduction** hooks the reader, gives context and ends with the thesis. Each **body paragraph** opens with a **topic sentence** stating one reason, then supplies **evidence** (facts, examples, expert opinion) and **explains** how it supports the thesis. The **conclusion** does not merely repeat — it draws the threads together and answers 'so what?'.\n\n**Topic sentences** are the skeleton: a reader should be able to grasp your entire argument by reading only the first sentence of each paragraph. **Transitions** ('however', 'furthermore', 'as a result') act as signposts, showing how each idea relates to the last. Structure is not decoration — it is how you make an argument easy to follow and hard to resist.",
            },
            {
              kind: "example",
              title: "The Counter-Argument: Strength, Not Weakness",
              body:
                "Inexperienced writers hide opposing views; skilled ones **confront** them. Addressing a **counter-argument** — the strongest objection to your thesis — and then answering it (a **rebuttal**) makes your case *more* convincing, not less, because it shows you have considered the whole picture.\n\nThe move looks like: 'Critics argue that banning cars harms local shops. *However*, cities like Oslo saw footfall *rise* once streets became pedestrian-friendly.' You concede fairly, then rebut with evidence.\n\nIgnoring the obvious objection leaves a hole any reader will notice; naming and defeating it closes that hole and builds trust. A one-sided essay persuades no one who did not already agree.",
            },
            {
              kind: "tip",
              title: "Ethos, Pathos, Logos",
              body:
                "Aristotle named three ways to persuade, and good arguments blend all three. **Logos** appeals to logic — facts, statistics, reasoned steps. **Ethos** appeals to credibility — citing experts, writing fairly and accurately so the reader trusts you. **Pathos** appeals to emotion — a vivid example or a stake the reader cares about.\n\nBalance matters: an essay of pure logos can feel cold, while pure pathos feels manipulative and thin. Lead with **logos** for a strong backbone of evidence, build **ethos** by being fair and precise, and use **pathos** sparingly to make the stakes feel real. Persuasion that leans on emotion alone rarely survives a sceptical reader.",
            },
            {
              kind: "realworld",
              title: "Argument Beyond the Essay",
              body:
                "The argumentative essay is a rehearsal for adult life. A **job application** argues that you are the right candidate; a **university personal statement** argues your readiness; a **business proposal** argues that an idea is worth funding. Each needs a clear claim, ordered reasons, real evidence, and an answer to the obvious objection.\n\nCourtrooms run on thesis-and-rebuttal; scientific papers argue a claim from data; even a well-made social-media post marshals evidence for a point. Learning to argue in writing — fairly, logically, persuasively — is learning to be taken seriously wherever decisions are made. The skill outlasts every exam that tests it.",
            },
          ],
          vocabulary: [
            { term: "thesis statement", definition: "A single sentence stating the arguable claim an essay will defend." },
            { term: "topic sentence", definition: "The opening sentence of a paragraph stating its main point." },
            { term: "counter-argument", definition: "The strongest objection to your thesis, which you address to strengthen your case." },
            { term: "rebuttal", definition: "Your reasoned answer that defeats the counter-argument." },
            { term: "ethos, pathos, logos", definition: "Appeals to credibility, emotion and logic — the three classical means of persuasion." },
          ],
          questions: [
            {
              id: "en-crit-ae-q1",
              type: "mcq",
              prompt: "Which of these is the strongest thesis statement for an argumentative essay?",
              choices: [
                "Pollution is a bad thing.",
                "This essay is about cars in cities.",
                "Cities should ban private cars from their centres because the health benefits outweigh the inconvenience.",
                "There are many opinions about cars.",
              ],
              answer: "Cities should ban private cars from their centres because the health benefits outweigh the inconvenience.",
              hints: [
                "A thesis must be arguable — someone could reasonably disagree.",
                "It should be specific and preview the reasoning.",
                "Vague or purely factual statements are not theses.",
              ],
              explanation:
                "The correct option takes a **contestable position** and previews the reasoning ('because…'). 'Pollution is bad' is not arguable, and the others merely announce a topic without a claim.",
              skill: "Thesis writing",
              difficulty: 2,
              misconception: "Confusing a topic ('about cars in cities') with a thesis (an arguable claim about them).",
            },
            {
              id: "en-crit-ae-q2",
              type: "text",
              prompt:
                "The sentence that opens a body paragraph and states its main point is called the ______ sentence. (one word)",
              answer: "topic",
              acceptable: ["topic", "topic sentence"],
              hints: [
                "Reading just these should reveal your whole argument.",
                "It names the one idea the paragraph will develop.",
                "It shares its name with the subject of the paragraph.",
              ],
              explanation:
                "A **topic** sentence opens a body paragraph and states its single main point; together, the topic sentences form the skeleton of your argument.",
              skill: "Essay structure",
              difficulty: 1,
              misconception: "Confusing the topic sentence (one paragraph's point) with the thesis (the whole essay's claim).",
            },
            {
              id: "en-crit-ae-q3",
              type: "mcq",
              prompt: "Why should an argumentative essay include a counter-argument?",
              choices: [
                "To fill space and reach the word count",
                "To show you have considered opposing views, which makes your case more convincing",
                "To confuse the reader about your position",
                "Because it is required to change your mind at the end",
              ],
              answer: "To show you have considered opposing views, which makes your case more convincing",
              hints: [
                "Confronting the strongest objection builds trust.",
                "A one-sided essay leaves an obvious hole.",
                "You concede fairly, then rebut with evidence.",
              ],
              explanation:
                "Addressing and rebutting the **counter-argument** makes your case *stronger*: it shows you have weighed the whole picture and closes the hole a sceptical reader would otherwise spot.",
              skill: "Counter-argument",
              difficulty: 2,
              misconception: "Believing a counter-argument weakens your essay, when a well-rebutted one strengthens it.",
            },
            {
              id: "en-crit-ae-q4",
              type: "text",
              prompt:
                "In Aristotle's appeals, which one persuades through logic, facts and evidence? (one word)",
              answer: "logos",
              acceptable: ["logos", "logic"],
              hints: [
                "It shares a root with 'logic' and 'logical'.",
                "The other two are ethos (credibility) and pathos (emotion).",
                "It starts with 'log-'.",
              ],
              explanation:
                "**Logos** is the appeal to logic — facts, statistics and reasoned argument. Ethos appeals to credibility and pathos to emotion.",
              skill: "Rhetorical appeals",
              difficulty: 2,
              misconception: "Mixing up logos (logic) with pathos (emotion) or ethos (credibility).",
            },
            {
              id: "en-crit-ae-q5",
              type: "mcq",
              prompt: "Your reasoned answer that defeats an opposing view is called a:",
              choices: ["Thesis", "Rebuttal", "Transition", "Hook"],
              answer: "Rebuttal",
              hints: [
                "It follows the counter-argument.",
                "It is where you answer the objection with evidence.",
                "It 'rebuts' the opposing claim.",
              ],
              explanation:
                "A **rebuttal** is your reasoned reply that defeats the counter-argument, usually by conceding a little and then answering with stronger evidence.",
              skill: "Counter-argument",
              difficulty: 2,
              misconception: "Confusing the rebuttal (your answer) with the counter-argument (the objection itself).",
            },
            {
              id: "en-crit-ae-q6",
              type: "mcq",
              prompt:
                "An essay that relies only on emotional stories with no facts or logic most likely over-uses which appeal?",
              choices: ["Logos", "Ethos", "Pathos", "Thesis"],
              answer: "Pathos",
              hints: [
                "Emotional appeals have a specific name.",
                "Too much of it feels manipulative and thin.",
                "It is balanced by logos (logic) and ethos (credibility).",
              ],
              explanation:
                "Relying only on emotion means over-using **pathos**. A persuasive essay needs the backbone of **logos** (logic and evidence) and the trust of **ethos** (credibility), with pathos used sparingly.",
              skill: "Rhetorical appeals",
              difficulty: 3,
              misconception: "Assuming strong emotion alone is persuasive, when unbalanced pathos undermines credibility.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g1-2) — SOUNDS & SENTENCES · PRIMARY · Grades 1–2
    // ------------------------------------------------------------------
    {
      id: "sounds-and-sentences-primary",
      title: "Sounds & Sentences",
      description:
        "Begin reading and writing! Blend letter sounds into words, and build your very first sentences with capital letters and full stops.",
      color: "#38bdf8",
      band: "g1-2",
      lessons: [
        {
          id: "phonics-blending",
          title: "Sounds & Blending Words",
          minutes: 15,
          objectives: [
            "Hear the separate sounds in a short word",
            "Blend sounds together to read a word",
            "Know that some letters make one sound together",
            "Read simple three-sound words",
          ],
          sections: [
            {
              kind: "concept",
              title: "Letters Make Sounds",
              body:
                "Every letter has a **sound**. The letter **s** makes a *sss* sound, **a** makes an *aaa* sound, and **t** makes a *t* sound. When we know the sounds, we can read words.\n\nSounding out letters is called **phonics**. It is like a secret code: once you know the sounds, you can unlock almost any word.",
            },
            {
              kind: "concept",
              title: "Blending Sounds Together",
              body:
                "**Blending** means saying the sounds of a word one after another, then joining them into a whole word. For the word **cat**, we say *c – a – t*, then blend: **cat**!\n\nSay the sounds smoothly and let them run together. Blending turns three little sounds into one word you can read.",
            },
            {
              kind: "example",
              title: "Let's Read a Word",
              body:
                "Look at the word **dog**. Break it into sounds: *d – o – g*. Now blend them fast: **dog**!\n\nTry **sun**: *s – u – n*, blend to **sun**. Try **pin**: *p – i – n*, blend to **pin**. Every time, sound out each letter, then join them up.",
            },
            {
              kind: "tip",
              title: "Two Letters, One Sound",
              body:
                "Sometimes **two letters make one sound**. **sh** says *shhh* (as in **ship**), **ch** says *ch* (as in **chip**), and **th** says *th* (as in **that**).\n\nWhen you see these letter pairs, say them as **one** sound, not two. Spotting them helps you read trickier words.",
            },
            {
              kind: "realworld",
              title: "Reading Is Everywhere",
              body:
                "Once you can blend sounds, you can read signs, storybooks, cereal boxes and your friends' names! Reading opens up whole new worlds of stories and facts.\n\nThe more you practise sounding out words, the faster and easier reading becomes — soon you won't even have to think about it.",
            },
          ],
          vocabulary: [
            { term: "sound", definition: "The noise a letter or letters make, like sss for s." },
            { term: "phonics", definition: "Reading by sounding out the letters in a word." },
            { term: "blend", definition: "To join letter sounds together to say a whole word." },
            { term: "digraph", definition: "Two letters that make one sound, like sh, ch or th." },
          ],
          questions: [
            {
              id: "en-p12-ph-q1",
              type: "text",
              prompt: "Blend these sounds to read the word: c - a - t. What word is it?",
              answer: "cat",
              acceptable: ["cat"],
              hints: ["Say each sound: c… a… t.", "Now join them up quickly.", "It is a furry pet that says meow."],
              explanation: "The sounds *c – a – t* blend to make **cat**! Sounding out then joining is how we read.",
              skill: "Blending",
              difficulty: 1,
              misconception: "Saying the letter names instead of the sounds.",
            },
            {
              id: "en-p12-ph-q2",
              type: "text",
              prompt: "Blend these sounds to read the word: d - o - g.",
              answer: "dog",
              acceptable: ["dog"],
              hints: ["Say d… o… g.", "Join the sounds together.", "It is a pet that barks."],
              explanation: "The sounds *d – o – g* blend into **dog**. Well done sounding it out!",
              skill: "Blending",
              difficulty: 1,
              misconception: "Blending the sounds in the wrong order.",
            },
            {
              id: "en-p12-ph-q3",
              type: "numeric",
              prompt: "How many sounds are in the word 'sun'? (s - u - n)",
              answer: "3",
              hints: ["Say the word slowly.", "Count each sound: s… u… n.", "There are three."],
              explanation: "**sun** has **3** sounds: *s – u – n*. Counting sounds helps you spell and read.",
              skill: "Hearing sounds",
              difficulty: 2,
              misconception: "Counting letters they can see rather than sounds they can hear.",
            },
            {
              id: "en-p12-ph-q4",
              type: "text",
              prompt: "Which two letters make the 'shhh' sound at the start of 'ship'?",
              answer: "sh",
              acceptable: ["sh", "s h", "s-h"],
              hints: ["It is a pair of letters.", "They make ONE sound together.", "s and…?"],
              explanation: "**sh** makes the *shhh* sound, as in **ship**. Two letters, one sound — that's a digraph.",
              skill: "Digraphs",
              difficulty: 2,
              misconception: "Saying s and h as two separate sounds instead of one.",
            },
            {
              id: "en-p12-ph-q5",
              type: "text",
              prompt: "Blend these sounds to read the word: p - i - n.",
              answer: "pin",
              acceptable: ["pin"],
              hints: ["Say p… i… n.", "Join them up.", "It is a tiny sharp thing."],
              explanation: "The sounds *p – i – n* blend into **pin**. Great blending!",
              skill: "Blending",
              difficulty: 1,
              misconception: "Confusing the middle vowel sound, reading 'pan' or 'pen'.",
            },
            {
              id: "en-p12-ph-q6",
              type: "text",
              prompt: "Blend these sounds to read the word: sh - o - p. (remember sh is one sound!)",
              answer: "shop",
              acceptable: ["shop"],
              hints: ["Say the sh sound first.", "sh… o… p.", "It is where you buy things."],
              explanation: "*sh – o – p* blends into **shop**. Remember **sh** is one sound made by two letters!",
              skill: "Blending with digraphs",
              difficulty: 3,
              misconception: "Sounding s and h separately, making the word too long.",
            },
          ],
        },
        {
          id: "building-sentences",
          title: "Building Sentences",
          minutes: 15,
          objectives: [
            "Know a sentence starts with a capital letter",
            "Know a sentence ends with a full stop",
            "Understand a sentence tells a whole idea",
            "Put words in the right order to make sense",
          ],
          sections: [
            {
              kind: "concept",
              title: "What Is a Sentence?",
              body:
                "A **sentence** is a group of words that tells a **whole idea**. 'The dog ran' is a sentence — it tells us who (the dog) and what they did (ran).\n\nJust one word, like 'dog', is not a sentence, because it does not tell a whole idea on its own. A sentence needs to make complete sense.",
            },
            {
              kind: "concept",
              title: "Capital Letters and Full Stops",
              body:
                "Every sentence begins with a **capital letter** — a big letter at the very start. And it ends with a **full stop** — a small dot that tells the reader to stop.\n\nSo we write: **T**he cat sat**.** The capital **T** shows where the sentence starts, and the full stop shows where it ends. Names of people and places get capital letters too, like **Sam** or **India**.",
            },
            {
              kind: "example",
              title: "Fixing a Sentence",
              body:
                "Look at this: *the sun is hot* — it is missing two things! It needs a **capital letter** at the start and a **full stop** at the end.\n\nFixed, it reads: **The sun is hot.** Now it starts with a capital **T** and ends with a full stop. Much better!",
            },
            {
              kind: "tip",
              title: "Word Order Matters",
              body:
                "The **order** of words helps a sentence make sense. 'The cat sat on the mat' makes sense. But 'Mat the on sat cat the' is just a jumble!\n\nUsually we say **who** first, then **what they do**: *The bird (who) flew (what)*. Getting the order right makes your writing clear and easy to read.",
            },
            {
              kind: "realworld",
              title: "Writing to Share",
              body:
                "Sentences let you share your ideas with others. You can write a note to a friend, label a picture, or tell a story — all using sentences.\n\nWhen you write clearly, with capital letters and full stops, everyone can understand exactly what you mean. That is the magic of writing!",
            },
          ],
          vocabulary: [
            { term: "sentence", definition: "A group of words that tells a whole idea." },
            { term: "capital letter", definition: "A big letter used at the start of a sentence or a name." },
            { term: "full stop", definition: "The dot that shows a sentence has ended." },
            { term: "word order", definition: "The order words go in so a sentence makes sense." },
          ],
          questions: [
            {
              id: "en-p12-sen-q1",
              type: "text",
              prompt: "What punctuation mark goes at the END of a sentence like 'The dog ran'? (name it)",
              answer: "full stop",
              acceptable: ["full stop", "full-stop", "period", "a full stop", "."],
              hints: ["It is a tiny dot.", "It tells the reader to stop.", "It goes at the very end."],
              explanation: "A **full stop** goes at the end of a sentence. It is the little dot that tells the reader to stop.",
              skill: "Punctuation",
              difficulty: 1,
              misconception: "Putting a question mark or nothing at the end of a normal telling sentence.",
            },
            {
              id: "en-p12-sen-q2",
              type: "mcq",
              prompt: "Which sentence is written correctly?",
              choices: ["the cat sat.", "The cat sat.", "The cat sat", "the cat sat"],
              answer: "The cat sat.",
              hints: ["It needs a capital letter at the start.", "It needs a full stop at the end.", "Look for BOTH a big first letter and a dot."],
              explanation: "**The cat sat.** is correct — it starts with a capital **T** and ends with a full stop. The others are missing one or both.",
              skill: "Sentence rules",
              difficulty: 2,
              misconception: "Fixing only the capital or only the full stop, not both.",
            },
            {
              id: "en-p12-sen-q3",
              type: "text",
              prompt: "Which letter should be a capital in this sentence: 'the sun is hot.'? Type the word that should start with a capital.",
              answer: "the",
              acceptable: ["the", "The", "T"],
              hints: ["The first word of a sentence starts with a capital.", "Which word comes first?", "It is the word 'the'."],
              explanation: "The first word, **the**, should start with a capital **T**: 'The sun is hot.' Sentences always begin with a capital letter.",
              skill: "Capital letters",
              difficulty: 2,
              misconception: "Capitalising a middle word like 'sun' instead of the first word.",
            },
            {
              id: "en-p12-sen-q4",
              type: "mcq",
              prompt: "Which group of words is a complete sentence?",
              choices: ["Big red", "The ball is red.", "Running fast", "Under the"],
              answer: "The ball is red.",
              hints: ["A sentence tells a whole idea.", "It should make complete sense on its own.", "Which one tells you who and what?"],
              explanation: "**The ball is red.** is a full sentence — it tells a whole idea. The others are just bits of words that don't make complete sense alone.",
              skill: "Complete sentences",
              difficulty: 2,
              misconception: "Thinking any group of words is a sentence, even without a whole idea.",
            },
            {
              id: "en-p12-sen-q5",
              type: "text",
              prompt: "Put these words in order to make sense: 'sat / dog / the'. Write the sentence (don't forget it means: the dog sat).",
              answer: "the dog sat",
              acceptable: ["the dog sat", "the dog sat.", "The dog sat", "The dog sat."],
              hints: ["Start with 'the'.", "Then who: 'dog'.", "Then what they did: 'sat'."],
              explanation: "In the right order it reads **the dog sat** (The dog sat.). We say who first, then what they did.",
              skill: "Word order",
              difficulty: 3,
              misconception: "Leaving the words jumbled so the idea doesn't make sense.",
            },
            {
              id: "en-p12-sen-q6",
              type: "text",
              prompt: "Names of people always start with a capital letter. Write this name correctly: 'sam'.",
              answer: "Sam",
              acceptable: ["Sam"],
              hints: ["Names get a capital letter.", "The first letter should be big.", "s becomes S."],
              explanation: "**Sam** starts with a capital **S** because it is a person's name. Names and places always get capital letters.",
              skill: "Capital letters for names",
              difficulty: 2,
              misconception: "Writing names all in small letters.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g3-5) — READING & WRITING · PRIMARY · Grades 3–5
    // ------------------------------------------------------------------
    {
      id: "reading-writing-primary",
      title: "Reading & Writing",
      description:
        "Become a stronger reader and writer! Understand what you read and find the main idea, then plan and write a clear paragraph.",
      color: "#0ea5e9",
      band: "g3-5",
      lessons: [
        {
          id: "reading-comprehension",
          title: "Understanding What You Read",
          minutes: 20,
          objectives: [
            "Find the main idea of a short text",
            "Pick out important details",
            "Work out the meaning of a new word from the sentence",
            "Answer questions using the text",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Main Idea",
              body:
                "The **main idea** is what a piece of writing is *mostly about* — the big point the writer wants you to understand. If a paragraph tells you about a dog's fur, its bark and its favourite games, the main idea is 'what this dog is like'.\n\nTo find it, ask yourself: *What is this mostly about?* The main idea is usually bigger than any single detail — it is the umbrella that all the details sit under.",
            },
            {
              kind: "concept",
              title: "Details Support the Idea",
              body:
                "**Details** are the smaller facts that tell you *more* about the main idea. If the main idea is 'penguins are built for cold', the details might be 'thick feathers', 'a layer of fat', and 'they huddle together'.\n\nGood readers notice details because they are often the answers to questions. When someone asks 'How do penguins keep warm?', the details give you the answer.",
            },
            {
              kind: "example",
              title: "Guessing a Word from the Sentence",
              body:
                "Sometimes you meet a word you don't know. You can often work out its meaning from the **other words around it** — this is using **context**.\n\nRead: 'The *arid* desert had no water for miles, and the ground was dry and cracked.' Even if 'arid' is new, the clues 'no water' and 'dry' tell you **arid means very dry**. The sentence gives you hints — use them!",
            },
            {
              kind: "tip",
              title: "Find the Proof in the Text",
              body:
                "When you answer a question about something you've read, **go back and find the proof** in the text. Don't just guess from memory.\n\nIf the question is 'What did Maya find in the box?', scan the text for the word 'box' and read that part again. Pointing to the exact words where you found your answer is what good readers do — it is called using **evidence**.",
            },
            {
              kind: "realworld",
              title: "Reading to Learn",
              body:
                "Understanding what you read helps you in **every** subject — science facts, story books, game instructions, even messages from friends.\n\nThe better you get at finding the main idea and the important details, the more you learn from everything you read. Reading well is like having a superpower for learning.",
            },
          ],
          vocabulary: [
            { term: "main idea", definition: "What a piece of writing is mostly about." },
            { term: "detail", definition: "A smaller fact that tells you more about the main idea." },
            { term: "context", definition: "The words around a new word that help you work out its meaning." },
            { term: "evidence", definition: "The exact words in a text that prove your answer." },
          ],
          questions: [
            {
              id: "en-p35-rc-q1",
              type: "mcq",
              prompt: "A paragraph tells you about a lion's mane, its roar, and how it hunts. What is the MAIN idea?",
              choices: ["How loud a roar is", "What a lion is like", "Lions have manes only", "How to hunt"],
              answer: "What a lion is like",
              hints: ["The main idea is the big point, not one detail.", "What do ALL the sentences have in common?", "They all describe the lion."],
              explanation: "All the details (mane, roar, hunting) describe the lion, so the **main idea is 'what a lion is like'**. Each single fact is just a detail under that big idea.",
              skill: "Main idea",
              difficulty: 2,
              misconception: "Picking one small detail as the main idea instead of the big point.",
            },
            {
              id: "en-p35-rc-q2",
              type: "text",
              prompt: "Read: 'The arid desert had no water for miles and the ground was dry and cracked.' What does 'arid' most likely mean? (one word)",
              answer: "dry",
              acceptable: ["dry", "very dry", "dryness", "waterless"],
              hints: ["Look at the clue words around it.", "'no water' and 'dry and cracked' are hints.", "It describes the desert."],
              explanation: "The clues 'no water' and 'dry and cracked' show that **arid means dry** (very dry). Using the words around a new word is called context.",
              skill: "Context clues",
              difficulty: 3,
              misconception: "Guessing a meaning without using the clue words in the sentence.",
            },
            {
              id: "en-p35-rc-q3",
              type: "mcq",
              prompt: "You read: 'Penguins have thick feathers and a layer of fat to stay warm.' How do penguins keep warm?",
              choices: ["They run fast", "Thick feathers and fat", "They live in cities", "They eat ice"],
              answer: "Thick feathers and fat",
              hints: ["Find the proof in the sentence.", "What two things does it name?", "Look for 'feathers' and 'fat'."],
              explanation: "The text says penguins have **thick feathers and a layer of fat** to stay warm — that is the evidence right there in the sentence.",
              skill: "Finding details",
              difficulty: 1,
              misconception: "Answering from imagination instead of the words in the text.",
            },
            {
              id: "en-p35-rc-q4",
              type: "text",
              prompt: "When you answer a reading question, what should you go back to the text to find? (a word meaning 'proof')",
              answer: "evidence",
              acceptable: ["evidence", "proof", "the evidence"],
              hints: ["It means proof from the text.", "It shows where you found your answer.", "It starts with 'e'."],
              explanation: "Good readers find **evidence** — the exact words in the text that prove the answer — instead of just guessing from memory.",
              skill: "Using evidence",
              difficulty: 2,
              misconception: "Relying on memory or opinion instead of checking the text.",
            },
            {
              id: "en-p35-rc-q5",
              type: "mcq",
              prompt: "Which of these is a DETAIL, not a main idea?",
              choices: ["The story is about a brave girl", "The girl wore a red cloak", "The whole tale of the girl", "What the girl is like"],
              answer: "The girl wore a red cloak",
              hints: ["A detail is one small fact.", "The main idea is bigger and covers everything.", "Which one is just a tiny fact?"],
              explanation: "**'The girl wore a red cloak'** is a small detail. The others are big-picture main ideas that many details would sit under.",
              skill: "Idea vs detail",
              difficulty: 2,
              misconception: "Confusing a single detail with the overall main idea.",
            },
          ],
        },
        {
          id: "writing-a-paragraph",
          title: "Writing a Paragraph",
          minutes: 20,
          objectives: [
            "Start a paragraph with a topic sentence",
            "Add sentences that give details",
            "Use joining words like and, but and because",
            "Finish with a closing sentence",
          ],
          sections: [
            {
              kind: "concept",
              title: "What Is a Paragraph?",
              body:
                "A **paragraph** is a group of sentences that are all about **one topic**. It works together like a little team, each sentence adding something about the same idea.\n\nA paragraph usually starts on a new line. All its sentences stick to one subject — if you start writing about something new, it is time for a new paragraph.",
            },
            {
              kind: "concept",
              title: "The Topic Sentence",
              body:
                "The first sentence is often the **topic sentence** — it tells the reader what the paragraph will be about. For a paragraph about your pet, a topic sentence might be: **'My dog Rex is the best pet ever.'**\n\nEverything after it should give more about that idea. The topic sentence is like a title for the paragraph — it sets up what is coming.",
            },
            {
              kind: "example",
              title: "Adding Detail Sentences",
              body:
                "After the topic sentence, add **detail sentences** that tell more. For 'My dog Rex is the best pet ever', you might add: 'He runs to meet me at the door. He loves playing fetch in the park. He even sleeps by my bed.'\n\nEach sentence adds a new reason or fact about Rex. Together they make the paragraph full and interesting.",
            },
            {
              kind: "tip",
              title: "Joining Words and a Closing",
              body:
                "**Joining words** (also called connectives) link ideas smoothly: **and** adds more, **but** shows a difference, and **because** gives a reason. 'Rex is playful **and** kind, **but** he barks a lot **because** he loves attention.'\n\nFinish with a **closing sentence** that rounds it off, like 'That is why I love Rex so much.' A good closing gently ends the paragraph instead of stopping suddenly.",
            },
            {
              kind: "realworld",
              title: "Writing Paragraphs for Real",
              body:
                "You will write paragraphs for stories, for facts about a topic in science or history, and for letters and emails.\n\nWhen your writing is organised into clear paragraphs — one idea each, with a topic sentence and details — readers can follow your thinking easily. That skill grows with you all the way to big essays later on.",
            },
          ],
          vocabulary: [
            { term: "paragraph", definition: "A group of sentences all about one topic." },
            { term: "topic sentence", definition: "The sentence that tells what a paragraph is about, often the first one." },
            { term: "joining word", definition: "A word like and, but or because that links ideas." },
            { term: "closing sentence", definition: "The last sentence that rounds off a paragraph." },
          ],
          questions: [
            {
              id: "en-p35-wr-q1",
              type: "mcq",
              prompt: "What is the job of a topic sentence?",
              choices: [
                "To end the paragraph",
                "To tell the reader what the paragraph is about",
                "To add a funny joke",
                "To list spellings",
              ],
              answer: "To tell the reader what the paragraph is about",
              hints: ["It usually comes first.", "It is like a title for the paragraph.", "It sets up the main idea."],
              explanation: "A **topic sentence** tells the reader what the paragraph is about, setting up everything that follows. It usually comes first.",
              skill: "Topic sentence",
              difficulty: 1,
              misconception: "Thinking the topic sentence is the ending, not the opener.",
            },
            {
              id: "en-p35-wr-q2",
              type: "mcq",
              prompt: "Which joining word shows a REASON?",
              choices: ["and", "but", "because", "the"],
              answer: "because",
              hints: ["It answers 'why?'.", "'I was happy ___ it was sunny.'", "It gives the reason for something."],
              explanation: "**because** gives a reason — 'I was happy *because* it was sunny.' ('and' adds more, 'but' shows a difference.)",
              skill: "Joining words",
              difficulty: 2,
              misconception: "Mixing up 'because' (reason) with 'but' (difference).",
            },
            {
              id: "en-p35-wr-q3",
              type: "mcq",
              prompt: "A paragraph should be about how many main topics?",
              choices: ["One", "Three", "As many as possible", "None"],
              answer: "One",
              hints: ["All the sentences work as a team.", "They stick to the same subject.", "A new topic means a new paragraph."],
              explanation: "A paragraph should be about **one** topic. When you move to a new idea, you start a new paragraph.",
              skill: "Paragraph focus",
              difficulty: 1,
              misconception: "Cramming several different topics into one paragraph.",
            },
            {
              id: "en-p35-wr-q4",
              type: "text",
              prompt: "What do we call the last sentence that rounds off a paragraph? (two words: c_____ sentence)",
              answer: "closing sentence",
              acceptable: ["closing sentence", "closing", "a closing sentence", "closing-sentence"],
              hints: ["It comes at the end.", "It closes the paragraph gently.", "It starts with 'closing'."],
              explanation: "The **closing sentence** rounds off the paragraph at the end, so it doesn't stop suddenly.",
              skill: "Paragraph structure",
              difficulty: 2,
              misconception: "Confusing the closing sentence with the topic sentence.",
            },
            {
              id: "en-p35-wr-q5",
              type: "mcq",
              prompt: "Which sentence would make the best TOPIC sentence for a paragraph about your school?",
              choices: [
                "It has a red door.",
                "My school is a happy and busy place.",
                "We had lunch.",
                "Because of the bell.",
              ],
              answer: "My school is a happy and busy place.",
              hints: ["A topic sentence gives the big idea.", "Which one could the whole paragraph be about?", "The others are small details or unfinished."],
              explanation: "**'My school is a happy and busy place.'** is a strong topic sentence — it gives a big idea the rest of the paragraph can explain. The others are small details or incomplete.",
              skill: "Writing topic sentences",
              difficulty: 3,
              misconception: "Choosing a tiny detail as the topic sentence instead of the big idea.",
            },
          ],
        },
      ],
    },
  ],
};
