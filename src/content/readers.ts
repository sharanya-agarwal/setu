import type { GradeBand } from "@/lib/types";
import type { SceneId } from "@/content/reader-art";

/**
 * Short, original levelled readers for younger learners — simple stories and gentle
 * non-fiction they can read (or have read aloud by Setu Didi). All text is original
 * to Setu, so it's free to use and share.
 */

/** Reading levels run 1 (first words) to 6 (a chapter at a time). */
export type ReadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export const LEVEL_META: Record<ReadingLevel, { name: string; note: string }> = {
  1: { name: "Level 1", note: "First words — very short sentences" },
  2: { name: "Level 2", note: "Short sentences, familiar words" },
  3: { name: "Level 3", note: "Longer sentences, a real plot" },
  4: { name: "Level 4", note: "Paragraphs, and words worth looking up" },
  5: { name: "Level 5", note: "Chapters, and more than one idea at a time" },
  6: { name: "Level 6", note: "Full chapters — ideas that argue with each other" },
};

export interface Reader {
  id: string;
  title: string;
  emoji: string;
  /** Reading level, 1-6. The cover label comes from LEVEL_META. */
  level: ReadingLevel;
  band: GradeBand;
  kind: "Story" | "Non-fiction";
  minutes: number;
  blurb: string;
  /** Cover colours — spine and cloth. Every book on the shelf looks like a book. */
  cover: { cloth: string; spine: string; ink: string };
  /** One short page at a time — a few sentences each. */
  pages: string[];
  /**
   * Illustration per page, parallel to `pages`. null means that page reads better
   * without one. Levels 1-2 only: pictures carry meaning while a child is still
   * decoding words, and are withdrawn as the text takes the weight.
   */
  art?: (SceneId | null)[];
}

