import type { Subject } from "@/lib/types";

// IB MYP Arts (Visual Arts focus). Criteria: A Investigating, B Developing,
// C Creating/Performing, D Evaluating.
export const arts: Subject = {
  id: "arts",
  name: "Arts",
  tagline: "Express ideas. Make people feel.",
  icon: "🎨",
  accent: "#ec4899",
  units: [
    // ------------------------------------------------------------------
    // UNIT 1 — THE ELEMENTS OF ART
    // ------------------------------------------------------------------
    {
      id: "elements-of-art",
      title: "The Elements of Art",
      description: "The visual building blocks every artist uses — line, shape, colour, and value.",
      color: "#ec4899",
      band: "g6-8",
      lessons: [
        {
          id: "line-shape-form",
          title: "Line, Shape & Form",
          minutes: 20,
          objectives: [
            "Identify the elements of art in an artwork",
            "Explain the difference between shape (2D) and form (3D)",
            "Describe how line direction affects mood",
            "Identify positive and negative space in a design",
            "Recognise actual and implied texture",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Seven Elements",
              body:
                "Artists build images from the **elements of art**: line, shape, form, space, colour, value (lightness/darkness), and texture. Learning to name them lets you *analyse* any artwork instead of just liking it.",
            },
            {
              kind: "concept",
              title: "Shape vs Form",
              body:
                "A **shape** is flat (2D) — a circle. A **form** is 3D — a sphere. Adding **value** (shading from light to dark) is what turns a flat circle into a form that looks round and solid.",
            },
            {
              kind: "concept",
              title: "Space: the element you don't draw",
              body:
                "**Space** is the element that surrounds and sits between things. The area your subject fills is **positive space**; the 'empty' area around it is **negative space** — and it is never wasted. Skilled designers shape the negative space just as deliberately as the subject itself.\n\nSome famous logos hide a second image inside their negative space, and portrait artists often check a drawing by looking only at the gaps between features. If the empty shapes are right, the figure must be right too.",
            },
            {
              kind: "tip",
              title: "Lines Have Feelings",
              body:
                "**Horizontal** lines feel calm, **vertical** lines feel strong and stable, and **diagonal** or zig-zag lines feel full of energy and movement. Artists choose line direction deliberately to set a mood.",
            },
            {
              kind: "realworld",
              title: "Texture you can see but not feel",
              body:
                "**Texture** is how a surface feels — or how it *looks* like it would feel. A sculpture's rough bronze is **actual texture**; a painting of a dragon whose scales look bumpy on a perfectly smooth canvas is **implied texture**, created with clever marks of line and value.\n\nAdvertisers rely on implied texture constantly: the gleam on a new car, the fizz on a cold drink, the softness of a jumper in a catalogue photo. None of it is really there — your eye is being persuaded by the elements of art.",
            },
          ],
          vocabulary: [
            { term: "element of art", definition: "A basic visual building block: line, shape, form, space, colour, value, texture." },
            { term: "shape", definition: "A flat, enclosed 2D area." },
            { term: "form", definition: "A 3D object with height, width, and depth." },
            { term: "value", definition: "How light or dark a colour or tone is." },
            { term: "negative space", definition: "The 'empty' area around and between the subjects of an artwork." },
            { term: "implied texture", definition: "Texture that looks real but is created with marks on a flat surface." },
          ],
          questions: [
            {
              id: "ar-el-1",
              type: "mcq",
              prompt: "Which is a **form** rather than a shape?",
              choices: ["A square", "A cube", "A triangle", "A circle"],
              answer: "A cube",
              hints: ["Forms are three-dimensional.", "Which one has depth you could hold?", "A square is flat; its 3D version is…"],
              explanation: "A **cube** is 3D (a form). A square, triangle and circle are flat 2D **shapes**.",
              skill: "Elements of art",
              difficulty: 1,
              misconception: "Confusing 2D shapes with their 3D forms.",
            },
            {
              id: "ar-el-2",
              type: "mcq",
              prompt: "What element turns a flat circle into a sphere that looks solid?",
              choices: ["Texture", "Value (shading)", "Line", "Space"],
              answer: "Value (shading)",
              hints: ["It's about light and dark.", "Gradually darkening one side creates roundness.", "It starts with V."],
              explanation: "Adding **value** — shading from light to dark — makes a shape appear three-dimensional.",
              skill: "Value",
              difficulty: 2,
            },
            {
              id: "ar-el-3",
              type: "text",
              prompt: "Which line direction most suggests calm and stillness? (one word)",
              answer: "horizontal",
              hints: ["Think of a flat horizon at sunset.", "It's the opposite of vertical.", "Horizon → …"],
              explanation: "**Horizontal** lines echo the horizon and feel calm and restful.",
              skill: "Line",
              difficulty: 2,
            },
            {
              id: "ar-el-4",
              type: "numeric",
              prompt: "How many elements of art are in the classic list you learned in this lesson?",
              answer: "7",
              hints: [
                "It is more than five.",
                "Recite them: line, shape, form, space, colour, value, texture.",
                "Count the list in the previous hint on your fingers.",
              ],
              explanation:
                "There are **seven** elements of art: line, shape, form, space, colour, value and texture. Naming all seven gives you a complete checklist for describing any artwork you meet.",
              skill: "Elements of art",
              difficulty: 1,
            },
            {
              id: "ar-el-5",
              type: "mcq",
              prompt: "A comic artist draws jagged zig-zag lines behind a character. Describe the feeling those lines create.",
              choices: ["Energy and excitement", "Calm and rest", "Stability and strength", "Emptiness and silence"],
              answer: "Energy and excitement",
              hints: [
                "Think about how line direction sets a mood.",
                "Horizontal lines are calm, vertical lines are stable — zig-zags are neither.",
                "Zig-zags are made of sharp diagonals, and diagonals suggest movement.",
              ],
              explanation:
                "Zig-zag and **diagonal** lines are full of movement and tension, so they radiate **energy and excitement** — which is exactly why comic artists put them behind a character who is shocked or springing into action.",
              skill: "Line",
              difficulty: 1,
              misconception: "Assuming all background lines are just decoration rather than deliberate mood-setting.",
            },
            {
              id: "ar-el-6",
              type: "mcq",
              prompt: "A painting makes a dragon's scales look rough and bumpy, even though the canvas is perfectly smooth. This is an example of…",
              choices: ["Implied texture", "Actual texture", "Negative space", "Form"],
              answer: "Implied texture",
              hints: [
                "Ask yourself: could you *feel* the bumps if you touched the canvas?",
                "The roughness is an illusion made with marks of line and value.",
                "Texture that is seen but not felt is called this.",
              ],
              explanation:
                "The canvas is smooth, so the roughness exists only to the eye — that is **implied texture**, built from careful marks. **Actual texture** is texture you could really feel, like thick ridges of paint or rough stone.",
              skill: "Elements of art",
              difficulty: 2,
              misconception: "Confusing how a surface looks with how it actually feels.",
            },
            {
              id: "ar-el-7",
              type: "mcq",
              prompt: "An artist wants a city scene to feel tense and unstable. Evaluate which combination of elements would work best.",
              choices: [
                "Sharp diagonal lines with strong contrasts of value",
                "Calm horizontal lines and soft, even mid-tones",
                "Gentle curves and pale, similar tints",
                "One flat shape with no contrast at all",
              ],
              answer: "Sharp diagonal lines with strong contrasts of value",
              hints: [
                "Match each element choice to the mood it usually creates.",
                "Which line direction carries the most energy and unease?",
                "Diagonals unsettle the eye, and extreme lights against darks add drama.",
              ],
              explanation:
                "**Diagonal lines** create movement and tension, and **strong value contrast** adds drama — together they make a scene feel unstable. Horizontals, gentle curves and even tones all do the opposite: they calm the viewer down.",
              skill: "Line",
              difficulty: 3,
              misconception: "Choosing elements by personal preference instead of matching them to the intended mood.",
            },
            {
              id: "ar-el-8",
              type: "mcq",
              prompt: "A poster shows only a white silhouette of a dancer on a solid black background. Which two elements are doing most of the work?",
              choices: ["Shape and value", "Form and texture", "Line and texture", "Form and space"],
              answer: "Shape and value",
              hints: [
                "A silhouette is flat — does that suggest shape or form?",
                "White against black is the strongest possible contrast of one element.",
                "Combine the flat outline with the light–dark contrast.",
              ],
              explanation:
                "A silhouette is a flat **shape**, and the white-on-black design is an extreme contrast of **value**. There is no shading to create form and no surface detail to create texture — two elements alone carry the whole poster.",
              skill: "Value",
              difficulty: 3,
              misconception: "Calling a flat silhouette a 'form' — without shading it stays a 2D shape.",
            },
          ],
        },
        {
          id: "colour-theory",
          title: "Colour Theory Basics",
          minutes: 20,
          objectives: [
            "Name the primary and secondary colours",
            "Explain what complementary colours are",
            "Describe warm and cool colours and their moods",
            "Explain how tints, shades and tertiary colours are made",
          ],
          sections: [
            {
              kind: "concept",
              title: "Primary & Secondary",
              body:
                "The three **primary** colours — red, yellow, blue — can't be mixed from others. Mixing two primaries makes a **secondary**: red+yellow=orange, yellow+blue=green, blue+red=purple.",
            },
            {
              kind: "concept",
              title: "Complementary Colours",
              body:
                "**Complementary** colours sit opposite each other on the colour wheel (red↔green, blue↔orange, yellow↔purple). Placed side by side they make each other look brighter and create strong contrast.",
            },
            {
              kind: "example",
              title: "Around the wheel: tertiary colours",
              body:
                "Mix a primary with the secondary sitting next to it on the wheel and you get a **tertiary colour**: red-orange, yellow-orange, yellow-green, blue-green, blue-violet and red-violet. Their double-barrelled names always put the primary first.\n\nWith primaries, secondaries and tertiaries in place, the classic colour wheel has twelve steps — enough to plan almost any colour scheme. Try mixing all six tertiaries from just three tubes of paint: it is the fastest way to discover what your colours can really do.",
            },
            {
              kind: "tip",
              title: "Tints, shades and tones",
              body:
                "Pure colours straight from the tube are surprisingly rare in finished artwork. Add **white** to a colour and you make a **tint** (red becomes pink); add **black** and you make a **shade** (red becomes maroon); add grey and you make a **tone**.\n\nA common slip is calling every version of a colour a 'shade'. In art, *shade* specifically means black was added. Knowing the difference lets you follow — and give — much more precise instructions in the studio.",
            },
            {
              kind: "realworld",
              title: "Warm vs Cool",
              body:
                "**Warm** colours (red, orange, yellow) feel energetic and seem to come forward. **Cool** colours (blue, green, purple) feel calm and seem to recede. Designers use this to guide the viewer's eye.",
            },
          ],
          vocabulary: [
            { term: "primary colour", definition: "Red, yellow or blue — cannot be mixed from other colours." },
            { term: "secondary colour", definition: "Orange, green or purple — made by mixing two primaries." },
            { term: "complementary colours", definition: "Colours opposite on the colour wheel; they contrast strongly." },
            { term: "tertiary colour", definition: "A colour made by mixing a primary with a neighbouring secondary, e.g. red-orange." },
            { term: "tint", definition: "A colour with white added, e.g. pink from red." },
            { term: "shade", definition: "A colour with black added, e.g. maroon from red." },
          ],
          questions: [
            {
              id: "ar-col-1",
              type: "mcq",
              prompt: "Mixing blue and yellow paint makes…",
              choices: ["Purple", "Orange", "Green", "Brown"],
              answer: "Green",
              hints: ["Both are primaries.", "Think of leaves and grass.", "Blue + yellow → …"],
              explanation: "Blue + yellow = **green**, a secondary colour.",
              skill: "Colour mixing",
              difficulty: 1,
            },
            {
              id: "ar-col-2",
              type: "text",
              prompt: "What is the complementary colour of blue? (one word)",
              answer: "orange",
              hints: ["It's opposite blue on the colour wheel.", "It's a warm colour.", "Think sunsets."],
              explanation: "**Orange** is directly opposite blue on the colour wheel, so they are complementary.",
              skill: "Colour theory",
              difficulty: 2,
              misconception: "Assuming complementary means 'looks nice with', rather than 'opposite on the wheel'.",
            },
            {
              id: "ar-col-3",
              type: "mcq",
              prompt: "Which set are all **warm** colours?",
              choices: ["Blue, green, purple", "Red, orange, yellow", "Green, blue, red", "Purple, yellow, blue"],
              answer: "Red, orange, yellow",
              hints: ["Warm colours remind us of fire and sun.", "Cool colours are blue/green/purple.", "Think of a flame."],
              explanation: "Red, orange and yellow are the **warm** colours; blue, green and purple are cool.",
              skill: "Colour theory",
              difficulty: 1,
            },
            {
              id: "ar-col-4",
              type: "mcq",
              prompt: "Adding white to red gives pink. What is pink an example of?",
              choices: ["A tint", "A shade", "A tertiary colour", "A complementary colour"],
              answer: "A tint",
              hints: [
                "Think about what was added: white, black or grey?",
                "White lightens a colour without changing its family.",
                "White added → t___; black added → shade.",
              ],
              explanation:
                "Adding **white** to any colour makes a **tint** — pink is simply a tint of red. Adding black would make a **shade** (maroon), and adding grey makes a tone.",
              skill: "Colour mixing",
              difficulty: 1,
              misconception: "Calling every lighter or darker version of a colour a 'shade'.",
            },
            {
              id: "ar-col-5",
              type: "mcq",
              prompt: "Describe how you would mix a **shade** of blue.",
              choices: [
                "Mix blue with a little black",
                "Mix blue with white",
                "Mix blue with yellow",
                "Add more water to the blue",
              ],
              answer: "Mix blue with a little black",
              hints: [
                "A shade is darker than the original colour.",
                "Which of white, black or another primary makes a colour darker?",
                "White gives a tint — you need the opposite.",
              ],
              explanation:
                "A **shade** is made by adding **black**, so black mixed into blue gives a deep navy shade. Adding white would make a **tint** (pale blue), and yellow would shift the colour towards green rather than darkening it. Add black a tiny amount at a time — it is far stronger than it looks.",
              skill: "Colour mixing",
              difficulty: 2,
              misconception: "Mixing in white — that makes a tint, not a shade.",
            },
            {
              id: "ar-col-6",
              type: "text",
              prompt: "Red-orange and blue-green are examples of which type of colour? (one word)",
              answer: "tertiary",
              acceptable: ["tertiary", "Tertiary", "tertiary colour", "tertiary colours", "tertiary color", "tertiary colors"],
              hints: [
                "Each is a primary mixed with a neighbouring secondary.",
                "Primary, secondary… what comes third?",
                "The word begins with 'ter-', like 'tertiary education'.",
              ],
              explanation:
                "They are **tertiary** colours — made by mixing a primary with the secondary next to it on the wheel. The primary always comes first in the name: *red*-orange, *blue*-green.",
              skill: "Colour theory",
              difficulty: 2,
            },
            {
              id: "ar-col-7",
              type: "mcq",
              prompt: "A designer wants a 'Buy now' button to stand out as strongly as possible on a mostly blue website. Evaluate the best colour choice.",
              choices: ["Orange", "Light blue", "Purple", "Grey"],
              answer: "Orange",
              hints: [
                "The strongest contrast comes from complementary colours.",
                "Find blue on the colour wheel, then look directly opposite.",
                "It is a warm colour that makes blue look bluer.",
              ],
              explanation:
                "**Orange** is blue's **complementary colour**, so it creates the strongest possible contrast and pulls the eye straight to the button. Light blue and purple sit close to blue on the wheel, so they would blend in rather than stand out.",
              skill: "Colour theory",
              difficulty: 3,
              misconception: "Picking a colour near blue on the wheel, which harmonises instead of contrasting.",
            },
            {
              id: "ar-col-8",
              type: "mcq",
              prompt: "A painter wants a snowy street to feel freezing cold, with one figure that leaps forward from the scene. Which plan works best?",
              choices: [
                "Cool blues and greys overall, with a warm red scarf on the figure",
                "Warm oranges everywhere, including the figure",
                "Cool blues everywhere, including the figure's clothes",
                "Equal amounts of warm and cool colour in every part",
              ],
              answer: "Cool blues and greys overall, with a warm red scarf on the figure",
              hints: [
                "Cool colours feel cold and seem to recede; warm colours advance.",
                "The scene needs cool colours — but should the figure match or contrast?",
                "One warm accent inside a cool scene jumps forward.",
              ],
              explanation:
                "Cool **blues and greys** make the street feel icy, and because warm colours **advance**, a single **red scarf** leaps out of all that coolness. Painting everything warm loses the cold mood, and painting everything cool lets the figure disappear into the snow.",
              skill: "Colour theory",
              difficulty: 3,
              misconception: "Using warm and cool colours evenly, which gives the eye nowhere to go.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT 2 — DRAWING & OBSERVATION
    // ------------------------------------------------------------------
    {
      id: "drawing-observation",
      title: "Drawing & Observation",
      description:
        "Train your eye before your hand. Perspective, proportion and shading — the skills that make drawings look convincingly real.",
      color: "#f59e0b",
      band: "g6-8",
      lessons: [
        {
          id: "proportion-perspective",
          title: "Proportion & perspective",
          minutes: 25,
          objectives: [
            "Identify the horizon line and vanishing point in a perspective drawing",
            "Draw a simple scene in one-point perspective",
            "Use sighting with a pencil to measure and compare proportions",
            "Apply proportion rules such as the eyes sitting halfway down the head",
          ],
          sections: [
            {
              kind: "concept",
              title: "Drawing what you see, not what you know",
              body:
                "Ask a young child to draw a face and the eyes usually land near the top of the head. Ask almost anyone to draw a table and the legs sprout from impossible corners. That happens because beginners draw **symbols** — what they *know* about an object — instead of what is actually in front of them.\n\nObservational drawing is the skill of switching those symbols off. Artists slow down, measure, compare, and trust their eyes over their assumptions. The two most powerful tools for the job are **proportion** — getting sizes right relative to each other — and **perspective** — creating a believable illusion of depth. This lesson gives you both.",
            },
            {
              kind: "concept",
              title: "The horizon line is your eye level",
              body:
                "The **horizon line** is a horizontal line across your drawing at the height of the viewer's eyes — which is why artists also call it **eye level**. Stand on a beach and it really is the horizon; indoors it is invisible, but it is still there, hiding behind the walls and furniture at exactly your eye height.\n\nThe horizon line organises the whole scene. Anything below it is seen slightly from above; anything above it is seen from below. Crouch down and the horizon line drops with you, so everything now towers overhead — which is exactly how comic artists make a superhero look gigantic.",
            },
            {
              kind: "example",
              title: "One-point perspective, step by step",
              body:
                "**One-point perspective** creates depth using a single **vanishing point** — the spot on the horizon line where parallel lines running away from you appear to meet. Stand on a long straight road: its edges are parallel, yet they seem to converge at a point in the distance.\n\nTo draw that road, rule a horizon line, mark one vanishing point on it, then draw the road edges as two lines meeting at that point. Add fence posts that shrink as they approach the vanishing point, and trees whose bases sit closer and closer to the horizon as they recede.\n\nThe receding lines that aim at the vanishing point are called **orthogonals**. Vertical lines, and horizontal lines that run parallel to the picture surface, never converge — they stay truly vertical and truly horizontal.",
            },
            {
              kind: "tip",
              title: "Measure with your pencil",
              body:
                "To check **proportions**, artists use **sighting**: hold a pencil at arm's length, close one eye, and line the pencil tip up with the top of your subject. Slide your thumb down the pencil until it marks the bottom. That tip-to-thumb distance becomes a unit you can compare against anything else in the scene — *the vase is two heads tall, the doorway is four*.\n\nA few proportion rules are worth memorising as starting points. On a real face, the eyes sit roughly **halfway** down the head — the forehead takes far more room than beginners expect. A standing adult is about **seven and a half heads tall**. Treat these as checks to measure against, not rules that replace looking.",
            },
            {
              kind: "realworld",
              title: "The Renaissance discovery",
              body:
                "Linear perspective was worked out in Florence around **1415** by the architect **Filippo Brunelleschi**, who demonstrated it with a famous mirror experiment outside the city's cathedral. Painters seized on the idea at once: when **Masaccio** used it in his fresco *Holy Trinity* in the 1420s, viewers felt the flat chapel wall had been carved open into deep space.\n\nSix hundred years later, the same geometry runs video games, animated films and architects' visualisations. Every 3D engine that draws a scene on your flat screen is applying the rules you are practising in this lesson.",
            },
          ],
          vocabulary: [
            { term: "proportion", definition: "The size of one part compared with another, e.g. head height versus body height." },
            { term: "perspective", definition: "A drawing method that creates the illusion of depth on a flat surface." },
            { term: "horizon line", definition: "A horizontal line at the viewer's eye level that organises a perspective drawing." },
            { term: "vanishing point", definition: "The point on the horizon line where receding parallel lines appear to meet." },
            { term: "orthogonals", definition: "The receding lines in a perspective drawing that aim at the vanishing point." },
            { term: "sighting", definition: "Measuring a subject by holding a pencil at arm's length and marking lengths with your thumb." },
          ],
          questions: [
            {
              id: "ar-pp-1",
              type: "mcq",
              prompt: "In a perspective drawing, the horizon line always sits at the height of…",
              choices: ["The viewer's eyes", "The tallest object in the scene", "The sun", "The bottom of the page"],
              answer: "The viewer's eyes",
              hints: [
                "Artists also call the horizon line 'eye level'.",
                "It moves when the viewer crouches or climbs — what else moves with them?",
                "If you kneel down, the horizon line in your drawing drops too.",
              ],
              explanation:
                "The horizon line sits at **the viewer's eye level** — that is why its other name is *eye level*. It has nothing to do with the tallest object or the page edges; it moves up and down only when the viewer does.",
              skill: "One-point perspective",
              difficulty: 1,
              misconception: "Thinking the horizon is fixed by the scene rather than by the viewer's eye height.",
            },
            {
              id: "ar-pp-2",
              type: "mcq",
              prompt: "In one-point perspective, parallel lines running away from the viewer appear to…",
              choices: ["Meet at the vanishing point", "Stay the same distance apart", "Curve upwards", "Spread further apart"],
              answer: "Meet at the vanishing point",
              hints: [
                "Picture standing on a long, straight road and looking into the distance.",
                "The road's edges are parallel in real life, but what do your eyes see?",
                "They converge at one spot on the horizon line.",
              ],
              explanation:
                "Receding parallel lines appear to **converge at the vanishing point** on the horizon line. They never really meet — it is an illusion of distance — but drawing them that way is what makes a flat picture feel deep.",
              skill: "One-point perspective",
              difficulty: 1,
            },
            {
              id: "ar-pp-3",
              type: "text",
              prompt: "What do artists call the single point on the horizon line where receding lines appear to converge? (two words)",
              answer: "vanishing point",
              acceptable: ["vanishing point", "the vanishing point", "vanishing-point", "a vanishing point"],
              hints: [
                "The lines seem to disappear into it.",
                "The first word describes what the lines seem to do as they shrink into the distance.",
                "Vanishing ______.",
              ],
              explanation:
                "It is the **vanishing point** — the spot where orthogonals converge and objects shrink away to nothing. One-point perspective uses a single vanishing point; two-point perspective uses two.",
              skill: "One-point perspective",
              difficulty: 1,
            },
            {
              id: "ar-pp-4",
              type: "mcq",
              prompt: "Describe where the eyes sit on a realistically proportioned adult face.",
              choices: [
                "About halfway down the head",
                "Near the top of the head",
                "One quarter of the way down",
                "Just above the chin",
              ],
              answer: "About halfway down the head",
              hints: [
                "The forehead and hair take more room than most people expect.",
                "Measure a real face from the crown of the head, not the hairline.",
                "The midpoint of the whole head is exactly where they sit.",
              ],
              explanation:
                "The eyes sit roughly **halfway down the head**, measured from the crown to the chin. Beginners nearly always place them far too high, because they forget how much space the forehead and hair occupy above them.",
              skill: "Proportion",
              difficulty: 2,
              misconception: "Placing the eyes near the top of the head — the classic beginner error.",
            },
            {
              id: "ar-pp-5",
              type: "mcq",
              prompt: "You are drawing railway sleepers (the horizontal planks between the rails) in one-point perspective. As they recede into the distance, they should be drawn…",
              choices: [
                "Closer together and smaller",
                "Evenly spaced all the way",
                "Further apart and larger",
                "Sloping steeply to one side",
              ],
              answer: "Closer together and smaller",
              hints: [
                "Think about how equal-sized objects appear as they move away from you.",
                "Distance makes things look smaller — what does it do to the gaps between them?",
                "Both the planks and the spaces between them shrink towards the vanishing point.",
              ],
              explanation:
                "Equal objects appear **smaller and closer together** as they recede, so the sleepers and the gaps between them must both shrink towards the vanishing point. Spacing them evenly is the giveaway of a drawing that ignores perspective.",
              skill: "One-point perspective",
              difficulty: 2,
              misconception: "Keeping real-world spacing instead of shrinking the gaps with distance.",
            },
            {
              id: "ar-pp-6",
              type: "text",
              prompt: "Artists hold a pencil at arm's length, close one eye, and mark lengths with their thumb to compare sizes in a scene. What is this measuring technique called? (one word)",
              answer: "sighting",
              acceptable: ["sighting", "Sighting", "sight sizing", "sight-sizing", "pencil sighting"],
              hints: [
                "The name comes from using your line of sight.",
                "It is also the word for lining up a target along your eye.",
                "Sight → ______ing.",
              ],
              explanation:
                "The technique is called **sighting**. The pencil-and-thumb length becomes a repeatable unit, letting you check statements like *the jug is one and a half apples tall* before a single line goes wrong.",
              skill: "Proportion",
              difficulty: 2,
            },
            {
              id: "ar-pp-7",
              type: "mcq",
              prompt: "Explain which lines in a one-point perspective drawing of a straight street should aim at the vanishing point.",
              choices: [
                "Edges that run away from the viewer, like kerbs and rooflines",
                "All the vertical lamp posts",
                "Window edges that run parallel to the picture surface",
                "Every line in the drawing",
              ],
              answer: "Edges that run away from the viewer, like kerbs and rooflines",
              hints: [
                "Only one family of lines converges — the orthogonals.",
                "Verticals stay vertical, and lines parallel to the picture stay horizontal.",
                "Ask of each line: does it travel *away* from me into the distance?",
              ],
              explanation:
                "Only the **orthogonals** — edges running away from the viewer, such as kerbs, rooflines and the tops of walls — aim at the vanishing point. Verticals stay truly vertical, and horizontals parallel to the picture surface stay horizontal. Sending every line to the point warps the whole scene.",
              skill: "One-point perspective",
              difficulty: 3,
              misconception: "Sending vertical and parallel-to-picture lines to the vanishing point, which distorts the drawing.",
            },
            {
              id: "ar-pp-8",
              type: "numeric",
              prompt:
                "You are drawing a standing adult using the rule that the body is about 7.5 heads tall. The head in your sketch is 2 cm tall. Roughly how tall, in centimetres, should the whole figure be?",
              answer: "15",
              hints: [
                "The head height is your measuring unit, just like in sighting.",
                "Multiply the head height by the number of heads in the rule.",
                "Work out 7.5 × 2.",
              ],
              explanation:
                "Using the head as a unit: 7.5 heads × 2 cm = **15 cm**. Proportion rules like this turn one careful measurement into a scaffold for the whole figure — measure the head once and everything else follows.",
              skill: "Proportion",
              difficulty: 3,
              misconception: "Adding 7.5 to the head height instead of multiplying by it.",
            },
          ],
        },
        {
          id: "light-shadow",
          title: "Light & shadow",
          minutes: 25,
          objectives: [
            "Identify the light source, highlight, form shadow and cast shadow in a drawing",
            "Explain the difference between a form shadow and a cast shadow",
            "Shade a sphere with a full range of values, including reflected light",
            "Compare hatching, cross-hatching, blending and stippling",
          ],
          sections: [
            {
              kind: "concept",
              title: "Find the light first",
              body:
                "Every convincing drawing starts with one decision: **where is the light coming from?** The **light source** — a window, a lamp, the sun — dictates where every bright spot and every shadow must fall. Skilled artists commit to it before shading anything, and they mark the **highlight** first: the brightest point, where light strikes the surface most directly.\n\nShade with one consistent light source and the drawing snaps together. Let each object invent its own lighting and the picture quietly falls apart — even viewers who cannot say why will feel that something is wrong.",
            },
            {
              kind: "concept",
              title: "Form shadow vs cast shadow",
              body:
                "Two different shadows appear in every drawing, and mixing them up is the most common shading mistake. The **form shadow** sits *on the object itself* — the side turned away from the light — with its darkest band, the **core shadow**, just past the curve. The **cast shadow** is the shape the object throws *onto other surfaces*, stretching away on the opposite side from the light source.\n\nLook closely at a real form shadow and it is rarely pitch black. Light bounces off tables, walls and floors back into the dark side — this **reflected light** gently lifts the shadow's edge, and it is the secret ingredient that makes drawings look truly three-dimensional.",
            },
            {
              kind: "example",
              title: "Shading a sphere, step by step",
              body:
                "The classic exercise: draw a circle and decide the light comes from the upper left. Place the **highlight** at the upper left, then let mid-tones spread as the surface curves away. The **core shadow** forms a dark band at the lower right, just *inside* the edge — then leave a thin sliver of **reflected light** along the very bottom, bounced up from the table.\n\nFinally, add the **cast shadow** on the table to the lower right: darkest where it tucks under the sphere, softer and lighter as it stretches away. Check your value range — if the highlight is nearly white and the core shadow nearly black, the sphere will look solid enough to pick up.",
            },
            {
              kind: "concept",
              title: "Four ways to shade",
              body:
                "**Hatching** builds tone with parallel lines — the closer the lines, the darker the area. **Cross-hatching** layers sets of lines in different directions for richer, deeper darks. **Blending** smooths graphite into seamless gradients with a finger, tissue or blending stump. **Stippling** builds tone entirely from dots: the denser the dots, the darker the value.\n\nEach technique suits different tools and moods. Pen favours hatching and stippling, because ink cannot smudge; soft pencil loves blending. Most artists mix techniques freely — crisp hatching for machinery, soft blending for skin and sky.",
            },
            {
              kind: "realworld",
              title: "Chiaroscuro: drama in the dark",
              body:
                "The Italian word **chiaroscuro** ('light-dark') describes artwork built on bold contrast between light and shadow. **Caravaggio** (1571–1610) lit his figures like actors in a spotlight against near-black darkness, and **Rembrandt** used the same drama in his portraits — a technique so striking that photographers still call a single side-light a *Rembrandt light*.\n\nFilm-makers borrow it constantly: superhero posters, film noir, moody game cinematics. When you push your darkest darks against your brightest lights, you are joining a four-hundred-year-old tradition.",
            },
          ],
          vocabulary: [
            { term: "light source", definition: "Where the light in a scene comes from; it decides where all shadows fall." },
            { term: "highlight", definition: "The brightest spot on an object, where light strikes most directly." },
            { term: "form shadow", definition: "The shadow on the object itself, on the side facing away from the light." },
            { term: "cast shadow", definition: "The shadow an object throws onto other surfaces." },
            { term: "hatching", definition: "Shading with closely spaced parallel lines; closer lines look darker." },
            { term: "stippling", definition: "Shading built entirely from dots; denser dots look darker." },
          ],
          questions: [
            {
              id: "ar-ls-1",
              type: "mcq",
              prompt: "The shadow a mug throws across the table is called a…",
              choices: ["Cast shadow", "Form shadow", "Core shadow", "Highlight"],
              answer: "Cast shadow",
              hints: [
                "Is the shadow on the mug itself, or on another surface?",
                "Form shadows sit on the object; this one has been thrown elsewhere.",
                "The object 'casts' it onto the table.",
              ],
              explanation:
                "A shadow thrown onto *another surface* is a **cast shadow**. The **form shadow** is different — it is the darkness on the mug itself, on the side facing away from the light.",
              skill: "Light and shadow",
              difficulty: 1,
              misconception: "Using 'shadow' as one idea instead of separating form shadows from cast shadows.",
            },
            {
              id: "ar-ls-2",
              type: "mcq",
              prompt: "Shading an area with closely spaced parallel lines is called…",
              choices: ["Hatching", "Stippling", "Blending", "Sighting"],
              answer: "Hatching",
              hints: [
                "It uses lines, not dots or smudging.",
                "Layering it in crossing directions makes 'cross-…' — what?",
                "The word rhymes with 'matching'.",
              ],
              explanation:
                "**Hatching** builds tone from parallel lines; layering more lines across them makes **cross-hatching**. Stippling uses dots, and blending smooths graphite into gradients.",
              skill: "Shading techniques",
              difficulty: 1,
            },
            {
              id: "ar-ls-3",
              type: "text",
              prompt: "What is the name of the brightest spot on an object, where light strikes it most directly? (one word)",
              answer: "highlight",
              acceptable: ["highlight", "Highlight", "the highlight", "highlights"],
              hints: [
                "It is the very first thing to place once you choose a light source.",
                "The word combines 'high' with what the source produces.",
                "High + light = ?",
              ],
              explanation:
                "It is the **highlight** — the point of most direct light. On shiny surfaces it is small and sharp; on matt surfaces it spreads out soft and wide.",
              skill: "Light and shadow",
              difficulty: 1,
            },
            {
              id: "ar-ls-4",
              type: "mcq",
              prompt: "Which statement correctly describes a **form shadow**?",
              choices: [
                "It sits on the object itself, on the side facing away from the light",
                "It is thrown by the object onto the table or wall",
                "It is the brightest area of the drawing",
                "It only appears outdoors in sunlight",
              ],
              answer: "It sits on the object itself, on the side facing away from the light",
              hints: [
                "'Form' refers to the 3D object itself.",
                "One shadow lives on the object; the other is thrown elsewhere — which is which?",
                "The shadow *on* the form is the form shadow.",
              ],
              explanation:
                "The **form shadow** is the darkness on the object's own surface, on the side turned away from the light — its deepest band is the **core shadow**. A shadow thrown onto the table or wall is a **cast shadow**.",
              skill: "Light and shadow",
              difficulty: 2,
              misconception: "Swapping form and cast shadows — the names say where each shadow lives.",
            },
            {
              id: "ar-ls-5",
              type: "mcq",
              prompt: "In stippling, how do you make an area look darker?",
              choices: [
                "Place the dots closer together",
                "Use longer lines",
                "Smudge the dots with a finger",
                "Press so hard the pen tears the paper",
              ],
              answer: "Place the dots closer together",
              hints: [
                "Stippling controls value with only one variable.",
                "Think about how many dots land in each square centimetre.",
                "Dense dots read as dark; sparse dots read as light.",
              ],
              explanation:
                "Stippling controls value through **dot density**: the closer the dots, the darker the area appears. Lines belong to hatching, and smudging belongs to blending — stippling stays crisp.",
              skill: "Shading techniques",
              difficulty: 2,
              misconception: "Pressing harder instead of packing the dots more densely.",
            },
            {
              id: "ar-ls-6",
              type: "text",
              prompt: "Which shading technique builds up tone entirely from tiny dots? (one word)",
              answer: "stippling",
              acceptable: ["stippling", "Stippling", "stipple"],
              hints: [
                "It is slow, meditative work best done with a pen.",
                "The closer the dots, the darker the tone.",
                "The word starts with 'sti-'.",
              ],
              explanation:
                "**Stippling** creates every value from dots alone. It takes patience, but it produces beautifully even tones and crisp textures that never smudge.",
              skill: "Shading techniques",
              difficulty: 2,
            },
            {
              id: "ar-ls-7",
              type: "mcq",
              prompt:
                "A student shades the dark side of a sphere solid black right up to its bottom edge, but it still looks flat. Evaluate what their drawing is missing.",
              choices: [
                "Reflected light bouncing into the shadow side",
                "A second light source",
                "More outlines around the sphere",
                "A darker highlight",
              ],
              answer: "Reflected light bouncing into the shadow side",
              hints: [
                "Real form shadows are rarely pure black — why?",
                "Think about light bouncing off the table back up at the object.",
                "A thin lighter sliver along the shadow's bottom edge would fix it.",
              ],
              explanation:
                "Light bounces off nearby surfaces back into the shadow, so real form shadows lift slightly near their edges — that **reflected light** is what separates the sphere from its cast shadow and makes it feel round. Solid black to the edge flattens the form.",
              skill: "Light and shadow",
              difficulty: 3,
              misconception: "Believing darker always means more realistic — shadows need bounced light to read as 3D.",
            },
            {
              id: "ar-ls-8",
              type: "mcq",
              prompt: "The light in your still life comes from the upper left. Where must the cast shadows fall?",
              choices: [
                "To the lower right of each object",
                "To the upper left of each object",
                "Directly beneath each object",
                "Wherever looks most balanced",
              ],
              answer: "To the lower right of each object",
              hints: [
                "Cast shadows always run away from the light source.",
                "Draw an imaginary line from the light through each object and keep going.",
                "Opposite of upper left is…",
              ],
              explanation:
                "Cast shadows stretch **directly away from the light source**, so light from the upper left throws shadows to the **lower right**. Consistency is everything — one shadow pointing the wrong way breaks the illusion for the entire scene.",
              skill: "Light and shadow",
              difficulty: 3,
              misconception: "Placing shadows for composition rather than following the light source.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT 3 — ART MOVEMENTS & MEANING
    // ------------------------------------------------------------------
    {
      id: "art-movements-meaning",
      title: "Art Movements & Meaning",
      description:
        "Meet the rebels who changed what art could be, and learn a four-step method for reading any artwork like a critic.",
      color: "#8b5cf6",
      band: "g6-8",
      lessons: [
        {
          id: "impressionism-to-modern-art",
          title: "From Impressionism to Modern art",
          minutes: 25,
          objectives: [
            "Describe the key features of Impressionism, Cubism and Surrealism",
            "Match Monet, Picasso and Dalí to their movements and famous works",
            "Explain how photography pushed painters to experiment",
            "Place the three movements in chronological order",
          ],
          sections: [
            {
              kind: "concept",
              title: "Why painting suddenly changed",
              body:
                "For centuries, a painter's core job was to record the world — faces, battles, cities — as accurately as possible. Then, in 1839, **photography** arrived, and a machine could suddenly do that job in minutes. Painters were freed, and pushed, to explore everything a camera could *not* capture: the feel of light, several viewpoints at once, the world inside a dream.\n\nA smaller invention helped too: paint in portable metal **tubes**, introduced in the 1840s, meant artists could finally leave the studio and paint outdoors. Between the camera and the paint tube, the stage was set for a century of experiments — and each experiment became an **art movement**: a group of artists sharing a style and a set of ideas.",
            },
            {
              kind: "concept",
              title: "Impressionism: painting light itself",
              body:
                "In 1870s Paris, **Claude Monet** and his friends took their easels outdoors — **en plein air** — and painted with quick, visible brushstrokes, chasing the fleeting effects of sunlight rather than polished detail. Up close their canvases look like dabs and dashes; step back and the dabs melt into shimmering water and hazy morning air.\n\nWhen Monet showed *Impression, Sunrise* (1872) at an independent exhibition in 1874, the critic Louis Leroy mocked it as mere 'impressionism' — unfinished, he sneered. The insult stuck, and the artists wore it proudly. Monet spent the rest of his life proving the point, painting the same haystacks, cathedral front and water lilies again and again under changing light.",
            },
            {
              kind: "concept",
              title: "Cubism: every side at once",
              body:
                "Around 1907, **Pablo Picasso** and Georges Braque asked a strange question: why must a painting show its subject from a single viewpoint? A real observer moves, glances, remembers. So the Cubists broke their subjects into geometric planes and reassembled them, showing a face in profile *and* front-on, a guitar from above *and* the side — all at once.\n\nPicasso's *Les Demoiselles d'Avignon* (1907) shocked even his friends and opened the door to **Cubism**. The style looks fractured, but it is deeply logical: it paints what the mind knows, not just what one frozen eye sees. Later, Picasso and Braque glued newspaper and wallpaper into their paintings — inventing collage as fine art along the way.",
            },
            {
              kind: "concept",
              title: "Surrealism: painting the dream",
              body:
                "In 1920s Paris, the writer André Breton published the *Manifesto of Surrealism* (1924), inspired by Sigmund Freud's ideas about the unconscious mind. The **Surrealists** set out to paint dreams: impossible scenes rendered with eerie precision, so the impossible feels photographed.\n\n**Salvador Dalí** became the movement's most famous showman. His *The Persistence of Memory* (1931) — pocket watches melting like cheese in a desert landscape — is painted with crisp, realistic technique, which is exactly what makes it so unsettling. René Magritte played quieter tricks: bowler-hatted men with apples for faces, and a painted pipe captioned *this is not a pipe*.",
            },
            {
              kind: "tip",
              title: "A timeline you can remember",
              body:
                "Three movements, three questions. **Impressionism** (1870s) asked *how does light actually feel?* **Cubism** (1900s) asked *why only one viewpoint?* **Surrealism** (1920s) asked *what if we painted the dream?* Light → viewpoints → dreams: each generation pushed at whatever rule the previous one had left standing.\n\nWhen you meet an unfamiliar modern artwork, try asking which rule of traditional painting it is breaking. That single question usually unlocks what the artist was up to.",
            },
          ],
          vocabulary: [
            { term: "art movement", definition: "A group of artists sharing a style and set of ideas, e.g. Impressionism." },
            { term: "Impressionism", definition: "1870s movement capturing fleeting light with quick, visible brushstrokes." },
            { term: "Cubism", definition: "Early-1900s movement showing subjects from several viewpoints at once in geometric planes." },
            { term: "Surrealism", definition: "1920s movement painting dreams and the unconscious with realistic precision." },
            { term: "en plein air", definition: "French for 'in the open air' — painting outdoors, directly from nature." },
            { term: "the unconscious", definition: "The hidden part of the mind, source of dreams, that inspired the Surrealists." },
          ],
          questions: [
            {
              id: "ar-im-1",
              type: "mcq",
              prompt: "Claude Monet, famous for his water lilies and haystacks painted under changing light, belonged to which movement?",
              choices: ["Impressionism", "Cubism", "Surrealism", "Pop art"],
              answer: "Impressionism",
              hints: [
                "His painting *Impression, Sunrise* gave the movement its name.",
                "The movement chased fleeting light with quick, visible brushstrokes.",
                "The clue is in the painting's title.",
              ],
              explanation:
                "Monet was the leading **Impressionist** — his *Impression, Sunrise* (1872) accidentally named the whole movement when a critic mocked it. His series paintings chase the same subject through different light, which is Impressionism in its purest form.",
              skill: "Artists and artworks",
              difficulty: 1,
            },
            {
              id: "ar-im-2",
              type: "mcq",
              prompt: "*The Persistence of Memory* (1931), famous for its melting clocks, was painted by…",
              choices: ["Salvador Dalí", "Claude Monet", "Pablo Picasso", "Leonardo da Vinci"],
              answer: "Salvador Dalí",
              hints: [
                "The melting clocks are pure dream imagery.",
                "The artist was Surrealism's most famous showman, known for his upturned moustache.",
                "He was Spanish, and his first name is Salvador.",
              ],
              explanation:
                "**Salvador Dalí** painted *The Persistence of Memory* — the melting watches in a desert landscape that became Surrealism's most famous image. Its realistic technique is what makes the impossible scene so unsettling.",
              skill: "Artists and artworks",
              difficulty: 1,
            },
            {
              id: "ar-im-3",
              type: "mcq",
              prompt: "Pablo Picasso developed which movement together with Georges Braque?",
              choices: ["Cubism", "Impressionism", "Surrealism", "Realism"],
              answer: "Cubism",
              hints: [
                "The movement broke subjects into geometric planes.",
                "Its name comes from a basic geometric solid.",
                "Cube → …ism.",
              ],
              explanation:
                "Picasso and Braque developed **Cubism** together from around 1907, fragmenting subjects into geometric planes seen from several viewpoints at once. The name comes from a critic's jibe about paintings full of 'little cubes'.",
              skill: "Artists and artworks",
              difficulty: 1,
            },
            {
              id: "ar-im-4",
              type: "text",
              prompt: "Which movement shows a subject from several viewpoints at once, broken into geometric planes? (one word)",
              answer: "cubism",
              acceptable: ["cubism", "Cubism", "cubist"],
              hints: [
                "Picasso and Braque invented it around 1907.",
                "Faces appear in profile and front-on at the same time.",
                "The name comes from the geometric solid its shapes resemble.",
              ],
              explanation:
                "**Cubism** breaks its subjects into geometric planes and reassembles them, combining several viewpoints in a single image — painting what the mind knows rather than what one frozen eye sees.",
              skill: "Art movements",
              difficulty: 2,
            },
            {
              id: "ar-im-5",
              type: "mcq",
              prompt: "Which list places the three movements in the order they appeared?",
              choices: [
                "Impressionism, Cubism, Surrealism",
                "Cubism, Impressionism, Surrealism",
                "Surrealism, Cubism, Impressionism",
                "Impressionism, Surrealism, Cubism",
              ],
              answer: "Impressionism, Cubism, Surrealism",
              hints: [
                "Match each movement to its decade: 1870s, 1900s, 1920s.",
                "Light came first, then viewpoints, then dreams.",
                "Monet's generation came before Picasso's, and Dalí's came last.",
              ],
              explanation:
                "The order is **Impressionism** (1870s), **Cubism** (from about 1907), then **Surrealism** (1920s). Remember it as three questions asked in turn: how does light feel, why one viewpoint, what if we painted dreams?",
              skill: "Art movements",
              difficulty: 2,
              misconception: "Assuming the strangest-looking style must have come first or last.",
            },
            {
              id: "ar-im-6",
              type: "mcq",
              prompt: "Explain why the invention of photography changed painting so dramatically.",
              choices: [
                "Cameras could record the world accurately, so painters were freed to explore what cameras could not",
                "Photographs replaced paintings completely, so artists stopped painting",
                "Photography made paint cheaper to buy",
                "Painters were legally banned from painting realistic scenes",
              ],
              answer: "Cameras could record the world accurately, so painters were freed to explore what cameras could not",
              hints: [
                "Think about what a painter's main job had been before 1839.",
                "A machine took over the recording job — what was left for painters?",
                "Feelings of light, multiple viewpoints and dreams are things no camera captures.",
              ],
              explanation:
                "Once cameras could record faces and places accurately, painting no longer needed to. Artists were **freed to explore what the camera could not capture** — the feel of light (Impressionism), many viewpoints at once (Cubism) and the world of dreams (Surrealism). Painting did not die; it changed jobs.",
              skill: "Art movements",
              difficulty: 2,
              misconception: "Thinking photography killed painting rather than redirecting it.",
            },
            {
              id: "ar-im-7",
              type: "numeric",
              prompt:
                "In which year was the first Impressionist exhibition held in Paris — the show where *Impression, Sunrise* earned the movement its name?",
              answer: "1874",
              hints: [
                "It was in the 1870s.",
                "Monet painted *Impression, Sunrise* in 1872, and the show came two years later.",
                "Add 2 to 1872.",
              ],
              explanation:
                "The first Impressionist exhibition was held in **1874**, organised independently after the official Paris Salon kept rejecting the group. The critic Louis Leroy's mocking review of *Impression, Sunrise* gave the movement its name.",
              skill: "Art movements",
              difficulty: 2,
            },
            {
              id: "ar-im-8",
              type: "mcq",
              prompt:
                "A painting shows a harbour at dawn in loose, rapid brushstrokes that capture shimmering light rather than sharp detail. Which movement does this style belong to?",
              choices: ["Impressionism", "Cubism", "Surrealism", "Photorealism"],
              answer: "Impressionism",
              hints: [
                "Focus on what the brushstrokes are chasing: light, viewpoints or dreams?",
                "Loose visible strokes and fleeting light are this movement's signature.",
                "The description could almost be *Impression, Sunrise* itself.",
              ],
              explanation:
                "Loose, visible brushstrokes chasing **fleeting light** over sharp detail is the signature of **Impressionism** — the description matches Monet's *Impression, Sunrise* almost exactly. Cubism would fragment the harbour into planes; Surrealism would make it dreamlike and impossible.",
              skill: "Art movements",
              difficulty: 3,
              misconception: "Identifying movements by subject matter instead of by how the paint is handled.",
            },
            {
              id: "ar-im-9",
              type: "mcq",
              prompt: "Surrealist painters like Dalí drew their strangest images from…",
              choices: [
                "Dreams and the unconscious mind",
                "Photographs of real scenes",
                "Strict mathematical rules",
                "Ancient Greek sculpture only",
              ],
              answer: "Dreams and the unconscious mind",
              hints: [
                "André Breton's 1924 manifesto pointed to a famous psychologist's ideas.",
                "Sigmund Freud wrote about a hidden part of the mind.",
                "Where do melting clocks feel like they come from?",
              ],
              explanation:
                "Surrealism, launched by Breton's 1924 manifesto, drew on **dreams and the unconscious mind** — ideas taken from Sigmund Freud. That is why Surrealist paintings feel like dreams made visible: impossible events rendered with waking-life precision.",
              skill: "Art movements",
              difficulty: 3,
              misconception: "Assuming strange imagery means random imagery — Surrealists mined the mind deliberately.",
            },
          ],
        },
        {
          id: "analysing-an-artwork",
          title: "Analysing an artwork",
          minutes: 25,
          objectives: [
            "List the four steps of art criticism in order",
            "Describe an artwork factually, without opinion",
            "Analyse how the elements of art are used in a work",
            "Interpret meaning and judge success using evidence",
          ],
          sections: [
            {
              kind: "concept",
              title: "Four steps to read any artwork",
              body:
                "Standing in front of an unfamiliar artwork, most people manage 'I like it' or 'weird' and run out of words. Critics avoid that trap with a four-step method: **describe → analyse → interpret → judge**. Each step builds on the one before, and the order matters — facts first, opinions last.\n\nThe method turns looking into a skill you can practise, and it is how you investigate an artwork and show what you know about it. Master the four steps and you will never be stuck for something intelligent to say about any image, in any gallery, ever again.",
            },
            {
              kind: "concept",
              title: "Describe: only what you can see",
              body:
                "**Describe** means taking a factual inventory: what is in the artwork, what materials and colours are used, how big it is, what is in the foreground and background. No opinions allowed yet — you are a detective listing evidence, not a judge passing sentence.\n\n'A figure stands on a bridge; the sky is orange and red' is describing. 'The sky looks terrifying' is jumping ahead. The discipline of pure description forces you to *slow down and actually look* — and you will be surprised how much most people miss.",
            },
            {
              kind: "concept",
              title: "Analyse: how it is organised",
              body:
                "**Analyse** means examining how the artwork is put together using the language you already have — the **elements of art** and the principles that organise them. Where does your eye go first, and what dragged it there? Are the colours warm or cool? Do the lines rest or lurch? What is the biggest contrast in the work?\n\nAnalysis still is not about meaning. You are opening the bonnet and studying the engine: **composition**, colour choices, line direction, use of space. The meaning comes next — and it will be far easier to find once you know how the machine works.",
            },
            {
              kind: "example",
              title: "Interpret and judge: The Scream",
              body:
                "Take Edvard Munch's *The Scream* (1893). **Describe**: a bald figure on a bridge clutches its face, mouth open; the sky is banded orange and red; two figures walk away in the distance. **Analyse**: almost every line in the sky and water is wavy and unstable, while the bridge cuts a rigid diagonal; the figure's curves echo the swirling sky.\n\n**Interpret** — now meaning enters, backed by evidence: *I think the painting shows overwhelming anxiety, because the swirling lines make even the sky and landscape feel unstable, as if the figure's panic has leaked into the world.* **Judge** comes last, measured against purpose: does the work achieve what it set out to do? As an expression of anxiety, *The Scream* succeeds so completely that it became a global symbol — and even an emoji.",
            },
            {
              kind: "tip",
              title: "Opinions come last",
              body:
                "The most common slip in art analysis is starting with the verdict: 'I like it', 'it's boring', 'my little brother could do that'. A judgement given before description, analysis and interpretation is just a reflex — a judgement given *after* them is criticism.\n\nSentence stems keep you honest: *I can see…* (describe), *the artist has used…* (analyse), *I think this suggests… because…* (interpret), *it succeeds because…* (judge). Notice the word **because** — in strong art writing, every interpretation and judgement is backed by evidence.",
            },
          ],
          vocabulary: [
            { term: "describe", definition: "List only what can be seen in the artwork — subject, colours, materials — with no opinion." },
            { term: "analyse", definition: "Examine how the elements of art and composition organise the artwork." },
            { term: "interpret", definition: "Suggest what the artwork means or expresses, supported by visual evidence." },
            { term: "judge", definition: "Give a reasoned verdict on how well the artwork achieves its purpose." },
            { term: "composition", definition: "How the parts of an artwork are arranged to guide the viewer's eye." },
            { term: "evidence", definition: "Details from the artwork itself used to support an interpretation or judgement." },
          ],
          questions: [
            {
              id: "ar-an-1",
              type: "mcq",
              prompt: "What is the first step when analysing an artwork with the four-step method?",
              choices: ["Describe", "Judge", "Interpret", "Analyse"],
              answer: "Describe",
              hints: [
                "Facts come before opinions.",
                "You begin as a detective listing evidence, not a judge.",
                "Simply state what you can see.",
              ],
              explanation:
                "The method runs **describe → analyse → interpret → judge**. Describing first forces you to look properly before forming any opinion — and gives your later steps evidence to stand on.",
              skill: "Art analysis",
              difficulty: 1,
              misconception: "Starting with a judgement — 'I like it' — before really looking.",
            },
            {
              id: "ar-an-2",
              type: "mcq",
              prompt: "'The sky is painted in swirling bands of orange and red.' Which step of the method is this sentence?",
              choices: ["Describe", "Analyse", "Interpret", "Judge"],
              answer: "Describe",
              hints: [
                "Does the sentence contain any opinion or meaning?",
                "It is a factual inventory of what is visible.",
                "Pure facts about what can be seen belong to the first step.",
              ],
              explanation:
                "The sentence states only **what can be seen** — colours and their arrangement — with no opinion or meaning attached, so it is **description**. Saying *why* the swirling bands matter would move it into analysis.",
              skill: "Art analysis",
              difficulty: 1,
            },
            {
              id: "ar-an-3",
              type: "text",
              prompt: "In which step of the method do you work out what the artwork means? (one word)",
              answer: "interpret",
              acceptable: ["interpret", "Interpret", "interpreting", "interpretation"],
              hints: [
                "It comes third, after describing and analysing.",
                "A translator does this to a foreign language.",
                "It starts with 'inter-'.",
              ],
              explanation:
                "**Interpret** is the meaning step — suggesting what the artwork expresses, always backed by evidence: *I think… because…*. It comes third, once description and analysis have gathered the clues.",
              skill: "Interpreting meaning",
              difficulty: 1,
            },
            {
              id: "ar-an-4",
              type: "mcq",
              prompt: "'The strong diagonal of the bridge pulls your eye towards the figure.' Which step of the method is this sentence?",
              choices: ["Analyse", "Describe", "Interpret", "Judge"],
              answer: "Analyse",
              hints: [
                "The sentence goes beyond listing — it explains how a part *works*.",
                "It uses the elements of art to explain where your eye travels.",
                "Examining how the artwork is organised is the second step.",
              ],
              explanation:
                "The sentence explains **how the composition works** — a line directing the viewer's eye — which is **analysis**. Description would stop at 'there is a bridge'; interpretation would say what the composition *means*.",
              skill: "Art analysis",
              difficulty: 2,
              misconception: "Confusing describing what is there with analysing what it does.",
            },
            {
              id: "ar-an-5",
              type: "mcq",
              prompt: "What turns 'this painting is about anxiety' from a guess into a strong interpretation?",
              choices: [
                "Evidence from the artwork itself",
                "Saying it with more confidence",
                "Knowing the painting's price",
                "Agreeing with the majority opinion",
              ],
              answer: "Evidence from the artwork itself",
              hints: [
                "Strong interpretations always contain the word 'because'.",
                "What should follow 'I think this shows anxiety, because…'?",
                "Point to specific lines, colours or shapes in the work.",
              ],
              explanation:
                "An interpretation becomes strong when it is anchored in **evidence from the artwork** — *the swirling lines make the whole landscape feel unstable, so the panic seems to fill the world*. Confidence, price and popularity prove nothing about meaning.",
              skill: "Interpreting meaning",
              difficulty: 2,
              misconception: "Treating any personal reaction as an interpretation without pointing to evidence.",
            },
            {
              id: "ar-an-6",
              type: "mcq",
              prompt: "A fair judgement of an artwork should be based on…",
              choices: [
                "How well the work achieves its purpose",
                "Whether you would hang it in your bedroom",
                "How realistic it looks",
                "How famous the artist is",
              ],
              answer: "How well the work achieves its purpose",
              hints: [
                "A horror film is not bad just because it is not a comedy.",
                "First ask what the artist set out to do.",
                "Measure the work against its own aims, not your taste.",
              ],
              explanation:
                "A fair judgement measures the work against **its own purpose**: an artwork built to unsettle should be judged on whether it unsettles, not on prettiness. Personal taste, realism and fame are separate questions — Cubism 'fails' at realism because it never aimed at realism.",
              skill: "Interpreting meaning",
              difficulty: 2,
              misconception: "Judging every artwork by realism or by personal taste alone.",
            },
            {
              id: "ar-an-7",
              type: "mcq",
              prompt: "A student writes: 'This painting is bad because I don't like green.' Evaluate the main weakness of this judgement.",
              choices: [
                "It is based on personal taste with no evidence or criteria",
                "It is too short to count as a judgement",
                "Green is actually a pleasant colour",
                "Judgements should never be negative",
              ],
              answer: "It is based on personal taste with no evidence or criteria",
              hints: [
                "Negative judgements are allowed — but what must they be built on?",
                "Compare: 'the clashing greens undermine the calm mood the artist aimed for'.",
                "Ask whether the sentence says anything about the artwork's purpose.",
              ],
              explanation:
                "The judgement rests on **personal taste alone** — no description, no analysis, no reference to what the painting was trying to do. Criticism can absolutely be negative, but it must earn the verdict with evidence and criteria, not colour preferences.",
              skill: "Art analysis",
              difficulty: 3,
              misconception: "Believing a strong opinion is the same thing as a strong judgement.",
            },
            {
              id: "ar-an-8",
              type: "mcq",
              prompt:
                "'The swirling sky makes everything feel unstable, so I think the painting is about anxiety.' Which two steps has this student linked together?",
              choices: [
                "Analyse and interpret",
                "Describe and judge",
                "Describe and analyse",
                "Interpret and judge",
              ],
              answer: "Analyse and interpret",
              hints: [
                "Split the sentence at the word 'so'.",
                "The first half explains how the lines work; the second suggests a meaning.",
                "How-it-works + what-it-means = which two steps?",
              ],
              explanation:
                "The first half — *the swirling sky makes everything feel unstable* — is **analysis** of how the lines work. The second half — *I think the painting is about anxiety* — is **interpretation** of meaning. Linking them with 'so' is exactly how strong art writing flows.",
              skill: "Interpreting meaning",
              difficulty: 3,
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT 4 — THE CREATIVE PROCESS
    // ------------------------------------------------------------------
    {
      id: "creative-process",
      title: "The Creative Process",
      description:
        "Great art is a process, not a lightning bolt. Learn how artists grow an idea, refine it, and reflect on the result.",
      color: "#06b6d4",
      band: "g6-8",
      lessons: [
        {
          id: "developing-ideas",
          title: "Developing ideas",
          minutes: 25,
          objectives: [
            "Explain how a mood board sets the direction for a project",
            "Use thumbnail sketches to explore many compositions quickly",
            "Describe how iteration improves an artwork version by version",
            "Record and annotate your development as evidence of your thinking",
          ],
          sections: [
            {
              kind: "concept",
              title: "First ideas are first drafts",
              body:
                "There is a popular myth that great artworks arrive in a lightning bolt of inspiration. The truth is less magical and far more useful: professionals **develop** ideas — gathering influences, sketching options, testing versions, and improving step by step. The first idea is a first draft, and treating it that way takes the pressure off completely.\n\nWhen teachers look at how you **develop** an idea, they reward exactly this: showing how your idea grew and changed, not just presenting a polished final piece. This lesson gives you the three core tools of development — **mood boards**, **thumbnails** and **iteration** — plus the habit that ties them together: keeping a record.",
            },
            {
              kind: "concept",
              title: "Mood boards: collect before you create",
              body:
                "A **mood board** is a collage of gathered material — images, colours, textures, patterns, materials, even words — that captures the *feeling* you want your project to have. Making one comes first, before any final decisions, because it sets your palette and direction while everything is still cheap to change.\n\nA mood board is not copying; it is collecting influences and noticing what they share. If every image you pinned is moody, blue and rain-soaked, you have just learned something important about the artwork you actually want to make. Film directors, fashion houses and game studios all start projects exactly this way.",
            },
            {
              kind: "concept",
              title: "Thumbnails: think in tens",
              body:
                "**Thumbnails** are tiny, fast, rough sketches — postage-stamp size, thirty seconds to two minutes each. Their job is to explore compositions and ideas in *quantity*: where the horizon sits, where the figure stands, what fills the foreground. They are meant to look scruffy; a beautiful thumbnail is usually a thumbnail that took too long.\n\nTen rough thumbnails teach you more than one polished drawing, because they let you **compare options** side by side before committing hours to any of them. Professional illustrators may thumbnail thirty compositions for a single book cover — then choose the strongest three to develop further.",
            },
            {
              kind: "example",
              title: "Iteration: the loop that improves everything",
              body:
                "**Iteration** means making a version, evaluating it, then making a better one — around and around. Watch it work on a school-event poster. *Version 1*: all the effort went into fancy lettering, but from across a room the poster is unreadable. *Version 2*: a huge bold headline fixes the readability — but now the red text on an orange background barely shows. *Version 3*: swapping to a complementary scheme, orange on deep blue, makes the whole design snap into focus.\n\nEach version keeps what worked and changes what did not. Nobody could have planned version 3 from the start — it was *discovered* by making versions 1 and 2. That is the quiet power of iteration: the work teaches you what it needs.",
            },
            {
              kind: "tip",
              title: "Keep every scrap",
              body:
                "Keep a **process journal** and date every page: glue in your thumbnails, tape in mood-board clippings, and add **annotations** — short written notes explaining what you tried and why. *Moved the figure off-centre — felt more dramatic* is one line, and it is worth marks.\n\nWhen your art is assessed, your development counts, so the 'messy' pages are not embarrassing — they are **evidence**. A bin full of discarded sketches and a journal that explains them shows exactly the kind of thinking a teacher wants to see.",
            },
          ],
          vocabulary: [
            { term: "mood board", definition: "A collage of images, colours and textures that captures the feeling a project is aiming for." },
            { term: "thumbnail", definition: "A tiny, quick, rough sketch used to explore compositions and ideas in quantity." },
            { term: "iteration", definition: "Improving work through repeated cycles: make a version, evaluate it, make a better one." },
            { term: "annotation", definition: "A short written note on a sketch explaining what was tried and why." },
            { term: "process journal", definition: "A dated record of a project's development — sketches, experiments and reflections." },
          ],
          questions: [
            {
              id: "ar-di-1",
              type: "mcq",
              prompt: "What is a mood board?",
              choices: [
                "A collage of images, colours and textures that captures the feeling you are aiming for",
                "A finished artwork made of photographs",
                "A list of art supplies to buy",
                "A poster explaining the rules of the art room",
              ],
              answer: "A collage of images, colours and textures that captures the feeling you are aiming for",
              hints: [
                "The clue is in the name — it collects a *mood*.",
                "It is made at the start of a project, before final decisions.",
                "It gathers influences: images, colours, textures, words.",
              ],
              explanation:
                "A **mood board** is a collage of gathered images, colours, textures and words that pins down the *feeling* a project should have. It is a planning tool, not a finished artwork — it sets your palette and direction while everything is still easy to change.",
              skill: "Idea development",
              difficulty: 1,
            },
            {
              id: "ar-di-2",
              type: "mcq",
              prompt: "Describe what thumbnails are in the creative process.",
              choices: [
                "Small, quick, rough sketches for exploring many ideas",
                "Detailed final drawings of a chosen idea",
                "Photographs of your finished work",
                "Frames cut from a film",
              ],
              answer: "Small, quick, rough sketches for exploring many ideas",
              hints: [
                "The name hints at their size.",
                "Each one takes between thirty seconds and two minutes.",
                "Their purpose is quantity and comparison, not polish.",
              ],
              explanation:
                "**Thumbnails** are tiny, fast, deliberately rough sketches — their whole job is to explore lots of compositions cheaply so you can compare options before committing. Polish comes much later, and only for the ideas that survive.",
              skill: "Idea development",
              difficulty: 1,
              misconception: "Thinking sketches must be neat to be useful — thumbnails work best rough.",
            },
            {
              id: "ar-di-3",
              type: "text",
              prompt: "Making a version, evaluating it, then making an improved version — repeated over and over — is called ______. (one word)",
              answer: "iteration",
              acceptable: ["iteration", "Iteration", "iterating", "iterate"],
              hints: [
                "Software designers use the same word for improvement cycles.",
                "Each cycle is one 'i________'.",
                "It starts with 'iter-', from the Latin for 'again'.",
              ],
              explanation:
                "The word is **iteration** — repeating the make-evaluate-improve loop. Each version keeps what worked and changes what did not, so the work steadily teaches you what it needs.",
              skill: "Iteration",
              difficulty: 1,
            },
            {
              id: "ar-di-4",
              type: "mcq",
              prompt: "When in a project is a mood board most useful?",
              choices: [
                "At the start, before final ideas are chosen",
                "At the very end, to decorate the finished piece",
                "Only after the final artwork is complete",
                "During the exam itself",
              ],
              answer: "At the start, before final ideas are chosen",
              hints: [
                "It sets direction — when is direction most needed?",
                "Changing course is cheapest before work has begun.",
                "It feeds the thumbnails that come after it.",
              ],
              explanation:
                "A mood board belongs **at the start** — it sets the palette, mood and direction while decisions are still cheap to change. Made at the end, it can only describe what already happened, which defeats its purpose.",
              skill: "Idea development",
              difficulty: 2,
            },
            {
              id: "ar-di-5",
              type: "mcq",
              prompt: "Explain why ten rough thumbnails usually beat one polished drawing at the ideas stage.",
              choices: [
                "They let you compare many options before committing to one",
                "Rough drawings are always more artistic",
                "Teachers prefer messy work",
                "Ten drawings always take less time than one",
              ],
              answer: "They let you compare many options before committing to one",
              hints: [
                "At the ideas stage, what question are you actually trying to answer?",
                "One drawing gives you one option; ten give you a choice.",
                "Committing hours to your first idea means never seeing the better ones.",
              ],
              explanation:
                "Thumbnails buy you **comparison** — ten compositions side by side reveal which is strongest before you invest hours in any of them. One polished drawing locks you into your first idea, which is rarely your best one.",
              skill: "Idea development",
              difficulty: 2,
              misconception: "Polishing the first idea instead of exploring alternatives first.",
            },
            {
              id: "ar-di-6",
              type: "text",
              prompt: "Adding short written notes to your sketches to explain your thinking is called ______. (one word)",
              answer: "annotation",
              acceptable: ["annotation", "Annotation", "annotations", "annotating", "annotate"],
              hints: [
                "You do the same thing to a poem in English lessons.",
                "The word contains 'note'.",
                "It starts with 'anno-'.",
              ],
              explanation:
                "The word is **annotation** — brief notes like *moved the figure off-centre, feels more dramatic*. Annotations turn a pile of sketches into evidence of thinking, which is exactly what teachers look for when they assess development.",
              skill: "Idea development",
              difficulty: 2,
            },
            {
              id: "ar-di-7",
              type: "mcq",
              prompt:
                "A student's final painting looks completely different from their first thumbnail. Evaluate this from the point of view of developing an idea.",
              choices: [
                "It is a strength — it shows the idea genuinely developed",
                "It is a failure — the first idea should have been kept",
                "It is cheating to change your idea",
                "It only matters if the final painting is realistic",
              ],
              answer: "It is a strength — it shows the idea genuinely developed",
              hints: [
                "Think about *developing* — what would strong development look like?",
                "If the final piece matched the first sketch exactly, how much developing happened?",
                "Change, recorded and explained, is evidence of thinking.",
              ],
              explanation:
                "Teachers reward **visible development**, so an idea that grew and transformed — with the journey recorded in thumbnails and annotations — is a strength, not a failure. A final piece identical to the first thumbnail would actually suggest very little development happened.",
              skill: "Iteration",
              difficulty: 3,
              misconception: "Believing that changing your idea means the first one failed.",
            },
            {
              id: "ar-di-8",
              type: "mcq",
              prompt: "Which sequence best shows strong development of an idea?",
              choices: [
                "Mood board → thumbnails → drafts refined with feedback → final piece",
                "Final piece → mood board → thumbnails",
                "One polished drawing, framed immediately",
                "Thumbnails made after the final piece to fill the journal",
              ],
              answer: "Mood board → thumbnails → drafts refined with feedback → final piece",
              hints: [
                "Development flows from gathering, to exploring, to refining.",
                "Influences come first, options second, improvement third.",
                "Anything produced *after* the final piece cannot have shaped it.",
              ],
              explanation:
                "Strong development moves from **gathering** (mood board) to **exploring** (thumbnails) to **refining** (drafts improved through feedback) to the **final piece**. Working backwards or skipping straight to a polished drawing leaves no genuine journey to assess.",
              skill: "Iteration",
              difficulty: 3,
              misconception: "Creating 'development' work after the final piece — the order is the whole point.",
            },
          ],
        },
        {
          id: "evaluating-your-work",
          title: "Evaluating your work",
          minutes: 25,
          objectives: [
            "Reflect on your own artwork using specific evidence",
            "Write an artist statement that explains your intention and choices",
            "Give constructive critique that is specific, kind and helpful",
            "Use feedback and reflection to plan your next piece",
          ],
          sections: [
            {
              kind: "concept",
              title: "Why artists look back",
              body:
                "Finishing an artwork is not the last step — **reflection** is. Reflection means examining your finished work honestly: what succeeded, what fell short, and *why*. It is how each artwork improves the next one, the same way athletes review match footage instead of just playing the next game.\n\n**Evaluating** your own work means exactly this: an appraisal of your own work and process. The skill is being specific. 'It went well' teaches you nothing; 'the cool background pushed the warm figure forward, but my rushed brushwork flattened the face' hands you a to-do list for next time.",
            },
            {
              kind: "concept",
              title: "The artist statement",
              body:
                "An **artist statement** is a short, first-person text displayed beside your work. A strong one covers three things: your **intention** (what you wanted to express), your key choices (materials, colours, composition) and *why* you made them, and what you hope viewers notice or feel.\n\nSpecific beats grand. 'My work explores the human condition' says almost nothing; 'I painted my grandmother's kitchen from a low angle, the way I saw it aged five, using warm tints to hold the memory' tells the viewer exactly how to look. Galleries print artist statements beside artworks for precisely this reason — they are part of how art speaks.",
            },
            {
              kind: "example",
              title: "A weak and a strong reflection",
              body:
                "Weak: *I think my painting is good. I like the colours and I worked hard on it.* It is cheerful, but it names no intention, points to no evidence and plans no improvement.\n\nStrong: *I wanted the figure to feel isolated. Placing her low in the frame with cold, empty space above achieved that — the emptiness presses down on her. But the busy background texture competes for attention, so next time I would simplify it and let the space do the work.* Intention, evidence, honest limitation, concrete next step — that is strong evaluation in four sentences.",
            },
            {
              kind: "concept",
              title: "Constructive critique",
              body:
                "**Constructive critique** is feedback that is *specific, kind and helpful*, aimed at the work rather than the person. Sentence stems keep it that way: *I notice…* (describe what you see) followed by *I wonder…* (offer a possibility) — or the classic 'two stars and a wish': two specific strengths and one suggestion.\n\nReceiving critique is a skill of its own. Listen fully without defending, thank the person, then decide — measured against *your* intention — what to take and what to leave. You are the artist: feedback is information, not instruction.",
            },
            {
              kind: "realworld",
              title: "Critique is a career skill",
              body:
                "Animation studios hold daily review sessions — 'dailies' — where unfinished work is screened for feedback in front of the whole team. Architecture schools run 'crits', design teams run reviews, writers join workshops. In every creative career, showing unfinished work and hearing critique gracefully is simply how the work gets good.\n\nThe students who learn to say *I notice… I wonder…* — and to hear it without flinching — are practising the exact skill that studios hire for. The classroom critique circle is a rehearsal for the professional one.",
            },
          ],
          vocabulary: [
            { term: "reflection", definition: "Looking back at your finished work to understand what worked, what did not, and why." },
            { term: "artist statement", definition: "A short first-person text explaining a work's intention and key choices." },
            { term: "intention", definition: "What an artist set out to express or achieve with a work." },
            { term: "constructive critique", definition: "Feedback that is specific, kind and helpful, aimed at the work rather than the person." },
            { term: "evaluate", definition: "A command word in questions: weigh up strengths and limitations to reach a supported appraisal." },
          ],
          questions: [
            {
              id: "ar-ev-1",
              type: "mcq",
              prompt: "What is an artist statement?",
              choices: [
                "A short first-person text explaining your intention and key choices",
                "A legal document proving you own the artwork",
                "A price list for a gallery",
                "A list of the art materials you used",
              ],
              answer: "A short first-person text explaining your intention and key choices",
              hints: [
                "It is displayed beside the artwork in galleries.",
                "It speaks in the artist's own voice: 'I wanted…'.",
                "It explains intention, choices and what viewers might notice.",
              ],
              explanation:
                "An **artist statement** is a short first-person text shown beside the work, explaining the artist's **intention**, the key choices behind it, and what viewers might look for. It is part of how the artwork speaks — not paperwork.",
              skill: "Artist statements",
              difficulty: 1,
            },
            {
              id: "ar-ev-2",
              type: "mcq",
              prompt: "Constructive critique should be…",
              choices: [
                "Specific, kind and helpful",
                "Vague but enthusiastic",
                "Harsh, to toughen people up",
                "Only positive, never suggesting changes",
              ],
              answer: "Specific, kind and helpful",
              hints: [
                "Three words — and 'constructive' rules out cruelty.",
                "'Nice picture' fails the test: which quality is it missing?",
                "It must point at something real, respect the person, and offer a way forward.",
              ],
              explanation:
                "Constructive critique is **specific** (it points at something real in the work), **kind** (it respects the artist) and **helpful** (it opens a way forward). Vague praise teaches nothing, and harshness just teaches people to stop sharing.",
              skill: "Constructive critique",
              difficulty: 1,
            },
            {
              id: "ar-ev-3",
              type: "text",
              prompt: "Looking back at your finished work to understand what worked and what to improve is called ______. (one word)",
              answer: "reflection",
              acceptable: ["reflection", "Reflection", "reflecting", "reflect"],
              hints: [
                "Mirrors do the same thing to light.",
                "Athletes do it with match footage after a game.",
                "It starts with 're-', meaning back or again.",
              ],
              explanation:
                "The word is **reflection** — the honest look back that turns one finished artwork into lessons for the next. It is the heart of evaluating your own work.",
              skill: "Reflection",
              difficulty: 1,
            },
            {
              id: "ar-ev-4",
              type: "mcq",
              prompt: "Which of these is the strongest piece of reflection on a finished painting?",
              choices: [
                "The cool empty background pushed my warm figure forward, but the busy texture competed — next time I would simplify it",
                "I think it went really well and I am proud of it",
                "I like the colours a lot",
                "My friends all said it was amazing",
              ],
              answer:
                "The cool empty background pushed my warm figure forward, but the busy texture competed — next time I would simplify it",
              hints: [
                "Strong reflection contains evidence and a plan.",
                "Which option names specific choices and their actual effects?",
                "Look for an honest limitation and a concrete next step.",
              ],
              explanation:
                "The strongest reflection names a **specific choice** (cool empty background), its **effect** (the warm figure advances), an honest **limitation** (busy texture competes) and a **next step** (simplify). The others are feelings and second-hand praise — pleasant, but they teach nothing.",
              skill: "Reflection",
              difficulty: 2,
              misconception: "Mistaking positive feelings about the work for reflection on it.",
            },
            {
              id: "ar-ev-5",
              type: "mcq",
              prompt:
                "'I notice the warm colours in the centre. I wonder what would happen if the background were cooler.' Why do critique stems like this work so well?",
              choices: [
                "They describe the work first, then offer a possibility instead of an order",
                "They avoid saying anything meaningful",
                "They hide the critic's real opinion",
                "They sound more intelligent than plain speech",
              ],
              answer: "They describe the work first, then offer a possibility instead of an order",
              hints: [
                "Compare the stems with 'you should change your background'.",
                "'I notice' is observation; what is 'I wonder'?",
                "The feedback stays about the work, and the artist keeps the final decision.",
              ],
              explanation:
                "*I notice* grounds the feedback in something **specific and visible**; *I wonder* offers a **possibility rather than a command**, leaving the decision with the artist. The pair keeps critique about the work, not the person — which is why studios and classrooms both use it.",
              skill: "Constructive critique",
              difficulty: 2,
            },
            {
              id: "ar-ev-6",
              type: "mcq",
              prompt: "Which of these belongs at the heart of an artist statement?",
              choices: [
                "Your intention and why you made your key choices",
                "The price you hope the work will sell for",
                "An apology for everything wrong with the work",
                "A list of every material used, with no reasons",
              ],
              answer: "Your intention and why you made your key choices",
              hints: [
                "The statement explains what you wanted to express.",
                "Materials matter only when paired with a certain small word — 'why'.",
                "It helps viewers understand how to look at the work.",
              ],
              explanation:
                "The heart of an artist statement is **intention plus reasons** — what you wanted to express and why you chose your materials, colours and composition. A bare materials list explains nothing, apologies undermine the work, and prices belong on a separate label entirely.",
              skill: "Artist statements",
              difficulty: 2,
              misconception: "Listing materials and techniques without ever explaining the thinking behind them.",
            },
            {
              id: "ar-ev-7",
              type: "mcq",
              prompt: "A classmate suggests a change you disagree with during critique. Evaluate the best response.",
              choices: [
                "Thank them, weigh the suggestion against your intention, then decide as the artist",
                "Change the work immediately — feedback must always be followed",
                "Explain at length why they are wrong",
                "Ignore all feedback from now on",
              ],
              answer: "Thank them, weigh the suggestion against your intention, then decide as the artist",
              hints: [
                "Feedback is information, not instruction.",
                "What should you measure every suggestion against?",
                "You can receive critique graciously without obeying it.",
              ],
              explanation:
                "The mature response is to **listen, thank, and weigh the suggestion against your intention** — then decide. Following every suggestion turns your work into a committee project; rejecting everything wastes free information. The artist stays in charge either way.",
              skill: "Constructive critique",
              difficulty: 3,
              misconception: "Treating feedback as orders to obey or attacks to repel, rather than information to weigh.",
            },
            {
              id: "ar-ev-8",
              type: "mcq",
              prompt: "Which extract is the strongest evaluation of the student's own work?",
              choices: [
                "I aimed to show isolation; the empty space achieves it, but the background competes, so I would simplify it next time",
                "This is the best painting I have ever made",
                "I used acrylic paint on A3 paper",
                "My teacher said it was good, so it must be",
              ],
              answer:
                "I aimed to show isolation; the empty space achieves it, but the background competes, so I would simplify it next time",
              hints: [
                "A good evaluation is an appraisal: strengths *and* limitations, with reasons.",
                "Look for intention, evidence, an honest weakness and a next step together.",
                "Bare facts and borrowed opinions appraise nothing.",
              ],
              explanation:
                "The strongest extract states the **intention**, judges success **against it** with evidence, admits a **limitation** and commits to a **next step** — the full evaluation package. A materials list is description, and boasts or borrowed opinions contain no appraisal at all.",
              skill: "Reflection",
              difficulty: 3,
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g3-5) — COLOURS & SHAPES · PRIMARY · Grades 3–5
    // ------------------------------------------------------------------
    {
      id: "colours-shapes-primary",
      title: "Colours & Shapes",
      description:
        "Start making art! Discover how colours mix to make new ones, and use lines and shapes to draw the world around you.",
      color: "#c084fc",
      band: "g3-5",
      lessons: [
        {
          id: "primary-secondary-colours",
          title: "Mixing Colours",
          minutes: 15,
          objectives: [
            "Name the three primary colours",
            "Know that primary colours cannot be mixed from others",
            "Mix primary colours to make secondary colours",
            "Use colour to make art bright and interesting",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Three Primary Colours",
              body:
                "Some colours are extra special — we call them **primary colours**. They are **red**, **yellow** and **blue**.\n\nPrimary colours are special because you **cannot make them** by mixing other colours together. They are the starting colours, and from them we can make lots of others. Every painting begins with these three!",
            },
            {
              kind: "concept",
              title: "Making Secondary Colours",
              body:
                "When you **mix two primary colours**, you make a new colour called a **secondary colour**.\n\n• Red + yellow = **orange**\n• Blue + yellow = **green**\n• Red + blue = **purple**\n\nSo just three primary colours can make three more! Mixing paint is like magic — two colours join to make a brand new one.",
            },
            {
              kind: "example",
              title: "Trying It Out",
              body:
                "Imagine you have only red and yellow paint, but you want to paint an **orange** pumpkin. No problem! Mix a little **red** with a little **yellow**, and you get **orange**.\n\nWant green leaves? Mix **blue** and **yellow**. Want a purple flower? Mix **red** and **blue**. With three primary colours, you can paint almost anything.",
            },
            {
              kind: "tip",
              title: "Light and Dark",
              body:
                "You can also change how light or dark a colour is. Adding **white** makes a colour **lighter** (pink is red + white). Adding a little **black** makes it **darker**.\n\nLighter and darker shades of the same colour are called **tints** and **shades**. They help your art look real, like a bright sky and dark shadows.",
            },
            {
              kind: "realworld",
              title: "Colour Is Everywhere",
              body:
                "Artists, designers and even chefs think about colour! Painters mix colours to match what they see, and clothes designers pick colours that look good together.\n\nColours can even make us feel things — blue feels calm, red feels exciting, yellow feels happy. Knowing how colours mix and feel helps you make art that tells a story.",
            },
          ],
          vocabulary: [
            { term: "primary colours", definition: "Red, yellow and blue — colours you cannot make by mixing others." },
            { term: "secondary colour", definition: "A colour made by mixing two primary colours, like orange or green." },
            { term: "tint", definition: "A lighter version of a colour, made by adding white." },
            { term: "shade", definition: "A darker version of a colour, made by adding black." },
          ],
          questions: [
            {
              id: "ar-p35-col-q1",
              type: "mcq",
              prompt: "Which of these are the three PRIMARY colours?",
              choices: ["Red, yellow, blue", "Orange, green, purple", "Pink, brown, grey", "Black, white, gold"],
              answer: "Red, yellow, blue",
              hints: ["They cannot be made by mixing other colours.", "They are the starting colours.", "Think traffic lights and the sky."],
              explanation: "The three **primary colours** are **red, yellow and blue**. They can't be made by mixing — they are the starting colours for everything else.",
              skill: "Primary colours",
              difficulty: 1,
              misconception: "Listing secondary colours (orange, green, purple) as primary.",
            },
            {
              id: "ar-p35-col-q2",
              type: "text",
              prompt: "What colour do you get when you mix red and yellow? (one word)",
              answer: "orange",
              acceptable: ["orange"],
              hints: ["Think of a juicy fruit.", "It is a warm, bright colour.", "Red + yellow = ?"],
              explanation: "Red + yellow makes **orange** — a secondary colour, just like a pumpkin or an orange fruit!",
              skill: "Mixing colours",
              difficulty: 1,
              misconception: "Guessing a colour that isn't between red and yellow.",
            },
            {
              id: "ar-p35-col-q3",
              type: "text",
              prompt: "What colour do you get when you mix blue and yellow? (one word)",
              answer: "green",
              acceptable: ["green"],
              hints: ["Think of grass and leaves.", "It is a cool, natural colour.", "Blue + yellow = ?"],
              explanation: "Blue + yellow makes **green** — perfect for painting grass and leaves!",
              skill: "Mixing colours",
              difficulty: 2,
              misconception: "Thinking mixing always makes brown, rather than a specific secondary colour.",
            },
            {
              id: "ar-p35-col-q4",
              type: "mcq",
              prompt: "How do you make a colour LIGHTER, like turning red into pink?",
              choices: ["Add white", "Add black", "Add more red", "Add water only"],
              answer: "Add white",
              hints: ["Pink is a light red.", "Which colour lightens things?", "The opposite of adding black."],
              explanation: "Adding **white** makes a colour lighter — red plus white makes pink. A lighter colour is called a tint.",
              skill: "Tints and shades",
              difficulty: 2,
              misconception: "Thinking black lightens a colour, when it actually darkens it.",
            },
            {
              id: "ar-p35-col-q5",
              type: "text",
              prompt: "Red and blue mixed together make which secondary colour? (one word)",
              answer: "purple",
              acceptable: ["purple", "violet"],
              hints: ["Think of a royal colour or a grape.", "It is between red and blue.", "Red + blue = ?"],
              explanation: "Red + blue makes **purple** (also called violet) — a lovely secondary colour for flowers and grapes.",
              skill: "Mixing colours",
              difficulty: 2,
              misconception: "Confusing which two primaries make purple.",
            },
          ],
        },
        {
          id: "lines-and-shapes",
          title: "Lines & Shapes",
          minutes: 15,
          objectives: [
            "Recognise different kinds of lines",
            "Name basic shapes used in drawing",
            "See how shapes build up a picture",
            "Use lines and shapes to draw simple objects",
          ],
          sections: [
            {
              kind: "concept",
              title: "Different Kinds of Lines",
              body:
                "A **line** is one of the most basic tools in art. Lines can be **straight**, **curvy**, **zigzag**, **wavy**, thick or thin.\n\nDifferent lines feel different: straight lines feel calm and steady, zigzag lines feel exciting and busy, and curvy lines feel soft and gentle. Artists choose lines to give their pictures a feeling.",
            },
            {
              kind: "concept",
              title: "Basic Shapes",
              body:
                "**Shapes** are made when lines join up. The basic shapes are the **circle**, **square**, **triangle** and **rectangle**.\n\nOnce you can draw these shapes, you can draw almost anything, because most objects are made of simple shapes joined together. A house is a square with a triangle roof!",
            },
            {
              kind: "example",
              title: "Building a Picture from Shapes",
              body:
                "Let's draw a simple **house**. Start with a **square** for the walls, put a **triangle** on top for the roof, add a small **rectangle** for the door, and some little **squares** for windows.\n\nA **circle** could be the sun, and wavy **lines** could be smoke from the chimney. See how shapes and lines work together to make a whole picture?",
            },
            {
              kind: "tip",
              title: "Look for Shapes Around You",
              body:
                "A great drawing trick is to **look for the simple shapes** inside real things. A ball is a circle, a book is a rectangle, a slice of pizza is a triangle.\n\nWhen you break a tricky object into easy shapes first, it becomes much simpler to draw. Artists do this all the time — even for very detailed pictures.",
            },
            {
              kind: "realworld",
              title: "Shapes in Art and Design",
              body:
                "Lines and shapes are the building blocks of all art and design. Logos, buildings, comics and cartoons all start with simple lines and shapes.\n\nWhen you learn to see and draw shapes, you can draw anything you imagine, and you understand how the pictures and designs around you were made. It all starts with a line!",
            },
          ],
          vocabulary: [
            { term: "line", definition: "A mark that can be straight, curvy, zigzag or wavy." },
            { term: "shape", definition: "A flat form made when lines join up, like a circle or square." },
            { term: "circle", definition: "A perfectly round shape." },
            { term: "triangle", definition: "A shape with three straight sides." },
          ],
          questions: [
            {
              id: "ar-p35-ls-q1",
              type: "mcq",
              prompt: "Which of these is a kind of LINE?",
              choices: ["Zigzag", "Circle", "Square", "Triangle"],
              answer: "Zigzag",
              hints: ["A line can be straight, curvy or…", "The others are all shapes.", "It looks like the letter Z repeated."],
              explanation: "A **zigzag** is a kind of line. Circle, square and triangle are shapes, which are made when lines join up.",
              skill: "Lines",
              difficulty: 1,
              misconception: "Confusing lines with shapes.",
            },
            {
              id: "ar-p35-ls-q2",
              type: "text",
              prompt: "What shape has three straight sides? (one word)",
              answer: "triangle",
              acceptable: ["triangle"],
              hints: ["Count the sides: 3.", "A slice of pizza is this shape.", "It starts with 'tri', meaning three."],
              explanation: "A **triangle** has three straight sides. 'Tri' means three! A roof and a pizza slice are triangles.",
              skill: "Shapes",
              difficulty: 1,
              misconception: "Mixing up a triangle (3 sides) with a square (4 sides).",
            },
            {
              id: "ar-p35-ls-q3",
              type: "numeric",
              prompt: "How many sides does a square have?",
              answer: "4",
              hints: ["Count them all the way round.", "All the sides are equal.", "It is one more than a triangle."],
              explanation: "A **square** has **4** equal sides. Squares and rectangles are used to draw houses, books and windows.",
              skill: "Shapes",
              difficulty: 1,
              misconception: "Miscounting the sides of a square.",
            },
            {
              id: "ar-p35-ls-q4",
              type: "mcq",
              prompt: "To draw a simple house, which shapes would you most likely use?",
              choices: [
                "A square for walls and a triangle for the roof",
                "Only circles",
                "Only zigzag lines",
                "No shapes at all",
              ],
              answer: "A square for walls and a triangle for the roof",
              hints: ["Think about the shape of a house.", "The walls are boxy; the roof is pointy.", "Break the house into simple shapes."],
              explanation: "A simple house is a **square for the walls and a triangle for the roof**. Most objects are built from simple shapes joined together.",
              skill: "Building from shapes",
              difficulty: 2,
              misconception: "Not seeing that everyday objects are made of simple shapes.",
            },
            {
              id: "ar-p35-ls-q5",
              type: "mcq",
              prompt: "What is a good first step when drawing a tricky object?",
              choices: [
                "Look for the simple shapes inside it",
                "Give up straight away",
                "Only use black",
                "Scribble randomly",
              ],
              answer: "Look for the simple shapes inside it",
              hints: ["Artists break things into easy parts.", "A ball is a circle, a book is a rectangle.", "Simple shapes make hard things easy."],
              explanation: "A great first step is to **look for the simple shapes** inside an object. Breaking it into circles, squares and triangles makes any drawing easier.",
              skill: "Drawing strategy",
              difficulty: 2,
              misconception: "Trying to draw every tiny detail before sketching the basic shapes.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g1-2) — MY FIRST ART · PRIMARY · Grades 1–2
    // ------------------------------------------------------------------
    {
      id: "my-first-art-primary",
      title: "My First Art",
      description:
        "Make your first artworks! Name the bright colours around you, and have fun making marks, lines and dots with crayons and paint.",
      color: "#e879f9",
      band: "g1-2",
      lessons: [
        {
          id: "bright-colours",
          title: "Bright Colours",
          minutes: 12,
          objectives: [
            "Name common colours",
            "Point to colours around you",
            "Pick your favourite colour",
            "Enjoy looking at colour in art",
          ],
          sections: [
            {
              kind: "concept",
              title: "Colours Are Everywhere",
              body:
                "The world is full of **colours**! Grass is **green**, the sky is **blue**, the sun is **yellow**, and a strawberry is **red**.\n\nCan you look around the room and spot something red? Something blue? Naming colours is the first fun step in making art.",
            },
            {
              kind: "concept",
              title: "Warm and Cool Colours",
              body:
                "Some colours feel **warm**, like **red**, **orange** and **yellow** — they make us think of the sun and fire. Other colours feel **cool**, like **blue**, **green** and **purple** — they make us think of water and grass.\n\nArtists use warm and cool colours to give a picture a feeling. Which colours feel warm to you?",
            },
            {
              kind: "example",
              title: "Your Favourite Colour",
              body:
                "Everyone has a **favourite colour**! Maybe you love bright **red**, or calm **blue**, or happy **yellow**.\n\nThere is no wrong answer — all colours are wonderful. When you make art, you can use your favourite colours to make it feel like *you*.",
            },
            {
              kind: "tip",
              title: "Look Closely at Colour",
              body:
                "When you look at a picture or a painting, try to **name the colours** you see. Is the flower red or pink? Is the sea blue or green?\n\nLooking closely helps you notice more. Great artists are great lookers — they see all the lovely colours around them.",
            },
            {
              kind: "realworld",
              title: "Colour Makes Us Feel",
              body:
                "Colours can even change how we feel. Bright yellow can feel cheerful, blue can feel calm, and red can feel exciting.\n\nThat is why we choose colours for our clothes, our rooms and our drawings. Colour is one of the most magical parts of art!",
            },
          ],
          vocabulary: [
            { term: "colour", definition: "What we call red, blue, yellow, green and all the others." },
            { term: "warm colours", definition: "Red, orange and yellow — they feel like the sun." },
            { term: "cool colours", definition: "Blue, green and purple — they feel like water and grass." },
            { term: "favourite", definition: "The one you like best." },
          ],
          questions: [
            {
              id: "ar-p12-bc-q1",
              type: "text",
              prompt: "What colour is grass? (one word)",
              answer: "green",
              acceptable: ["green"],
              hints: ["Look outside at a lawn.", "It is a cool colour.", "It starts with 'g'."],
              explanation: "Grass is **green** — a lovely cool colour we see in nature all the time.",
              skill: "Naming colours",
              difficulty: 1,
              misconception: "Naming a colour that isn't the usual colour of grass.",
            },
            {
              id: "ar-p12-bc-q2",
              type: "text",
              prompt: "What colour is the clear daytime sky? (one word)",
              answer: "blue",
              acceptable: ["blue"],
              hints: ["Look up on a sunny day.", "It is a cool colour.", "It starts with 'b'."],
              explanation: "The clear daytime sky is **blue** — a calm, cool colour.",
              skill: "Naming colours",
              difficulty: 1,
              misconception: "Confusing the sky's colour with the sun's colour.",
            },
            {
              id: "ar-p12-bc-q3",
              type: "mcq",
              prompt: "Which of these is a WARM colour?",
              choices: ["Red", "Blue", "Green", "Purple"],
              answer: "Red",
              hints: ["Warm colours make you think of the sun and fire.", "Which one is fiery?", "Not the cool water colours."],
              explanation: "**Red** is a warm colour, like the sun and fire. Blue, green and purple are cool colours.",
              skill: "Warm and cool",
              difficulty: 2,
              misconception: "Mixing up warm colours (red/orange/yellow) with cool ones (blue/green/purple).",
            },
            {
              id: "ar-p12-bc-q4",
              type: "mcq",
              prompt: "Which of these is a COOL colour?",
              choices: ["Blue", "Red", "Orange", "Yellow"],
              answer: "Blue",
              hints: ["Cool colours make you think of water.", "Which one feels calm and cold?", "Not the warm sunny colours."],
              explanation: "**Blue** is a cool colour, like water and ice. Red, orange and yellow are warm colours.",
              skill: "Warm and cool",
              difficulty: 2,
              misconception: "Thinking bright colours are always warm.",
            },
            {
              id: "ar-p12-bc-q5",
              type: "text",
              prompt: "What colour is a ripe strawberry? (one word)",
              answer: "red",
              acceptable: ["red"],
              hints: ["It is a warm colour.", "Think of a sweet summer fruit.", "It starts with 'r'."],
              explanation: "A ripe strawberry is **red** — a warm, exciting colour.",
              skill: "Naming colours",
              difficulty: 1,
              misconception: "Naming an unripe colour like green instead of ripe red.",
            },
          ],
        },
        {
          id: "making-marks",
          title: "Making Marks",
          minutes: 12,
          objectives: [
            "Make different kinds of marks",
            "Use crayons, pencils and brushes",
            "Know it is okay to be a little messy",
            "Enjoy creating your own art",
          ],
          sections: [
            {
              kind: "concept",
              title: "What Is a Mark?",
              body:
                "A **mark** is any dot, line or shape you make when you draw or paint. A dot, a straight line, a curly swirl and a zigzag are all marks!\n\nArt begins with making marks. Every drawing, no matter how big, is made of lots of little marks put together.",
            },
            {
              kind: "concept",
              title: "Tools for Marks",
              body:
                "We make marks with different **tools**. A **crayon** makes thick, waxy marks. A **pencil** makes thin, grey marks you can rub out. A **paintbrush** makes wet, colourful marks.\n\nEach tool feels different and makes a different kind of mark. Trying lots of tools is part of the fun!",
            },
            {
              kind: "example",
              title: "Lots of Different Marks",
              body:
                "Try making **dots** (tap, tap, tap!), **straight lines**, **wavy lines**, **curly swirls** and **zigzags**. Each one looks and feels different.\n\nYou can fill a whole page with different marks. Fast marks feel busy and exciting; slow, gentle marks feel calm. Your marks can show a feeling!",
            },
            {
              kind: "tip",
              title: "It's Okay to Be Messy",
              body:
                "When you make art, it is perfectly fine to be a little **messy**! Real artists make mistakes and mess all the time — it is part of trying.\n\nDon't worry if your line wobbles or your paint drips. The important thing is to have fun and keep creating. There is no 'wrong' in your own art.",
            },
            {
              kind: "realworld",
              title: "You Are an Artist",
              body:
                "Every time you draw, paint, colour or make marks, you are being an **artist**! Your art is special because it comes from you.\n\nYou can make art to show how you feel, to tell a story, or just for fun. Keep making marks — that is how every great artist begins.",
            },
          ],
          vocabulary: [
            { term: "mark", definition: "Any dot, line or shape you make when drawing or painting." },
            { term: "crayon", definition: "A waxy stick that makes thick, colourful marks." },
            { term: "paintbrush", definition: "A tool with soft bristles for making wet, colourful marks." },
            { term: "artist", definition: "Someone who makes art — that means you!" },
          ],
          questions: [
            {
              id: "ar-p12-mm-q1",
              type: "mcq",
              prompt: "Which of these is a kind of mark you can make?",
              choices: ["A zigzag", "A sandwich", "A shoe", "A window"],
              answer: "A zigzag",
              hints: ["A mark is a dot, line or shape.", "Which one can you draw with a crayon?", "It looks like the letter Z repeated."],
              explanation: "A **zigzag** is a kind of mark you can make. Dots, lines, swirls and zigzags are all marks that build up a picture.",
              skill: "Making marks",
              difficulty: 1,
              misconception: "Thinking a mark is an object rather than a drawn dot, line or shape.",
            },
            {
              id: "ar-p12-mm-q2",
              type: "text",
              prompt: "Which drawing tool makes thin grey marks that you can rub out? (one word)",
              answer: "pencil",
              acceptable: ["pencil", "a pencil"],
              hints: ["It has a rubber on the end sometimes.", "It makes grey marks.", "You can erase them."],
              explanation: "A **pencil** makes thin grey marks that you can rub out. Crayons and brushes make different marks.",
              skill: "Art tools",
              difficulty: 1,
              misconception: "Confusing a pencil with a crayon or brush.",
            },
            {
              id: "ar-p12-mm-q3",
              type: "text",
              prompt: "Which tool has soft bristles and makes wet, colourful marks with paint? (one word)",
              answer: "paintbrush",
              acceptable: ["paintbrush", "brush", "a paintbrush", "a brush"],
              hints: ["You dip it in paint.", "It has soft hairs called bristles.", "It starts with 'b' or 'paint'."],
              explanation: "A **paintbrush** has soft bristles and makes wet, colourful marks with paint.",
              skill: "Art tools",
              difficulty: 2,
              misconception: "Naming a dry tool for a wet, painty job.",
            },
            {
              id: "ar-p12-mm-q4",
              type: "mcq",
              prompt: "You make a little mistake while painting. What is the best thing to do?",
              choices: [
                "Keep going — mess is part of making art",
                "Stop forever",
                "Cry and give up",
                "Throw the paint away",
              ],
              answer: "Keep going — mess is part of making art",
              hints: ["Real artists make mistakes too.", "Being messy is okay.", "The fun is in trying."],
              explanation: "**Keep going** — a little mess or a wobble is part of making art. There is no 'wrong' in your own artwork!",
              skill: "Enjoying art",
              difficulty: 1,
              misconception: "Thinking art has to be perfect and neat.",
            },
            {
              id: "ar-p12-mm-q5",
              type: "mcq",
              prompt: "When you draw and make marks, what are you being?",
              choices: ["An artist", "A driver", "A cook", "A doctor"],
              answer: "An artist",
              hints: ["Someone who makes art.", "That means YOU when you draw.", "It starts with 'a'."],
              explanation: "When you draw and make marks, you are being an **artist**! Your art is special because it comes from you.",
              skill: "Being creative",
              difficulty: 1,
              misconception: "Thinking only grown-ups or famous people are artists.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g9-10) — COMPOSITION & CRITIQUE · IGCSE / GCSE ART · Grades 9–10
    // ------------------------------------------------------------------
    {
      id: "composition-critique",
      title: "Composition & Critique",
      description:
        "Exam-year art skills: arrange a picture using the principles of composition, and analyse artworks using the formal elements and art vocabulary.",
      color: "#a855f7",
      band: "g9-10",
      boards: ["igcse", "ib", "cbse", "icse"],
      lessons: [
        {
          id: "principles-of-composition",
          title: "Principles of Composition",
          minutes: 25,
          objectives: [
            "Define composition and the focal point",
            "Apply the rule of thirds",
            "Distinguish symmetrical and asymmetrical balance",
            "Use foreground, middle ground and background for depth",
          ],
          sections: [
            {
              kind: "concept",
              title: "What Is Composition?",
              body:
                "**Composition** is how the parts of an artwork are **arranged** within the frame. A strong composition guides the viewer's eye and makes a picture feel balanced and interesting, rather than random.\n\nThe **focal point** is the main area the artist wants you to look at first. Good composition leads the eye *to* the focal point using lines, contrast and placement. Composition is planning where everything goes — and it is often what separates a good artwork from a weak one.",
            },
            {
              kind: "concept",
              title: "The Rule of Thirds",
              body:
                "The **rule of thirds** is a simple guide for placing the focal point. Imagine dividing your frame into a **3 × 3 grid** with two lines across and two down.\n\nInstead of putting the main subject dead centre, place it on one of the **grid lines** or where two lines **cross** (an intersection). This usually looks more dynamic and natural. Photographers and painters use it constantly — a horizon on the lower third, a face on an intersection.",
            },
            {
              kind: "example",
              title: "Balance: Symmetrical vs Asymmetrical",
              body:
                "**Balance** is how visual 'weight' is spread across a picture. In **symmetrical balance**, both sides mirror each other — this feels calm, formal and stable. In **asymmetrical balance**, the two sides differ but still feel balanced, e.g. one large object balanced by several small ones — this feels more dynamic and modern.\n\nNeither is 'better'; artists choose the type of balance to suit the mood they want. A still, peaceful scene might be symmetrical; an energetic one, asymmetrical.",
            },
            {
              kind: "tip",
              title: "Creating Depth",
              body:
                "To make a flat picture feel deep, artists use **foreground** (nearest, at the bottom, largest), **middle ground**, and **background** (furthest, higher up, smallest and often paler).\n\nThings that are closer are drawn **bigger, lower and with more detail**; things far away are **smaller, higher and hazier** (this fading is called *atmospheric perspective*). Layering these three zones turns a flat surface into a believable sense of space.",
            },
            {
              kind: "realworld",
              title: "Composition Is Everywhere",
              body:
                "Composition isn't just for paintings — it shapes photographs, film shots, posters, comics and video-game scenes. Directors frame shots using the rule of thirds; designers balance a poster so your eye lands on the title.\n\nIn your IGCSE or GCSE work, deliberately planning composition — and *explaining* your choices in your sketchbook — is exactly what pushes a piece into the higher marks.",
            },
          ],
          vocabulary: [
            { term: "composition", definition: "How the parts of an artwork are arranged within the frame." },
            { term: "focal point", definition: "The main area the artist wants the viewer to look at first." },
            { term: "rule of thirds", definition: "Placing the subject on a 3×3 grid line or intersection, not dead centre." },
            { term: "balance", definition: "How visual weight is spread; can be symmetrical or asymmetrical." },
            { term: "foreground / background", definition: "The nearest and furthest zones of a picture, used to create depth." },
          ],
          questions: [
            {
              id: "ar-g910-comp-q1",
              type: "text",
              prompt: "What word means how the parts of an artwork are arranged within the frame? (one word)",
              answer: "composition",
              acceptable: ["composition", "the composition"],
              hints: ["It is about arrangement and placement.", "You plan it before you draw.", "It starts with 'comp'."],
              explanation: "**Composition** is how the parts of an artwork are arranged within the frame — the planning of where everything goes.",
              skill: "Composition",
              difficulty: 1,
              misconception: "Confusing composition (arrangement) with colour or subject matter.",
            },
            {
              id: "ar-g910-comp-q2",
              type: "text",
              prompt: "What do we call the main area the artist wants you to look at first? (two words: f____ point)",
              answer: "focal point",
              acceptable: ["focal point", "focal-point", "the focal point"],
              hints: ["It is where the eye is drawn.", "Composition leads the eye to it.", "It starts with 'focal'."],
              explanation: "The **focal point** is the main area the artist wants you to look at first. Good composition guides the eye toward it.",
              skill: "Focal point",
              difficulty: 2,
              misconception: "Thinking a picture has no single main area of interest.",
            },
            {
              id: "ar-g910-comp-q3",
              type: "mcq",
              prompt: "Following the rule of thirds, where should you usually place the main subject?",
              choices: [
                "On a grid line or where two lines cross",
                "Exactly in the centre every time",
                "In a corner, cut off",
                "It does not matter at all",
              ],
              answer: "On a grid line or where two lines cross",
              hints: ["Imagine a 3×3 grid over the frame.", "Off-centre usually looks more dynamic.", "Think grid lines and intersections."],
              explanation: "The **rule of thirds** places the subject on a grid line or intersection of a 3×3 grid, which usually looks more dynamic than dead centre.",
              skill: "Rule of thirds",
              difficulty: 2,
              misconception: "Always centring the subject, which can look static.",
            },
            {
              id: "ar-g910-comp-q4",
              type: "mcq",
              prompt: "A picture where both sides mirror each other has which kind of balance?",
              choices: ["Symmetrical", "Asymmetrical", "No balance", "Random"],
              answer: "Symmetrical",
              hints: ["'Sym' means the same.", "Both halves match.", "It feels calm and formal."],
              explanation: "When both sides mirror each other it is **symmetrical** balance — calm and formal. Asymmetrical balance uses different but balanced sides.",
              skill: "Balance",
              difficulty: 2,
              misconception: "Confusing symmetrical (mirrored) with asymmetrical (different but balanced).",
            },
            {
              id: "ar-g910-comp-q5",
              type: "mcq",
              prompt: "To make a distant mountain look far away, an artist would usually draw it:",
              choices: [
                "Smaller, higher up and paler",
                "Bigger, lower and brighter",
                "In the foreground with lots of detail",
                "Exactly the same as near objects",
              ],
              answer: "Smaller, higher up and paler",
              hints: ["Far things look smaller and hazier.", "They sit higher in the picture.", "This is atmospheric perspective."],
              explanation: "Distant objects are drawn **smaller, higher up and paler** (atmospheric perspective), while near objects are bigger, lower and more detailed — this creates depth.",
              skill: "Creating depth",
              difficulty: 3,
              misconception: "Drawing far-away objects the same size and detail as near ones, flattening the picture.",
            },
          ],
        },
        {
          id: "analysing-artwork",
          title: "Analysing Artwork",
          minutes: 25,
          objectives: [
            "Name the formal elements of art",
            "Describe an artwork objectively before interpreting it",
            "Interpret mood and the artist's intention",
            "Use subject-specific art vocabulary",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Formal Elements",
              body:
                "When analysing art, we start with the **formal elements** — the visual building blocks: **line**, **shape**, **form**, **tone** (light and dark), **colour**, **texture** and **pattern**.\n\nNaming these gives you a vocabulary to describe *what you see* precisely. Instead of 'it's nice', you can say 'the artist uses **dark tone** and rough **texture** to create a heavy mood'. The formal elements are the toolkit of all art analysis.",
            },
            {
              kind: "concept",
              title: "Describe Before You Judge",
              body:
                "Good analysis follows an order. First **describe** objectively — what is actually there? (subject, colours, composition, elements). Then **interpret** — what mood or meaning does it create? Finally **evaluate** — how well does it work, and do you like it, with reasons?\n\nThe common mistake is jumping straight to 'I like it' or 'it's boring'. Describing first, using the formal elements, grounds your interpretation in evidence — exactly what examiners want.",
            },
            {
              kind: "example",
              title: "Interpreting Mood and Intention",
              body:
                "Once you've described an artwork, ask *why* the artist made those choices. **Dark, cool colours** and heavy shadow might create a sad or tense **mood**; bright warm colours and open space, a joyful one.\n\nConsider the **artist's intention** — what were they trying to say or make you feel? Link your interpretation back to the evidence: 'The jagged **lines** and clashing **colours** suggest anger, which may reflect the artist's protest against war.'",
            },
            {
              kind: "tip",
              title: "Use the Right Words",
              body:
                "Marks come from using **subject-specific vocabulary** accurately. Learn terms like **tone** (lightness/darkness), **hue** (a colour), **contrast** (difference between light and dark, or colours), **texture** (surface feel), **composition**, **foreground**, and **medium** (the material used, e.g. oil paint, charcoal).\n\nUsing these words correctly shows you can *think* like an artist, not just react like a viewer. A single precise term often earns more than a paragraph of vague description.",
            },
            {
              kind: "realworld",
              title: "Analysis Deepens Your Own Work",
              body:
                "Analysing other artists isn't just an exam task — it feeds your own creativity. When you notice *how* an artist created depth, mood or drama, you can borrow those techniques in your own pieces.\n\nIn IGCSE, GCSE and IB art, your sketchbook analysis of artists directly supports and justifies your practical work. The better you can read art, the better you can make it.",
            },
          ],
          vocabulary: [
            { term: "formal elements", definition: "The visual building blocks of art: line, shape, form, tone, colour, texture, pattern." },
            { term: "tone", definition: "How light or dark something is." },
            { term: "texture", definition: "The surface feel or look of something — rough, smooth, etc." },
            { term: "medium", definition: "The material an artwork is made with, e.g. oil paint, charcoal, clay." },
            { term: "interpret", definition: "To explain the mood, meaning or intention behind an artwork." },
          ],
          questions: [
            {
              id: "ar-g910-an-q1",
              type: "mcq",
              prompt: "Which of these is one of the formal elements of art?",
              choices: ["Tone", "Homework", "Lunch", "Weather"],
              answer: "Tone",
              hints: ["The formal elements are visual building blocks.", "It means lightness and darkness.", "Line, shape, form, ___."],
              explanation: "**Tone** (lightness and darkness) is a formal element, along with line, shape, form, colour, texture and pattern.",
              skill: "Formal elements",
              difficulty: 1,
              misconception: "Not knowing the named list of formal elements.",
            },
            {
              id: "ar-g910-an-q2",
              type: "mcq",
              prompt: "What should you do FIRST when analysing an artwork?",
              choices: [
                "Describe objectively what you can see",
                "Say straight away whether you like it",
                "Guess its price",
                "Ignore the formal elements",
              ],
              answer: "Describe objectively what you can see",
              hints: ["Analysis follows an order.", "Evidence comes before opinion.", "Describe, then interpret, then evaluate."],
              explanation: "First **describe** what you can objectively see (subject, colours, elements). Interpreting and judging come *after*, grounded in that description.",
              skill: "Analysis method",
              difficulty: 2,
              misconception: "Jumping straight to 'I like it / I don't' without describing the evidence.",
            },
            {
              id: "ar-g910-an-q3",
              type: "text",
              prompt: "What word means the material an artwork is made with (e.g. oil paint, charcoal, clay)? (one word)",
              answer: "medium",
              acceptable: ["medium", "the medium"],
              hints: ["It is the 'stuff' the art is made from.", "Oil paint and charcoal are examples.", "Its plural is 'media'."],
              explanation: "The **medium** is the material an artwork is made with — oil paint, watercolour, charcoal, clay, and so on.",
              skill: "Art vocabulary",
              difficulty: 2,
              misconception: "Confusing the medium (material) with the subject (what is shown).",
            },
            {
              id: "ar-g910-an-q4",
              type: "mcq",
              prompt: "Dark, cool colours and heavy shadow in a painting most likely create what kind of mood?",
              choices: ["Sad or tense", "Cheerful and bright", "Funny", "Hungry"],
              answer: "Sad or tense",
              hints: ["Think how those colours feel.", "Dark and cool, not warm and bright.", "Link the choices to a feeling."],
              explanation: "**Dark, cool colours and heavy shadow** tend to create a sad or tense mood. Interpreting mood means linking the artist's choices to a feeling.",
              skill: "Interpreting mood",
              difficulty: 2,
              misconception: "Not connecting colour and tone choices to the mood they create.",
            },
            {
              id: "ar-g910-an-q5",
              type: "mcq",
              prompt: "Why is using subject-specific vocabulary (tone, contrast, texture) important in art analysis?",
              choices: [
                "It shows you can think like an artist and earns marks",
                "It makes the essay longer only",
                "It is not important",
                "It replaces the need to look at the art",
              ],
              answer: "It shows you can think like an artist and earns marks",
              hints: ["Precise words show real understanding.", "Examiners reward correct terms.", "It is about quality, not length."],
              explanation: "Using **subject-specific vocabulary** accurately shows you can think like an artist and earns marks — a single precise term beats vague description.",
              skill: "Using art vocabulary",
              difficulty: 3,
              misconception: "Thinking long, vague description scores better than precise terminology.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    // UNIT (g11-12) — ART MOVEMENTS & PERSONAL STUDY · A LEVEL / IB DP · Grades 11–12
    // ------------------------------------------------------------------
    {
      id: "art-movements-personal-study",
      title: "Art Movements & Personal Study",
      description:
        "Senior art: trace the great art movements from the Renaissance to now, and learn how to build a critical, contextual personal study.",
      color: "#9333ea",
      band: "g11-12",
      boards: ["igcse", "ib", "icse"],
      lessons: [
        {
          id: "major-art-movements",
          title: "Major Art Movements",
          minutes: 28,
          objectives: [
            "Identify key features of major art movements",
            "Match movements to famous artists",
            "Place movements roughly in time",
            "Explain how movements reacted against each other",
          ],
          sections: [
            {
              kind: "concept",
              title: "The Renaissance",
              body:
                "The **Renaissance** (roughly **1400–1600**, beginning in Italy) was a 'rebirth' of interest in realism and classical ideas. Artists mastered **linear perspective**, accurate anatomy, and lifelike **light and shadow** (*chiaroscuro*).\n\nKey figures include **Leonardo da Vinci** (the *Mona Lisa*) and **Michelangelo** (the Sistine Chapel ceiling). The goal was to depict the world — and the human body — with new scientific accuracy and harmony.",
            },
            {
              kind: "concept",
              title: "Impressionism",
              body:
                "**Impressionism** (from the **1870s**, in France) broke away from careful realism. Artists painted **outdoors**, using loose, visible **brushstrokes** to capture the fleeting *impression* of **light** and atmosphere at a moment in time, rather than fine detail.\n\n**Claude Monet** (*Impression, Sunrise*, which gave the movement its name) is the classic example. Up close the paintings look like dabs of colour; step back and the scene shimmers into life.",
            },
            {
              kind: "example",
              title: "Cubism and Surrealism",
              body:
                "In the early 20th century, art fractured further. **Cubism** (from **1907**), led by **Pablo Picasso** and **Georges Braque**, broke objects into geometric facets and showed **several viewpoints at once** on a flat surface — abandoning single-point perspective entirely.\n\n**Surrealism** (**1920s**), influenced by Freud's ideas about the unconscious, painted **dreamlike, illogical** scenes. **Salvador Dalí**'s melting clocks are the famous image. Each movement pushed further from copying reality toward expressing ideas and the mind.",
            },
            {
              kind: "tip",
              title: "Movements React Against Each Other",
              body:
                "Art history is a chain of **reactions**. Impressionism reacted against the stiff realism of academic painting; Cubism reacted against Impressionism's focus on surface light; Abstract art dropped recognisable subjects altogether.\n\nWhen you study a movement, ask: *what came before, and what were these artists rejecting or responding to?* Understanding art as a conversation across time — each movement answering the last — is exactly the contextual thinking senior examiners reward.",
            },
            {
              kind: "realworld",
              title: "Why Movements Matter",
              body:
                "Knowing the movements gives you a map of art history and a bank of techniques and ideas to draw on in your own work. Referencing how Monet handled light, or how Picasso fragmented form, lets you justify your creative choices.\n\nModern and **contemporary art** — Pop Art, Abstract Expressionism, installation, digital and street art — all grew out of these earlier revolutions. Seeing the connections turns a gallery visit into a story you can follow.",
            },
          ],
          vocabulary: [
            { term: "Renaissance", definition: "c.1400–1600 movement reviving realism, perspective and classical ideals (Leonardo, Michelangelo)." },
            { term: "Impressionism", definition: "1870s movement capturing light and atmosphere with loose brushstrokes (Monet)." },
            { term: "Cubism", definition: "From 1907, breaking objects into facets and multiple viewpoints (Picasso, Braque)." },
            { term: "Surrealism", definition: "1920s movement of dreamlike, unconscious imagery (Dalí)." },
            { term: "chiaroscuro", definition: "The use of strong contrast between light and dark to model form." },
          ],
          questions: [
            {
              id: "ar-g1112-mv-q1",
              type: "mcq",
              prompt: "Which artist is famous for painting the Mona Lisa during the Renaissance?",
              choices: ["Leonardo da Vinci", "Claude Monet", "Salvador Dalí", "Pablo Picasso"],
              answer: "Leonardo da Vinci",
              hints: ["He was a Renaissance master and inventor.", "Not the Impressionist or Surrealist.", "His first name is Leonardo."],
              explanation: "**Leonardo da Vinci** painted the *Mona Lisa* during the Renaissance, an era of new realism, perspective and anatomy.",
              skill: "Movements and artists",
              difficulty: 1,
              misconception: "Attributing Renaissance works to later Impressionist or modern artists.",
            },
            {
              id: "ar-g1112-mv-q2",
              type: "mcq",
              prompt: "Which movement is known for loose brushstrokes capturing light and atmosphere, led by Monet?",
              choices: ["Impressionism", "Renaissance", "Cubism", "Surrealism"],
              answer: "Impressionism",
              hints: ["It began in 1870s France.", "Painters worked outdoors capturing a moment.", "Monet's 'Impression, Sunrise' named it."],
              explanation: "**Impressionism** captured fleeting light and atmosphere with loose, visible brushstrokes. Monet's *Impression, Sunrise* gave the movement its name.",
              skill: "Movements and artists",
              difficulty: 2,
              misconception: "Confusing Impressionism's loose light-studies with detailed Renaissance realism.",
            },
            {
              id: "ar-g1112-mv-q3",
              type: "mcq",
              prompt: "Which movement broke objects into geometric facets and showed several viewpoints at once?",
              choices: ["Cubism", "Impressionism", "Renaissance", "Realism"],
              answer: "Cubism",
              hints: ["Picasso and Braque led it from 1907.", "It abandoned single-point perspective.", "The name hints at geometric shapes."],
              explanation: "**Cubism** (Picasso and Braque, from 1907) fragmented objects into facets and showed multiple viewpoints at once on a flat surface.",
              skill: "Movements and artists",
              difficulty: 2,
              misconception: "Not linking multiple-viewpoint fragmentation specifically to Cubism.",
            },
            {
              id: "ar-g1112-mv-q4",
              type: "text",
              prompt: "Which movement, influenced by ideas about the unconscious, painted dreamlike scenes — think Dalí's melting clocks? (one word)",
              answer: "surrealism",
              acceptable: ["surrealism", "surrealist"],
              hints: ["It explored dreams and the unconscious.", "It began in the 1920s.", "Dalí is its most famous painter."],
              explanation: "**Surrealism** (1920s) painted dreamlike, illogical scenes drawn from the unconscious. Dalí's melting clocks are its iconic image.",
              skill: "Movements and artists",
              difficulty: 2,
              misconception: "Confusing Surrealism's dream imagery with Cubism's geometry.",
            },
            {
              id: "ar-g1112-mv-q5",
              type: "mcq",
              prompt: "A useful way to understand art history is to see each movement as:",
              choices: [
                "A reaction to what came before it",
                "Completely unconnected to other art",
                "Always exactly the same as the last",
                "Only about using new paint colours",
              ],
              answer: "A reaction to what came before it",
              hints: ["Movements respond to each other.", "Impressionism reacted against stiff realism.", "Ask: what were they rejecting?"],
              explanation: "Each movement is best understood as a **reaction to what came before** — a conversation across time. This contextual thinking is what senior examiners reward.",
              skill: "Contextual understanding",
              difficulty: 3,
              misconception: "Treating movements as isolated styles rather than responses to each other.",
            },
          ],
        },
        {
          id: "the-personal-study",
          title: "The Critical Personal Study",
          minutes: 28,
          objectives: [
            "Explain the purpose of a personal study",
            "Choose a focused enquiry question or theme",
            "Analyse artists in context, not just describe them",
            "Link research to your own practical work",
          ],
          sections: [
            {
              kind: "concept",
              title: "What a Personal Study Is",
              body:
                "At A Level and in the IB, the **personal study** (or personal investigation) is an extended piece of written and visual research that runs alongside your practical art. It shows you can **think critically** about art, not just make it.\n\nIt is built around a **focused enquiry** — a theme or question you explore through several artists, your own experiments, and analysis. The key word is *critical*: you must analyse and evaluate, forming your own informed view, rather than just retell facts.",
            },
            {
              kind: "concept",
              title: "Choosing a Focused Enquiry",
              body:
                "A strong study starts with a **focused, personal question or theme** — narrow enough to explore in depth. 'Colour' is far too broad; 'How do Rothko and Van Gogh use colour to express emotion?' is focused and arguable.\n\nA good enquiry lets you **compare** artists, take a **position**, and connect it to your **own work**. The tighter your focus, the deeper your analysis can go — depth beats breadth every time in a personal study.",
            },
            {
              kind: "example",
              title: "Analysis in Context",
              body:
                "Weak studies just **describe** ('this painting is blue and has a boat'). Strong studies analyse **in context** — considering *when*, *where* and *why* the work was made, the artist's influences, and the meaning behind the choices.\n\nAsk: what was happening historically? What was the artist responding to? What techniques did they use and to what effect? Then **evaluate** — how successful is it, and what do *you* think, with reasons? Contextual, evaluative analysis is what lifts a study into the top band.",
            },
            {
              kind: "tip",
              title: "Connect Research to Your Own Art",
              body:
                "The 'personal' in personal study is crucial: your research must **feed your own practical work**. Show how studying an artist's technique or theme led you to **experiment** and develop your own pieces.\n\nInclude your own **annotated experiments** responding to the artists, and explain what you took, adapted or rejected. Examiners want to see a genuine **dialogue** between your research and your making — not a history essay that ignores your own art.",
            },
            {
              kind: "realworld",
              title: "Thinking Like an Art Historian and Artist",
              body:
                "The personal study builds real academic skills — forming a research question, analysing sources, referencing, and arguing a position with evidence. These transfer straight to university and beyond, in any subject.\n\nIt also makes you a stronger artist: the habit of asking *why* behind every creative choice, and of situating your work in a wider conversation, is what mature artists do. You end up both a better maker and a sharper thinker.",
            },
          ],
          vocabulary: [
            { term: "personal study", definition: "An extended critical research project on a focused art theme, alongside your practical work." },
            { term: "enquiry / focus", definition: "The narrow question or theme a personal study explores in depth." },
            { term: "context", definition: "When, where and why an artwork was made, and the artist's influences." },
            { term: "critical analysis", definition: "Analysing and evaluating with reasons, forming your own informed view." },
            { term: "annotation", definition: "Notes explaining your thinking on your experiments and research." },
          ],
          questions: [
            {
              id: "ar-g1112-ps-q1",
              type: "mcq",
              prompt: "The main purpose of a personal study is to show that you can:",
              choices: [
                "Think critically about art, not just make it",
                "Copy a famous painting exactly",
                "Write as many pages as possible",
                "Avoid mentioning other artists",
              ],
              answer: "Think critically about art, not just make it",
              hints: ["It is written and visual research.", "The key word is 'critical'.", "It runs alongside your practical work."],
              explanation: "A **personal study** shows you can **think critically** about art — analysing and evaluating, not just making or describing.",
              skill: "Purpose of the study",
              difficulty: 1,
              misconception: "Treating the study as mere description or a page-count exercise.",
            },
            {
              id: "ar-g1112-ps-q2",
              type: "mcq",
              prompt: "Which is the strongest enquiry focus for a personal study?",
              choices: [
                "How do Rothko and Van Gogh use colour to express emotion?",
                "Colour",
                "Art",
                "Famous paintings",
              ],
              answer: "How do Rothko and Van Gogh use colour to express emotion?",
              hints: ["A good focus is narrow and arguable.", "It lets you compare and take a position.", "The others are far too broad."],
              explanation: "A **focused, arguable question** comparing specific artists is strongest — 'Colour' or 'Art' are far too broad to analyse in depth. Depth beats breadth.",
              skill: "Choosing a focus",
              difficulty: 2,
              misconception: "Choosing a huge, vague topic instead of a narrow, focused enquiry.",
            },
            {
              id: "ar-g1112-ps-q3",
              type: "mcq",
              prompt: "Analysing an artwork 'in context' means considering:",
              choices: [
                "When, where and why it was made, and the artist's influences",
                "Only the colours used",
                "Only whether you like it",
                "Only its size",
              ],
              answer: "When, where and why it was made, and the artist's influences",
              hints: ["Context is the bigger picture around the work.", "Think history, place and purpose.", "It goes beyond just describing what's there."],
              explanation: "Analysing **in context** means considering when, where and why the work was made and the artist's influences — not just describing its surface.",
              skill: "Contextual analysis",
              difficulty: 2,
              misconception: "Describing only the visual surface and ignoring historical and personal context.",
            },
            {
              id: "ar-g1112-ps-q4",
              type: "mcq",
              prompt: "What makes a study genuinely 'personal'?",
              choices: [
                "The research feeds your own practical experiments and work",
                "It is written by hand",
                "It only lists facts about artists",
                "It never mentions your own art",
              ],
              answer: "The research feeds your own practical experiments and work",
              hints: ["'Personal' links to YOUR making.", "Show a dialogue between research and art.", "Not a detached history essay."],
              explanation: "A study is **personal** when the research **feeds your own experiments and work** — examiners want a genuine dialogue between what you research and what you make.",
              skill: "Linking research to practice",
              difficulty: 3,
              misconception: "Writing a detached art-history essay that never connects to your own practical work.",
            },
            {
              id: "ar-g1112-ps-q5",
              type: "text",
              prompt: "Beyond describing, what must top-level analysis also do — judging success and giving your own view with reasons? (one word, starts with 'e')",
              answer: "evaluate",
              acceptable: ["evaluate", "evaluation", "evaluating"],
              hints: ["Describe, interpret, then ___.", "It means to judge with reasons.", "It forms your own informed view."],
              explanation: "Top-level analysis must **evaluate** — judge how successful the work is and give your own informed view, with reasons. Description alone is not enough.",
              skill: "Critical evaluation",
              difficulty: 3,
              misconception: "Stopping at description and interpretation without evaluating with reasons.",
            },
          ],
        },
      ],
    },
  ],
};
