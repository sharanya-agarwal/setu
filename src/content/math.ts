import type { Subject } from "@/lib/types";

export const math: Subject = {
  id: "math",
  name: "Mathematics",
  tagline: "Think deeply. Reason clearly.",
  icon: "📐",
  accent: "#3b82f6",
  units: [
    // ------------------------------------------------------------------
    // UNIT 1 — RATIO & PROPORTION
    // ------------------------------------------------------------------
    {
      id: "ratio-proportion",
      title: "Ratio & Proportion",
      description:
        "Compare quantities, keep recipes tasting right, and read maps like a navigator. Ratio is the mathematics of fair comparison.",
      color: "#3b82f6",
      band: "g6-8",
      lessons: [
        {
          id: "understanding-ratios",
          title: "Understanding Ratios",
          minutes: 25,
          objectives: [
            "Write a ratio to compare two or more quantities in the correct order",
            "Simplify a ratio fully using the highest common factor",
            "Explain the difference between a part-to-part ratio and a part-to-whole fraction",
            "Share a quantity in a given ratio using a bar model",
          ],
          sections: [
            {
              kind: "concept",
              title: "What a Ratio Really Says",
              body:
                "A **ratio** compares quantities of the same kind. If a football squad has 12 girls and 18 boys, the ratio of girls to boys is **12:18**. Read the colon as *for every* — for every 12 girls there are 18 boys.\n\nOrder is part of the meaning. The ratio 12:18 (girls to boys) tells a different story from 18:12 (boys to girls), just as *she beat me* means something different from *I beat her*. Whenever you write a ratio, match the order of the numbers to the order of the words in the question.",
            },
            {
              kind: "example",
              title: "Simplifying with the Highest Common Factor",
              body:
                "Ratios behave like fractions: you can divide both parts by the same number without changing the comparison.\n\nTake 12:18. The **highest common factor** of 12 and 18 is 6. Dividing both parts by 6 gives **2:3**. Now the comparison is crystal clear — for every 2 girls there are 3 boys.\n\nA ratio is in its **simplest form** when the only whole number that divides into every part is 1. If you divided by 2 instead and got 6:9, you are not finished — 3 still divides into both, so keep going until nothing but 1 works.",
            },
            {
              kind: "concept",
              title: "Bar Models: Ratios You Can See",
              body:
                "Picture a ratio as a row of identical boxes — this drawing is called a **bar model**. To share £40 between Ana and Ben in the ratio 3:5, draw 3 boxes for Ana and 5 boxes for Ben, all exactly the same size, lined up like carriages of a train.\n\nThere are 8 boxes in total, so each box is worth 40 ÷ 8 = **£5**. Ana's 3 boxes hold 3 × 5 = £15 and Ben's 5 boxes hold 5 × 5 = £25. Check: 15 + 25 = 40. The bar model turns every sharing problem into three friendly steps — *add the parts, find one box, multiply up*.",
            },
            {
              kind: "tip",
              title: "Ratio Is Not a Fraction (Until You Make It One)",
              body:
                "A ratio compares **part to part**; a fraction usually compares **part to whole**. If paint is mixed with red and white in the ratio 2:5, the red is *not* 2/5 of the mixture. There are 2 + 5 = 7 parts altogether, so red is **2/7** of the whole tin.\n\nBefore turning a ratio into a fraction, always ask: *what is the whole?* Then put the part you care about over the total number of parts.",
            },
            {
              kind: "realworld",
              title: "Ratios All Around You",
              body:
                "Screen resolutions (16:9), orange squash instructions (1 part squash to 4 parts water), map scales, and even the golden ratio in art and architecture — ratios quietly run the show everywhere.\n\nNext time you mix a drink, share sweets, or choose a screen size, notice that you are really choosing a ratio. Getting the parts right is what keeps the drink tasting right and the sharing fair.",
            },
          ],
          vocabulary: [
            { term: "ratio", definition: "A comparison of two or more quantities of the same kind, written with a colon, e.g. 2:3." },
            { term: "simplest form", definition: "A ratio whose parts share no common factor except 1, e.g. 12:18 becomes 2:3." },
            { term: "highest common factor (HCF)", definition: "The largest whole number that divides exactly into every part of a ratio." },
            { term: "bar model", definition: "A diagram of equal-sized boxes used to picture the parts of a ratio." },
            { term: "part", definition: "One share in a ratio; the ratio 3:5 has 8 parts in total." },
          ],
          questions: [
            {
              id: "ur-q1",
              type: "mcq",
              prompt:
                "A class has 12 girls and 18 boys. What is the ratio of girls to boys in its simplest form?",
              choices: ["2:3", "3:2", "12:18", "6:9"],
              answer: "2:3",
              hints: [
                "A ratio is in simplest form when no whole number bigger than 1 divides into both parts.",
                "Find the highest common factor of 12 and 18, then divide both parts by it.",
                "The HCF of 12 and 18 is 6 — divide each part by 6 and keep girls first.",
              ],
              explanation:
                "The ratio of girls to boys is 12:18. The highest common factor of 12 and 18 is 6, so divide both parts by 6 to get **2:3**. The order matters: girls were named first, so the girls' number must come first.",
              skill: "Simplifying ratios",
              difficulty: 1,
              misconception:
                "Choosing 3:2 means the order was swapped; 6:9 means the ratio was only partly simplified.",
            },
            {
              id: "ur-q2",
              type: "numeric",
              prompt:
                "The ratio 24:36 simplifies fully to 2:n. What is the value of n?",
              answer: "3",
              hints: [
                "Simplifying a ratio means dividing both parts by the same number.",
                "Find the highest common factor of 24 and 36 — it is bigger than 6.",
                "Divide both 24 and 36 by 12, and n is the second part you get.",
              ],
              explanation:
                "The highest common factor of 24 and 36 is 12. Dividing both parts by 12 gives 24 ÷ 12 = 2 and 36 ÷ 12 = 3, so the ratio is 2:3 and **n = 3**. You could also simplify in stages (halve to get 12:18, then divide by 6) and reach the same answer.",
              skill: "Simplifying ratios",
              difficulty: 1,
              misconception:
                "Dividing by different numbers on each side, or stopping before the ratio is fully simplified.",
            },
            {
              id: "ur-q3",
              type: "text",
              prompt:
                "Fill in the missing word: the largest number that divides exactly into both parts of a ratio is called the highest common ______.",
              answer: "factor",
              acceptable: ["factor", "Factor", "factors", "hcf", "HCF"],
              hints: [
                "It is the F in the abbreviation HCF.",
                "A number that divides exactly into another number is called one of these.",
                "6 is one of these for both 12 and 18 — what is the general name?",
              ],
              explanation:
                "The word is **factor**. A factor divides exactly into a number, and the *highest common factor* (HCF) is the biggest factor two numbers share. Dividing both parts of a ratio by the HCF simplifies it fully in one step.",
              skill: "Simplifying ratios",
              difficulty: 1,
            },
            {
              id: "ur-q4",
              type: "mcq",
              prompt:
                "Paint is mixed from red and white in the ratio 2:5. What fraction of the mixture is red?",
              choices: ["2/7", "2/5", "5/7", "5/2"],
              answer: "2/7",
              hints: [
                "A ratio compares part to part, but a fraction compares part to whole.",
                "First work out how many parts the whole mixture has by adding the parts of the ratio.",
                "There are 2 + 5 = 7 parts in total — put the red parts over that total.",
              ],
              explanation:
                "The ratio 2:5 means the mixture is built from 2 + 5 = 7 equal parts. Red fills 2 of those 7 parts, so red is **2/7** of the mixture. Writing 2/5 is the classic slip — that compares red to *white*, not red to the *whole tin*.",
              skill: "Sharing in a ratio",
              difficulty: 2,
              misconception:
                "Writing 2/5 treats the other part as the whole instead of adding the parts to find the whole.",
            },
            {
              id: "ur-q5",
              type: "numeric",
              prompt:
                "Share £40 between Ana and Ben in the ratio 3:5. How much does Ana (the smaller share) receive? Give your answer in pounds.",
              answer: "15",
              hints: [
                "Picture a bar model: 3 boxes for Ana and 5 boxes for Ben, all the same size.",
                "Add the parts to find how many boxes there are, then divide £40 by that number to find one box.",
                "Each box is worth £5 — Ana has 3 of them.",
              ],
              explanation:
                "There are 3 + 5 = 8 parts in total, so each part is worth 40 ÷ 8 = £5. Ana's share is 3 × 5 = **£15**, and Ben's is 5 × 5 = £25. A quick check: £15 + £25 = £40, so nothing has been lost or invented.",
              skill: "Sharing in a ratio",
              difficulty: 2,
              misconception:
                "Dividing £40 by 3 or by 5 instead of by the total number of parts, 8.",
            },
            {
              id: "ur-q6",
              type: "numeric",
              prompt:
                "Three friends share 72 stickers in the ratio 2:3:4. How many stickers does the friend with the middle-sized share receive?",
              answer: "24",
              hints: [
                "A three-part ratio works exactly like a two-part one — start by adding all the parts.",
                "There are 2 + 3 + 4 parts in total; divide 72 by that to find the value of one part.",
                "One part is worth 8 stickers, and the middle share has 3 parts.",
              ],
              explanation:
                "The ratio 2:3:4 has 2 + 3 + 4 = 9 parts, so one part is 72 ÷ 9 = 8 stickers. The middle share is 3 parts: 3 × 8 = **24 stickers**. Checking all three shares: 16 + 24 + 32 = 72, so the sharing is complete and fair.",
              skill: "Sharing in a ratio",
              difficulty: 3,
              misconception:
                "Dividing 72 by 3 because there are three friends, instead of by the 9 parts of the ratio.",
            },
            {
              id: "ur-q7",
              type: "mcq",
              prompt:
                "At an animal shelter the ratio of cats to dogs is 5:4. Which statement must be true?",
              choices: [
                "There are more cats than dogs",
                "There are more dogs than cats",
                "There are exactly 5 cats",
                "Cats make up 5/4 of the animals",
              ],
              answer: "There are more cats than dogs",
              hints: [
                "A ratio tells you the relative sizes of the groups, not the actual numbers.",
                "Compare the two parts: which side of 5:4 is bigger, and which animal does it belong to?",
                "For every 5 cats there are only 4 dogs — what does that say about which group is larger?",
              ],
              explanation:
                "The ratio 5:4 means that for every 5 cats there are 4 dogs, so **cats outnumber dogs** whatever the actual totals are (10 and 8, 25 and 20, and so on). The shelter does not have to contain exactly 5 cats, and a fraction of the whole can never be more than 1, so 5/4 of the animals is impossible.",
              skill: "Simplifying ratios",
              difficulty: 1,
              misconception:
                "Reading the ratio numbers as exact counts rather than as a comparison that scales.",
            },
          ],
        },
        {
          id: "equivalent-ratios",
          title: "Equivalent Ratios",
          minutes: 25,
          objectives: [
            "Recognise when two ratios describe the same relationship",
            "Generate equivalent ratios by multiplying or dividing both parts by the same number",
            "Use a ratio table to find missing values",
            "Solve recipe and mixture problems by scaling ratios up and down",
          ],
          sections: [
            {
              kind: "realworld",
              title: "The Lemonade Stand Problem",
              body:
                "Mia runs a lemonade stand, and her signature recipe is **2 lemons for every 3 cups of water**. One scorching Saturday a queue forms, and one jug is nowhere near enough. She needs a bigger batch that tastes *exactly* the same.\n\nHer friend suggests adding one extra lemon and one extra cup of water — 3 lemons to 4 cups. Reasonable-sounding, but wrong: 3:4 is a weaker mix than 2:3, and customers would notice. What actually keeps the taste identical is **multiplying both parts by the same number** — 4 lemons and 6 cups, or 6 lemons and 9 cups. That is the whole idea of equivalent ratios, and this lesson is about mastering it.",
            },
            {
              kind: "concept",
              title: "Scaling Up and Down",
              body:
                "Two ratios are **equivalent** when one can be turned into the other by multiplying or dividing *both* parts by the same number, called the **multiplier**.\n\nStart from 2:3. Multiplying both parts by 2 gives 4:6; by 5 gives 10:15; by 10 gives 20:30. Every one of these mixes tastes identical, because the *relationship* between lemons and water never changes. Going the other way works too: 20:30 divided by 10 lands back on 2:3.\n\nThe quickest test for equivalence is to simplify both ratios fully. If they simplify to the same thing, they are equivalent; if not, they are different recipes.",
            },
            {
              kind: "example",
              title: "Ratio Tables: Finding a Missing Value",
              body:
                "Suppose Mia has **8 lemons** and wants to know how much water to use. Set up a **ratio table**: one row for lemons, one for water. The first column reads 2 and 3 — the original recipe.\n\nTo get from 2 lemons to 8 lemons the multiplier is 8 ÷ 2 = 4. Whatever happens to one row must happen to the other, so the water becomes 3 × 4 = **12 cups**. The finished column reads 8 and 12, and 8:12 simplifies back to 2:3 — proof the taste is safe.\n\nRatio tables shine because you can move in any direction: double a column, halve it, or combine two columns by adding them. Every column you build is another equivalent ratio.",
            },
            {
              kind: "tip",
              title: "Adding Is the Enemy",
              body:
                "The single most common mistake with ratios is **adding the same number to both parts**. It feels fair, but it quietly changes the relationship: 2:3 is not the same as 3:4 (add 1) or 4:5 (add 2).\n\nCheck it with fractions: 2/3 ≈ 0.67 but 3/4 = 0.75 — the mix has genuinely changed. Only **multiplying or dividing** both parts keeps a ratio equivalent. If you catch yourself adding, stop and reach for a multiplier instead.",
            },
          ],
          vocabulary: [
            { term: "equivalent ratios", definition: "Ratios that describe the same relationship, e.g. 2:3, 4:6 and 20:30." },
            { term: "multiplier", definition: "The number both parts of a ratio are multiplied (or divided) by to make an equivalent ratio." },
            { term: "ratio table", definition: "A table whose columns are equivalent ratios, used to scale recipes and find missing values." },
            { term: "scaling", definition: "Making a ratio bigger or smaller by multiplying or dividing both parts by the same number." },
          ],
          questions: [
            {
              id: "eqr-q1",
              type: "mcq",
              prompt:
                "Mia's lemonade uses lemons and water in the ratio 2:3. Which batch will taste exactly the same?",
              choices: [
                "4 lemons and 6 cups of water",
                "3 lemons and 4 cups of water",
                "4 lemons and 5 cups of water",
                "2 lemons and 6 cups of water",
              ],
              answer: "4 lemons and 6 cups of water",
              hints: [
                "The taste stays the same only if both parts are multiplied by the same number.",
                "Test each option: divide its lemons by 2 and its water by 3 — do you get the same multiplier?",
                "Doubling the whole recipe means doubling the lemons and doubling the water.",
              ],
              explanation:
                "Multiplying both parts of 2:3 by 2 gives **4:6** — the whole recipe is doubled, so the taste is unchanged. The options 3:4 and 4:5 come from *adding* the same number to both parts, which weakens the mix, and 2:6 doubles only the water, making it far too watery.",
              skill: "Equivalent ratios",
              difficulty: 1,
              misconception:
                "Believing that adding the same number to both parts keeps a ratio equivalent — only multiplying or dividing does.",
            },
            {
              id: "eqr-q2",
              type: "numeric",
              prompt:
                "The lemonade ratio is 2 lemons : 3 cups of water. Mia uses 6 lemons. How many cups of water does she need?",
              answer: "9",
              hints: [
                "Find the multiplier that takes the lemons from 2 up to 6.",
                "Whatever you multiply the lemons by, you must multiply the water by too.",
                "The multiplier is 3 — apply it to the 3 cups of water.",
              ],
              explanation:
                "From 2 lemons to 6 lemons the multiplier is 6 ÷ 2 = 3. Applying the same multiplier to the water gives 3 × 3 = **9 cups**. Check by simplifying: 6:9 divides by 3 to give 2:3, the original recipe.",
              skill: "Equivalent ratios",
              difficulty: 1,
              misconception:
                "Adding 4 to the water because 4 was added to the lemons, giving 7 instead of using the multiplier.",
            },
            {
              id: "eqr-q3",
              type: "numeric",
              prompt:
                "A stronger recipe uses lemons and water in the ratio 3:5. Mia wants to use 20 cups of water. How many lemons does she need?",
              answer: "12",
              hints: [
                "This time the water is given, so find the multiplier from the water side.",
                "Work out what 5 must be multiplied by to reach 20.",
                "The multiplier is 4 — now scale the lemons by the same amount.",
              ],
              explanation:
                "From 5 cups to 20 cups the multiplier is 20 ÷ 5 = 4. The lemons must scale by the same factor: 3 × 4 = **12 lemons**. The batch ratio 12:20 simplifies by 4 straight back to 3:5, so the strength is preserved.",
              skill: "Equivalent ratios",
              difficulty: 2,
              misconception:
                "Applying the multiplier to the wrong part, or adding 15 to both parts because the water grew by 15.",
            },
            {
              id: "eqr-q4",
              type: "mcq",
              prompt: "Which ratio is NOT equivalent to 6:9?",
              choices: ["9:12", "2:3", "12:18", "4:6"],
              answer: "9:12",
              hints: [
                "Simplify every ratio fully — equivalent ratios all simplify to the same thing.",
                "6:9 simplifies to 2:3. Check whether each option also simplifies to 2:3.",
                "One option simplifies to 3:4 instead — that is the odd one out.",
              ],
              explanation:
                "Fully simplified, 6:9 is 2:3. Likewise 12:18 (divide by 6) and 4:6 (divide by 2) both simplify to 2:3. But 9:12 divides by 3 to give **3:4**, a different relationship — it looks close because 3 was *added* to each part of 6:9, and adding always changes a ratio.",
              skill: "Equivalent ratios",
              difficulty: 2,
              misconception:
                "Assuming 9:12 is equivalent because both parts of 6:9 grew by the same amount, 3.",
            },
            {
              id: "eqr-q5",
              type: "numeric",
              prompt:
                "In a ratio table, 4 lemons pair with 10 cups of water. How many cups of water pair with 6 lemons?",
              answer: "15",
              hints: [
                "First simplify 4:10, or find how much water goes with just 1 lemon.",
                "Each lemon pairs with 10 ÷ 4 = 2.5 cups of water.",
                "Multiply the water-per-lemon amount by 6.",
              ],
              explanation:
                "One lemon pairs with 10 ÷ 4 = 2.5 cups of water. So 6 lemons pair with 6 × 2.5 = **15 cups**. Alternatively, halve the column 4:10 to get 2:5, then multiply by 3 to reach 6:15 — ratio tables let you take whichever route is friendliest.",
              skill: "Equivalent ratios",
              difficulty: 2,
              misconception:
                "Adding 2 to the water because the lemons increased by 2, giving 12 instead of scaling proportionally.",
            },
            {
              id: "eqr-q6",
              type: "text",
              prompt:
                "Fill in the missing word: two ratios that describe the same relationship are called ______ ratios.",
              answer: "equivalent",
              acceptable: ["equivalent", "Equivalent", "equal"],
              hints: [
                "The same word is used for fractions like 1/2 and 2/4.",
                "It starts with e and means having the same value or effect.",
                "2:3 and 4:6 are ______ ratios.",
              ],
              explanation:
                "The word is **equivalent**. Just as 1/2 and 2/4 are equivalent fractions, 2:3 and 4:6 are equivalent ratios — different numbers expressing exactly the same relationship.",
              skill: "Equivalent ratios",
              difficulty: 1,
            },
            {
              id: "eqr-q7",
              type: "mcq",
              prompt:
                "Written with a first part of 1, the ratio 2:3 becomes which of the following?",
              choices: ["1:1.5", "1:2", "1:3", "1.5:1"],
              answer: "1:1.5",
              hints: [
                "To make the first part 1, divide both parts by the first part.",
                "Divide both 2 and 3 by 2 — decimals are allowed in ratios.",
                "3 ÷ 2 gives the second part.",
              ],
              explanation:
                "Dividing both parts of 2:3 by 2 gives 1:(3 ÷ 2) = **1:1.5**. This *unit ratio* form is handy for quick comparisons: it says every lemon needs one and a half cups of water. Note that 1.5:1 reverses the relationship, which would make a much stronger mix.",
              skill: "Equivalent ratios",
              difficulty: 2,
              misconception:
                "Rounding 1.5 to a whole number, or dividing only one part of the ratio.",
            },
            {
              id: "eqr-q8",
              type: "numeric",
              prompt:
                "A juice blend mixes orange and mango in the ratio 5:2. A jug holds 3.5 litres of the blend in total. How many litres of orange juice are in the jug? Give your answer in litres.",
              answer: "2.5",
              hints: [
                "This combines sharing with scaling: first count the total parts in the ratio.",
                "There are 5 + 2 = 7 parts, so divide 3.5 litres by 7 to find one part.",
                "One part is 0.5 litres — the orange juice takes 5 of those parts.",
              ],
              explanation:
                "The ratio 5:2 has 5 + 2 = 7 parts, so one part is 3.5 ÷ 7 = 0.5 litres. The orange juice is 5 parts: 5 × 0.5 = **2.5 litres**, leaving 2 × 0.5 = 1 litre of mango. Check: 2.5 + 1 = 3.5 litres, exactly one jug.",
              skill: "Sharing in a ratio",
              difficulty: 3,
              misconception:
                "Dividing 3.5 by 5 or by 2 instead of by the total number of parts, 7.",
            },
          ],
        },
        {
          id: "direct-proportion-scale",
          title: "Direct Proportion & Scale",
          minutes: 30,
          objectives: [
            "Decide whether two quantities are in direct proportion",
            "Use the unitary method to solve proportion problems",
            "Interpret map and model scales written as ratios like 1:100",
            "Convert between scaled lengths and real lengths, handling units carefully",
          ],
          sections: [
            {
              kind: "concept",
              title: "What Direct Proportion Means",
              body:
                "Two quantities are in **direct proportion** when they grow and shrink together at the same rate: double one and the other doubles, halve one and the other halves. Buy twice as many kilograms of apples and you pay twice as much — cost and quantity are directly proportional.\n\nNot everything works this way. Doubling the number of painters does *not* double the time a job takes (it halves it), and doubling your age certainly does not double your height. Before using proportion methods, always ask the doubling question: *if one quantity doubled, would the other genuinely double too?*",
            },
            {
              kind: "example",
              title: "The Unitary Method in Action",
              body:
                "The **unitary method** solves proportion problems by first finding the value of *one* unit.\n\nSuppose 5 identical pens cost £3.50 and you want the cost of 8 pens. Step down to one pen: £3.50 ÷ 5 = **£0.70** each. Then step up to eight: 8 × £0.70 = **£5.60**.\n\nThe pattern is always *divide down to one, multiply up to many*. It works for pens, recipe ingredients, currency exchange, fuel consumption — any pair of quantities in direct proportion. A quick sense-check helps too: 8 pens is a bit more than 5 pens, so the answer should be a bit more than £3.50, and £5.60 fits.",
            },
            {
              kind: "concept",
              title: "Maps and Scale",
              body:
                "A **scale** is a ratio between a drawing and reality. A floor plan marked `1:100` means every 1 cm on the paper represents 100 cm (that is, 1 metre) in the real building. The first number is always the drawing; the second is always real life.\n\nTo go from map to reality, **multiply** by the scale factor. To go from reality to the map, **divide**. A corridor drawn 6 cm long at 1:100 is really 6 × 100 = 600 cm = 6 m. The trap is almost never the multiplication — it is the units. Convert centimetres to metres or kilometres at the end, and write the units at every step so nothing slips.",
            },
            {
              kind: "realworld",
              title: "Scale in the Wild",
              body:
                "Model cars are often built at 1:18 or 1:20 scale, architectural models at around 1:50, and walkers' maps at 1:25 000, where 1 cm on the map is 25 000 cm — a quarter of a kilometre — on the ground.\n\nFilm studios use scale models for cities and spaceships, and mapmakers choose their scale to balance detail against coverage. Whenever you zoom a photo, resize a design, or judge distances on a map app, you are doing proportional reasoning — the same *divide down, multiply up* thinking from this lesson.",
            },
          ],
          vocabulary: [
            { term: "direct proportion", definition: "A relationship where doubling one quantity doubles the other; the two grow at the same rate." },
            { term: "unitary method", definition: "Solving a proportion problem by first finding the value of one unit, then multiplying up." },
            { term: "scale", definition: "A ratio comparing lengths on a drawing or model with lengths in real life, e.g. 1:100." },
            { term: "scale factor", definition: "The number a scaled length is multiplied by to give the real length." },
          ],
          questions: [
            {
              id: "dps-q1",
              type: "mcq",
              prompt: "Which pair of quantities is in direct proportion?",
              choices: [
                "The cost of apples and the number of kilograms you buy",
                "Your age and your height",
                "The speed you travel and the time a fixed journey takes",
                "The number of painters and the time to paint a wall",
              ],
              answer: "The cost of apples and the number of kilograms you buy",
              hints: [
                "Use the doubling test: if one quantity doubles, does the other double as well?",
                "Two of the options actually work the opposite way — doubling one halves the other.",
                "Think about buying 2 kg instead of 1 kg of apples at a fixed price per kilogram.",
              ],
              explanation:
                "Buying double the kilograms costs double the money, so **cost and quantity are directly proportional**. Speed and journey time, and painters and painting time, are *inversely* related — doubling one halves the other. Age and height are related for a while, but doubling your age certainly does not double your height.",
              skill: "Direct proportion and scale",
              difficulty: 1,
              misconception:
                "Treating any two connected quantities as directly proportional without applying the doubling test.",
            },
            {
              id: "dps-q2",
              type: "numeric",
              prompt:
                "5 identical pens cost £3.50. How much do 8 pens cost? Give your answer in pounds.",
              answer: "5.60",
              acceptable: ["5.6"],
              hints: [
                "Use the unitary method: find the cost of a single pen first.",
                "Divide £3.50 by 5 to get the price of one pen.",
                "One pen costs £0.70 — multiply that by 8.",
              ],
              explanation:
                "One pen costs 3.50 ÷ 5 = £0.70. Eight pens cost 8 × 0.70 = **£5.60**. Sense-check: 8 pens is a little more than 5 pens, so the price should be a little more than £3.50 — and it is.",
              skill: "Direct proportion and scale",
              difficulty: 2,
              misconception:
                "Adding £3.50 again because 8 is 'a few more than 5', instead of scaling through the unit price.",
            },
            {
              id: "dps-q3",
              type: "numeric",
              prompt:
                "A floor plan uses a scale of 1:100. A corridor measures 6 cm on the plan. How long is the real corridor? Give your answer in metres.",
              answer: "6",
              hints: [
                "The scale 1:100 means 1 cm on the plan is 100 cm in real life.",
                "Multiply the plan length by 100 to get the real length in centimetres.",
                "You will get 600 cm — now convert centimetres into metres.",
              ],
              explanation:
                "At 1:100, the real corridor is 6 × 100 = 600 cm. Since 100 cm = 1 m, that is **6 metres**. Handily, a 1:100 scale means centimetres on the plan convert straight into metres in reality.",
              skill: "Direct proportion and scale",
              difficulty: 2,
              misconception:
                "Forgetting the unit conversion and answering 600, or dividing by 100 instead of multiplying.",
            },
            {
              id: "dps-q4",
              type: "mcq",
              prompt:
                "A model car is built at a scale of 1:20. The model is 15 cm long. How long is the real car?",
              choices: ["3 m", "30 m", "0.75 m", "300 m"],
              answer: "3 m",
              hints: [
                "Going from model to real life means multiplying by the scale factor.",
                "Multiply 15 cm by 20, keeping the answer in centimetres first.",
                "You should get 300 cm — convert that into metres and pick the matching option.",
              ],
              explanation:
                "The real car is 15 × 20 = 300 cm long, and 300 cm = **3 m** — a sensible length for a car. Choosing 0.75 m comes from dividing by 20 instead of multiplying, while 300 m confuses centimetres with metres and would be longer than a football pitch.",
              skill: "Direct proportion and scale",
              difficulty: 2,
              misconception:
                "Dividing by the scale factor instead of multiplying, or slipping between centimetres and metres.",
            },
            {
              id: "dps-q5",
              type: "numeric",
              prompt:
                "3 kg of rice costs £4.20. How much does 7 kg cost at the same rate? Give your answer in pounds.",
              answer: "9.80",
              acceptable: ["9.8"],
              hints: [
                "Cost and weight are in direct proportion, so the unitary method applies.",
                "Find the cost of 1 kg by dividing £4.20 by 3.",
                "One kilogram costs £1.40 — scale that up to 7 kg.",
              ],
              explanation:
                "One kilogram costs 4.20 ÷ 3 = £1.40, so 7 kg costs 7 × 1.40 = **£9.80**. Estimate to check: 7 kg is a bit more than double 3 kg, and £9.80 is a bit more than double £4.20, so the answer is the right size.",
              skill: "Direct proportion and scale",
              difficulty: 2,
              misconception:
                "Adding £4.20 twice for 6 kg and guessing the rest, instead of working through the unit cost.",
            },
            {
              id: "dps-q6",
              type: "text",
              prompt:
                "Fill in the missing word: the method where you first find the value of one item before multiplying up is called the ______ method.",
              answer: "unitary",
              acceptable: ["unitary", "Unitary", "unit"],
              hints: [
                "The name comes from the word for the number one.",
                "It is related to the word 'unit'.",
                "Divide down to one, multiply up to many — the ______ method.",
              ],
              explanation:
                "It is the **unitary** method, named after the *unit* — the single item you find the value of first. Once you know the value of one, any quantity is just one multiplication away.",
              skill: "Direct proportion and scale",
              difficulty: 1,
            },
            {
              id: "dps-q7",
              type: "numeric",
              prompt:
                "A walkers' map has a scale of 1:25000. Two villages are 8 cm apart on the map. How far apart are they in real life? Give your answer in kilometres.",
              answer: "2",
              hints: [
                "First find the real distance in centimetres by multiplying by the scale factor.",
                "8 × 25000 gives the real distance in centimetres — then convert to metres, then kilometres.",
                "You should reach 200000 cm; remember 100 cm = 1 m and 1000 m = 1 km.",
              ],
              explanation:
                "The real distance is 8 × 25000 = 200000 cm. Converting: 200000 ÷ 100 = 2000 m, and 2000 ÷ 1000 = **2 km**. The multiplication is easy — the marks are earned in the careful unit conversion at the end.",
              skill: "Direct proportion and scale",
              difficulty: 3,
              misconception:
                "Stopping at 200000 or converting only once, giving 2000 instead of finishing the conversion to kilometres.",
            },
          ],
        },
      ],
    },

    // ------------------------------------------------------------------
    // UNIT 2 — ALGEBRA FOUNDATIONS
    // ------------------------------------------------------------------
    {
      id: "algebra-foundations",
      title: "Algebra Foundations",
      description:
        "Letters that stand for numbers, expressions you can tidy, and equations you can crack like a safe — welcome to the language of mathematics.",
      color: "#8b5cf6",
      band: "g6-8",
      lessons: [
        {
          id: "expressions-terms",
          title: "Expressions & Terms",
          minutes: 25,
          objectives: [
            "Identify variables, terms, coefficients and constants in an expression",
            "Collect like terms to simplify an expression",
            "Substitute values into expressions, respecting the order of operations",
            "Translate short word descriptions into algebraic expressions",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Language of Algebra",
              body:
                "Algebra uses letters, called **variables**, to stand for numbers we do not know yet or that can change. The expression `3x + 5` is a short sentence in this language. It has two **terms** — `3x` and `5` — separated by the plus sign.\n\nIn the term `3x`, the number 3 is the **coefficient**: it tells you how many x's you have, and `3x` always means 3 × x with the multiplication sign hidden. The lonely 5, with no letter attached, is a **constant** — it never changes. One more secret: `x` on its own has an invisible coefficient of 1.",
            },
            {
              kind: "concept",
              title: "Collecting Like Terms",
              body:
                "**Like terms** have exactly the same letter part: `3x` and `7x` are like terms, but `3x` and `3y` are not, and neither are `3x` and `3x²` — the power changes what kind of term it is.\n\nThink of terms as objects on a desk: x's in one pile, y's in another, plain numbers in a third. You can merge piles of the same kind — 3 x's plus 7 x's makes 10 x's, so `3x + 7x = 10x` — but an x-pile and a y-pile can never merge into one pile. That is why `3x + 2y` is already as simple as it gets: two different kinds of object, sitting side by side.",
            },
            {
              kind: "example",
              title: "Simplify Step by Step",
              body:
                "Simplify `4a + 3b - a + 5b`.\n\nFirst, remember every term owns the sign directly in front of it: the terms are +4a, +3b, −a and +5b. Now gather each kind. The a-terms: 4a − a = 3a (that lone `a` is 1a, thanks to the invisible coefficient). The b-terms: 3b + 5b = 8b.\n\nThe simplified expression is **3a + 8b**. Nothing was solved and no answer was found — simplifying just rewrites the same expression in its tidiest form, like organising a messy desk without throwing anything away.",
            },
            {
              kind: "tip",
              title: "Substitution: Handle with Care",
              body:
                "**Substituting** means replacing a letter with a number. If x = 5, then `3x + 4` becomes 3 × 5 + 4 = 19. Two habits prevent nearly all substitution mistakes.\n\nFirst, keep the invisible multiplication in mind: `3x` means 3 × 5, never the digits '35'. Second, respect the order of operations — powers before multiplication, multiplication before addition. With x = 4, the expression `2x²` means 2 × (4²) = 2 × 16 = 32, *not* (2 × 4)² = 64. Squaring first is the rule the exam setters love to test.",
            },
            {
              kind: "realworld",
              title: "Formulas Everywhere",
              body:
                "Every formula you will ever use is an expression waiting for substitution. A phone plan costing £10 plus 5p per text is `10 + 0.05t` pounds for t texts. A taxi firm charging £2.50 plus £1.50 per kilometre uses `2.5 + 1.5k`.\n\nSpreadsheets, computer games, weather models and bank interest calculators all run on expressions like these — write the rule once with letters, then substitute new numbers whenever the situation changes. Algebra is simply the art of writing rules that work for every number at once.",
            },
          ],
          vocabulary: [
            { term: "variable", definition: "A letter standing for a number that is unknown or can change, e.g. the x in 3x + 5." },
            { term: "term", definition: "A single piece of an expression, such as 3x or 5, separated from others by + or −." },
            { term: "coefficient", definition: "The number multiplying a variable; in 7x the coefficient is 7." },
            { term: "constant", definition: "A term with no variable attached; its value never changes." },
            { term: "like terms", definition: "Terms with exactly the same letter part, e.g. 3x and 7x, which can be combined." },
            { term: "expression", definition: "A collection of terms joined by + or − signs, with no equals sign." },
          ],
          questions: [
            {
              id: "et-q1",
              type: "mcq",
              prompt: "In the expression 7x + 4, what is the coefficient of x?",
              choices: ["7", "4", "x", "11"],
              answer: "7",
              hints: [
                "The coefficient is the number that multiplies the variable.",
                "Look only at the term containing x and ignore the constant.",
                "In the term 7x, which part is doing the multiplying?",
              ],
              explanation:
                "The term 7x means 7 × x, so the coefficient of x is **7**. The 4 is a constant — it stands alone with no variable — and 11 comes from wrongly adding the two numbers, which you can never do across unlike terms.",
              skill: "Simplifying expressions",
              difficulty: 1,
              misconception:
                "Confusing the constant with the coefficient, or adding 7 and 4 as if they were like terms.",
            },
            {
              id: "et-q2",
              type: "mcq",
              prompt: "Simplify 5a + 3a - 2a.",
              choices: ["6a", "6", "10a", "6a³"],
              answer: "6a",
              hints: [
                "All three terms are like terms, so they can be combined into one.",
                "Work with the coefficients: 5 + 3 − 2.",
                "The letter part stays as a single a — only the coefficient changes.",
              ],
              explanation:
                "All three terms are like terms, so combine the coefficients: 5 + 3 − 2 = 6, giving **6a**. The variable does not disappear (ruling out 6) and adding terms never changes the power (ruling out 6a³); 10a comes from ignoring the subtraction.",
              skill: "Simplifying expressions",
              difficulty: 1,
              misconception:
                "Dropping the variable after adding coefficients, or treating the minus sign as a plus.",
            },
            {
              id: "et-q3",
              type: "mcq",
              prompt: "Which of these is a like term with 4y?",
              choices: ["9y", "4x", "y²", "4"],
              answer: "9y",
              hints: [
                "Like terms must have exactly the same letter part, including the power.",
                "The coefficient is allowed to be different — only the letter part must match.",
                "You are looking for another plain y term.",
              ],
              explanation:
                "**9y** has exactly the same letter part as 4y — a single y — so they are like terms and could be combined into 13y. The term 4x uses a different letter, y² has a different power, and 4 is a constant with no letter at all.",
              skill: "Simplifying expressions",
              difficulty: 1,
              misconception:
                "Matching terms by their coefficient (both starting with 4) instead of by their letter part.",
            },
            {
              id: "et-q4",
              type: "numeric",
              prompt: "If x = 5, what is the value of 3x + 4?",
              answer: "19",
              hints: [
                "Substituting means replacing the letter with its number.",
                "Remember 3x means 3 multiplied by x, not the digits written together.",
                "Work out 3 × 5 first, then add 4.",
              ],
              explanation:
                "Replace x with 5: the expression 3x + 4 becomes 3 × 5 + 4 = 15 + 4 = **19**. The classic trap is reading 3x as the digits '35' — the multiplication sign is invisible but always there.",
              skill: "Substitution",
              difficulty: 1,
              misconception:
                "Treating 3x with x = 5 as the number 35 instead of 3 × 5.",
            },
            {
              id: "et-q5",
              type: "numeric",
              prompt: "If a = 4 and b = 3, find the value of 2a + 5b.",
              answer: "23",
              hints: [
                "Substitute each letter with its own value — keep a and b separate.",
                "Work out 2 × 4 and 5 × 3 as two separate calculations.",
                "Add the two results together at the end.",
              ],
              explanation:
                "Substituting gives 2 × 4 + 5 × 3 = 8 + 15 = **23**. Multiplication happens before addition, and each variable keeps its own value — swapping them (2 × 3 + 5 × 4 = 26) is the mistake to watch for.",
              skill: "Substitution",
              difficulty: 2,
              misconception:
                "Swapping the values of a and b, or adding everything before multiplying.",
            },
            {
              id: "et-q6",
              type: "mcq",
              prompt: "Simplify 6m + 2n - m + 3n.",
              choices: ["5m + 5n", "7m + 5n", "10mn", "5m + n"],
              answer: "5m + 5n",
              hints: [
                "Sort the terms into two piles: m-terms and n-terms.",
                "Remember that −m means −1m, thanks to the invisible coefficient.",
                "Combine 6m − m, then separately combine 2n + 3n.",
              ],
              explanation:
                "Collect the m-terms: 6m − m = 5m (the lone m counts as 1m). Collect the n-terms: 2n + 3n = 5n. The result is **5m + 5n**, and it cannot be squashed further — m's and n's are different kinds of term, so 10mn is not allowed.",
              skill: "Simplifying expressions",
              difficulty: 2,
              misconception:
                "Merging unlike terms into a single mn term, or forgetting that a lone m has coefficient 1.",
            },
            {
              id: "et-q7",
              type: "numeric",
              prompt: "If x = 4, find the value of 2x² + 1.",
              answer: "33",
              hints: [
                "Order of operations: deal with the power before the multiplication.",
                "Square x first — work out 4² on its own.",
                "Multiply the squared result by 2, then add 1.",
              ],
              explanation:
                "The expression 2x² means 2 × (x²). Square first: 4² = 16. Then multiply: 2 × 16 = 32. Finally add 1 to get **33**. Multiplying before squaring — (2 × 4)² + 1 = 65 — is the most common error, because it breaks the order of operations.",
              skill: "Substitution",
              difficulty: 3,
              misconception:
                "Calculating (2x)² instead of 2(x²), i.e. multiplying by 2 before squaring.",
            },
            {
              id: "et-q8",
              type: "text",
              prompt:
                "Fill in the missing word: terms that have exactly the same letter part are called ______ terms.",
              answer: "like",
              acceptable: ["like", "Like"],
              hints: [
                "The word also means 'similar' in everyday English.",
                "3x and 7x are this kind of term.",
                "You collect ______ terms when simplifying an expression.",
              ],
              explanation:
                "They are **like** terms. Terms with identical letter parts — such as 3x and 7x — are 'alike', so they can be collected into a single term. Unlike terms, such as 3x and 3y, must stay separate.",
              skill: "Simplifying expressions",
              difficulty: 1,
            },
          ],
        },
        {
          id: "one-step-equations",
          title: "Solving One-Step Equations",
          minutes: 25,
          objectives: [
            "Explain an equation as a pair of balanced scales",
            "Use inverse operations to isolate the unknown",
            "Solve one-step equations involving addition, subtraction, multiplication and division",
            "Check a solution by substituting it back into the original equation",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Balance Scale",
              body:
                "Picture an old-fashioned balance scale, perfectly level. On the left pan sits a sealed bag holding x marbles plus 3 loose marbles; on the right pan sit 10 marbles. Level pans mean equal weights, which is exactly what the equation `x + 3 = 10` says.\n\nThe golden rule of equations is the golden rule of balances: **whatever you do to one side, you must do to the other**. Remove 3 marbles from the left pan only, and the scale tips — the equality is broken. Remove 3 from *both* pans and the scale stays level, leaving the bag alone opposite 7 marbles. The bag holds 7.",
            },
            {
              kind: "example",
              title: "Undoing with Inverse Operations",
              body:
                "Every operation has an **inverse** that undoes it: subtraction undoes addition, and division undoes multiplication. Solving an equation means using the inverse to peel the unknown free.\n\nTo solve `x + 7 = 12`, undo the +7 by subtracting 7 from both sides: x = 12 − 7 = **5**.\n\nTo solve `4x = 28`, remember 4x means 4 × x, so undo the multiplication by dividing both sides by 4: x = 28 ÷ 4 = **7**.\n\nTo solve `x/4 = 8`, the x has been divided by 4, so multiply both sides by 4: x = 8 × 4 = **32**. In every case, one well-chosen inverse operation leaves x standing alone.",
            },
            {
              kind: "tip",
              title: "Check by Substituting Back",
              body:
                "A solution comes with a free, instant test: substitute it back into the *original* equation and see whether both sides really are equal.\n\nSolved `x + 7 = 12` and got x = 5? Check: 5 + 7 = 12. Level scales — correct. If you had slipped and written x = 19 (adding instead of subtracting), the check would expose it immediately: 19 + 7 = 26, nowhere near 12. Thirty seconds of checking turns 'I think it's right' into 'I know it's right'.",
            },
            {
              kind: "realworld",
              title: "Mystery Numbers in Real Life",
              body:
                "One-step equations hide inside everyday puzzles. You know a cinema ticket plus a ₹60 drink cost ₹260 in total, so the ticket satisfies `t + 60 = 260`. Six identical pizzas cost ₹1200 between friends, so each pizza satisfies `6p = 1200`.\n\nWriting the equation is often the real skill: read the story, name the mystery number with a letter, and translate the facts into symbols. Once the equation is written, the balance-scale method does the rest.",
            },
          ],
          vocabulary: [
            { term: "equation", definition: "A statement that two expressions are equal, joined by an equals sign, e.g. x + 3 = 10." },
            { term: "solve", definition: "To find the value of the unknown that makes an equation true." },
            { term: "inverse operation", definition: "The operation that undoes another: subtraction undoes addition, division undoes multiplication." },
            { term: "solution", definition: "The value of the unknown that balances the equation." },
          ],
          questions: [
            {
              id: "ose-q1",
              type: "numeric",
              prompt: "Solve x + 9 = 16. What is x?",
              answer: "7",
              hints: [
                "Think of balanced scales — x plus 9 marbles on one side, 16 on the other.",
                "Undo the +9 with its inverse operation, applied to both sides.",
                "Subtract 9 from 16.",
              ],
              explanation:
                "The x has 9 added to it, so undo that by subtracting 9 from both sides: x = 16 − 9 = **7**. Check by substituting back: 7 + 9 = 16, so the scales balance and the solution is confirmed.",
              skill: "One-step equations",
              difficulty: 1,
              misconception:
                "Adding 9 instead of subtracting, giving 25 — using the operation instead of its inverse.",
            },
            {
              id: "ose-q2",
              type: "numeric",
              prompt: "Solve x - 6 = 11. What is x?",
              answer: "17",
              hints: [
                "The x currently has 6 taken away from it.",
                "Undo subtraction with its inverse: add the same amount to both sides.",
                "Add 6 to 11.",
              ],
              explanation:
                "To undo the −6, add 6 to both sides: x = 11 + 6 = **17**. Check: 17 − 6 = 11, which matches the original equation exactly. Subtracting again (giving 5) is the usual slip — always reach for the *inverse* of what has been done to x.",
              skill: "One-step equations",
              difficulty: 1,
              misconception:
                "Subtracting 6 from 11 to get 5, instead of using the inverse operation.",
            },
            {
              id: "ose-q3",
              type: "numeric",
              prompt: "Solve 5x = 45. What is x?",
              answer: "9",
              hints: [
                "5x means 5 multiplied by x.",
                "Undo multiplication with its inverse operation on both sides.",
                "Divide 45 by 5.",
              ],
              explanation:
                "Since 5x means 5 × x, divide both sides by 5: x = 45 ÷ 5 = **9**. Check: 5 × 9 = 45. Subtracting 5 (to get 40) is the misconception to avoid — the 5 is *multiplying* x, so only division can undo it.",
              skill: "One-step equations",
              difficulty: 1,
              misconception:
                "Subtracting 5 instead of dividing by 5, because the inverse of the wrong operation was used.",
            },
            {
              id: "ose-q4",
              type: "numeric",
              prompt: "Solve x/4 = 8. What is x?",
              answer: "32",
              hints: [
                "The expression x/4 means x divided by 4.",
                "Undo division with its inverse: multiply both sides by the same number.",
                "Multiply 8 by 4.",
              ],
              explanation:
                "Here x has been divided by 4, so multiply both sides by 4: x = 8 × 4 = **32**. Check: 32 ÷ 4 = 8, exactly as the equation requires. Dividing again (getting 2) comes from repeating the operation instead of reversing it.",
              skill: "One-step equations",
              difficulty: 2,
              misconception:
                "Dividing 8 by 4 to get 2, instead of multiplying to undo the division.",
            },
            {
              id: "ose-q5",
              type: "mcq",
              prompt:
                "To solve m + 13 = 21, what should you do to both sides of the equation?",
              choices: ["Subtract 13", "Add 13", "Divide by 13", "Subtract 21"],
              answer: "Subtract 13",
              hints: [
                "Ask: what has been done to m, and what operation undoes it?",
                "m has 13 added to it, so you need the inverse of addition.",
                "The goal is to leave m completely alone on the left side.",
              ],
              explanation:
                "The unknown m has 13 *added* to it, so the inverse operation — **subtracting 13** from both sides — isolates it: m = 21 − 13 = 8. Adding 13 would bury m deeper, and dividing by 13 undoes multiplication, which never happened here.",
              skill: "One-step equations",
              difficulty: 1,
              misconception:
                "Choosing the same operation rather than the inverse, or operating on only one side.",
            },
            {
              id: "ose-q6",
              type: "mcq",
              prompt:
                "Tara thinks of a number, multiplies it by 6 and gets 42. Which equation describes this?",
              choices: ["6n = 42", "n + 6 = 42", "n/6 = 42", "n - 6 = 42"],
              answer: "6n = 42",
              hints: [
                "Let n stand for Tara's mystery number and translate the story word by word.",
                "'Multiplies it by 6' tells you which operation connects n and 6.",
                "Multiplication of a number and a letter is written with no symbol between them.",
              ],
              explanation:
                "Calling the number n, 'multiplies it by 6' gives 6 × n, written **6n**, and 'gets 42' supplies the equals sign: 6n = 42. Solving it gives n = 7. The other options describe adding 6, dividing by 6 or subtracting 6 — different stories entirely.",
              skill: "One-step equations",
              difficulty: 2,
              misconception:
                "Translating 'multiplies by 6' as adding 6, or writing the division the wrong way round.",
            },
            {
              id: "ose-q7",
              type: "numeric",
              prompt: "Solve 7x = 3.5. What is x?",
              answer: "0.5",
              hints: [
                "The method is the same even when the numbers involve decimals.",
                "Divide both sides by 7.",
                "Ask yourself: 7 times what gives 3.5? The answer is less than 1.",
              ],
              explanation:
                "Divide both sides by 7: x = 3.5 ÷ 7 = **0.5**. Check: 7 × 0.5 = 3.5. Do not let the decimal rattle you — solutions are allowed to be smaller than 1, and here 7 lots of one half make three and a half.",
              skill: "One-step equations",
              difficulty: 3,
              misconception:
                "Assuming the answer must be a whole number, or multiplying 3.5 by 7 to get 24.5.",
            },
            {
              id: "ose-q8",
              type: "numeric",
              prompt: "Solve 24 = x - 9. What is x?",
              answer: "33",
              hints: [
                "The unknown is on the right this time, but the balance rule is unchanged.",
                "x has 9 subtracted from it, so apply the inverse to both sides.",
                "Add 9 to 24.",
              ],
              explanation:
                "An equation reads perfectly well in either direction: 24 = x − 9 is the same statement as x − 9 = 24. Add 9 to both sides: x = 24 + 9 = **33**. Check: 33 − 9 = 24. The side the unknown sits on changes nothing about the method.",
              skill: "One-step equations",
              difficulty: 2,
              misconception:
                "Being thrown by the unknown appearing on the right, and subtracting 9 to get 15.",
            },
          ],
        },
        {
          id: "two-step-equations",
          title: "Solving Two-Step Equations",
          minutes: 30,
          objectives: [
            "Solve two-step equations by applying inverse operations in the correct order",
            "Solve equations of the forms ax + b = c and x/a + b = c",
            "Form a two-step equation from a real-life problem and solve it",
            "Verify solutions by substituting back into the original equation",
          ],
          sections: [
            {
              kind: "concept",
              title: "Two Locks, Two Keys",
              body:
                "A two-step equation is an unknown locked behind *two* operations. In `3x + 5 = 20`, the x was first multiplied by 3, then 5 was added. To free it, undo the operations **in reverse order** — last on, first off, exactly like taking off shoes before socks.\n\nSo the addition of 5, applied last, is undone first; the multiplication by 3, applied first, is undone last. This reverse-order rule is the only genuinely new idea in this lesson. Every equation here is still a balance: each undoing move must hit both sides equally.",
            },
            {
              kind: "example",
              title: "Worked Example: 3x + 5 = 20",
              body:
                "Solve `3x + 5 = 20`.\n\nStep 1 — undo the +5 by subtracting 5 from both sides: 3x = 15. On the balance scale, five loose marbles have been lifted off each pan, and three identical bags now weigh the same as 15 marbles.\n\nStep 2 — undo the ×3 by dividing both sides by 3: x = 5. Each bag holds 5 marbles.\n\nCheck in the original: 3 × 5 + 5 = 15 + 5 = 20. Both sides match, so **x = 5** is certain, not just hopeful.",
            },
            {
              kind: "example",
              title: "When the Equation Involves Division",
              body:
                "Solve `x/2 - 3 = 4`.\n\nHere x was divided by 2, then 3 was subtracted. Undo in reverse: first add 3 to both sides, giving x/2 = 7. Then multiply both sides by 2, giving x = 14.\n\nCheck: 14 ÷ 2 − 3 = 7 − 3 = 4. Perfect. Whatever the mix of operations, the recipe holds: deal with the added or subtracted number first, then unwrap the multiplication or division sitting closest to x.",
            },
            {
              kind: "realworld",
              title: "Taxi Fares and Phone Plans",
              body:
                "Real prices are often two-step expressions in disguise. A taxi charging £2.50 to start plus £1.50 per kilometre costs `2.5 + 1.5k` pounds for k kilometres. If the meter reads £10 at the end, the journey satisfies `1.5k + 2.5 = 10` — a two-step equation whose solution reveals the distance.\n\nPhone contracts (fixed fee plus a rate per gigabyte), gym memberships (joining fee plus a monthly rate) and delivery charges all follow the same *fixed part plus rate times amount* pattern. Learn to spot it, and half the equation writes itself.",
            },
            {
              kind: "tip",
              title: "Keep Your Work Vertical",
              body:
                "Write each new version of the equation directly below the last, equals signs lined up in a neat column, with a note of the move you made alongside. `3x + 5 = 20`, then `3x = 15` (subtracted 5), then `x = 5` (divided by 3).\n\nThis layout makes errors easy to spot, earns method marks even if a slip creeps in, and trains the habit every future algebra topic depends on. Untidy algebra is not a style problem — it is where wrong answers come from.",
            },
          ],
          vocabulary: [
            { term: "two-step equation", definition: "An equation needing two inverse operations to solve, e.g. 3x + 5 = 20." },
            { term: "unknown", definition: "The letter whose value the equation is hiding — the thing you solve for." },
            { term: "inverse operations", definition: "Operation pairs that undo each other, applied in reverse order to unwrap the unknown." },
            { term: "verify", definition: "To confirm a solution by substituting it back into the original equation." },
          ],
          questions: [
            {
              id: "tse-q1",
              type: "numeric",
              prompt: "Solve 2x + 3 = 11. What is x?",
              answer: "4",
              hints: [
                "Undo the operations in reverse order: the +3 came last, so remove it first.",
                "Subtract 3 from both sides to get a one-step equation.",
                "You should reach 2x = 8 — one division finishes the job.",
              ],
              explanation:
                "Subtract 3 from both sides: 2x = 8. Divide both sides by 2: x = **4**. Check in the original equation: 2 × 4 + 3 = 8 + 3 = 11, so the solution balances perfectly.",
              skill: "Two-step equations",
              difficulty: 1,
              misconception:
                "Dividing by 2 before removing the +3, which tangles the 3 into the division.",
            },
            {
              id: "tse-q2",
              type: "numeric",
              prompt: "Solve 3x - 4 = 17. What is x?",
              answer: "7",
              hints: [
                "The x was multiplied by 3, then 4 was subtracted — undo in reverse order.",
                "Start by adding 4 to both sides.",
                "That leaves 3x = 21; divide to finish.",
              ],
              explanation:
                "Add 4 to both sides: 3x = 21. Divide by 3: x = **7**. Check: 3 × 7 − 4 = 21 − 4 = 17. Notice the first move was *adding* 4, because the inverse of subtraction is addition.",
              skill: "Two-step equations",
              difficulty: 1,
              misconception:
                "Subtracting 4 instead of adding it, giving 3x = 13 and a non-whole answer.",
            },
            {
              id: "tse-q3",
              type: "numeric",
              prompt: "Solve 5x + 2 = 42. What is x?",
              answer: "8",
              hints: [
                "Strip away the constant term first, then deal with the coefficient.",
                "Subtract 2 from both sides.",
                "That gives 5x = 40 — one more step.",
              ],
              explanation:
                "Subtract 2 from both sides: 5x = 40. Divide by 5: x = **8**. Substituting back, 5 × 8 + 2 = 40 + 2 = 42, so the balance holds and the answer is verified.",
              skill: "Two-step equations",
              difficulty: 2,
              misconception:
                "Dividing 42 by 5 first and then trying to patch up the +2 afterwards.",
            },
            {
              id: "tse-q4",
              type: "mcq",
              prompt:
                "What should the FIRST step be when solving 4x - 7 = 21?",
              choices: [
                "Add 7 to both sides",
                "Subtract 7 from both sides",
                "Divide both sides by 4",
                "Multiply both sides by 4",
              ],
              answer: "Add 7 to both sides",
              hints: [
                "Undo operations in reverse order — deal with whatever was done to x last.",
                "The −7 was applied after the ×4, so it must be removed first.",
                "What is the inverse of subtracting 7?",
              ],
              explanation:
                "Building the expression, x was multiplied by 4 first and then 7 was subtracted, so unwrapping starts with the subtraction: **add 7 to both sides**, giving 4x = 28, then divide by 4 for x = 7. Dividing by 4 first would force you to divide the 7 as well, inviting fraction errors.",
              skill: "Two-step equations",
              difficulty: 1,
              misconception:
                "Dividing first because the 4 is written first, or subtracting 7 instead of adding it.",
            },
            {
              id: "tse-q5",
              type: "numeric",
              prompt: "Solve x/3 + 5 = 9. What is x?",
              answer: "12",
              hints: [
                "x was divided by 3 and then 5 was added — reverse that order to undo it.",
                "Subtract 5 from both sides first.",
                "You should reach x/3 = 4; multiply to free the x.",
              ],
              explanation:
                "Subtract 5 from both sides: x/3 = 4. Multiply both sides by 3: x = **12**. Check: 12 ÷ 3 + 5 = 4 + 5 = 9. The division sat closest to x, so it was the last thing to be undone.",
              skill: "Two-step equations",
              difficulty: 2,
              misconception:
                "Multiplying by 3 before removing the +5, which wrongly turns the 5 into 15.",
            },
            {
              id: "tse-q6",
              type: "numeric",
              prompt:
                "A taxi charges £2.50 plus £1.50 per kilometre. A journey costs exactly £10.00. How many kilometres was the journey?",
              answer: "5",
              hints: [
                "Write the equation first: fixed charge plus rate times kilometres equals the total.",
                "The equation is 1.5k + 2.5 = 10 — subtract the fixed charge from both sides.",
                "That leaves 1.5k = 7.5; divide by the rate per kilometre.",
              ],
              explanation:
                "With k kilometres, the fare is 1.5k + 2.5 = 10. Subtract 2.50 from both sides: 1.5k = 7.5. Divide by 1.5: k = **5 kilometres**. Check: 5 × £1.50 = £7.50, plus the £2.50 starting charge, makes exactly £10.",
              skill: "Two-step equations",
              difficulty: 3,
              misconception:
                "Dividing the whole £10 by £1.50 and forgetting the fixed charge must come off first.",
            },
            {
              id: "tse-q7",
              type: "mcq",
              prompt: "Which equation has the solution x = 6?",
              choices: ["4x - 9 = 15", "2x + 1 = 11", "3x + 2 = 17", "x/2 + 4 = 6"],
              answer: "4x - 9 = 15",
              hints: [
                "You do not need to solve all four — substitution is faster.",
                "Replace x with 6 in each equation and see which one balances.",
                "Try the first option: work out 4 × 6 − 9.",
              ],
              explanation:
                "Substitute x = 6 into each: 4 × 6 − 9 = 24 − 9 = **15**, which matches, so 4x − 9 = 15 is the one. The others fail: 2 × 6 + 1 = 13 (not 11), 3 × 6 + 2 = 20 (not 17), and 6 ÷ 2 + 4 = 7 (not 6). Substitution is often the quickest way to test a claimed solution.",
              skill: "Two-step equations",
              difficulty: 2,
              misconception:
                "Trying to solve every equation from scratch instead of substituting the given value.",
            },
            {
              id: "tse-q8",
              type: "numeric",
              prompt: "Solve 10 - 2x = 4. What is x?",
              answer: "3",
              hints: [
                "Treat the term 2x as one block being subtracted from 10.",
                "Subtract 10 from both sides, or move 2x across — either way, find what 2x must equal.",
                "10 minus what number leaves 4? Then divide that number by 2.",
              ],
              explanation:
                "If 10 − 2x = 4, then 2x must be the amount that takes 10 down to 4, so 2x = 6 and x = **3**. Check: 10 − 2 × 3 = 10 − 6 = 4. The subtraction sitting *in front of* the x-term is what makes this one trickier — keep 2x together as a single block and the equation behaves.",
              skill: "Two-step equations",
              difficulty: 3,
              misconception:
                "Ignoring that 2x is subtracted and solving 2x + 10 = 4, or dropping the sign to get x = 7.",
            },
          ],
        },
      ],
    },

    // ------------------------------------------------------------------
    // UNIT 3 — PERCENTAGES & MONEY
    // ------------------------------------------------------------------
    {
      id: "percentages-money",
      title: "Percentages & Money",
      description:
        "Sales, tax, tips, profit and interest — the mathematics that guards your wallet. Master percentages and money can never fool you.",
      color: "#34d399",
      band: "g6-8",
      lessons: [
        {
          id: "percentages-of-amounts",
          title: "Percentages of Amounts",
          minutes: 25,
          objectives: [
            "Convert fluently between percentages, fractions and decimals",
            "Find percentages of amounts using 10% and 5% building blocks",
            "Use decimal multipliers to calculate any percentage of an amount",
            "Estimate first to sanity-check every percentage answer",
          ],
          sections: [
            {
              kind: "concept",
              title: "Per Cent Means Per Hundred",
              body:
                "*Per cent* is Latin for **per hundred**, so 45% simply means 45 out of every 100 — the fraction 45/100, or the decimal 0.45. Percentages, fractions and decimals are three costumes for the same number, and fluent movers switch between them constantly: 50% = 1/2 = 0.5, and 25% = 1/4 = 0.25.\n\nPicture a bar model split into 100 tiny equal slices. Shading 45 of them shows 45%. The bar makes one truth obvious: 100% is always the *whole thing*, so a percentage above 100 means more than one whole, and 200% of something is double it.",
            },
            {
              kind: "example",
              title: "The 10% Building Blocks",
              body:
                "Finding **10%** is effortless — just divide by 10 — and from that one block you can build almost any percentage in your head.\n\nTake 35% of 60. First, 10% of 60 is 6. Then 30% is three blocks: 3 × 6 = 18. And 5% is half a block: 6 ÷ 2 = 3. Stack them: 18 + 3 = **21**. So 35% of 60 is 21, found without touching a calculator.\n\nOther handy blocks: 1% (divide by 100), 50% (halve), 25% (halve twice). Combining blocks like Lego is the fastest mental method there is.",
            },
            {
              kind: "concept",
              title: "The Multiplier Method",
              body:
                "For calculator work there is an even more direct route. Since 45% = 0.45, and *of* means multiply, **45% of 80** is just 0.45 × 80 = 36. The decimal 0.45 is called the **multiplier**.\n\nOne multiplication, no stages, no stacking — and this idea becomes a superpower in the next lesson, where whole percentage increases and decreases collapse into a single multiplier too. To find any percentage of any amount: convert the percentage to a decimal, then multiply.",
            },
            {
              kind: "tip",
              title: "Estimate Before You Calculate",
              body:
                "Before computing, pin down roughly what the answer *should* be. Asked for 48% of 210? That is nearly 50%, or about half, so expect something close to 105. If your calculation returns 10.08 or 1008, a decimal point has clearly wandered.\n\nThis ten-second habit catches the vast majority of percentage errors, because most of them are misplaced decimal points — and an estimate spots those instantly.",
            },
            {
              kind: "realworld",
              title: "Percentages Run Your Day",
              body:
                "Your phone reports its battery as a percentage. Sales promise 30% off. Exam results, weather forecasts, screen brightness, loading bars, nutrition labels and football possession stats — all percentages.\n\nThey dominate because they put everything on the same 0-to-100 scale, making wildly different things instantly comparable. Knowing that 40% of a 20-hour battery is 8 hours, or that 30% off £50 saves £15, turns you from a reader of numbers into someone the numbers cannot mislead.",
            },
          ],
          vocabulary: [
            { term: "percentage", definition: "A number of parts per hundred; 45% means 45 out of every 100." },
            { term: "multiplier", definition: "The decimal form of a percentage used to multiply, e.g. 0.45 for 45%." },
            { term: "equivalent forms", definition: "The matching fraction, decimal and percentage for the same value, e.g. 1/2 = 0.5 = 50%." },
            { term: "estimate", definition: "A rough answer found first, used to check the exact answer is sensible." },
          ],
          questions: [
            {
              id: "poa-q1",
              type: "numeric",
              prompt: "Find 10% of 240.",
              answer: "24",
              hints: [
                "10% is one tenth of the whole amount.",
                "Finding one tenth means dividing by 10.",
                "Divide 240 by 10 — the digits stay the same but shift once.",
              ],
              explanation:
                "10% means 10 out of 100, which is one tenth. One tenth of 240 is 240 ÷ 10 = **24**. This single move is the building block for a huge range of mental percentage calculations.",
              skill: "Percentages of amounts",
              difficulty: 1,
              misconception:
                "Dividing by 100 instead of 10, giving 2.4.",
            },
            {
              id: "poa-q2",
              type: "numeric",
              prompt: "Find 35% of 60.",
              answer: "21",
              hints: [
                "Build 35% out of easy blocks: three lots of 10% plus one 5%.",
                "10% of 60 is 6, so 30% is three times that.",
                "5% is half of the 10% block — add it to your 30%.",
              ],
              explanation:
                "10% of 60 is 6, so 30% is 3 × 6 = 18, and 5% is half of 6, which is 3. Adding the blocks: 18 + 3 = **21**. The multiplier route agrees: 0.35 × 60 = 21.",
              skill: "Percentages of amounts",
              difficulty: 2,
              misconception:
                "Finding 30% or 40% by rounding the blocks, or misplacing the decimal in 0.35 × 60.",
            },
            {
              id: "poa-q3",
              type: "mcq",
              prompt: "Which is the correct decimal multiplier for 45%?",
              choices: ["0.45", "4.5", "45", "0.045"],
              answer: "0.45",
              hints: [
                "Per cent means per hundred, so convert by dividing by 100.",
                "Work out 45 ÷ 100.",
                "Dividing by 100 moves the digits two places smaller.",
              ],
              explanation:
                "45% means 45/100, and 45 ÷ 100 = **0.45**. Multiplying any amount by 0.45 finds 45% of it in one step. The options 4.5 and 0.045 come from moving the decimal point one place too few or too many — exactly the error estimation catches.",
              skill: "Percentages of amounts",
              difficulty: 1,
              misconception:
                "Dividing by 10 instead of 100, or not converting the percentage at all.",
            },
            {
              id: "poa-q4",
              type: "mcq",
              prompt: "Which of these values is the largest?",
              choices: ["3/5", "55%", "0.58", "1/2"],
              answer: "3/5",
              hints: [
                "Comparing mixed forms is hard — convert everything to the same form first.",
                "Turn each one into a decimal: divide the fractions out and shift the percentage.",
                "As decimals the four values are 0.6, 0.55, 0.58 and 0.5.",
              ],
              explanation:
                "Convert everything to decimals: 3/5 = 0.6, 55% = 0.55, 0.58 stays as it is, and 1/2 = 0.5. The largest is 0.6, which is **3/5**. Whenever forms are mixed, converting to one common form makes the comparison trivial.",
              skill: "Percentages of amounts",
              difficulty: 2,
              misconception:
                "Comparing the raw numbers 3, 55 and 58 without converting to a common form.",
            },
            {
              id: "poa-q5",
              type: "numeric",
              prompt: "Find 15% of £80. Give your answer in pounds.",
              answer: "12",
              hints: [
                "Split 15% into 10% plus 5%.",
                "10% of £80 is £8 — and 5% is half of the 10% amount.",
                "Add the two blocks together.",
              ],
              explanation:
                "10% of £80 is £8, and 5% is half of that, £4. Together, 15% is 8 + 4 = **£12**. This is exactly how to work out a 15% tip at speed — no calculator required.",
              skill: "Percentages of amounts",
              difficulty: 2,
              misconception:
                "Halving the 10% block incorrectly, or finding 1.5% by slipping a decimal place.",
            },
            {
              id: "poa-q6",
              type: "text",
              prompt: "Fill in the missing word: 'per cent' literally means 'per ______'.",
              answer: "hundred",
              acceptable: ["hundred", "Hundred", "100", "one hundred"],
              hints: [
                "Think about what the % symbol counts out of.",
                "A century has this many years, and 'cent' shares the same Latin root.",
                "50% means 50 out of every ______.",
              ],
              explanation:
                "Per cent means per **hundred** — from the Latin *centum*. The same root appears in *century* (100 years) and *centimetre* (a hundredth of a metre). Every percentage is simply a count out of 100.",
              skill: "Percentages of amounts",
              difficulty: 1,
            },
            {
              id: "poa-q7",
              type: "numeric",
              prompt:
                "In a school of 450 students, 72% voted in the student council election. How many students voted?",
              answer: "324",
              hints: [
                "Use the multiplier method: convert 72% to a decimal first.",
                "Multiply 450 by 0.72.",
                "Estimate to check: 72% is close to three quarters, and three quarters of 450 is 337.5, so expect something near that.",
              ],
              explanation:
                "The multiplier for 72% is 0.72, so the number of voters is 0.72 × 450 = **324**. The estimate confirms it: three quarters of 450 would be 337.5, and 324 sits just below that — exactly where 72% should land.",
              skill: "Percentages of amounts",
              difficulty: 3,
              misconception:
                "Multiplying by 7.2 or 72 because the percentage was not converted to a decimal.",
            },
            {
              id: "poa-q8",
              type: "mcq",
              prompt:
                "A phone battery shows 40%. A full battery lasts 20 hours. Roughly how much use is left?",
              choices: ["8 hours", "4 hours", "12 hours", "16 hours"],
              answer: "8 hours",
              hints: [
                "You need 40% of the full 20 hours.",
                "Find 10% of 20 hours first, then take four of those blocks.",
                "10% of 20 is 2 — multiply by 4.",
              ],
              explanation:
                "40% of 20 hours: 10% is 2 hours, so 40% is 4 × 2 = **8 hours**. The answer 12 hours is what has already been *used* (the missing 60%) — a reminder to check whether a question asks about the part remaining or the part gone.",
              skill: "Percentages of amounts",
              difficulty: 2,
              misconception:
                "Calculating the 60% already used instead of the 40% remaining.",
            },
          ],
        },
        {
          id: "percentage-change-profit-loss",
          title: "Percentage Change, Profit & Loss",
          minutes: 30,
          objectives: [
            "Increase and decrease an amount by a given percentage",
            "Use a single decimal multiplier for any percentage change",
            "Calculate percentage change, profit and loss from original and new values",
            "Always compare change against the original value, never the new one",
          ],
          sections: [
            {
              kind: "concept",
              title: "One Multiplier Does It All",
              body:
                "To increase £50 by 20% you could find the 20% (£10) and add it on — two steps. The professional shortcut does it in one: after a 20% increase you have 100% + 20% = **120%** of the original, so multiply by **1.20**. Indeed 50 × 1.2 = 60.\n\nDecreases work the same way in reverse. A 15% decrease leaves 100% − 15% = 85%, so multiply by **0.85**. The multiplier tells its own story at a glance: bigger than 1 means the amount grew, smaller than 1 means it shrank.",
            },
            {
              kind: "example",
              title: "Worked: A Rise and a Fall",
              body:
                "A £50 jacket rises in price by 20%. New price: 50 × 1.20 = **£60**. Check the long way: 20% of 50 is 10, and 50 + 10 = 60. Same answer, half the work.\n\nA £80 pair of trainers is reduced by 15% in a sale. Multiplier: 1 − 0.15 = 0.85. New price: 80 × 0.85 = **£68**. Long way: 10% of 80 is 8, and 5% is 4, so the reduction is £12, leaving 80 − 12 = 68. The multiplier method matters most when changes get stacked — as they will, very soon.",
            },
            {
              kind: "concept",
              title: "Profit, Loss and Percentage Change",
              body:
                "Buy a skateboard for £40, sell it for £50, and the **profit** is £10. But is that a good deal? Percentages give the honest answer: **percentage change = change ÷ original × 100**. Here 10 ÷ 40 × 100 = **25%** profit.\n\nSell for less than you paid and the difference is a **loss**, computed the same way. The one non-negotiable rule: divide by the **original** value — what it was *before* the change. Dividing £10 by the selling price of £50 would give 20%, which sounds plausible and is simply wrong.",
            },
            {
              kind: "tip",
              title: "Original Means 'Before'",
              body:
                "In every change problem, pause and ask: *what was the value before anything happened?* That is the original, and it is always the bottom of the fraction.\n\nA price going from £25 to £30 is a change of £5 measured against the original £25 — a 20% increase. The same £5 against the new £30 would give 16.7%, a different (and incorrect) number. When an answer to a percentage-change question looks slightly off from what you expected, dividing by the wrong value is the first suspect.",
            },
            {
              kind: "realworld",
              title: "The Reseller's Arithmetic",
              body:
                "Sneaker resellers, market traders and online shops live on percentage change. A reseller buying trainers at £80 and selling at £100 makes 20 ÷ 80 × 100 = 25% profit; a rival buying at £90 and selling at £108 makes 18 ÷ 90 × 100 = 20%. Percentage profit reveals who ran the sharper trade, even when the pound amounts differ.\n\nNews headlines use the same tool — *house prices up 3%*, *game downloads fall 12%* — because percentages compare fairly across completely different sizes. Understanding them means understanding most of the numbers in the news.",
            },
          ],
          vocabulary: [
            { term: "percentage change", definition: "The change divided by the original value, times 100." },
            { term: "profit", definition: "Money gained when something sells for more than it cost." },
            { term: "loss", definition: "Money lost when something sells for less than it cost." },
            { term: "original value", definition: "The value before a change — always the number you divide by." },
            { term: "multiplier", definition: "One decimal that applies a whole change, e.g. 1.2 for +20% or 0.85 for −15%." },
          ],
          questions: [
            {
              id: "pcl-q1",
              type: "numeric",
              prompt: "Increase 60 by 25%.",
              answer: "75",
              hints: [
                "After a 25% increase you have 125% of the original.",
                "Either find 25% of 60 and add it on, or multiply 60 by 1.25.",
                "25% of 60 is a quarter of 60.",
              ],
              explanation:
                "A quarter of 60 is 15, so increasing 60 by 25% gives 60 + 15 = **75**. The multiplier route is one step: 60 × 1.25 = 75. Both methods must always agree — if they do not, one of them has a slip.",
              skill: "Percentage change",
              difficulty: 1,
              misconception:
                "Finding 25% (15) and giving that as the answer instead of adding it to the original.",
            },
            {
              id: "pcl-q2",
              type: "numeric",
              prompt: "Decrease £120 by 30%. Give your answer in pounds.",
              answer: "84",
              hints: [
                "After a 30% decrease, what percentage of the original remains?",
                "You keep 70%, so the multiplier is 0.70.",
                "Multiply 120 by 0.7, or find 30% of 120 and subtract it.",
              ],
              explanation:
                "A 30% decrease leaves 70%, so the new amount is 120 × 0.70 = **£84**. Checking the long way: 10% of 120 is 12, so 30% is 36, and 120 − 36 = 84. Both roads lead to the same place.",
              skill: "Percentage change",
              difficulty: 2,
              misconception:
                "Giving the reduction (£36) as the answer, or multiplying by 0.3 instead of 0.7.",
            },
            {
              id: "pcl-q3",
              type: "mcq",
              prompt: "Which multiplier applies a 15% decrease?",
              choices: ["0.85", "1.15", "0.15", "0.75"],
              answer: "0.85",
              hints: [
                "A decrease means the multiplier must be less than 1.",
                "Subtract the percentage from 100% before converting to a decimal.",
                "100% − 15% leaves what percentage remaining?",
              ],
              explanation:
                "A 15% decrease leaves 100% − 15% = 85% of the original, and 85% as a decimal is **0.85**. The multiplier 1.15 would *increase* by 15%, while 0.15 keeps only 15% — a crushing 85% decrease.",
              skill: "Percentage change",
              difficulty: 1,
              misconception:
                "Using 0.15 for a 15% decrease — that keeps 15% rather than removing it.",
            },
            {
              id: "pcl-q4",
              type: "numeric",
              prompt:
                "A trader buys a skateboard for £40 and sells it for £50. What is her percentage profit? Give your answer as a number without the % sign.",
              answer: "25",
              hints: [
                "First find the profit in pounds: selling price minus cost price.",
                "Percentage profit is the profit divided by the ORIGINAL cost, times 100.",
                "Divide 10 by 40, then multiply by 100.",
              ],
              explanation:
                "The profit is 50 − 40 = £10. As a percentage of the original cost: 10 ÷ 40 × 100 = **25%**. Dividing by the selling price of £50 would give 20% — a classic wrong turn, because percentage change is always measured against what came *before*.",
              skill: "Profit and loss",
              difficulty: 2,
              misconception:
                "Dividing the profit by the selling price instead of the original cost price.",
            },
            {
              id: "pcl-q5",
              type: "numeric",
              prompt:
                "Leo buys a bike for £200 and later sells it for £160. What is his percentage loss? Give your answer as a number without the % sign.",
              answer: "20",
              hints: [
                "Find the loss in pounds first.",
                "Divide the loss by the price Leo originally paid.",
                "Work out 40 ÷ 200, then multiply by 100.",
              ],
              explanation:
                "The loss is 200 − 160 = £40. Against the original price: 40 ÷ 200 × 100 = **20%**. Leo sold the bike for four fifths of what he paid, which is exactly an 80% keep — a 20% loss.",
              skill: "Profit and loss",
              difficulty: 2,
              misconception:
                "Dividing by the selling price of £160, which gives 25% instead of 20%.",
            },
            {
              id: "pcl-q6",
              type: "mcq",
              prompt:
                "A video game's price rises from £25 to £30. What is the percentage increase?",
              choices: ["20%", "5%", "16.7%", "25%"],
              answer: "20%",
              hints: [
                "Start with the change in pounds between the two prices.",
                "Divide that change by the ORIGINAL price, not the new one.",
                "Work out 5 as a fraction of 25.",
              ],
              explanation:
                "The change is 30 − 25 = £5, measured against the original £25: 5 ÷ 25 × 100 = **20%**. The distractor 16.7% comes from dividing by the *new* price of £30, and 5% confuses the pound change with the percentage change.",
              skill: "Percentage change",
              difficulty: 2,
              misconception:
                "Dividing the change by the new value, or reporting the raw change as a percentage.",
            },
            {
              id: "pcl-q7",
              type: "numeric",
              prompt:
                "A shirt priced at £45 is first increased by 20%, and the new price is then reduced by 10% in a sale. What is the final price? Give your answer in pounds.",
              answer: "48.60",
              acceptable: ["48.6"],
              hints: [
                "Apply the two changes one after the other — they do not simply cancel to +10%.",
                "First multiply £45 by 1.2, then multiply that result by 0.9.",
                "The increase gives £54; now take 10% off that new price.",
              ],
              explanation:
                "The increase: 45 × 1.2 = £54. The reduction then acts on the *new* price: 54 × 0.9 = **£48.60**. Note the net effect is not +10%: the combined multiplier is 1.2 × 0.9 = 1.08, an overall 8% increase, because the 10% cut bites into a larger number than the 20% rise grew from.",
              skill: "Percentage change",
              difficulty: 3,
              misconception:
                "Adding the percentages to get a single +10% change, giving £49.50.",
            },
            {
              id: "pcl-q8",
              type: "text",
              prompt:
                "Fill in the missing word: when you sell something for less than you paid for it, the difference is called a ______.",
              answer: "loss",
              acceptable: ["loss", "Loss", "a loss"],
              hints: [
                "It is the opposite of a profit.",
                "The word also means something you no longer have.",
                "Selling a £200 bike for £160 makes a £40 ______.",
              ],
              explanation:
                "The word is **loss** — the opposite of profit. Selling below the cost price loses money, and the percentage loss is that difference divided by the original cost, times 100.",
              skill: "Profit and loss",
              difficulty: 1,
            },
          ],
        },
        {
          id: "discounts-tax-interest",
          title: "Discounts, Tax & Simple Interest",
          minutes: 30,
          objectives: [
            "Calculate sale prices after a percentage discount",
            "Add sales tax such as VAT to a price using a multiplier",
            "Calculate simple interest over several years",
            "Chain percentage steps correctly in multi-part money problems",
          ],
          sections: [
            {
              kind: "realworld",
              title: "Sale Signs, Decoded",
              body:
                "*25% OFF!* screams the sign — but the till never subtracts a percentage; it multiplies. Paying after a 25% discount means paying 100% − 25% = **75%** of the ticket price. A £32 hoodie becomes 32 × 0.75 = **£24**.\n\nThinking in terms of *what you pay* rather than *what you save* is faster and safer. It also arms you against retail tricks: 50% off followed by *an extra 20% off* is not 70% off. The multipliers 0.5 × 0.8 = 0.4 reveal you pay 40% — a 60% discount. Nice, but not what the sign implied.",
            },
            {
              kind: "concept",
              title: "Sales Tax: The Price That Grows at the Till",
              body:
                "Many countries add a sales tax to the marked price — called **VAT** in the UK (20%), GST elsewhere, and sales tax in the US. Adding tax is a percentage *increase*, so it takes a multiplier bigger than 1.\n\nA £45 game plus 20% VAT costs 45 × 1.20 = **£54**. A £60 restaurant meal with a 5% service charge becomes 60 × 1.05 = **£63**. The pattern never changes: 100% of the price, plus the tax percentage, converted into one decimal multiplier.",
            },
            {
              kind: "concept",
              title: "Simple Interest: Money That Earns Money",
              body:
                "Deposit money in a savings account and the bank pays you **interest** — a percentage of your deposit, added at regular intervals. The starting amount is called the **principal**, and with **simple interest** the same amount is added every year.\n\nSave £500 at 4% simple interest per year: each year earns 4% of 500, which is £20. After 3 years the interest totals 3 × 20 = **£60**, making £560 in the account. In words: interest equals principal, times rate, times time. The same arithmetic runs in reverse for loans — borrow £500 at 4% and *you* pay the £20 a year.",
            },
            {
              kind: "example",
              title: "A Full Shopping Trip",
              body:
                "Real checkout maths chains percentages together. Trainers are marked at £60, a sale takes 25% off, and then 10% tax is added to the sale price.\n\nStep 1 — the discount: 60 × 0.75 = £45. Step 2 — the tax, applied to the *new* price: 45 × 1.10 = **£49.50**.\n\nThe order of operations matters and so does the base: the tax acts on £45, not on the original £60. Chained changes multiply — 0.75 × 1.10 = 0.825, so you pay 82.5% of the ticket price overall. One combined multiplier, and the whole trip collapses into a single calculation.",
            },
            {
              kind: "tip",
              title: "Follow the Money in Steps",
              body:
                "Multi-step money problems reward tidy bookkeeping. Write the running price after every event — ticket price, after discount, after tax — each on its own line with its multiplier alongside.\n\nAnd keep the sense-check reflex from earlier lessons: a discount must make the price fall, tax must make it rise, and interest must grow year by year. If any line of your working moves in the wrong direction, you have caught an error before it cost you marks — or money.",
            },
          ],
          vocabulary: [
            { term: "discount", definition: "A percentage taken off a price; 25% off means you pay 75%." },
            { term: "VAT", definition: "Value Added Tax — a sales tax added to prices, 20% in the UK." },
            { term: "simple interest", definition: "Interest paid as the same fixed percentage of the principal every year." },
            { term: "principal", definition: "The original amount of money saved or borrowed, before any interest." },
            { term: "rate", definition: "The percentage used per year for interest, e.g. 4% per annum." },
          ],
          questions: [
            {
              id: "dti-q1",
              type: "numeric",
              prompt:
                "A £32 hoodie has 25% off in a sale. What is the sale price? Give your answer in pounds.",
              answer: "24",
              hints: [
                "With 25% off, work out what percentage of the price you actually pay.",
                "You pay 75%, so find 75% of £32 — or find 25% and subtract it.",
                "A quarter of 32 is 8.",
              ],
              explanation:
                "25% of £32 is a quarter of it: £8. The sale price is 32 − 8 = **£24**, or in one step 32 × 0.75 = 24. Thinking 'I pay 75%' gets you there with a single multiplication.",
              skill: "Percentages of amounts",
              difficulty: 1,
              misconception:
                "Giving the discount amount (£8) as the answer instead of the price actually paid.",
            },
            {
              id: "dti-q2",
              type: "numeric",
              prompt:
                "A restaurant meal costs £60 before a 5% service charge is added. What is the total bill? Give your answer in pounds.",
              answer: "63",
              hints: [
                "A service charge is a percentage increase on the bill.",
                "Find 5% of £60 and add it on, or use the multiplier 1.05.",
                "10% of 60 is 6 — and 5% is half of that.",
              ],
              explanation:
                "5% of £60 is half of the 10% block: half of £6 is £3. The total bill is 60 + 3 = **£63**, or directly 60 × 1.05 = 63. Multipliers above 1 always signal a price going up.",
              skill: "Tax and interest",
              difficulty: 1,
              misconception:
                "Subtracting the service charge instead of adding it, or answering with just the £3 charge.",
            },
            {
              id: "dti-q3",
              type: "numeric",
              prompt:
                "VAT of 20% is added to a video game priced at £45. What is the total price? Give your answer in pounds.",
              answer: "54",
              hints: [
                "Adding 20% means the final price is 120% of the marked price.",
                "Use the multiplier 1.2, or find 20% of £45 and add it on.",
                "20% of 45 is 9.",
              ],
              explanation:
                "20% of £45 is 45 ÷ 5 = £9, so the total is 45 + 9 = **£54**. The one-step version is 45 × 1.2 = 54. Either way, the game costs £9 more at the till than on the shelf label.",
              skill: "Tax and interest",
              difficulty: 2,
              misconception:
                "Multiplying by 0.2 and giving £9, the tax alone, rather than the full price including tax.",
            },
            {
              id: "dti-q4",
              type: "numeric",
              prompt:
                "Priya saves £500 in an account paying 4% simple interest per year. How much interest does she earn after 3 years? Give your answer in pounds.",
              answer: "60",
              hints: [
                "Simple interest pays the same amount every single year.",
                "First find one year's interest: 4% of £500.",
                "One year earns £20 — now multiply by the number of years.",
              ],
              explanation:
                "One year's interest is 4% of £500: 0.04 × 500 = £20. Simple interest repeats that every year, so 3 years earn 3 × 20 = **£60**, giving £560 in total. In words: principal × rate × time.",
              skill: "Tax and interest",
              difficulty: 2,
              misconception:
                "Finding only one year's interest, or applying 4% three times to a growing balance (that would be compound interest).",
            },
            {
              id: "dti-q5",
              type: "mcq",
              prompt:
                "Which calculation gives the price after 30% off £80?",
              choices: ["80 × 0.7", "80 × 0.3", "80 − 0.3", "80 × 1.3"],
              answer: "80 × 0.7",
              hints: [
                "Decide first what percentage of the price remains after the discount.",
                "You pay 100% − 30% of the price.",
                "Convert the remaining percentage into a decimal multiplier.",
              ],
              explanation:
                "After 30% off you pay 70% of the price, so the sale price is **80 × 0.7** = £56. The calculation 80 × 0.3 finds the £24 *discount* rather than the price, 80 × 1.3 adds 30% as if it were tax, and 80 − 0.3 muddles a percentage with a number of pounds.",
              skill: "Percentage change",
              difficulty: 1,
              misconception:
                "Multiplying by the discount percentage instead of by the percentage you actually pay.",
            },
            {
              id: "dti-q6",
              type: "mcq",
              prompt:
                "£200 is saved at 3% simple interest per year. How much is in the account after 2 years?",
              choices: ["£212", "£12", "£206", "£260"],
              answer: "£212",
              hints: [
                "Work out one year's interest first, then remember there are two years.",
                "3% of £200 is the yearly interest — double it for two years.",
                "The question asks for the TOTAL in the account, principal included.",
              ],
              explanation:
                "One year's interest is 0.03 × 200 = £6, so two years earn £12. The account then holds the principal plus the interest: 200 + 12 = **£212**. Choosing £12 answers a different question (interest only), and £206 stops after a single year.",
              skill: "Tax and interest",
              difficulty: 2,
              misconception:
                "Reporting only the interest, or forgetting the second year of interest.",
            },
            {
              id: "dti-q7",
              type: "numeric",
              prompt:
                "Trainers are marked at £60. A sale gives 25% off, and then 10% tax is added to the sale price. What is the final price? Give your answer in pounds.",
              answer: "49.50",
              acceptable: ["49.5"],
              hints: [
                "Handle the two steps in order: discount first, then tax on the discounted price.",
                "After 25% off, the price is 60 × 0.75.",
                "The sale price is £45 — now increase that by 10%.",
              ],
              explanation:
                "The discount: 60 × 0.75 = £45. The tax then applies to this *new* price: 45 × 1.10 = **£49.50**. Chained changes multiply, so overall you pay 0.75 × 1.1 = 0.825, exactly 82.5% of the marked price — the two percentages never simply add or cancel.",
              skill: "Tax and interest",
              difficulty: 3,
              misconception:
                "Combining −25% and +10% into a single −15% change, or applying the tax to the original £60.",
            },
            {
              id: "dti-q8",
              type: "text",
              prompt:
                "Fill in the missing word: the original amount of money you save or borrow, before any interest, is called the ______.",
              answer: "principal",
              acceptable: ["principal", "Principal", "the principal"],
              hints: [
                "It sounds like the head of a school but is spelt the same way here too.",
                "It means the main or first amount.",
                "In 'interest = ______ × rate × time', it is the missing word.",
              ],
              explanation:
                "The word is **principal** — the original sum saved or borrowed. Interest is always calculated as a percentage of it, and with simple interest the principal never changes, so every year's interest is identical.",
              skill: "Tax and interest",
              difficulty: 1,
            },
          ],
        },
      ],
    },

    // ------------------------------------------------------------------
    // UNIT 4 — DATA & STATISTICS
    // ------------------------------------------------------------------
    {
      id: "data-statistics",
      title: "Data & Statistics",
      description:
        "Turn a jumble of numbers into a clear story — find the typical value, measure how spread out data is, and weigh up chance with charts and probability.",
      color: "#f59e0b",
      band: "g6-8",
      lessons: [
        {
          id: "averages-spread",
          title: "Averages & Spread",
          minutes: 24,
          objectives: [
            "Calculate the mean, median and mode of a data set",
            "Find the range and explain what it says about spread",
            "Choose the most appropriate average for a given situation",
            "Describe how an outlier affects the mean, median and range",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Three Averages",
              body:
                "An **average** is a single number that stands in for a whole set of data — a sensible 'typical' value. There are three different averages, and each tells its own version of the story.\n\nThe **mean** is what most people call *the average*: add up every value, then divide by how many values there are. The **median** is the middle value once the data is placed in order from smallest to largest. The **mode** is simply the value that appears most often — the most fashionable number in the set.\n\nFor the data 3, 4, 4, 6, 9 the mean is (3 + 4 + 4 + 6 + 9) ÷ 5 = 5.2, the median is the middle value 4, and the mode is 4 because it appears twice. Three averages, three answers — and part of this lesson is learning which one to trust.",
            },
            {
              kind: "example",
              title: "Finding the Median",
              body:
                "The **median** is the middle value, but it only works once the numbers are lined up **in order**. Forgetting to sort first is the number-one median mistake.\n\nTake 7, 3, 9, 4, 6. Ordered, this becomes 3, 4, 6, 7, 9, and the value sitting exactly in the middle is **6**. With an odd number of values there is always one clear middle.\n\nWhat if there is an even number of values, with no single middle? Then take the **mean of the two middle values**. For 2, 6, 8, 10 the two middle numbers are 6 and 8, so the median is (6 + 8) ÷ 2 = **7** — a value that need not even appear in the data set.",
            },
            {
              kind: "concept",
              title: "Range: How Spread Out?",
              body:
                "An average tells you where the middle of the data sits, but not how *spread out* it is. The **range** measures that spread: range = **largest value − smallest value**.\n\nTwo classes might both average 60% in a test, yet feel completely different. If one class scored between 55% and 65% (range 10) and the other between 20% and 100% (range 80), the second is far more mixed. The range captures that difference in a single number.\n\nBecause the range uses only the biggest and smallest values, one unusual number can stretch it dramatically — a point worth remembering when you meet outliers next.",
            },
            {
              kind: "tip",
              title: "Choosing the Right Average",
              body:
                "The three averages do not always agree, so which should you report? The **mode** is the only choice for non-number data such as favourite colours, and it is handy for a shop deciding which shoe size to stock most.\n\nThe **mean** uses every value, which makes it powerful — but also fragile. A single extreme value, called an **outlier**, drags the mean towards itself. The salaries 18, 19, 20, 22 and 95 (in thousands) have a mean of nearly 35, higher than four of the five people actually earn. Here the **median** of 20 is far more honest.\n\nA quick rule of thumb: when the data contains an outlier or is badly skewed, prefer the median; when values are evenly spread with no extremes, the mean is ideal.",
            },
            {
              kind: "realworld",
              title: "Averages in the Headlines",
              body:
                "Average house prices, average rainfall, average class sizes, a batter's batting average — averages are how the world summarises mountains of data into one memorable figure.\n\nKnowing which average is being quoted matters enormously. 'Average' incomes are usually given as the **median**, precisely because a handful of billionaires would send the mean soaring above what a typical person earns. A report that quietly quotes the mean instead can make a situation look rosier — or worse — than it really is.\n\nWhenever you meet the word *average*, ask which one it is and whether an outlier might be lurking. That single question turns you from a consumer of statistics into a critic of them.",
            },
          ],
          vocabulary: [
            { term: "mean", definition: "The average found by adding all the values and dividing by how many there are." },
            { term: "median", definition: "The middle value of a data set once it is arranged in order; for an even count, the mean of the two middle values." },
            { term: "mode", definition: "The value that appears most often in a data set; there can be more than one, or none at all." },
            { term: "range", definition: "A measure of spread found by subtracting the smallest value from the largest." },
            { term: "outlier", definition: "A value far larger or smaller than the rest of the data, which can distort the mean and the range." },
            { term: "data set", definition: "The full collection of values being analysed." },
          ],
          questions: [
            {
              id: "ma-data-q1",
              type: "mcq",
              prompt: "State the mode of this data set: 7, 2, 9, 2, 5, 2, 8.",
              choices: ["2", "7", "9", "5"],
              answer: "2",
              hints: [
                "The mode is the value that appears most frequently — it is the most common number, not a calculation.",
                "Count how many times each different value shows up in the list.",
                "One value appears three times, while every other value appears just once.",
              ],
              explanation:
                "The **mode** is the most frequently occurring value. Here 2 appears three times, while 7, 9, 5 and 8 each appear only once, so the mode is **2**. Unlike the mean, the mode involves no arithmetic — you simply find the value that turns up most often.",
              skill: "Calculating averages",
              difficulty: 1,
              misconception:
                "Confusing the mode with the mean, or picking the largest value instead of the most common one.",
            },
            {
              id: "ma-data-q2",
              type: "numeric",
              prompt: "Calculate the mean of 4, 8, 6, 2.",
              answer: "5",
              hints: [
                "The mean is the total of all the values divided by how many values there are.",
                "First add the four numbers together.",
                "The four values sum to 20 — now divide by how many there are.",
              ],
              explanation:
                "Add the values: 4 + 8 + 6 + 2 = 20. There are 4 values, so the **mean** is 20 ÷ 4 = **5**. The mean shares the total out equally, as if every value were the same size.",
              skill: "Calculating averages",
              difficulty: 1,
              misconception:
                "Dividing by the wrong count, or forgetting to divide after adding the values.",
            },
            {
              id: "ma-data-q3",
              type: "numeric",
              prompt: "State the range of this data set: 12, 5, 9, 20, 7.",
              answer: "15",
              hints: [
                "The range measures spread: it is the largest value take away the smallest.",
                "Pick out the biggest and smallest numbers in the list.",
                "The largest is 20 and the smallest is 5 — subtract one from the other.",
              ],
              explanation:
                "The **range** is largest − smallest = 20 − 5 = **15**. It measures how spread out the data is in a single number; a bigger range means the values are more widely scattered.",
              skill: "Range and outliers",
              difficulty: 1,
              misconception:
                "Adding the largest and smallest, or subtracting the wrong way round to get a negative.",
            },
            {
              id: "ma-data-q4",
              type: "numeric",
              prompt: "Find the median of 7, 3, 9, 4, 6.",
              answer: "6",
              hints: [
                "The median is the middle value, but only after the numbers are put in order.",
                "Write the five values from smallest to largest first.",
                "In order they read 3, 4, 6, 7, 9 — the median is the value in the very centre.",
              ],
              explanation:
                "Order the data first: 3, 4, 6, 7, 9. With five values, the **median** is the third one — the exact middle — which is **6**. Skipping the ordering step and taking the middle of the original list (giving 9) is the classic error.",
              skill: "Calculating averages",
              difficulty: 2,
              misconception:
                "Taking the middle of the unsorted list instead of ordering the data first.",
            },
            {
              id: "ma-data-q5",
              type: "numeric",
              prompt: "Find the median of 10, 2, 6, 8.",
              answer: "7",
              hints: [
                "Order the values first, then look for the middle — but here there is an even number of them.",
                "With no single middle value, the median is the mean of the two central values.",
                "Ordered, the data is 2, 6, 8, 10; average the two middle numbers, 6 and 8.",
              ],
              explanation:
                "Ordered, the data is 2, 6, 8, 10. With an even number of values there is no single middle, so take the mean of the two central values: (6 + 8) ÷ 2 = **7**. Notice the median (7) is not even a member of the data set — that is perfectly normal for an even count.",
              skill: "Calculating averages",
              difficulty: 2,
              misconception:
                "Picking just one of the two middle values, or forgetting to average them.",
            },
            {
              id: "ma-data-q6",
              type: "mcq",
              prompt:
                "Five workers at a small firm earn £18,000, £19,000, £20,000, £22,000 and £95,000 (the owner). State which average best represents a typical worker's pay.",
              choices: ["The median", "The mean", "The mode", "The range"],
              answer: "The median",
              hints: [
                "One salary is far larger than the others — think about which average that extreme value distorts.",
                "The mean adds every value in, so the owner's £95,000 drags it upwards, away from what most people earn.",
                "You need the average that ignores how extreme the top value is and simply reports the middle.",
              ],
              explanation:
                "The owner's £95,000 is an **outlier** that inflates the mean to nearly £34,800 — higher than four of the five workers actually earn. The **median** of £20,000 sits right among the typical salaries and is not thrown off by the extreme value, so it best represents a typical worker. The range measures spread, not a typical value at all.",
              skill: "Choosing an average",
              difficulty: 2,
              misconception:
                "Defaulting to the mean without noticing that a single outlier makes it unrepresentative.",
            },
            {
              id: "ma-data-q7",
              type: "text",
              prompt:
                "Fill in the missing word: a value that is far larger or smaller than all the others in a data set is called an ______.",
              answer: "outlier",
              acceptable: ["outlier", "Outlier", "outliers"],
              hints: [
                "It is a value that lies well *outside* the pattern of the rest of the data.",
                "The word begins with 'out', hinting that it sits apart from the others.",
                "The £95,000 salary among a set of £20,000 salaries is an example of one.",
              ],
              explanation:
                "The word is **outlier** — a value that lies far outside the range of the others. Outliers matter because they can drag the mean and stretch the range, which is why the median is often the safer average when one is present.",
              skill: "Range and outliers",
              difficulty: 1,
            },
            {
              id: "ma-data-q8",
              type: "numeric",
              prompt:
                "Four students score 6, 7, 9 and x on a test. The mean of the four scores is 8. Calculate the value of x.",
              answer: "10",
              hints: [
                "Work backwards from the mean: if the mean of four scores is 8, what must the four scores add up to?",
                "The total of all four scores must be 8 × 4 = 32.",
                "Subtract the three known scores from 32 to find x.",
              ],
              explanation:
                "If the mean of four scores is 8, their total must be 8 × 4 = 32. The three known scores add to 6 + 7 + 9 = 22, so x = 32 − 22 = **10**. Working backwards from a mean to a total, then to a missing value, is a powerful and much-tested technique.",
              skill: "Calculating averages",
              difficulty: 3,
              misconception:
                "Averaging the three known scores instead of reconstructing the total from the mean.",
            },
            {
              id: "ma-data-q9",
              type: "mcq",
              prompt:
                "A set of nine house prices has a mean of £250,000 and a median of £240,000. A mansion costing £5,000,000 is then added to the set. Describe the effect of this new value on the mean and the median.",
              choices: [
                "The mean rises sharply, while the median changes only slightly",
                "Both the mean and the median rise sharply",
                "The mean is unchanged, but the median rises sharply",
                "Neither the mean nor the median changes",
              ],
              answer: "The mean rises sharply, while the median changes only slightly",
              hints: [
                "Recall that the mean uses every value, whereas the median only cares about the position of the middle.",
                "A single huge value is added — think about which measure is sensitive to extremes and which resists them.",
                "The mansion is an outlier: it pulls the calculation that adds every value, but only nudges the one based on the middle position.",
              ],
              explanation:
                "The £5,000,000 mansion is an **outlier**. Because the mean adds every value before dividing, this enormous figure pulls it sharply upwards. The **median**, however, depends only on the middle of the ordered list, so adding one value at the far end shifts it only slightly. This is exactly why the median is trusted for skewed data such as house prices and incomes.",
              skill: "Choosing an average",
              difficulty: 3,
              misconception:
                "Assuming an outlier affects the mean and median equally, rather than the mean far more.",
            },
          ],
        },
        {
          id: "probability-charts",
          title: "Probability & Charts",
          minutes: 22,
          objectives: [
            "Place events on the probability scale from 0 to 1",
            "Calculate the theoretical probability of a simple event",
            "Estimate probability from experimental results using relative frequency",
            "Read and draw bar charts and pictograms accurately",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Probability Scale",
              body:
                "**Probability** measures how likely an event is to happen, on a fixed scale from **0 to 1**. A probability of **0** means the event is **impossible**, a probability of **1** means it is **certain**, and **0.5** means the event is as likely to happen as not — an *even chance*, like a fair coin landing heads.\n\nBecause the scale runs from 0 to 1, a probability can be written as a fraction, a decimal or a percentage: an even chance is 1/2, 0.5 or 50%. A probability can never be negative and never more than 1 — an answer like 1.5 or −0.2 is always a signal that something has gone wrong.\n\nWords like *unlikely*, *even chance* and *likely* place events roughly on this scale, but mathematics prefers a number. The rest of this lesson is about finding that number.",
            },
            {
              kind: "example",
              title: "Counting the Ways",
              body:
                "For a **fair** situation — one where every outcome is equally likely — the **theoretical probability** of an event is a simple fraction:\n\nP(event) = **number of favourable outcomes ÷ total number of possible outcomes**.\n\nRoll a fair six-sided dice. There are 6 equally likely outcomes in total. The probability of rolling a 4 is 1 favourable outcome out of 6, so P(4) = **1/6**. The probability of rolling an even number (2, 4 or 6) is 3 out of 6, which simplifies to **1/2**.\n\nOne more essential tool: the probabilities of *all* possible outcomes always add up to 1. So if the probability of rain tomorrow is 0.3, the probability of no rain must be 1 − 0.3 = **0.7**. This 'take it away from 1' idea saves a great deal of counting.",
            },
            {
              kind: "concept",
              title: "Experimental Probability",
              body:
                "Not every situation is fair and tidy. What is the probability that a drawing pin lands point-up? There is no neat theory, so instead you **experiment**: drop it many times and count.\n\n**Experimental probability**, also called **relative frequency**, is found by dividing the number of times an event happened by the total number of trials: relative frequency = **successes ÷ trials**. If a pin lands point-up 30 times out of 50 drops, the experimental probability is 30 ÷ 50 = **0.6**.\n\nThe more trials you run, the more reliable the estimate becomes. Ten flips of a fair coin might give 7 heads by chance, but a thousand flips will land remarkably close to the true 0.5. This is why scientists and pollsters gather as much data as they can before trusting their numbers.",
            },
            {
              kind: "concept",
              title: "Bar Charts and Pictograms",
              body:
                "Data becomes far easier to grasp when you can *see* it. A **bar chart** uses bars of equal width whose **height** shows the frequency of each category. Reading one means checking the height of each bar against the scale on the vertical axis — so always read that scale carefully, as one square might stand for 2, 5 or even 100.\n\nA **pictogram** uses a repeated symbol, where each symbol represents a fixed number of items set out in a **key**. If one circle means 4 books, then three and a half circles mean 3.5 × 4 = **14** books. The key is everything: miss it and every figure you read off will be wrong.\n\nWhen you *draw* either chart, label both axes, keep the bars the same width with equal gaps, and state the key on a pictogram. A clear chart lets a reader take in the whole story at a glance — which is the entire point of drawing one.",
            },
            {
              kind: "realworld",
              title: "Chance and Charts All Around",
              body:
                "Weather forecasts ('70% chance of rain'), game design, insurance, medical testing and sport all run on probability. When a forecaster says 30%, they are giving an experimental probability drawn from thousands of similar days in the record.\n\nCharts, meanwhile, are how that data reaches you. News websites, sports apps, school reports and science posters all lean on bar charts and pictograms to turn columns of numbers into an instant picture.\n\nThe two skills work together: probability tells you how likely things are, and charts show you what has actually happened. Read both critically — check the probability scale is sensible and the chart's axis or key is honest — and the numbers around you stop being a mystery.",
            },
          ],
          vocabulary: [
            { term: "probability", definition: "A measure of how likely an event is, on a scale from 0 (impossible) to 1 (certain)." },
            { term: "outcome", definition: "One possible result of an experiment, such as rolling a 3 on a dice." },
            { term: "event", definition: "An outcome or group of outcomes you are interested in, such as 'rolling an even number'." },
            { term: "theoretical probability", definition: "The probability worked out by counting equally likely outcomes: favourable ÷ total." },
            { term: "experimental probability", definition: "An estimate of probability from actual trials: successes ÷ number of trials; also called relative frequency." },
            { term: "pictogram", definition: "A chart that shows data using a repeated symbol, each standing for a fixed number set out in a key." },
          ],
          questions: [
            {
              id: "ma-prob-q1",
              type: "mcq",
              prompt: "State which word best describes the probability that the sun will rise tomorrow morning.",
              choices: ["Certain", "Likely", "Even chance", "Impossible"],
              answer: "Certain",
              hints: [
                "Place the event on the scale from 0 (impossible) to 1 (certain).",
                "The sun rising happens every single day without fail.",
                "An event you are completely sure will happen sits at the very top of the scale, at probability 1.",
              ],
              explanation:
                "The sun rising is as sure as anything can be, so its probability is **1** and it is described as **certain**. Words like *likely* sit below 1, an *even chance* is exactly 0.5, and *impossible* is 0 — the very bottom of the scale.",
              skill: "Probability basics",
              difficulty: 1,
              misconception:
                "Confusing 'certain' (probability 1) with merely 'likely' (a high probability that is still below 1).",
            },
            {
              id: "ma-prob-q2",
              type: "text",
              prompt: "A fair six-sided dice is rolled. State the probability of rolling a 5, as a fraction.",
              answer: "1/6",
              acceptable: ["1/6", "one sixth"],
              hints: [
                "Theoretical probability is the number of favourable outcomes over the total number of outcomes.",
                "How many faces show a 5, and how many faces are there in total?",
                "Just one face out of the six shows a 5.",
              ],
              explanation:
                "A fair dice has 6 equally likely outcomes, and only one of them is a 5, so P(5) = favourable ÷ total = **1/6**. Every single face has this same probability, and the six probabilities together add up to 1.",
              skill: "Calculating probability",
              difficulty: 1,
              misconception:
                "Writing 5/6 by putting the number on the dice on top instead of counting favourable faces.",
            },
            {
              id: "ma-prob-q3",
              type: "text",
              prompt: "Fill in the missing word: an event with a probability of 0 is described as ______.",
              answer: "impossible",
              acceptable: ["impossible", "Impossible"],
              hints: [
                "Think about the very bottom of the 0-to-1 probability scale.",
                "A probability of 0 means the event can never occur.",
                "Rolling a 7 on an ordinary six-sided dice is an example of such an event.",
              ],
              explanation:
                "A probability of 0 means the event simply cannot happen, so it is **impossible** — for example, rolling a 7 on a standard dice. At the other end, a probability of 1 means the event is *certain*.",
              skill: "Probability basics",
              difficulty: 1,
            },
            {
              id: "ma-prob-q4",
              type: "numeric",
              prompt:
                "A bag contains 3 red, 2 blue and 5 green counters. Calculate the probability of picking a red counter at random. Give your answer as a decimal.",
              answer: "0.3",
              acceptable: ["3/10"],
              hints: [
                "First work out the total number of counters in the bag.",
                "There are 3 + 2 + 5 = 10 counters altogether; the red ones are the favourable outcomes.",
                "Write the number of red counters over the total, then convert that fraction to a decimal.",
              ],
              explanation:
                "The bag holds 3 + 2 + 5 = 10 counters, and 3 of them are red, so P(red) = 3/10 = **0.3**. The favourable outcomes go on top and the *total* number of counters — not just the other colours — goes on the bottom.",
              skill: "Calculating probability",
              difficulty: 2,
              misconception:
                "Using 3/7 by dividing the red counters by the other counters instead of by the total.",
            },
            {
              id: "ma-prob-q5",
              type: "numeric",
              prompt: "The probability that it rains tomorrow is 0.3. Calculate the probability that it does not rain.",
              answer: "0.7",
              acceptable: ["7/10"],
              hints: [
                "Either it rains or it does not, so these two probabilities must add up to 1.",
                "Subtract the probability of rain from 1.",
                "Work out 1 − 0.3.",
              ],
              explanation:
                "An event and its opposite always have probabilities that add up to **1**, so P(no rain) = 1 − 0.3 = **0.7**. This 'take it away from 1' shortcut is far quicker than trying to work out the chance of dry weather directly.",
              skill: "Calculating probability",
              difficulty: 2,
              misconception:
                "Giving 0.3 again, or subtracting from 100 without converting, instead of using 1 − 0.3.",
            },
            {
              id: "ma-prob-q6",
              type: "numeric",
              prompt:
                "A drawing pin is dropped 50 times and lands point-up on 30 of them. Estimate the experimental probability that it lands point-up. Give your answer as a decimal.",
              answer: "0.6",
              acceptable: ["3/5"],
              hints: [
                "Experimental probability is the number of successes divided by the total number of trials.",
                "The pin landed point-up 30 times out of 50 drops.",
                "Work out 30 ÷ 50 as a decimal.",
              ],
              explanation:
                "Experimental probability, or relative frequency, is successes ÷ trials = 30 ÷ 50 = **0.6**. A drawing pin is not a fair, symmetrical object, so there is no theory to fall back on — dropping it many times and counting is the only way to estimate the probability.",
              skill: "Calculating probability",
              difficulty: 2,
              misconception:
                "Dividing by the number of point-up results, or comparing point-up to point-down (30 to 20) instead of to the total.",
            },
            {
              id: "ma-prob-q7",
              type: "numeric",
              prompt:
                "On a pictogram of books read, one full circle represents 4 books. A pupil's row shows three and a half circles. State how many books the pupil read.",
              answer: "14",
              hints: [
                "Each full circle stands for 4 books — the key tells you the value of one symbol.",
                "Three and a half circles means 3.5 lots of the key value.",
                "Work out 3.5 × 4.",
              ],
              explanation:
                "The key sets one circle at 4 books, so three and a half circles represent 3.5 × 4 = **14 books**. Always read the key first on a pictogram — half a symbol is worth half the key value, here 2 books.",
              skill: "Reading charts",
              difficulty: 2,
              misconception:
                "Counting the symbols as 3.5 books and ignoring the key that each circle is worth 4.",
            },
            {
              id: "ma-prob-q8",
              type: "numeric",
              prompt:
                "A bar chart shows the favourite fruit of a class of 30 pupils: apple 8, banana 5, orange 7, and the rest chose grapes. Calculate how many pupils chose grapes.",
              answer: "10",
              hints: [
                "Every pupil chose exactly one fruit, so all four bars must total the whole class.",
                "Add the three fruits you can read from the chart.",
                "Apple, banana and orange come to 20 — subtract that from the class of 30.",
              ],
              explanation:
                "The three readable bars total 8 + 5 + 7 = 20 pupils. Since the whole class is 30 and everyone chose one fruit, the grapes bar must be 30 − 20 = **10 pupils**. A missing bar can often be found by using the fact that all the frequencies add up to the known total.",
              skill: "Reading charts",
              difficulty: 3,
              misconception:
                "Adding the three known bars but forgetting to subtract from the class total to find the missing category.",
            },
            {
              id: "ma-prob-q9",
              type: "numeric",
              prompt: "A fair six-sided dice is rolled 60 times. Estimate how many times you would expect to roll a 2.",
              answer: "10",
              hints: [
                "First find the probability of rolling a 2 on a single roll.",
                "Multiply that probability by the number of rolls to get the expected frequency.",
                "The probability is 1/6, and there are 60 rolls.",
              ],
              explanation:
                "The probability of a 2 on one roll is 1/6. Over 60 rolls the **expected frequency** is 1/6 × 60 = **10**. This is only an estimate — a real experiment might give 8 or 13 — but expected frequency tells you the number to anticipate in the long run.",
              skill: "Calculating probability",
              difficulty: 3,
              misconception:
                "Assuming a 2 comes up exactly once per roll, or forgetting to multiply the probability by the number of trials.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g9-10) — SENIOR ALGEBRA & TRIGONOMETRY · CBSE / ICSE · Grades 9–10
    // ------------------------------------------------------------------
    {
      id: "algebra-trigonometry-senior",
      title: "Quadratics, AP & Trigonometry",
      description:
        "The exam-year toolkit: solve quadratic equations three ways, work with arithmetic progressions, and unlock right-angled triangles with trigonometry.",
      color: "#6366f1",
      band: "g9-10",
      boards: ["cbse", "icse", "ib", "igcse"],
      lessons: [
        {
          id: "quadratic-equations",
          title: "Quadratic Equations",
          minutes: 30,
          objectives: [
            "Recognise a quadratic equation and write it in standard form ax² + bx + c = 0",
            "Solve a quadratic by factorising into two brackets",
            "Apply the quadratic formula when factorising is hard",
            "Use the discriminant b² − 4ac to describe the nature of the roots",
          ],
          sections: [
            {
              kind: "concept",
              title: "What Makes an Equation Quadratic",
              body:
                "A **quadratic equation** is one where the highest power of the unknown is 2. Its **standard form** is `ax² + bx + c = 0`, where a, b and c are numbers and — crucially — **a ≠ 0** (if a were 0 the x² term would vanish and it would only be linear).\n\nHere `a` is the **coefficient** of x², `b` the coefficient of x, and `c` the **constant term**. So in `2x² − 7x + 3 = 0` we have a = 2, b = −7, c = 3. Before solving *anything*, rearrange the equation so one side is 0 — every method below assumes the equation is already in standard form.\n\nA quadratic usually has **two solutions** (called **roots**), because a parabola can cross the x-axis in two places. Sometimes the two roots are equal, and sometimes there are no real roots at all — the discriminant will tell us which.",
            },
            {
              kind: "example",
              title: "Solving by Factorisation",
              body:
                "When a quadratic factorises neatly, splitting it into two brackets is the fastest route. To solve `x² − 5x + 6 = 0`, look for two numbers that **multiply to +6** (the constant) and **add to −5** (the middle coefficient). Those numbers are −2 and −3.\n\nSo `x² − 5x + 6 = (x − 2)(x − 3) = 0`. Now use the **zero-product rule**: if two things multiply to give 0, at least one of them must be 0. Therefore `x − 2 = 0` or `x − 3 = 0`, giving **x = 2 or x = 3**.\n\nAlways check by substituting back: 2² − 5(2) + 6 = 4 − 10 + 6 = 0 ✓. The two roots are the x-values where the parabola meets the x-axis.",
            },
            {
              kind: "concept",
              title: "The Quadratic Formula",
              body:
                "Not every quadratic factorises with whole numbers. The **quadratic formula** solves *any* quadratic in standard form:\n\n`x = ( −b ± √(b² − 4ac) ) / 2a`\n\nRead it carefully: it is **−b**, then **plus-or-minus** the square root, all **divided by 2a**. The ± is what produces the two roots. For `x² − 4x + 1 = 0` we have a = 1, b = −4, c = 1, so `x = (4 ± √(16 − 4)) / 2 = (4 ± √12) / 2 = 2 ± √3`.\n\nThe formula never fails, but factorising is quicker when it works — so try factorising first, and reach for the formula when the numbers are awkward.",
            },
            {
              kind: "tip",
              title: "The Discriminant Predicts the Roots",
              body:
                "The part under the square root, **b² − 4ac**, is called the **discriminant**, written D or Δ. It tells you the *nature* of the roots before you finish solving:\n\n• If **D > 0**: two distinct real roots (parabola crosses the x-axis twice).\n• If **D = 0**: two equal real roots — one repeated root (parabola just touches the x-axis).\n• If **D < 0**: no real roots (parabola never meets the x-axis).\n\nExample: `x² − 4x + 4 = 0` has D = (−4)² − 4(1)(4) = 16 − 16 = 0, so it has **equal roots** (in fact x = 2 twice). Checking the discriminant is a common exam question worth easy marks.",
            },
            {
              kind: "realworld",
              title: "Where Quadratics Show Up",
              body:
                "Quadratics describe anything that speeds up or slows down evenly. The **path of a thrown ball** or a fountain's water arc is a parabola, so the height is a quadratic in time — and solving `height = 0` tells you *when it lands*.\n\nEngineers use quadratics to work out braking distances, designers to shape satellite dishes and car headlights (both parabolic so they focus signals to a point), and businesses to find the price that maximises profit. The **roots** — the moments a quantity hits zero — are usually the interesting answer, which is exactly why solving quadratics is such a core skill.",
            },
          ],
          vocabulary: [
            { term: "quadratic equation", definition: "An equation of the form ax² + bx + c = 0 where a ≠ 0." },
            { term: "root", definition: "A solution of the equation — a value of x that makes it equal to 0." },
            { term: "coefficient", definition: "The number multiplying a term, e.g. a is the coefficient of x²." },
            { term: "discriminant", definition: "The value b² − 4ac, which reveals how many real roots a quadratic has." },
            { term: "zero-product rule", definition: "If a product of factors equals 0, at least one factor must equal 0." },
          ],
          questions: [
            {
              id: "ma-quad-q1",
              type: "numeric",
              prompt:
                "Solve x² − 5x + 6 = 0. Give the larger of the two roots.",
              answer: "3",
              hints: [
                "Look for two numbers that multiply to 6 and add to −5.",
                "Those numbers are −2 and −3, so it factorises as (x − 2)(x − 3).",
                "Set each bracket to 0: x = 2 or x = 3. The larger root is asked for.",
              ],
              explanation:
                "Factorising, x² − 5x + 6 = (x − 2)(x − 3) = 0, so x = 2 or x = 3. The **larger root is 3**. Check: 3² − 5(3) + 6 = 9 − 15 + 6 = 0 ✓.",
              skill: "Solving quadratics",
              difficulty: 1,
              misconception:
                "Reading the signs wrong — using +2 and +3 (which add to +5, not −5) instead of −2 and −3.",
            },
            {
              id: "ma-quad-q2",
              type: "numeric",
              prompt: "Solve x² + 2x − 8 = 0. Give the positive root.",
              answer: "2",
              hints: [
                "You need two numbers that multiply to −8 and add to +2.",
                "A negative and a positive: +4 and −2 multiply to −8 and add to +2.",
                "It factorises as (x + 4)(x − 2) = 0, so x = −4 or x = 2.",
              ],
              explanation:
                "x² + 2x − 8 = (x + 4)(x − 2) = 0 gives x = −4 or x = 2. The **positive root is 2**. When the constant is negative, the two numbers have opposite signs.",
              skill: "Solving quadratics",
              difficulty: 2,
              misconception:
                "Assuming both factors have the same sign when the constant term is negative — one must be positive and one negative.",
            },
            {
              id: "ma-quad-q3",
              type: "mcq",
              prompt: "Which equation is written in the standard form of a quadratic, ax² + bx + c = 0?",
              choices: [
                "3x + 5 = 0",
                "2x² − 7x + 3 = 0",
                "x³ − x = 0",
                "5/x + 2 = 0",
              ],
              answer: "2x² − 7x + 3 = 0",
              hints: [
                "The highest power of x must be exactly 2.",
                "One side must equal 0, with terms in x², x and a constant.",
                "A cube (x³) or an x in the denominator disqualifies it.",
              ],
              explanation:
                "**2x² − 7x + 3 = 0** is a quadratic in standard form: highest power 2, set equal to 0. `3x + 5` is linear, `x³ − x` is cubic, and `5/x` is not a polynomial at all.",
              skill: "Recognising quadratics",
              difficulty: 1,
              misconception: "Thinking any equation with an x in it is quadratic, regardless of the highest power.",
            },
            {
              id: "ma-quad-q4",
              type: "numeric",
              prompt:
                "Calculate the discriminant b² − 4ac of the quadratic x² − 4x + 4 = 0.",
              answer: "0",
              hints: [
                "Identify a, b and c: here a = 1, b = −4, c = 4.",
                "The discriminant is b² − 4ac.",
                "Work out (−4)² − 4 × 1 × 4.",
              ],
              explanation:
                "With a = 1, b = −4, c = 4: D = (−4)² − 4(1)(4) = 16 − 16 = **0**. A discriminant of 0 means the equation has **two equal roots** — here x = 2 repeated.",
              skill: "Discriminant",
              difficulty: 2,
              misconception:
                "Forgetting to square the whole of b including its sign, or computing b − 4ac instead of b² − 4ac.",
            },
            {
              id: "ma-quad-q5",
              type: "mcq",
              prompt: "A quadratic has discriminant b² − 4ac = −9. What does this tell you about its roots?",
              choices: [
                "Two distinct real roots",
                "Two equal real roots",
                "No real roots",
                "Exactly one real root and one imaginary",
              ],
              answer: "No real roots",
              hints: [
                "A negative discriminant means the square root of a negative number.",
                "You cannot take the real square root of a negative number.",
                "Graphically, the parabola never touches the x-axis.",
              ],
              explanation:
                "When D < 0 the formula needs √(negative), which has no real value, so there are **no real roots** — the parabola sits entirely above or below the x-axis. D > 0 gives two distinct roots and D = 0 gives equal roots.",
              skill: "Discriminant",
              difficulty: 2,
              misconception: "Assuming every quadratic must have real solutions.",
            },
            {
              id: "ma-quad-q6",
              type: "numeric",
              prompt:
                "The roots of x² − 7x + 12 = 0 are two whole numbers. Find their sum.",
              answer: "7",
              hints: [
                "Factorise: two numbers multiplying to 12 and adding to −7.",
                "They are −3 and −4, so the roots are 3 and 4.",
                "You could also recall that the sum of roots equals −b/a = 7/1.",
              ],
              explanation:
                "x² − 7x + 12 = (x − 3)(x − 4) = 0, so the roots are 3 and 4 and their **sum is 7**. Neatly, for ax² + bx + c the sum of the roots is always −b/a = −(−7)/1 = 7.",
              skill: "Solving quadratics",
              difficulty: 3,
              misconception:
                "Confusing the sum of roots (−b/a) with the product of roots (c/a), which here would be 12.",
            },
            {
              id: "ma-quad-q7",
              type: "text",
              prompt:
                "State the quadratic formula used to solve ax² + bx + c = 0. (Write it using x =, ±, √ and / )",
              answer: "x = (-b ± √(b² - 4ac)) / 2a",
              acceptable: [
                "x = (-b ± √(b² - 4ac)) / 2a",
                "x = (-b ± √(b²-4ac))/2a",
                "x=(-b±√(b^2-4ac))/2a",
                "(-b ± √(b^2 - 4ac)) / (2a)",
                "x = -b plus or minus root b squared minus 4ac all over 2a",
              ],
              hints: [
                "It begins with −b, then plus-or-minus a square root.",
                "Under the root sits the discriminant, b² − 4ac.",
                "The whole numerator is divided by 2a.",
              ],
              explanation:
                "The quadratic formula is **x = ( −b ± √(b² − 4ac) ) / 2a**. The ± gives the two roots, and the expression under the root is the discriminant that decides how many real roots exist.",
              skill: "Quadratic formula",
              difficulty: 2,
              misconception: "Dividing only −b by 2a, or forgetting the ± that generates both roots.",
            },
            {
              id: "ma-quad-q8",
              type: "numeric",
              prompt:
                "A rectangular garden is 3 m longer than it is wide and has an area of 40 m². If the width is w, the equation is w² + 3w − 40 = 0. Find the width in metres.",
              answer: "5",
              hints: [
                "Factorise w² + 3w − 40: two numbers multiplying to −40 and adding to +3.",
                "Those are +8 and −5, giving (w + 8)(w − 5) = 0.",
                "w = −8 or w = 5, but a width cannot be negative.",
              ],
              explanation:
                "w² + 3w − 40 = (w + 8)(w − 5) = 0, so w = −8 or w = 5. A length cannot be negative, so the **width is 5 m** (and the length 8 m, giving 5 × 8 = 40 m² ✓). Rejecting the impossible negative root is a key modelling skill.",
              skill: "Quadratic word problems",
              difficulty: 3,
              misconception:
                "Keeping the negative root even though a physical length must be positive.",
            },
          ],
        },
        {
          id: "arithmetic-progressions",
          title: "Arithmetic Progressions",
          minutes: 28,
          objectives: [
            "Identify an arithmetic progression and find its common difference",
            "Use aₙ = a + (n − 1)d to find any term",
            "Use Sₙ = n/2 [2a + (n − 1)d] to sum the first n terms",
            "Apply APs to real sequences such as savings and seating rows",
          ],
          sections: [
            {
              kind: "concept",
              title: "A Sequence with a Steady Step",
              body:
                "An **arithmetic progression** (AP) is a list of numbers where each term is found by adding a **fixed number** to the one before. That fixed step is the **common difference**, written `d`, and the first term is written `a`.\n\nIn the AP `2, 5, 8, 11, …` the first term is a = 2 and the common difference is d = 3, because 5 − 2 = 3, 8 − 5 = 3, and so on. To check whether a sequence is an AP, subtract each term from the next: if you always get the *same* value, it is arithmetic.\n\nThe common difference can be negative (`10, 7, 4, 1, …` has d = −3) or a fraction. What matters is that the step never changes.",
            },
            {
              kind: "example",
              title: "Finding Any Term with the nth-Term Formula",
              body:
                "You do not have to list every term to find, say, the 50th. The **nth term** of an AP is:\n\n`aₙ = a + (n − 1)d`\n\nRead it as: start at the first term, then take (n − 1) steps of size d. For the AP `2, 5, 8, …` the 10th term is `a₁₀ = 2 + (10 − 1) × 3 = 2 + 27 = 29`.\n\nThe most common slip is using n instead of (n − 1) — remember that reaching the *first* term takes **zero** steps, the *second* term takes **one** step, so the nth term takes **n − 1** steps. That single subtraction is where most marks are lost.",
            },
            {
              kind: "concept",
              title: "Summing an Arithmetic Progression",
              body:
                "To add up the first n terms of an AP you use the **sum formula**:\n\n`Sₙ = n/2 [ 2a + (n − 1)d ]`\n\nIf you already know the **last term** l, there is an even simpler version: `Sₙ = n/2 (a + l)` — the number of terms times the *average* of the first and last term.\n\nThe idea behind it is beautiful: pair the first term with the last, the second with the second-last, and so on. Each pair adds to the same total, and there are n/2 such pairs. The young Carl Gauss famously used this to add 1 to 100 in seconds: 50 pairs each summing to 101, giving 5050.",
            },
            {
              kind: "tip",
              title: "Which Formula, and When",
              body:
                "Keep the two workhorse formulas straight:\n\n• Need a **single term** (the 20th value)? Use `aₙ = a + (n − 1)d`.\n• Need a **running total** (the sum of the first 20)? Use `Sₙ = n/2 [2a + (n − 1)d]`.\n\nAlways write down a, d and n first — most errors come from mislabelling these, not from the algebra. And watch the wording: 'the 10th term' means aₙ, while 'the first 10 terms' means Sₙ. Underline which one the question wants before you start.",
            },
            {
              kind: "realworld",
              title: "APs Around You",
              body:
                "Arithmetic progressions model anything that grows by equal steps. A **fixed monthly saving** builds up as an AP; the **rows of seats** in a theatre often increase by a constant number each row; a **taxi fare** with a flag-fall plus a fixed charge per kilometre is arithmetic in distance.\n\nStacking is a classic case: logs piled with 20 on the bottom row, 19 on the next, and so on, form an AP, and the sum formula instantly tells you the total number of logs. Whenever a quantity changes by the *same amount* each time — not the same *percentage* — you are looking at an AP.",
            },
          ],
          vocabulary: [
            { term: "arithmetic progression", definition: "A sequence in which each term differs from the previous by a fixed amount." },
            { term: "common difference (d)", definition: "The fixed number added to each term to get the next." },
            { term: "first term (a)", definition: "The starting value of the progression." },
            { term: "nth term", definition: "The general term aₙ = a + (n − 1)d, giving any term by position." },
            { term: "sum to n terms (Sₙ)", definition: "The total of the first n terms, n/2 [2a + (n − 1)d]." },
          ],
          questions: [
            {
              id: "ma-ap-q1",
              type: "numeric",
              prompt: "Find the common difference of the arithmetic progression 5, 8, 11, 14, …",
              answer: "3",
              hints: [
                "The common difference is 'next term minus current term'.",
                "Try 8 − 5, then check with 11 − 8.",
                "It should be the same each time in an AP.",
              ],
              explanation:
                "Subtracting consecutive terms: 8 − 5 = 3, 11 − 8 = 3, 14 − 11 = 3. The **common difference is 3**.",
              skill: "Common difference",
              difficulty: 1,
              misconception: "Adding the first two terms instead of subtracting to find d.",
            },
            {
              id: "ma-ap-q2",
              type: "numeric",
              prompt: "For the AP 2, 5, 8, 11, …, find the 10th term.",
              answer: "29",
              hints: [
                "Use aₙ = a + (n − 1)d with a = 2 and d = 3.",
                "For the 10th term, n = 10, so (n − 1) = 9.",
                "Compute 2 + 9 × 3.",
              ],
              explanation:
                "a = 2, d = 3, n = 10. a₁₀ = 2 + (10 − 1) × 3 = 2 + 27 = **29**. Remember it is (n − 1) steps, not n.",
              skill: "nth term",
              difficulty: 2,
              misconception:
                "Using n instead of (n − 1), which would give 2 + 30 = 32 — one step too many.",
            },
            {
              id: "ma-ap-q3",
              type: "numeric",
              prompt: "Find the 20th term of the AP 3, 7, 11, 15, …",
              answer: "79",
              hints: [
                "First find d: 7 − 3 = 4.",
                "Use aₙ = a + (n − 1)d with a = 3, d = 4, n = 20.",
                "Compute 3 + 19 × 4.",
              ],
              explanation:
                "a = 3, d = 4. a₂₀ = 3 + (20 − 1) × 4 = 3 + 76 = **79**.",
              skill: "nth term",
              difficulty: 2,
              misconception: "Forgetting to find d first, or multiplying by 20 rather than 19.",
            },
            {
              id: "ma-ap-q4",
              type: "numeric",
              prompt: "Find the sum of the first 10 terms of the AP 2, 5, 8, 11, …",
              answer: "155",
              hints: [
                "Use Sₙ = n/2 [2a + (n − 1)d] with a = 2, d = 3, n = 10.",
                "Inside the bracket: 2 × 2 + 9 × 3 = 4 + 27 = 31.",
                "Then S₁₀ = 10/2 × 31 = 5 × 31.",
              ],
              explanation:
                "S₁₀ = 10/2 [2(2) + (10 − 1)(3)] = 5 [4 + 27] = 5 × 31 = **155**. You could check with S = n/2 (a + l) = 5 × (2 + 29) = 5 × 31 ✓.",
              skill: "Sum of an AP",
              difficulty: 3,
              misconception:
                "Using n instead of (n − 1) inside the bracket, or forgetting to halve n outside it.",
            },
            {
              id: "ma-ap-q5",
              type: "mcq",
              prompt: "Which of these sequences is an arithmetic progression?",
              choices: [
                "2, 4, 8, 16, …",
                "1, 4, 9, 16, …",
                "7, 4, 1, −2, …",
                "1, 1, 2, 3, 5, …",
              ],
              answer: "7, 4, 1, −2, …",
              hints: [
                "An AP has the same difference between every pair of consecutive terms.",
                "Check each: does subtracting give a constant?",
                "7, 4, 1, −2 goes down by 3 each time.",
              ],
              explanation:
                "**7, 4, 1, −2, …** has a constant difference of −3, so it is an AP. `2, 4, 8, 16` doubles (geometric), `1, 4, 9, 16` are square numbers (differences grow), and `1, 1, 2, 3, 5` is the Fibonacci sequence.",
              skill: "Recognising an AP",
              difficulty: 2,
              misconception: "Mistaking a geometric sequence (constant ratio) for an arithmetic one (constant difference).",
            },
            {
              id: "ma-ap-q6",
              type: "numeric",
              prompt:
                "The first term of an AP is 4 and the common difference is 6. Which term of the sequence equals 100?",
              answer: "17",
              hints: [
                "Set aₙ = 100 in aₙ = a + (n − 1)d with a = 4, d = 6.",
                "So 100 = 4 + (n − 1) × 6.",
                "Solve: 96 = 6(n − 1), so n − 1 = 16.",
              ],
              explanation:
                "100 = 4 + (n − 1)(6) → 96 = 6(n − 1) → n − 1 = 16 → n = **17**. So the 17th term is 100. Check: 4 + 16 × 6 = 4 + 96 = 100 ✓.",
              skill: "nth term (reverse)",
              difficulty: 3,
              misconception: "Solving for n − 1 = 16 and then forgetting to add 1 to get n = 17.",
            },
            {
              id: "ma-ap-q7",
              type: "numeric",
              prompt:
                "A theatre has 15 seats in the front row, and each row behind has 2 more seats than the row in front. How many seats are in the 8th row?",
              answer: "29",
              hints: [
                "This is an AP with a = 15 and d = 2.",
                "You want the 8th term, so n = 8.",
                "Compute 15 + (8 − 1) × 2.",
              ],
              explanation:
                "a = 15, d = 2, n = 8. a₈ = 15 + (8 − 1)(2) = 15 + 14 = **29 seats** in the 8th row.",
              skill: "AP word problems",
              difficulty: 2,
              misconception: "Adding 2 eight times (using n) instead of seven times (using n − 1).",
            },
          ],
        },
        {
          id: "introduction-to-trigonometry",
          title: "Introduction to Trigonometry",
          minutes: 30,
          objectives: [
            "Label the opposite, adjacent and hypotenuse relative to an angle",
            "Write the sine, cosine and tangent ratios using SOH-CAH-TOA",
            "Recall the exact trig values for 0°, 30°, 45°, 60° and 90°",
            "Use the identity sin²θ + cos²θ = 1",
          ],
          sections: [
            {
              kind: "concept",
              title: "Naming the Sides of a Right Triangle",
              body:
                "Trigonometry links the **angles** of a right-angled triangle to the **lengths** of its sides. Three names do the work, always defined *relative to the angle you are looking at* (call it θ):\n\n• The **hypotenuse** is the longest side, always opposite the right angle — it never changes.\n• The **opposite** is the side directly across from θ.\n• The **adjacent** is the side next to θ (but not the hypotenuse).\n\nSwap to the other acute angle and the opposite and adjacent swap too, while the hypotenuse stays put. Getting these labels right is the whole battle — the ratios that follow are just fractions of these three sides.",
            },
            {
              kind: "example",
              title: "SOH-CAH-TOA: The Three Ratios",
              body:
                "For an angle θ in a right triangle, the three trigonometric ratios are:\n\n• **sin θ = Opposite / Hypotenuse**  (SOH)\n• **cos θ = Adjacent / Hypotenuse**  (CAH)\n• **tan θ = Opposite / Adjacent**  (TOA)\n\nTake the classic **3-4-5 triangle** with θ at the corner where the opposite = 3, adjacent = 4, hypotenuse = 5. Then `sin θ = 3/5 = 0.6`, `cos θ = 4/5 = 0.8`, and `tan θ = 3/4 = 0.75`. The mnemonic **SOH-CAH-TOA** is the single most useful thing to memorise in this whole topic.",
            },
            {
              kind: "concept",
              title: "Exact Values You Must Know",
              body:
                "Certain angles appear again and again, so their exact values are worth memorising. Reading each as **sin θ, cos θ, tan θ**:\n• **0°** → 0,  1,  0\n• **30°** → 1/2,  √3/2,  1/√3\n• **45°** → 1/√2,  1/√2,  1\n• **60°** → √3/2,  1/2,  √3\n• **90°** → 1,  0,  undefined\n\nNotice the elegant symmetry: as the angle increases from 0° to 90°, sine climbs from 0 to 1 while cosine falls from 1 to 0 — they are mirror images. In particular `sin 30° = cos 60° = 1/2` and `tan 45° = 1`. These crop up constantly in exams.",
            },
            {
              kind: "tip",
              title: "The Fundamental Identity",
              body:
                "One identity underpins much of trigonometry:\n\n`sin²θ + cos²θ = 1`\n\n(Here sin²θ means (sin θ)².) It comes straight from Pythagoras applied to a triangle with hypotenuse 1. It lets you find one ratio from another: if `sin θ = 0.6`, then `cos²θ = 1 − 0.36 = 0.64`, so `cos θ = 0.8`.\n\nA frequent slip is writing sin θ² (squaring the angle) when you mean sin²θ (squaring the ratio) — they are completely different. Whenever a question gives you one ratio and asks for another, this identity is usually the key.",
            },
            {
              kind: "realworld",
              title: "Measuring the Unreachable",
              body:
                "Trigonometry lets us measure things we cannot reach. Point an instrument at the top of a tower, measure the **angle of elevation**, pace out your distance from the base, and `tan θ` gives the height — no ladder required. Surveyors, architects and navigators have used exactly this for centuries.\n\nThe same ratios steer ships and aircraft, position satellites, and let game engines work out sight-lines and lighting. Even your phone's ability to know which way up it is relies on trigonometry. Any time a right angle and a slope meet, these three ratios turn one known measurement into another.",
            },
          ],
          vocabulary: [
            { term: "hypotenuse", definition: "The longest side of a right triangle, opposite the right angle." },
            { term: "opposite", definition: "The side directly across from the angle being considered." },
            { term: "adjacent", definition: "The side next to the angle (not the hypotenuse)." },
            { term: "sine (sin)", definition: "The ratio opposite ÷ hypotenuse for a given angle." },
            { term: "tangent (tan)", definition: "The ratio opposite ÷ adjacent for a given angle." },
            { term: "angle of elevation", definition: "The upward angle from the horizontal to a distant high point." },
          ],
          questions: [
            {
              id: "ma-trig-q1",
              type: "text",
              prompt:
                "In a right triangle, which trigonometric ratio equals Opposite ÷ Hypotenuse? (name the ratio)",
              answer: "sine",
              acceptable: ["sine", "sin", "sin θ", "sine (sin)"],
              hints: [
                "Recall the mnemonic SOH-CAH-TOA.",
                "SOH tells you which ratio uses Opposite over Hypotenuse.",
                "The 'S' stands for this ratio.",
              ],
              explanation:
                "By SOH, **sine** = Opposite / Hypotenuse. (Cosine is Adjacent/Hypotenuse and tangent is Opposite/Adjacent.)",
              skill: "Trig ratios",
              difficulty: 1,
              misconception: "Mixing up sine and cosine — cosine uses the adjacent side, not the opposite.",
            },
            {
              id: "ma-trig-q2",
              type: "numeric",
              prompt:
                "In a right triangle the side opposite angle θ is 3 and the hypotenuse is 5. Find sin θ as a decimal.",
              answer: "0.6",
              hints: [
                "sin θ = Opposite / Hypotenuse.",
                "Here opposite = 3 and hypotenuse = 5.",
                "Compute 3 ÷ 5.",
              ],
              explanation:
                "sin θ = Opposite / Hypotenuse = 3/5 = **0.6**. This is the well-known 3-4-5 triangle.",
              skill: "Trig ratios",
              difficulty: 2,
              misconception: "Dividing hypotenuse by opposite (5/3) instead of opposite by hypotenuse.",
            },
            {
              id: "ma-trig-q3",
              type: "numeric",
              prompt: "What is the value of tan 45°?",
              answer: "1",
              hints: [
                "At 45° the opposite and adjacent sides are equal.",
                "tan = Opposite / Adjacent.",
                "Equal sides give a ratio of 1.",
              ],
              explanation:
                "In a 45° right triangle the opposite and adjacent sides are equal, so tan 45° = Opposite/Adjacent = **1**. It is one of the exact values worth memorising.",
              skill: "Exact values",
              difficulty: 1,
              misconception: "Confusing tan 45° = 1 with tan 90°, which is undefined.",
            },
            {
              id: "ma-trig-q4",
              type: "numeric",
              prompt: "What is the value of sin 30° as a decimal?",
              answer: "0.5",
              hints: [
                "sin 30° is one of the standard exact values.",
                "It equals the fraction 1/2.",
                "Write 1/2 as a decimal.",
              ],
              explanation:
                "sin 30° = 1/2 = **0.5**. Note the neat fact that sin 30° = cos 60°, since sine and cosine are mirror images across 45°.",
              skill: "Exact values",
              difficulty: 1,
              misconception: "Swapping sin 30° (= 0.5) with cos 30° (= √3/2 ≈ 0.87).",
            },
            {
              id: "ma-trig-q5",
              type: "numeric",
              prompt:
                "If sin θ = 0.6, use sin²θ + cos²θ = 1 to find cos θ (take the positive value, as a decimal).",
              answer: "0.8",
              hints: [
                "First square sin θ: 0.6² = 0.36.",
                "cos²θ = 1 − 0.36 = 0.64.",
                "Take the square root of 0.64.",
              ],
              explanation:
                "sin²θ = 0.36, so cos²θ = 1 − 0.36 = 0.64, and cos θ = √0.64 = **0.8**. This is again the 3-4-5 triangle (cos θ = 4/5).",
              skill: "Trig identity",
              difficulty: 3,
              misconception: "Writing cos θ = 1 − sin θ = 0.4, forgetting the identity uses squares, not the values themselves.",
            },
            {
              id: "ma-trig-q6",
              type: "mcq",
              prompt: "In a right triangle, which side is always the hypotenuse?",
              choices: [
                "The shortest side",
                "The side opposite the right angle",
                "The side adjacent to the chosen angle",
                "The vertical side",
              ],
              answer: "The side opposite the right angle",
              hints: [
                "The hypotenuse never changes when you switch angles.",
                "It is the longest side of the triangle.",
                "It sits directly across from the 90° corner.",
              ],
              explanation:
                "The **hypotenuse is always opposite the right angle** and is the longest side. Unlike 'opposite' and 'adjacent', it does not depend on which acute angle you pick.",
              skill: "Naming sides",
              difficulty: 1,
              misconception: "Assuming the hypotenuse is whichever side is drawn vertically or at the bottom.",
            },
            {
              id: "ma-trig-q7",
              type: "numeric",
              prompt:
                "A ladder leans against a wall. The angle of elevation is 60° and its base is 2 m from the wall. Using cos 60° = adjacent/hypotenuse = 0.5, find the length of the ladder in metres.",
              answer: "4",
              hints: [
                "The 2 m base is the adjacent side; the ladder is the hypotenuse.",
                "cos 60° = adjacent / hypotenuse, so 0.5 = 2 / L.",
                "Rearrange: L = 2 / 0.5.",
              ],
              explanation:
                "cos 60° = adjacent/hypotenuse gives 0.5 = 2/L, so L = 2/0.5 = **4 m**. The ladder is 4 m long. Identifying which side is adjacent versus hypotenuse is the crucial first step.",
              skill: "Applying trig ratios",
              difficulty: 3,
              misconception: "Multiplying 2 × 0.5 = 1 instead of dividing, because the unknown is in the denominator.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g11-12) — CALCULUS & MATRICES · CBSE / ISC / IB DP / A LEVEL · Grades 11–12
    // ------------------------------------------------------------------
    {
      id: "calculus-matrices-senior",
      title: "Calculus & Matrices",
      description:
        "The senior-year powerhouse: differentiate to measure change, and use matrices and determinants to handle whole systems of numbers at once.",
      color: "#8b5cf6",
      band: "g11-12",
      boards: ["cbse", "icse", "ib", "igcse"],
      lessons: [
        {
          id: "differentiation-basics",
          title: "Differentiation: Rates of Change",
          minutes: 32,
          objectives: [
            "Interpret the derivative as a gradient and a rate of change",
            "Differentiate powers of x using the power rule",
            "Apply the sum and constant-multiple rules",
            "Evaluate a derivative at a point to find the gradient there",
          ],
          sections: [
            {
              kind: "concept",
              title: "What a Derivative Measures",
              body:
                "**Differentiation** answers one question: *how fast is something changing right now?* For a straight line, the rate of change is just the gradient — rise over run — and it never changes. But most real curves bend, so their steepness changes from point to point.\n\nThe **derivative**, written `f′(x)` or `dy/dx`, gives the **gradient of the curve at each value of x** — equivalently, the gradient of the *tangent* line that just touches the curve there. Where the curve rises steeply the derivative is large and positive; where it falls, the derivative is negative; at a peak or trough (a turning point) the derivative is exactly 0.\n\nSo the derivative turns a curve into a formula for its own steepness — the single most powerful idea in senior mathematics.",
            },
            {
              kind: "example",
              title: "The Power Rule",
              body:
                "Almost all of basic differentiation rests on one rule, the **power rule**:\n\n`d/dx (xⁿ) = n · xⁿ⁻¹`\n\nIn words: bring the power down to the front as a multiplier, then reduce the power by one. So `d/dx(x³) = 3x²`, `d/dx(x²) = 2x`, and `d/dx(x) = 1` (since x = x¹ gives 1·x⁰ = 1).\n\nA constant on its own has a derivative of **0** — a flat line has no slope, so `d/dx(7) = 0`. Watch the two-step order: *multiply by the old power, then subtract one from it.* Mixing up which number moves where is the most common early mistake.",
            },
            {
              kind: "concept",
              title: "Sum and Constant-Multiple Rules",
              body:
                "Real functions have several terms, and two rules let you differentiate them term by term:\n\n• **Constant multiple:** a number multiplying a term stays put — `d/dx(5x²) = 5 · 2x = 10x`.\n• **Sum rule:** differentiate each term separately and add the results — `d/dx(x³ + x²) = 3x² + 2x`.\n\nPut together, to differentiate `y = 4x³ − 2x² + 7x − 9`: term by term you get `12x² − 4x + 7 − 0 = 12x² − 4x + 7`. Notice the constant −9 vanishes. Working left to right, one term at a time, keeps even long polynomials manageable.",
            },
            {
              kind: "tip",
              title: "Finding the Gradient at a Point",
              body:
                "The derivative is itself a *function* — feed it an x-value and it returns the gradient there. To find the gradient of `y = x²` at the point where x = 3: first differentiate to get `dy/dx = 2x`, then substitute x = 3 to get `2 × 3 = 6`. So the curve has gradient 6 at that point.\n\nTwo separate steps, in order: **differentiate first, then substitute.** A frequent slip is substituting the number *before* differentiating — but you cannot differentiate a plain number, so you would just get 0. Always find the general derivative, then plug in.",
            },
            {
              kind: "realworld",
              title: "Change Is Everywhere",
              body:
                "Differentiation is the mathematics of change, so it appears wherever quantities move. **Velocity** is the derivative of position (how fast distance changes), and **acceleration** is the derivative of velocity — this is the backbone of physics. Economists differentiate cost to find **marginal cost**; engineers use it to find the exact moment a stress peaks.\n\nEvery time an app finds the *maximum* profit, the *fastest* route, or the *steepest* part of a hill, a derivative set to zero is doing the work — because turning points, where the rate of change is 0, are almost always the interesting answer. Calculus is quite literally the language modern science and engineering are written in.",
            },
          ],
          vocabulary: [
            { term: "derivative", definition: "A function giving the gradient (rate of change) of a curve at each point, written f′(x) or dy/dx." },
            { term: "gradient", definition: "The steepness of a line or curve — how much y changes for a change in x." },
            { term: "power rule", definition: "d/dx(xⁿ) = n·xⁿ⁻¹: bring the power down and reduce it by one." },
            { term: "tangent", definition: "A straight line that just touches a curve at a point, sharing its gradient there." },
            { term: "turning point", definition: "A maximum or minimum of a curve, where the derivative equals 0." },
          ],
          questions: [
            {
              id: "ma-diff-q1",
              type: "text",
              prompt: "Differentiate y = x³ with respect to x. (write the derivative, e.g. 2x)",
              answer: "3x²",
              acceptable: ["3x²", "3x^2", "3x2", "3(x^2)", "3 x^2"],
              hints: [
                "Use the power rule: bring the power down, reduce it by one.",
                "The power is 3, so it comes to the front.",
                "The new power is 3 − 1 = 2.",
              ],
              explanation:
                "By the power rule, d/dx(x³) = 3·x³⁻¹ = **3x²**. Bring the 3 down as a multiplier and drop the power to 2.",
              skill: "Power rule",
              difficulty: 1,
              misconception: "Reducing the power but forgetting to multiply by the old power, giving x² instead of 3x².",
            },
            {
              id: "ma-diff-q2",
              type: "text",
              prompt: "Differentiate y = 5x² with respect to x.",
              answer: "10x",
              acceptable: ["10x", "10 x", "10*x"],
              hints: [
                "Keep the constant 5 and differentiate x² using the power rule.",
                "d/dx(x²) = 2x.",
                "Multiply the constant: 5 × 2x.",
              ],
              explanation:
                "The constant multiple stays: d/dx(5x²) = 5 × 2x = **10x**. Differentiate the power and keep the coefficient in front.",
              skill: "Constant multiple rule",
              difficulty: 2,
              misconception: "Differentiating the 5 as well, or leaving it as 5x instead of multiplying by the power 2.",
            },
            {
              id: "ma-diff-q3",
              type: "numeric",
              prompt: "What is the derivative of the constant y = 7?",
              answer: "0",
              hints: [
                "A constant graph is a horizontal line.",
                "What is the gradient of a horizontal line?",
                "It never rises or falls.",
              ],
              explanation:
                "A constant has derivative **0**: y = 7 is a flat horizontal line with no slope, so dy/dx = 0.",
              skill: "Differentiating constants",
              difficulty: 1,
              misconception: "Thinking the derivative of 7 is 7 or 1, rather than 0.",
            },
            {
              id: "ma-diff-q4",
              type: "numeric",
              prompt:
                "For y = x², find the gradient of the curve at the point where x = 3. (dy/dx = 2x)",
              answer: "6",
              hints: [
                "First differentiate: dy/dx = 2x.",
                "Then substitute x = 3 into the derivative.",
                "Compute 2 × 3.",
              ],
              explanation:
                "Differentiate first: dy/dx = 2x. Then substitute x = 3: gradient = 2 × 3 = **6**. Differentiate, then substitute — never the other way round.",
              skill: "Gradient at a point",
              difficulty: 2,
              misconception: "Substituting x = 3 before differentiating, which loses the variable and gives 0.",
            },
            {
              id: "ma-diff-q5",
              type: "text",
              prompt: "Differentiate y = x³ + x². (write the full derivative)",
              answer: "3x² + 2x",
              acceptable: ["3x² + 2x", "3x^2+2x", "3x^2 + 2x", "2x + 3x²", "2x+3x^2"],
              hints: [
                "Use the sum rule: differentiate each term separately.",
                "d/dx(x³) = 3x² and d/dx(x²) = 2x.",
                "Add the two results.",
              ],
              explanation:
                "By the sum rule, differentiate term by term: d/dx(x³) = 3x² and d/dx(x²) = 2x, giving **3x² + 2x**.",
              skill: "Sum rule",
              difficulty: 2,
              misconception: "Trying to differentiate the sum as a single power instead of term by term.",
            },
            {
              id: "ma-diff-q6",
              type: "numeric",
              prompt:
                "A ball's height is y = 20x − 5x² metres after x seconds. Its velocity is dy/dx. Find the velocity at x = 1 second, in m/s.",
              answer: "10",
              hints: [
                "Differentiate: dy/dx = 20 − 10x.",
                "Substitute x = 1.",
                "Compute 20 − 10 × 1.",
              ],
              explanation:
                "dy/dx = 20 − 10x. At x = 1, velocity = 20 − 10(1) = **10 m/s**. Velocity is the derivative of height — a core physics use of calculus.",
              skill: "Derivatives in context",
              difficulty: 3,
              misconception: "Forgetting the −10x term's coefficient, or not differentiating the −5x² correctly to −10x.",
            },
            {
              id: "ma-diff-q7",
              type: "numeric",
              prompt:
                "For y = 20x − 5x², the ball reaches its highest point when the velocity dy/dx = 0. At what time x (in seconds) does this happen?",
              answer: "2",
              hints: [
                "Set the derivative equal to zero: 20 − 10x = 0.",
                "Solve for x.",
                "10x = 20, so x = 2.",
              ],
              explanation:
                "At the turning point dy/dx = 0: 20 − 10x = 0 → 10x = 20 → x = **2 seconds**. Setting the derivative to zero locates maxima and minima — here the top of the ball's flight.",
              skill: "Turning points",
              difficulty: 3,
              misconception: "Setting y (the height) to 0 instead of the derivative (the velocity) to 0.",
            },
          ],
        },
        {
          id: "matrices-determinants",
          title: "Matrices & Determinants",
          minutes: 30,
          objectives: [
            "State the order of a matrix and add matrices of the same order",
            "Multiply a matrix by a scalar and by another matrix",
            "Know when matrix multiplication is defined",
            "Evaluate the determinant of a 2×2 matrix",
          ],
          sections: [
            {
              kind: "concept",
              title: "What a Matrix Is",
              body:
                "A **matrix** is a rectangular array of numbers arranged in rows and columns. Its **order** (or dimension) is written *rows × columns*: a matrix with 2 rows and 3 columns is a **2 × 3** matrix. Each number inside is an **element**, located by its row and column position.\n\nMatrices let us handle a whole block of numbers as a single object — a table of sales, the pixels of an image, the coefficients of many equations at once. Two matrices are **equal** only if they have the same order *and* every matching element is equal.\n\nGetting the order right is the first habit to build, because it decides which operations are even allowed.",
            },
            {
              kind: "concept",
              title: "Addition and Scalar Multiplication",
              body:
                "**Addition** is straightforward but has one rule: you can only add matrices of the **same order**, and you add matching elements. So the element in row 1, column 1 of A adds to row 1, column 1 of B, and so on. If the orders differ, addition is simply *not defined*.\n\n**Scalar multiplication** means multiplying every element by a single number (a 'scalar'). To find 3A, multiply each element of A by 3. This scales the whole matrix up uniformly.\n\nBoth operations keep the order unchanged: adding or scaling a 2 × 2 matrix gives another 2 × 2 matrix. These are the gentle operations — matrix *multiplication* is where the real subtlety lies.",
            },
            {
              kind: "example",
              title: "Matrix Multiplication and When It Works",
              body:
                "To multiply two matrices A × B, the **number of columns in A must equal the number of rows in B**. If A is m × n and B is n × p, the product exists and has order **m × p** — the 'inner' numbers must match and the 'outer' numbers give the result's size.\n\nSo a (2 × 3) times a (3 × 2) works and gives a 2 × 2 matrix; but a (2 × 3) times a (2 × 3) does *not* — 3 ≠ 2. Each element of the product comes from a 'row-times-column' operation: multiply corresponding entries and add. Unlike ordinary numbers, matrix multiplication is **not commutative** — A × B is usually not the same as B × A, and one may exist while the other does not.",
            },
            {
              kind: "tip",
              title: "The Determinant of a 2×2 Matrix",
              body:
                "Every square matrix has a single number called its **determinant** that captures key information about it. For a 2 × 2 matrix with rows (a, b) and (c, d):\n\n`det = ad − bc`\n\nMultiply the main diagonal (a × d), subtract the other diagonal (b × c). For example, the matrix with rows (3, 1) and (2, 4) has determinant 3 × 4 − 1 × 2 = 12 − 2 = 10.\n\nThe determinant matters because a matrix can be 'inverted' (undone) only if its determinant is **not zero**. A determinant of 0 signals a matrix that squashes information and cannot be reversed — crucial when solving systems of equations.",
            },
            {
              kind: "realworld",
              title: "Matrices Run the Digital World",
              body:
                "Matrices are everywhere in computing. Every rotation, scaling and movement in a **video game or 3D animation** is a matrix multiplying the coordinates of every point on screen, many times a second. **Image filters**, from blur to edge-detection, are matrices sweeping across pixels.\n\nGoogle's original **PageRank** ranked the whole web using a giant matrix; modern **machine learning** and neural networks are, underneath, oceans of matrix multiplications running on GPUs. Even solving several linear equations at once — in economics, engineering or logistics — is done by manipulating one matrix. Learning matrices now is learning the data structure that quietly powers most modern technology.",
            },
          ],
          vocabulary: [
            { term: "matrix", definition: "A rectangular array of numbers arranged in rows and columns." },
            { term: "order (of a matrix)", definition: "Its size written as rows × columns, e.g. 2 × 3." },
            { term: "element", definition: "A single number in a matrix, identified by its row and column." },
            { term: "scalar multiplication", definition: "Multiplying every element of a matrix by a single number." },
            { term: "determinant", definition: "A single number from a square matrix; for 2×2 it is ad − bc." },
          ],
          questions: [
            {
              id: "ma-mat-q1",
              type: "text",
              prompt:
                "A matrix has 2 rows and 3 columns. State its order in the form rows × columns.",
              answer: "2×3",
              acceptable: ["2×3", "2x3", "2 x 3", "2*3", "2 by 3"],
              hints: [
                "Order is always written as rows first, then columns.",
                "There are 2 rows.",
                "There are 3 columns.",
              ],
              explanation:
                "The order is **2 × 3** — always rows × columns. Rows come first, columns second.",
              skill: "Order of a matrix",
              difficulty: 1,
              misconception: "Writing columns × rows (3 × 2) instead of rows × columns.",
            },
            {
              id: "ma-mat-q2",
              type: "mcq",
              prompt: "Under what condition can two matrices be added together?",
              choices: [
                "They must have the same number of rows only",
                "They must have the same order (same rows and columns)",
                "They can always be added",
                "The columns of one must equal the rows of the other",
              ],
              answer: "They must have the same order (same rows and columns)",
              hints: [
                "Addition works element by matching element.",
                "For every element to have a partner, the shapes must match exactly.",
                "The last option is the rule for multiplication, not addition.",
              ],
              explanation:
                "Matrices can be added only if they have the **same order** — identical rows and columns — because you add matching elements. (The columns-equal-rows condition is for *multiplication*.)",
              skill: "Matrix addition",
              difficulty: 2,
              misconception: "Confusing the addition rule (same order) with the multiplication rule (inner dimensions match).",
            },
            {
              id: "ma-mat-q3",
              type: "numeric",
              prompt:
                "Find the determinant of the 2×2 matrix with first row (3, 1) and second row (2, 4). (det = ad − bc)",
              answer: "10",
              hints: [
                "Here a = 3, b = 1, c = 2, d = 4.",
                "Determinant = ad − bc = (3×4) − (1×2).",
                "Compute 12 − 2.",
              ],
              explanation:
                "det = ad − bc = (3 × 4) − (1 × 2) = 12 − 2 = **10**. Multiply the main diagonal, subtract the other diagonal.",
              skill: "Determinant of 2×2",
              difficulty: 2,
              misconception: "Adding the diagonals (12 + 2) instead of subtracting, or reversing the order to bc − ad.",
            },
            {
              id: "ma-mat-q4",
              type: "mcq",
              prompt:
                "Matrix A is 2×3 and matrix B is 3×2. What is the order of the product A × B?",
              choices: ["3×3", "2×2", "2×3", "The product is not defined"],
              answer: "2×2",
              hints: [
                "The inner numbers (columns of A, rows of B) must match — here both are 3.",
                "The result takes the outer numbers: rows of A by columns of B.",
                "Rows of A = 2, columns of B = 2.",
              ],
              explanation:
                "The inner dimensions match (3 = 3), so the product exists and takes the **outer dimensions: 2 × 2** (rows of A × columns of B).",
              skill: "Matrix multiplication",
              difficulty: 3,
              misconception: "Taking the inner numbers (3×3) for the result instead of the outer numbers.",
            },
            {
              id: "ma-mat-q5",
              type: "mcq",
              prompt: "Which statement about matrix multiplication is TRUE?",
              choices: [
                "A × B always equals B × A",
                "A × B may differ from B × A (it is not commutative)",
                "Any two matrices can be multiplied",
                "Multiplication is only defined for square matrices",
              ],
              answer: "A × B may differ from B × A (it is not commutative)",
              hints: [
                "Order matters in matrix multiplication.",
                "Sometimes A × B exists but B × A does not even make sense.",
                "This is a key difference from multiplying ordinary numbers.",
              ],
              explanation:
                "Matrix multiplication is **not commutative**: A × B is generally different from B × A, and one product can be defined while the other is not. This contrasts sharply with ordinary number multiplication.",
              skill: "Properties of multiplication",
              difficulty: 2,
              misconception: "Assuming matrices behave like ordinary numbers where order does not matter.",
            },
            {
              id: "ma-mat-q6",
              type: "numeric",
              prompt:
                "If A has determinant 0, it has no inverse. The matrix with rows (2, 4) and (1, 2) — what is its determinant? (This tells you whether it can be inverted.)",
              answer: "0",
              hints: [
                "det = ad − bc with a = 2, b = 4, c = 1, d = 2.",
                "Compute (2×2) − (4×1).",
                "4 − 4 = ?",
              ],
              explanation:
                "det = (2 × 2) − (4 × 1) = 4 − 4 = **0**. A zero determinant means the matrix is 'singular' and has **no inverse** — it cannot be undone.",
              skill: "Determinant and invertibility",
              difficulty: 3,
              misconception: "Assuming every matrix has an inverse; a determinant of 0 means it does not.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g1-2) — NUMBERS & ADDING · PRIMARY · Grades 1–2
    // ------------------------------------------------------------------
    {
      id: "numbers-and-adding-primary",
      title: "Numbers & Adding",
      description:
        "Start your maths journey! Count, learn what tens and ones mean, and add and take away numbers up to 20.",
      color: "#f59e0b",
      band: "g1-2",
      lessons: [
        {
          id: "counting-place-value",
          title: "Counting & Tens and Ones",
          minutes: 15,
          objectives: [
            "Count forwards and backwards to 100",
            "Say which number comes next or before",
            "Break a two-digit number into tens and ones",
            "Know that 10 ones make 1 ten",
          ],
          sections: [
            {
              kind: "concept",
              title: "Counting On",
              body:
                "Numbers help us count how many. We count **1, 2, 3, 4, 5…** all the way up. When we count *forwards* the numbers get **bigger** by one each time. When we count *backwards* — 5, 4, 3, 2, 1 — they get **smaller** by one.\n\nThe number that comes **after** 9 is **10**. After 10 comes 11, then 12. Every time we add one more, we move one step up the number line.\n\nCounting is the very first tool in maths — everything else is built on it.",
            },
            {
              kind: "concept",
              title: "Tens and Ones",
              body:
                "Once we reach big numbers, we group them into **tens**. Ten **ones** make one **ten**. So the number **25** means **2 tens and 5 ones** — that is 10 + 10 + 5.\n\nThe place a digit sits in tells us what it is worth. In **34**, the **3** stands for **3 tens** (that is 30), and the **4** stands for **4 ones**. This idea is called **place value**.\n\nThinking in tens and ones makes big numbers much easier to handle.",
            },
            {
              kind: "example",
              title: "Let's Break a Number Apart",
              body:
                "Take the number **47**. The first digit is **4**, and it is in the **tens** place, so it means **4 tens = 40**. The second digit is **7**, in the **ones** place, so it means **7 ones = 7**.\n\nPut them back together: **40 + 7 = 47**. \n\nTry it with **62**: that is **6 tens and 2 ones**, or 60 + 2. Breaking numbers into tens and ones is a super-power for adding bigger numbers later.",
            },
            {
              kind: "tip",
              title: "Use Your Fingers and Objects",
              body:
                "When you are learning, it is perfectly fine to **count on your fingers** or use small objects like buttons or blocks. Line them up in groups of ten, and you can *see* the tens and ones.\n\nA **number line** also helps: to count on, just hop to the right; to count back, hop to the left. Real objects and pictures turn numbers into something you can touch and see — that is how the ideas stick.",
            },
            {
              kind: "realworld",
              title: "Numbers Everywhere",
              body:
                "You use counting every single day! You count how many sweets you have, how many steps to the door, or how many friends came to play.\n\nTens and ones show up too — a packet might have **2 tens** of biscuits (20), and money uses tens all the time. The more you notice numbers around you, the more sense they make.",
            },
          ],
          vocabulary: [
            { term: "count", definition: "To say numbers in order to find how many there are." },
            { term: "ones", definition: "The single units in a number; in 34 there are 4 ones." },
            { term: "tens", definition: "Groups of ten; in 34 there are 3 tens, which is 30." },
            { term: "place value", definition: "What a digit is worth because of where it sits in the number." },
          ],
          questions: [
            {
              id: "ma-p12-count-q1",
              type: "numeric",
              prompt: "What number comes right after 9?",
              answer: "10",
              hints: ["Count up: 7, 8, 9, then…", "It is the first two-digit number.", "One more than 9."],
              explanation: "After **9** comes **10** — that is when we make our first group of ten! Ten ones become one ten.",
              skill: "Counting",
              difficulty: 1,
              misconception: "Saying 11 by skipping 10.",
            },
            {
              id: "ma-p12-count-q2",
              type: "numeric",
              prompt: "How many tens are in the number 25?",
              answer: "2",
              hints: ["Look at the first digit.", "25 means some tens and some ones.", "The 2 is in the tens place."],
              explanation: "In **25**, the **2** is in the tens place, so there are **2 tens** (that is 20) and 5 ones.",
              skill: "Place value",
              difficulty: 2,
              misconception: "Reading the 5 (the ones) as the number of tens.",
            },
            {
              id: "ma-p12-count-q3",
              type: "numeric",
              prompt: "The number 34 is made of 3 tens and how many ones?",
              answer: "4",
              hints: ["Look at the second digit.", "The last digit shows the ones.", "34 = 30 + ?"],
              explanation: "**34** is **3 tens and 4 ones** (30 + 4). The last digit, 4, tells you the ones.",
              skill: "Place value",
              difficulty: 2,
              misconception: "Confusing which digit is the tens and which is the ones.",
            },
            {
              id: "ma-p12-count-q4",
              type: "numeric",
              prompt: "What number comes just before 20?",
              answer: "19",
              hints: ["Count back one from 20.", "20, then one less…", "It has a 1 and a 9."],
              explanation: "One less than **20** is **19**. Counting backwards, the number just before 20 is 19.",
              skill: "Counting back",
              difficulty: 1,
              misconception: "Giving 21, which comes after 20 instead of before.",
            },
            {
              id: "ma-p12-count-q5",
              type: "numeric",
              prompt: "How many ones make one ten?",
              answer: "10",
              hints: ["Count the ones in a ten.", "1, 2, 3… up to a full ten.", "It is the same as the number ten."],
              explanation: "**10 ones** make **1 ten**. That is why we group in tens — ten single ones bundle together into one ten.",
              skill: "Tens and ones",
              difficulty: 1,
              misconception: "Thinking a ten is made of only 2 or 5 ones.",
            },
            {
              id: "ma-p12-count-q6",
              type: "numeric",
              prompt: "In the number 60, how many ones are there?",
              answer: "0",
              hints: ["Look at the last digit.", "60 is 6 tens and how many ones?", "The ones digit is 0."],
              explanation: "**60** is **6 tens and 0 ones** — the last digit is 0, so there are no extra ones.",
              skill: "Place value",
              difficulty: 2,
              misconception: "Thinking 60 has 6 ones instead of 6 tens.",
            },
          ],
        },
        {
          id: "adding-subtracting-to-20",
          title: "Adding & Taking Away to 20",
          minutes: 15,
          objectives: [
            "Add two numbers with a total up to 20",
            "Take away (subtract) small numbers",
            "Understand the + and − signs",
            "Check adding can be done in any order",
          ],
          sections: [
            {
              kind: "concept",
              title: "Adding Means Putting Together",
              body:
                "**Adding** means putting groups together to find how many in total. We use the **plus sign (+)**. If you have **3** apples and get **2** more, you add: **3 + 2 = 5**.\n\nA neat trick: adding can be done in **any order**. **3 + 2** gives the same answer as **2 + 3** — both make 5. So when you add, you can start with the bigger number and count on.",
            },
            {
              kind: "concept",
              title: "Taking Away Means Subtracting",
              body:
                "**Subtracting** means taking some away to see how many are left. We use the **minus sign (−)**. If you have **5** sweets and eat **2**, you take away: **5 − 2 = 3** left.\n\nUnlike adding, order **does** matter for subtracting: 5 − 2 is not the same as 2 − 5. Always start with the bigger amount you have, then take away.",
            },
            {
              kind: "example",
              title: "Counting On to Add",
              body:
                "To work out **7 + 5**, start at the bigger number, **7**, and **count on 5 more**: 8, 9, 10, 11, 12. So **7 + 5 = 12**.\n\nYou can use fingers or a number line to hop along. Counting on from the bigger number is faster than starting from 1 every time.",
            },
            {
              kind: "tip",
              title: "Counting Back to Subtract",
              body:
                "To work out **13 − 5**, start at **13** and **count back 5**: 12, 11, 10, 9, 8. So **13 − 5 = 8**.\n\nFor subtraction, hop to the **left** on the number line. Take your time and count each hop carefully — one hop for each number you take away.",
            },
            {
              kind: "realworld",
              title: "Adding and Sharing Every Day",
              body:
                "You add and take away all the time! Adding up how many toys you have altogether, or working out how many biscuits are left after you eat some.\n\nWhen friends share snacks, or you count your pocket money, you are using adding and subtracting. These two skills are the busiest tools in all of maths.",
            },
          ],
          vocabulary: [
            { term: "add", definition: "To put groups together to find the total, using +." },
            { term: "subtract", definition: "To take some away to find how many are left, using −." },
            { term: "total", definition: "The answer you get when you add numbers together." },
            { term: "number line", definition: "A line with numbers in order that you can hop along to add or take away." },
          ],
          questions: [
            {
              id: "ma-p12-add-q1",
              type: "numeric",
              prompt: "What is 7 + 5?",
              answer: "12",
              hints: ["Start at 7 and count on 5 more.", "8, 9, 10, 11…", "Count on: the next number is 12."],
              explanation: "Starting at **7** and counting on **5** gives 8, 9, 10, 11, **12**. So 7 + 5 = **12**.",
              skill: "Adding",
              difficulty: 1,
              misconception: "Counting on the wrong number of steps and landing on 11 or 13.",
            },
            {
              id: "ma-p12-add-q2",
              type: "numeric",
              prompt: "What is 13 − 5?",
              answer: "8",
              hints: ["Start at 13 and count back 5.", "12, 11, 10…", "Keep hopping back to 8."],
              explanation: "Starting at **13** and counting back **5** gives 12, 11, 10, 9, **8**. So 13 − 5 = **8**.",
              skill: "Subtracting",
              difficulty: 2,
              misconception: "Counting back too few or too many steps.",
            },
            {
              id: "ma-p12-add-q3",
              type: "numeric",
              prompt: "What is 8 + 6?",
              answer: "14",
              hints: ["Start at 8, count on 6.", "9, 10, 11, 12…", "Two more after 12."],
              explanation: "Counting on **6** from **8**: 9, 10, 11, 12, 13, **14**. So 8 + 6 = **14**.",
              skill: "Adding",
              difficulty: 2,
              misconception: "Stopping one step early at 13.",
            },
            {
              id: "ma-p12-add-q4",
              type: "numeric",
              prompt: "9 + 9 makes how many?",
              answer: "18",
              hints: ["Think of it as 9 and 9 together.", "It is two less than 20.", "9 + 9 is a double."],
              explanation: "**9 + 9 = 18** — this is a 'double'. Doubles are worth remembering because they come up a lot!",
              skill: "Adding doubles",
              difficulty: 2,
              misconception: "Answering 19 or 20 by miscounting.",
            },
            {
              id: "ma-p12-add-q5",
              type: "numeric",
              prompt: "Does 3 + 2 give the same answer as 2 + 3? Type the answer they both make.",
              answer: "5",
              hints: ["Add can be done in any order.", "3 + 2 = 5.", "2 + 3 also = 5."],
              explanation: "Both make **5**! Adding can be done in **any order** — 3 + 2 and 2 + 3 give the same total.",
              skill: "Order of adding",
              difficulty: 1,
              misconception: "Thinking swapping the order changes the total.",
            },
            {
              id: "ma-p12-add-q6",
              type: "numeric",
              prompt: "You have 15 stickers and give away 8. How many are left?",
              answer: "7",
              hints: ["This is take away: 15 − 8.", "Start at 15 and count back 8.", "14, 13, 12, 11, 10, 9, 8…"],
              explanation: "**15 − 8 = 7**. Counting back 8 from 15 leaves **7** stickers.",
              skill: "Subtracting",
              difficulty: 3,
              misconception: "Adding instead of taking away when something is given away.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g3-5) — TIMES TABLES & FRACTIONS · PRIMARY · Grades 3–5
    // ------------------------------------------------------------------
    {
      id: "tables-fractions-primary",
      title: "Times Tables & Fractions",
      description:
        "Grow your maths! Learn multiplication and division as quick ways to work with groups, then discover fractions — equal parts of a whole.",
      color: "#fb923c",
      band: "g3-5",
      lessons: [
        {
          id: "multiplication-division",
          title: "Multiplication & Division",
          minutes: 20,
          objectives: [
            "Understand multiplication as repeated addition",
            "Recall times-table facts up to 10 × 10",
            "See division as sharing into equal groups",
            "Know that multiplication and division are opposites",
          ],
          sections: [
            {
              kind: "concept",
              title: "Multiplication Is Repeated Adding",
              body:
                "**Multiplication** is a fast way to add the same number many times. Instead of 4 + 4 + 4, we write **4 × 3**, which means '4, three times'. Both give **12**.\n\nThe **×** sign means 'lots of' or 'groups of'. So **5 × 2** means 5 groups of 2, or 2 + 2 + 2 + 2 + 2 = 10. Learning your **times tables** lets you find these answers quickly, without adding every time.",
            },
            {
              kind: "concept",
              title: "Division Is Sharing Equally",
              body:
                "**Division** is splitting a number into **equal groups**. The **÷** sign means 'shared into' or 'how many groups of'. If 12 sweets are shared between 3 children, we write **12 ÷ 3 = 4** — each child gets 4.\n\nDivision answers 'how many in each group?' or 'how many groups can I make?'. It is the careful, fair-sharing part of maths.",
            },
            {
              kind: "example",
              title: "Times Tables in Action",
              body:
                "Let's find **6 × 7**. Count in sixes seven times, or in sevens six times: 7, 14, 21, 28, 35, 42. So **6 × 7 = 42**.\n\nTables have helpful patterns: the **×10** table just adds a zero (3 × 10 = 30), and the **×5** table always ends in 0 or 5. Spotting patterns makes tables much easier to remember.",
            },
            {
              kind: "tip",
              title: "Multiply and Divide Are Opposites",
              body:
                "Multiplication and division **undo each other**. If **6 × 4 = 24**, then **24 ÷ 4 = 6** and **24 ÷ 6 = 4**. They are a 'fact family'.\n\nThis is really useful: if you know a times-table fact, you already know two division facts too! Knowing 7 × 8 = 56 means you also know 56 ÷ 8 = 7 and 56 ÷ 7 = 8.",
            },
            {
              kind: "realworld",
              title: "Groups Everywhere",
              body:
                "Multiplication and division are everywhere. Working out how many wheels on 4 cars (4 × 4), how many biscuits if 3 packets each hold 6, or sharing 20 crayons fairly between 5 friends.\n\nShops use them for prices, cooks use them for recipes, and games use them for scores. Strong tables make all of this fast and easy.",
            },
          ],
          vocabulary: [
            { term: "multiply", definition: "To add the same number many times; 4 × 3 means 4 added three times." },
            { term: "divide", definition: "To split a number into equal groups; 12 ÷ 3 means 12 shared into 3 groups." },
            { term: "times table", definition: "A list of multiplication facts for a number, like the 6 times table." },
            { term: "fact family", definition: "Related multiply and divide facts, like 6 × 4 = 24 and 24 ÷ 4 = 6." },
          ],
          questions: [
            {
              id: "ma-p35-md-q1",
              type: "numeric",
              prompt: "What is 6 × 7?",
              answer: "42",
              hints: ["Count in sixes seven times.", "6, 12, 18, 24, 30, 36…", "One more six after 36."],
              explanation: "**6 × 7 = 42**. Counting in sixes: 6, 12, 18, 24, 30, 36, 42.",
              skill: "Times tables",
              difficulty: 2,
              misconception: "Landing on 36 or 48 by counting one group too few or too many.",
            },
            {
              id: "ma-p35-md-q2",
              type: "numeric",
              prompt: "What does 4 × 3 mean the same as: 4 + 4 + 4. What is the answer?",
              answer: "12",
              hints: ["Add 4 three times.", "4 + 4 = 8, then one more 4.", "8 + 4 = ?"],
              explanation: "**4 × 3** means 4 added three times: 4 + 4 + 4 = **12**. Multiplication is repeated adding.",
              skill: "Multiplication meaning",
              difficulty: 1,
              misconception: "Adding 4 and 3 to get 7 instead of multiplying.",
            },
            {
              id: "ma-p35-md-q3",
              type: "numeric",
              prompt: "12 sweets are shared equally between 3 children. How many does each child get?",
              answer: "4",
              hints: ["This is 12 ÷ 3.", "Share 12 into 3 equal groups.", "How many in each group?"],
              explanation: "**12 ÷ 3 = 4**. Sharing 12 sweets into 3 equal groups gives **4** each.",
              skill: "Division",
              difficulty: 2,
              misconception: "Subtracting 3 from 12 instead of sharing into groups.",
            },
            {
              id: "ma-p35-md-q4",
              type: "numeric",
              prompt: "What is 8 × 4?",
              answer: "32",
              hints: ["Count in eights four times.", "8, 16, 24…", "One more eight after 24."],
              explanation: "**8 × 4 = 32**. Counting in eights: 8, 16, 24, 32.",
              skill: "Times tables",
              difficulty: 2,
              misconception: "Answering 24 or 36 by miscounting the groups.",
            },
            {
              id: "ma-p35-md-q5",
              type: "numeric",
              prompt: "If 6 × 4 = 24, then what is 24 ÷ 4?",
              answer: "6",
              hints: ["Multiply and divide are opposites.", "They are a fact family.", "The number that was multiplied by 4."],
              explanation: "Since **6 × 4 = 24**, dividing back gives **24 ÷ 4 = 6**. Multiplication and division undo each other.",
              skill: "Fact families",
              difficulty: 3,
              misconception: "Not seeing that division reverses the multiplication.",
            },
            {
              id: "ma-p35-md-q6",
              type: "numeric",
              prompt: "What is 35 ÷ 5?",
              answer: "7",
              hints: ["How many 5s make 35?", "Count in fives: 5, 10, 15…", "Count the hops to reach 35."],
              explanation: "**35 ÷ 5 = 7** because 5 × 7 = 35. There are seven 5s in 35.",
              skill: "Division",
              difficulty: 2,
              misconception: "Guessing without linking to the 5 times table.",
            },
          ],
        },
        {
          id: "introduction-to-fractions",
          title: "Introduction to Fractions",
          minutes: 20,
          objectives: [
            "Understand a fraction as equal parts of a whole",
            "Name the numerator and denominator",
            "Find a simple fraction of a set of objects",
            "Recognise simple equivalent fractions like 1/2 = 2/4",
          ],
          sections: [
            {
              kind: "concept",
              title: "Equal Parts of a Whole",
              body:
                "A **fraction** is a way of showing **equal parts** of a whole. If you cut a pizza into 2 equal pieces and take 1, you have **one half**, written **1/2**.\n\nThe key word is **equal** — the parts must all be the same size. Cut into 4 equal parts and each is a **quarter (1/4)**. Cut into 3 equal parts and each is a **third (1/3)**.",
            },
            {
              kind: "concept",
              title: "The Two Numbers in a Fraction",
              body:
                "Every fraction has two numbers. The **bottom number** is the **denominator** — it tells you **how many equal parts** the whole is cut into. The **top number** is the **numerator** — it tells you **how many parts you have**.\n\nIn **3/4**, the denominator **4** means the whole is in 4 equal parts, and the numerator **3** means you have 3 of them. A helpful memory: **D**enominator is **D**own at the bottom.",
            },
            {
              kind: "example",
              title: "A Fraction of a Group",
              body:
                "Fractions work on groups too, not just shapes. To find **1/2 of 10**, split 10 into **2 equal groups**: that is 5 in each group, so **1/2 of 10 = 5**.\n\nTo find **1/4 of 12**, split 12 into **4 equal groups**: 3 in each, so **1/4 of 12 = 3**. Finding a fraction of a number is really just sharing it into equal groups.",
            },
            {
              kind: "tip",
              title: "Fractions That Are Equal",
              body:
                "Some fractions look different but are worth the **same** amount. **1/2** of a bar is the same as **2/4** of the same bar — cut the half into two, and you have two quarters.\n\nThese are called **equivalent fractions**. Picture them stacked on top of each other: 1/2, 2/4 and 3/6 all cover exactly the same space. Drawing fraction bars is a great way to spot them.",
            },
            {
              kind: "realworld",
              title: "Fractions in Real Life",
              body:
                "You meet fractions every day: **half** an hour, a **quarter** of a pizza, sharing a chocolate bar so everyone gets an equal piece.\n\nCooks measure **half** a cup of flour, and clocks show **quarter past** and **half past**. Whenever something is shared into equal parts, fractions are how we describe it.",
            },
          ],
          vocabulary: [
            { term: "fraction", definition: "A number showing equal parts of a whole, like 1/2 or 3/4." },
            { term: "numerator", definition: "The top number of a fraction; how many parts you have." },
            { term: "denominator", definition: "The bottom number of a fraction; how many equal parts the whole is split into." },
            { term: "equivalent fractions", definition: "Different fractions that are worth the same amount, like 1/2 and 2/4." },
          ],
          questions: [
            {
              id: "ma-p35-fr-q1",
              type: "numeric",
              prompt: "What is 1/2 of 10?",
              answer: "5",
              hints: ["Split 10 into 2 equal groups.", "How many in each group?", "10 shared by 2."],
              explanation: "**1/2 of 10 = 5**. Splitting 10 into 2 equal groups gives 5 in each.",
              skill: "Fraction of a number",
              difficulty: 1,
              misconception: "Taking 2 away from 10 instead of sharing into 2 groups.",
            },
            {
              id: "ma-p35-fr-q2",
              type: "text",
              prompt: "In the fraction 3/4, what is the bottom number (4) called?",
              answer: "denominator",
              acceptable: ["denominator", "the denominator"],
              hints: ["It is Down at the bottom.", "It tells how many equal parts in the whole.", "It starts with 'd'."],
              explanation: "The bottom number is the **denominator** — it tells you how many equal parts the whole is cut into. (Denominator = Down.)",
              skill: "Parts of a fraction",
              difficulty: 2,
              misconception: "Mixing up the numerator (top) and denominator (bottom).",
            },
            {
              id: "ma-p35-fr-q3",
              type: "numeric",
              prompt: "What is 1/4 of 12?",
              answer: "3",
              hints: ["Split 12 into 4 equal groups.", "How many in each group?", "12 shared by 4."],
              explanation: "**1/4 of 12 = 3**. Splitting 12 into 4 equal groups gives 3 in each.",
              skill: "Fraction of a number",
              difficulty: 2,
              misconception: "Dividing by the top number instead of the bottom number.",
            },
            {
              id: "ma-p35-fr-q4",
              type: "numeric",
              prompt: "A pizza is cut into 4 equal slices and you take 3. Your fraction is 3/4. How many slices are left?",
              answer: "1",
              hints: ["The whole pizza is 4 slices.", "You took 3.", "4 − 3 = ?"],
              explanation: "The whole is **4** slices; you took **3**, so **1** slice is left. That leftover is 1/4 of the pizza.",
              skill: "Fractions of a whole",
              difficulty: 2,
              misconception: "Thinking 3/4 means 3 slices are left rather than taken.",
            },
            {
              id: "ma-p35-fr-q5",
              type: "text",
              prompt: "Which fraction is the same amount as 1/2: is it 2/4 or 1/4? Type your answer.",
              answer: "2/4",
              acceptable: ["2/4", "two quarters", "2 quarters"],
              hints: ["Picture half a bar cut into two.", "Half is the same as how many quarters?", "One half = two quarters."],
              explanation: "**1/2 = 2/4**. Half of a bar is the same size as two quarters — they are equivalent fractions.",
              skill: "Equivalent fractions",
              difficulty: 3,
              misconception: "Thinking a bigger bottom number always means a bigger fraction.",
            },
            {
              id: "ma-p35-fr-q6",
              type: "numeric",
              prompt: "What is 1/3 of 9?",
              answer: "3",
              hints: ["Split 9 into 3 equal groups.", "How many in each group?", "9 shared by 3."],
              explanation: "**1/3 of 9 = 3**. Splitting 9 into 3 equal groups gives 3 in each.",
              skill: "Fraction of a number",
              difficulty: 2,
              misconception: "Sharing into the wrong number of groups.",
            },
          ],
        },
      ],
    },
  ],
};