export const READERS: Reader[] = [
  {
    id: "dot-the-cloud",
    title: "Dot the Little Cloud",
    emoji: "☁️",
    level: 1,
    band: "g1-2",
    kind: "Story",
    minutes: 4,
    blurb: "A tiny cloud is scared to rain — until she sees why the fields need her.",
    cover: { cloth: "#2b4b7a", spine: "#1d3557", ink: "#dbeafe" },
    art: ["cloud-shy", "cloud-rain", "cloud-shy", "field-green", "cloud-rain", "field-green"],
    pages: [
      "Dot was a little cloud. She was small and white and soft. She floated high in the blue sky.",
      "All the big clouds could rain. Rain went pitter-patter on the roofs. But Dot had never made rain before.",
      "\"What if I do it wrong?\" said Dot. She felt shy. She hid behind a big grey cloud.",
      "Down below, the fields were dry. The little plants were thirsty. \"We need water,\" they said softly.",
      "Dot took a deep breath. She squeezed tight. Pitter... patter... pitter-patter! Rain fell down.",
      "The plants drank and grew green. \"Thank you, Dot!\" they cheered. Dot smiled. Now she knew — her rain was just right.",
    ],
  },
  {
    id: "the-ant-who-shared",
    title: "The Ant Who Shared",
    emoji: "🐜",
    level: 1,
    band: "g1-2",
    kind: "Story",
    minutes: 4,
    blurb: "Anu the ant finds one big crumb. Should she keep it all?",
    cover: { cloth: "#7a4a24", spine: "#5a3418", ink: "#ffedd5" },
    art: ["ant-crumb", "ant-crumb", "ants-share", "ants-share", "ants-share", "ants-share"],
    pages: [
      "Anu was a small red ant. One day she found a big crumb of cake. It was bigger than her head!",
      "\"Yum!\" said Anu. \"This is all mine.\" She pushed and pulled, but the crumb was too heavy.",
      "Her friends walked by. They were hungry too. Anu thought for a moment.",
      "\"Will you help me?\" she asked. \"Then we can all share.\" Her friends smiled and came to help.",
      "Together they carried the crumb home. Push, push, push! It moved easily now.",
      "That night, every ant had cake. Sharing made the crumb taste even better.",
    ],
  },
  {
    id: "how-seeds-grow",
    title: "How Seeds Grow",
    emoji: "🌱",
    level: 2,
    band: "g1-2",
    kind: "Non-fiction",
    minutes: 5,
    blurb: "From a tiny seed to a tall plant — find out what a seed needs.",
    cover: { cloth: "#2f6b46", spine: "#1f4a30", ink: "#dcfce7" },
    art: ["seed-under", "seed-under", "sprout-sun", "sprout-sun", "tree-full", "field-green"],
    pages: [
      "A seed is very small. But inside every seed is a baby plant, waiting to grow.",
      "A seed needs three things to grow: water, warmth, and soil. Sunlight helps too.",
      "First, the seed drinks water and swells up. A tiny root pushes down into the soil.",
      "Next, a little green shoot pushes up. It reaches for the sunlight above the ground.",
      "Leaves open wide to catch the sun. The plant uses sunlight to make its own food.",
      "Slowly, the plant grows tall. One day it may make flowers — and new seeds of its own!",
    ],
  },
  {
    id: "riya-and-the-lost-kite",
    title: "Riya and the Lost Kite",
    emoji: "🪁",
    level: 2,
    band: "g3-5",
    kind: "Story",
    minutes: 5,
    blurb: "Riya's kite flies away. Can she and her brother get it back?",
    cover: { cloth: "#8a3d5f", spine: "#642a45", ink: "#fce7f3" },
    art: ["kite-sky", "kite-sky", "field-green", "tree-full", "kite-sky", "kite-sky"],
    pages: [
      "It was a windy day. Riya ran across the field with her bright orange kite. Up, up it went!",
      "The kite danced in the sky. Riya laughed. Then — snap! The string broke, and the kite flew away.",
      "\"Oh no!\" cried Riya. The kite drifted over the trees and landed on a tall branch.",
      "Her little brother, Arjun, had an idea. \"Let's use the long stick from the garden,\" he said.",
      "They held the stick together and stretched as high as they could. Wobble... wobble... got it!",
      "The kite came free and floated down. \"We did it — as a team,\" said Riya. And they flew it all afternoon.",
    ],
  },
  {
    id: "animals-at-night",
    title: "Animals at Night",
    emoji: "🦉",
    level: 2,
    band: "g3-5",
    kind: "Non-fiction",
    minutes: 5,
    blurb: "While we sleep, many animals wake up. Meet the creatures of the night.",
    cover: { cloth: "#3a3566", spine: "#272248", ink: "#e9e5ff" },
    art: ["night-stars", "night-owl", "night-owl", "night-stars", "night-stars", "night-stars"],
    pages: [
      "When the sun goes down, the world does not go quiet. Many animals are just waking up!",
      "Animals that are awake at night are called nocturnal animals. They rest in the day and hunt at night.",
      "The owl has huge eyes to see in the dark. Its soft feathers help it fly without a sound.",
      "Bats use sound to find their way. They make tiny squeaks and listen for the echo that bounces back.",
      "Many insects come out at night too. Fireflies blink their little lights to talk to each other.",
      "So next time you sleep, remember — outside, a whole night world is wide awake.",
    ],
  },
  {
    id: "the-shoe-that-ran-away",
    title: "The Shoe That Ran Away",
    emoji: "\u{1F45F}",
    level: 1,
    band: "g1-2",
    kind: "Story",
    minutes: 4,
    blurb: "One shoe is missing. Sam looks everywhere — and finds a surprise.",
    cover: { cloth: "#1f6b5b", spine: "#134339", ink: "#d1fae5" },
    art: ["shoe-lost", "shoe-lost", "shoe-lost", "cat-asleep", "cat-asleep", "cat-asleep"],
    pages: [
      "Sam had two shoes. One red shoe. One red shoe. Now he had one.",
      "\"Where is my shoe?\" said Sam. He looked under the bed. Just socks.",
      "He looked in the box. Just blocks. He looked behind the door. Just the cat.",
      "The cat had something red. The cat had something red and soft.",
      "It was the shoe! The cat was sleeping in it. The cat liked it very much.",
      "Sam got the shoe. He gave the cat a soft blue sock. Now they were both happy.",
    ],
  },
  {
    id: "one-more-star",
    title: "One More Star",
    emoji: "\u{2B50}",
    level: 1,
    band: "g1-2",
    kind: "Story",
    minutes: 3,
    blurb: "Nia counts the stars from her window. She keeps finding one more.",
    cover: { cloth: "#2c3670", spine: "#1c2450", ink: "#dbeafe" },
    art: ["window-child", "night-stars", "night-stars", "night-stars", "night-stars", "window-child"],
    pages: [
      "It was dark. Nia sat by the window. She looked up at the sky.",
      "\"One star,\" said Nia. It was small and bright.",
      "She waited. \"Two stars.\" The sky got darker. The stars got brighter.",
      "\"Three. Four. Five!\" Nia could not count fast enough.",
      "Soon there were too many to count. The whole sky was full of light.",
      "\"Good night, stars,\" said Nia. And she went to bed.",
    ],
  },
  {
    id: "what-lives-in-a-tree",
    title: "What Lives in a Tree",
    emoji: "\u{1F333}",
    level: 2,
    band: "g1-2",
    kind: "Non-fiction",
    minutes: 5,
    blurb: "One tree is a home for more animals than you would think.",
    cover: { cloth: "#3f6b23", spine: "#2a4716", ink: "#ecfccb" },
    art: ["tree-full", "tree-animals", "tree-animals", "tree-animals", "tree-animals", "tree-full", "tree-full"],
    pages: [
      "A tree looks quiet. But a tree is a busy place. Many animals live there.",
      "High in the branches, birds build nests. They use twigs, grass and soft feathers.",
      "In a hole in the trunk, a squirrel keeps its nuts. It hides them for the cold days.",
      "Under the bark, tiny insects walk about. Some of them are smaller than a grain of rice.",
      "Down in the roots, worms move through the soil. They make little tunnels for air and water.",
      "So one tree is a nest, a cupboard, a road and a house — all at the same time.",
      "Next time you pass a tree, stop and look closely. Someone is probably home.",
    ],
  },
  {
    id: "the-day-it-rained-inside",
    title: "The Day It Rained Inside",
    emoji: "\u{2602}",
    level: 2,
    band: "g1-2",
    kind: "Story",
    minutes: 5,
    blurb: "Arun opens the tap and forgets. The kitchen becomes a lake.",
    cover: { cloth: "#256575", spine: "#17414c", ink: "#cffafe" },
    art: ["tap-drip", "tap-drip", "tap-drip", "puddle-mop", "puddle-mop", "puddle-mop", "puddle-mop"],
    pages: [
      "Arun wanted a drink. He turned the tap on. Then his friend called him outside.",
      "He forgot the tap. He forgot it for a long, long time.",
      "Drip. Drip. Splash. The water filled the cup. Then it filled the sink.",
      "Then it went over the edge. Splish! It made a puddle on the floor.",
      "When Arun came back, the kitchen had a little lake in it. His socks got very wet.",
      "He turned the tap off fast. Then he got the mop, and he pushed the water out of the door.",
      "\"Water does not wait,\" said his mum. Arun never forgot a tap again.",
    ],
  },
  {
    id: "the-bridge-at-kalyanpur",
    title: "The Bridge at Kalyanpur",
    emoji: "\u{1F309}",
    level: 3,
    band: "g3-5",
    kind: "Story",
    minutes: 7,
    blurb: "The old rope bridge is closed. Meera decides that is a problem worth solving.",
    cover: { cloth: "#1f5f6b", spine: "#144149", ink: "#cffafe" },
    pages: [
      "The rope bridge over the Kalyanpur stream had a red sign on it: DO NOT CROSS. Meera read it twice, as if it might change.",
      "Without the bridge, school was an hour away instead of ten minutes. Every child in the village now walked the long road, past the brick kiln, in the sun.",
      "\"Someone will fix it,\" said her brother. Meera thought about that word. Someone. It was a comfortable word. It meant nobody in particular.",
      "So she measured. She counted twenty-two paces across the stream, and she wrote the number in the back of her maths book, where the empty pages were.",
      "She counted the children who crossed: thirty-one. She counted the days the bridge had been shut: forty-six. Numbers, she was learning, are a kind of argument.",
      "At the village meeting she was too short to be seen, so she stood on a chair. The room went quiet in the way rooms do when something unexpected happens.",
      "\"Thirty-one children,\" she said. \"Forty-six days. That is one thousand, four hundred and twenty-six extra hours of walking.\" She had checked the sum four times.",
      "The bridge took eleven days to repair. Meera crossed it first, and she counted her paces going over. Twenty-two. She had been right about that too.",
    ],
  },
  {
    id: "why-the-sky-is-blue",
    title: "Why the Sky Is Blue",
    emoji: "\u{1F52D}",
    level: 3,
    band: "g3-5",
    kind: "Non-fiction",
    minutes: 6,
    blurb: "Sunlight looks white. So where does all that blue come from?",
    cover: { cloth: "#2a5ea8", spine: "#1b3f74", ink: "#dbeafe" },
    pages: [
      "Sunlight looks white. But white light is not one colour — it is all the colours travelling together, which is why a prism can pull a rainbow out of it.",
      "Each colour travels as a wave. Red waves are long and lazy. Blue waves are short and quick. That difference is the whole answer.",
      "Our air is full of gas particles far too small to see. When light meets them it scatters — it bounces off in every direction at once.",
      "Short waves scatter much more than long ones. Blue light gets flung all over the sky; red light mostly carries straight on past.",
      "So when you look up at nothing in particular, the light reaching your eye is blue light that has been bounced around the sky to find you.",
      "At sunset the light comes in at a slant and travels through far more air. By the time it arrives the blue has been scattered away entirely — and what is left is red.",
      "The sky is not painted blue. It is white light, sorted by size.",
    ],
  },
  {
    id: "the-lighthouse-keepers-log",
    title: "The Lighthouse Keeper's Log",
    emoji: "\u{1F5FC}",
    level: 4,
    band: "g3-5",
    kind: "Story",
    minutes: 9,
    blurb: "Eighteen days alone on a rock. Arun writes it all down, including the part he gets wrong.",
    cover: { cloth: "#3c3a70", spine: "#28264f", ink: "#e0e7ff" },
    pages: [
      "DAY 1. The boat left at four. I am now the only person on this rock, which is eleven metres wide and has a lamp on top of it. The lamp is my whole job.",
      "DAY 3. The lamp turns because of a clockwork weight that falls slowly down a shaft. I wind it every two hours. If I forget, the light stops turning and becomes ordinary.",
      "DAY 6. A gull has decided the railing is hers. I have decided not to argue. We are managing.",
      "DAY 9. Storm. The waves came over the gallery, which the manual says is impossible at this height. I have written to tell them the sea has not read the manual.",
      "DAY 12. I made an error. I wound the clockwork at midnight and then, half asleep, wound it again at one. The spring took the strain and something inside made a sound I did not like.",
      "DAY 13. I took the housing off and found the fault: a bent pin, no longer than my thumbnail. I straightened it with pliers and my heart going far too fast.",
      "DAY 14. The light turned all night. I sat and watched it do the thing it is supposed to do, which is not very interesting to watch and was the best night of the year.",
      "DAY 18. The boat is coming. I have written everything down, including day twelve. A log you can only half trust is not a log.",
    ],
  },
  {
    id: "the-mathematics-of-honey",
    title: "The Mathematics of Honey",
    emoji: "\u{1F41D}",
    level: 4,
    band: "g3-5",
    kind: "Non-fiction",
    minutes: 8,
    blurb: "Bees build in hexagons. They are not being clever — they are being efficient.",
    cover: { cloth: "#8a6a1f", spine: "#5f4813", ink: "#fef3c7" },
    pages: [
      "Look closely at a honeycomb and every cell is a hexagon. Not most of them. Every one. Across thousands of cells, in hives that have never met.",
      "The bees are solving a problem: store the most honey using the least wax. Wax is expensive — a bee eats about eight grams of honey to make one gram of it.",
      "Only three regular shapes tile a flat surface with no gaps: triangles, squares and hexagons. Any gap is wasted space, so the answer must be one of those three.",
      "Of the three, the hexagon encloses the largest area for the shortest wall. Triangles and squares both need more wax to hold the same honey.",
      "Mathematicians suspected this for two thousand years and could not prove it. Thomas Hales finally did, in 1999 — the result is called the Honeycomb Conjecture.",
      "So bees arrive at the answer to a problem that took human beings two millennia to confirm.",
      "They are not doing mathematics. They are doing what costs least, over and over, for a very long time. Sometimes that arrives at the same place.",
    ],
  },
  {
    id: "the-girl-who-mapped-the-fever",
    title: "The Girl Who Mapped the Fever",
    emoji: "\u{1F5FA}",
    level: 5,
    band: "g6-8",
    kind: "Story",
    minutes: 11,
    blurb: "Everyone knows the fever comes from bad air. Ila starts drawing dots on a map instead.",
    cover: { cloth: "#6b2438", spine: "#471725", ink: "#ffe4e6" },
    pages: [
      "By the end of the first week, eleven people on Ila's street were ill, and everyone agreed on the cause. The fever came from bad air off the marsh. Everyone had always known it.",
      "Ila did not disagree, exactly. She simply noticed that the marsh was to the east, and the wind that week had been blowing steadily from the west.",
      "She took a sheet of paper and drew the streets from memory. Then she went from door to door and asked one question: who in this house has been ill?",
      "For each answer, a dot. It took four days. Her mother thought it a strange way for a girl to spend a holiday, and said so, twice.",
      "The dots did not spread out from the marsh. They did not spread out from anywhere. They gathered — in a tight, stubborn cluster, four streets from the water.",
      "At the centre of the cluster was the public well on Anand Lane. Houses beside it were full of fever. Houses further off were not.",
      "There was one house right next to the well with nobody ill in it at all. For a whole day, that house ruined everything.",
      "Then she asked. The family had their own hand pump in the yard and had not used the well in years. The exception was not a hole in the argument. It was the argument.",
      "The doctor did not believe her. He said the map showed only where people lived. So she showed him the pump, and the well, and the dots, and said nothing.",
      "They closed the well on a Thursday. The new cases stopped within the week.",
      "Ila kept the map. Years later she said the useful part had never been the dots. It was going to the one house that did not fit, and asking why.",
    ],
  },
  {
    id: "what-a-word-is-worth",
    title: "What a Word Is Worth",
    emoji: "\u{1F4DC}",
    level: 5,
    band: "g6-8",
    kind: "Non-fiction",
    minutes: 10,
    blurb: "How writing moves you without you noticing — and how to notice.",
    cover: { cloth: "#4a4030", spine: "#2f2920", ink: "#f5f0e6" },
    pages: [
      "\"The soldiers died.\" \"The soldiers were lost.\" \"The soldiers fell.\" Three sentences, one event, three quite different feelings. Nobody has lied yet.",
      "\"Died\" is plain. \"Lost\" suggests carelessness, and hides who did it. \"Fell\" borrows dignity from an older kind of writing. The choice is doing work the facts are not.",
      "This is connotation: the baggage a word carries in from everywhere else it has been. Denotation is what a word means. Connotation is what it makes you feel about the meaning.",
      "Watch the passive voice. \"Mistakes were made\" reports the same event as \"I made mistakes\", but one has a person in it and the other has weather.",
      "Watch what is compared to what. Calling a city a machine and calling it a garden describe the same place, and each quietly tells you how it ought to be treated.",
      "Watch the order. What comes last in a sentence lands hardest. \"It was expensive, but it worked\" and \"It worked, but it was expensive\" contain the same two facts and recommend opposite things.",
      "None of this is cheating. It is what writing is. You cannot say anything without saying it some particular way.",
      "The skill is not suspicion — assuming every writer is trying to trick you is just a different way of not reading. The skill is noticing the choice, and then deciding for yourself.",
      "Try it on the next thing you read: change one word and see what moves. Whatever moves is what that word was carrying.",
    ],
  },
  {
    id: "the-thousand-year-flood",
    title: "The Thousand-Year Flood",
    emoji: "\u{1F30A}",
    level: 6,
    band: "g6-8",
    kind: "Non-fiction",
    minutes: 12,
    blurb: "A \"once in a thousand years\" flood happened twice in a decade. Both statements are true.",
    cover: { cloth: "#1e5560", spine: "#123840", ink: "#cffafe" },
    pages: [
      "In 2013 a town was hit by what the newspapers called a thousand-year flood. In 2021 it happened again. The obvious conclusion — that somebody had got their sums wrong — turns out to be wrong itself.",
      "A thousand-year flood does not mean one flood per thousand years. It means a flood with a one-in-a-thousand chance of happening in any given year. That is a statement about probability, not about a schedule.",
      "A coin has a one-in-four chance of landing heads twice in a row. That does not stop it happening on your first two throws. Rare is not the same as spread out.",
      "So two such floods eight years apart is unlikely — but unlikely things happen constantly, because there are so many places and so many years for them to happen in.",
      "That is the honest defence of the arithmetic. Here is where it stops being enough.",
      "The one-in-a-thousand figure is calculated from records of past floods. It assumes the future behaves like the past — that the underlying odds are not moving.",
      "A warmer atmosphere holds more water vapour: roughly seven per cent more for every degree. More water in the air means more water available to fall.",
      "If the odds themselves are shifting, then a number worked out from twentieth-century records is not describing this century. The label is not wrong. It is out of date.",
      "So both things are true at once. The statisticians did not blunder, and the phrase now misleads almost everyone who hears it.",
      "Some agencies have started saying \"a 0.1% annual chance\" instead. It is uglier and harder to put in a headline, and much harder to misread.",
      "The lesson is not that statistics lie. It is that every statistic rests on an assumption, and the assumption is the part worth checking — especially when it is not written down.",
    ],
  },
  {
    id: "the-quiet-hour",
    title: "The Quiet Hour",
    emoji: "\u{1F3BB}",
    level: 6,
    band: "g6-8",
    kind: "Story",
    minutes: 12,
    blurb: "Dev has practised the same eight bars for three weeks. His teacher will not let him move on.",
    cover: { cloth: "#5b3a6e", spine: "#3d2649", ink: "#f3e8ff" },
    pages: [
      "\"Again,\" said Mrs Fernandes. Dev had played the same eight bars for three weeks. He could play them in his sleep, and had, twice.",
      "\"I can play the whole piece,\" he said. \"I have been able to play the whole piece since October.\"",
      "\"You can get through the whole piece,\" she said. \"Those are different verbs.\" She tapped the score. \"Again. Bar nine.\"",
      "What he wanted was the fast section at the end — the part that sounded difficult, the part that made people at recitals sit forward. Bar nine sounded like nothing.",
      "\"Play it slower than you think is reasonable,\" she said. \"Slow enough that it is boring. If it is not boring, you are not slow enough.\"",
      "At half speed he heard it: on the third beat his fourth finger arrived a fraction late. At full speed it vanished into the noise. At half speed it was as loud as a dropped plate.",
      "He had been playing that mistake for three weeks. He had practised it a hundred times. He had got very, very good at it.",
      "\"That,\" said Mrs Fernandes, \"is why we do not move on. You do not stop making a mistake by going faster. You stop making it by going slow enough to catch it.\"",
      "It took nine more days. They were not interesting days. He played bar nine at a speed that made the metronome feel like an insult, and listened, and adjusted, and listened.",
      "On the tenth day she said \"Bar seventeen\", and that was all, and he understood that he had been given something.",
      "The fast section, when he reached it, took less time to learn than bar nine had. He had assumed it would be the other way round. He was wrong about that, and about which part of the piece was actually the hard one.",
    ],
  },
  {
    id: "the-big-red-bus",
    title: "The Big Red Bus",
    emoji: "🚌",
    level: 1,
    band: "g1-2",
    kind: "Story",
    minutes: 3,
    blurb: "Ride along on a busy, bumpy, friendly bus through the town.",
    cover: { cloth: "#9b3535", spine: "#6f2323", ink: "#fee2e2" },
    art: ["bus", "bus-stop", "bus", "bus-stop", "bus-stop", "bus"],
    pages: [
      "The big red bus went beep-beep-beep. It stopped at the corner to let people on.",
      "A man with a hat got on. A girl with a dog got on. \"Good morning!\" said the driver.",
      "Off went the bus, down the road. Bump, bump over the little bridge. The dog wagged its tail.",
      "They passed the park, the shop, and the tall school. Ding! Someone rang the bell to stop.",
      "One by one, everyone hopped off. \"Have a good day!\" called the driver, waving.",
      "The big red bus went beep-beep-beep, ready for its next happy ride.",
    ],
  },
];

/**
 * The shelf a student actually gets.
 *
 * Gated by LEVEL, not by band. The band tag records who a book was written FOR; the
 * level is what decides whether a reader can actually read it, so the level is the
 * thing to filter on. Each band gets a window two or three levels wide — room to
 * reach back for something easy and forward for something that stretches.
 *
 * Filtering by band instead put every Level 1 picture book on a Grade 5 shelf, and
 * left the youngest band with only the handful written exactly for it.
 */
const LEVEL_WINDOW: Partial<Record<GradeBand, [ReadingLevel, ReadingLevel]>> = {
  "g1-2": [1, 2],
  "g3-5": [2, 4],
  "g6-8": [4, 6],
};

export function readersForBand(band: GradeBand | null | undefined): Reader[] {
  if (!band) return READERS;
  const window = LEVEL_WINDOW[band];
  if (!window) return [];
  const [lo, hi] = window;
  return READERS.filter((r) => r.level >= lo && r.level <= hi).sort((a, b) => a.level - b.level);
}

/** Whether to offer the reading shelf at all. Senior students never see it. */
export function hasReaders(band: GradeBand | null | undefined): boolean {
  return !band || !!LEVEL_WINDOW[band];
}

/** The levels present on a given student's shelf, in order. */
export function levelsForBand(band: GradeBand | null | undefined): ReadingLevel[] {
  return [...new Set(readersForBand(band).map((r) => r.level))].sort((a, b) => a - b);
}
