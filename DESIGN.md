# Setu design system, v2

The single source of truth for how Setu looks. Tokens live in
`src/app/globals.css`, icons in `src/components/icons.tsx` (Lucide only), shared
components in `src/components/ui.tsx`. If a page needs something this file does
not cover, add it here first, then build it.

Setu (सेतु) means bridge. The palette is **River**: a deep teal structure
colour, one warm Marigold accent, and calm Stone paper. Light is the default; a
dark theme ("Night river") uses the same tokens. No emoji in UI chrome.

---

## 0. The idea in five points

1. **The river is structure.** The navigation rail and the one feature panel per
   page are solid River in both themes. The rest of the page is flat Stone.
2. **Every subject has a real picture.** A credited Wikimedia Commons photo sits
   beside each subject. Progress is a plain bar plus "Lesson n of m".
3. **One display face for two scripts.** Anek (Ek Type, Mumbai) for headings, so
   English and Hindi headings match.
4. **Lists, not card grids.** Collections are rows separated by dividers.
5. **Every device gets every section.** Phones get a bottom bar with a "More"
   sheet; iPad portrait a compact rail; iPad landscape and laptops the full rail.

---

## 1. Research: what the best learning products do

| Product | Shell and density | Colour | Type | Premium or childish, and why | Setu takes / avoids |
|---|---|---|---|---|---|
| **Duolingo** | Bottom tabs on mobile, left rail on web. Home is one vertical path of nodes, nothing else competes | Feather green plus many bright secondaries; colour on almost every surface | Feather Bold (custom, rounded, heavy) for display, a rounded sans for body | Childish but deliberate: chunky 3D buttons, mascot everywhere. It works because the **path** gives one clear next step | **Take:** one path, one obvious next step. **Avoid:** chunky buttons, colour on every surface, mascot energy (Grade 11 students leave) |
| **Khan Academy** (2025 rebuild) | Top bar plus course sidebar. Unit lists with mastery squares per skill | Mostly neutral, a calm blue for action, mastery colours reserved for progress. They retuned colours that failed 4.5:1 | One humanist sans, few styles | Trustworthy rather than premium. Mastery squares carry real information | **Take:** progress drawn as small shapes per skill, colour only for mastery, contrast discipline |
| **Brilliant** | Very sparse. A course is a vertical path of lesson tiles; the lesson is a full-screen focus mode with a thin top progress bar and one button at the bottom | Neutral canvas. Colour lives inside the interactive diagrams | Custom humanist sans | Premium: the exercises carry the identity, chrome disappears during a lesson | **Take:** focus-mode lesson chrome, one bottom action, colour inside diagrams not around them |
| **Linear** (2024 redesign) | The "inverted L": sidebar plus top bar are the global chrome, the main view stays clean. Muted inactive nav text, small icons, dense rows | Near-neutral, one accent | 13-14px UI type, tight headings | Premium through restraint, alignment and density | **Take:** inverted-L shell, compact rows, muted inactive nav. **Avoid:** its near-black aesthetic (too adult and cold for a 9-year-old) |
| **Notion** | Quiet sidebar, page is a document | Almost no colour | Default sans, generous reading measure | Calm, but anonymous | **Take:** reading measure and calm. **Avoid:** anonymity; Setu needs a face |
| **Physics Wallah / BYJU'S** | Dense home: batch carousels, promo banners, teacher photos, many coloured tiles | Many brand colours at once; BYJU'S magenta-purple gradients | Bold geometric sans, many sizes | Busy and sales-led. Feels like a coaching-centre noticeboard. The parts students praise are the **analytics** (time per question, topic accuracy) | **Take:** clear, honest progress numbers that Indian students and parents already understand. **Avoid:** carousels, banner stacks, gradients, urgency |

Platform guidance on adaptive navigation (checked 2026-11-14): Android's
adaptive-navigation docs pair compact widths (phones) with a bottom bar and
medium widths (600-839dp, a tablet in portrait) with a navigation rail; Material
3 Expressive now recommends the rail from medium width upwards. Apple's iPadOS
18+ guidance starts from a tab bar that can turn into a sidebar. Both keep a
bottom or tab bar to a handful of destinations and put the rest one tap away,
never out of reach. Setu follows the same split: bottom bar plus "More" on
phones, compact rail on iPad portrait, full rail from 1024px.

The pattern: the premium products keep chrome quiet and let one structural idea
(Duolingo's path, Khan's mastery squares, Brilliant's diagrams) carry the
identity. Setu's structural idea is the river: one strong colour that carries the structure.

---

## 2. Palette: six named tokens

Every text pairing below is designed for **4.5:1 or better**. Tailwind colour
names stay re-pointed at CSS variables in `@theme`, so `text-white` still means
"strongest foreground". (Ratios are computed from the hex values; re-check with a
contrast tool after any change.)

| Name | Token | Light | Dark | Role |
|---|---|---|---|---|
| **River** | `--c-sky` | `#0f2e2b` | `#10302c` (plus a hairline border) | The nav rail, the one feature panel per page, the brand tile |
| **Marigold** | `--c-star` | `#f2a93b` | `#f2a93b` | The one warm accent: "your next lesson" and the active nav dot. **Only ever on River**. Never a button, never text on Stone |
| **Setu Teal** | `--c-royal-500` | `#0f766e` (white on it about 5.5) | `#0f7a70` | The action colour: primary button, links, focus ring, selected state, progress bars |
| **Stone** | `--c-bg` | `#f7f6f2` | `#0d1716` | The page. Flat: no gradient wash, no noise, no blur |
| **Card** | `--c-surface` | `#ffffff` | `#122019` | Cards, inputs, secondary buttons, dialogs |
| **Ink** | `--c-fg` | `#1b1a16` | `#f1f5f3` | Headings and the strongest text |

### Text on River (the rail and feature panels, both themes)

| Token | Value | Use |
|---|---|---|
| `--c-sky-fg` | `#ffffff` | Active nav label, panel title |
| `--c-sky-text` | `#c9dfda` | Nav labels, panel body |
| `--c-sky-muted` | `#9fc0b9` | Group labels, meta |
| `--c-sky-link` | `#8eead4` | Links on River |
| `--c-sky-line` | `#7fa59e` | Lines and outlines (graphics, 3:1 needed) |

The dark-theme rail is `#08100f`, a step deeper than the dark page.

### Neutral ramp on Stone

`--c-text` body `#3b3934` / `#c4d1cd`, `--c-muted` `#56534b` / `#a2b2ad`,
`--c-muted-2` `#64615a` / `#91a29d`, `--c-muted-3` (quietest text, placeholders)
`#6c6961` / `#879893`. `--c-faint*` are for rules and tracks only, never text.
Borders: `--hairline` (Ink 10%) and `--hairline-strong` (17%).

### Meaning colours (never decorative)

| Meaning | Text shade light / dark | Fill shade light / dark | Use only for |
|---|---|---|---|
| Success `mint` (leaf green) | `#3a6b12` / `#b5e48c` | `#427a14` / `#95d05c` | Correct, mastered, saved |
| Caution `gold` | `#8a5300` / `#fcd34d` | `#965c00` / `#fbbf24` | Hints, "Developing", not reached for a while |
| Error `coral` | `#b4232b` / `#fca5a5` | `#c62f36` / `#f87171` | Wrong answer, failed action, destructive |
| Info `electric` | `#1f5fd1` / `#7aaefc` | `#2f6fe4` / `#4f8ef7` | Neutral notices, "Simulated" and "AI draft" labels |

Use the 300 shade for text, the 400/500 shade for fills, `/10` tints and `/30`
borders. Subject accents stay on subject icons only.

### Off-palette

No raw Tailwind palettes (`amber-*`, `teal-*`, `red-*` ...), no hex in
components, no gradients on cards, buttons, panels or text. Lesson diagrams keep
their own colours.

---

## 3. Type

| Role | Face | Why |
|---|---|---|
| **Display and headings** (`--font-display`) | **Anek Latin + Anek Devanagari** (Ek Type, Google Fonts, variable weight and width). Load with `axes: ["wdth"]`; use width **87.5** (semi-condensed), weight 600 | Built as one family across Indian scripts, so a Hindi heading has the same height, weight and colour as its English twin. The semi-condensed width gives compact, confident headings without shouting. It is Indian-made, which suits a product for Indian students |
| **UI and reading** (`--font-sans`) | Inter (Latin) + Noto Sans Devanagari (Hindi) | Proven small-size legibility, tabular figures for stats, full Devanagari coverage for lesson text |
| **Numbers** | Inter with `.tabular` | Scores, counts, XP, timers line up |

Anek is for headings, page titles, the home page title and big stat numbers only.
Never for body, buttons, inputs or lesson reading text.

### Scale (compact; root stays 16px, `body` 14px)

| Class | Size / line | Face, weight | Use |
|---|---|---|---|
| `.t-display` | 36-44px fluid / 1.05 | Anek 600, wdth 87.5, tracking -0.01em | Home page title only |
| `.t-h1` | 26-30px fluid / 1.15 | Anek 600, wdth 87.5 | Page title, one per page |
| `.t-h2` | 19px / 1.25 | Anek 600, wdth 87.5 | Section title |
| `.t-h3` | 15px / 1.35 | Inter 600 | Card and row titles |
| `.t-body` | 14px / 1.55 | Inter 400 | UI text |
| `.t-meta` | 12.5px / 1.45 | Inter 400, `--c-muted-2` | Secondary lines, captions |
| `.t-label` | 12.5px / 1.3 | Inter 500, `--c-muted` | Form labels, nav group labels. Sentence case |
| `.t-read` | 17px / 1.65 (16px under 640px) | Inter 400 | Lesson reading text. Never below 16px |
| `.t-stat` | 28px / 1 | Anek 600, tabular | The few big numbers (streak days, mastery %) |

Rules: weights 400/500/600 only (700 nowhere). Negative tracking on Latin
headings only; `html[lang="hi"]` gets none and +0.1 line-height. Form fields are
16px on touch screens. No eyebrow above a page title: context (board, grade)
goes in a `.t-meta` line below it.

---

## 4. Layout

### Widths and grid

| Thing | Value |
|---|---|
| Phone (under 768px, below `md`) | River top bar 56px + Card bottom bar 64px with "More" |
| iPad portrait (768-1023px, `md` to `lg`) | Compact River rail 80px, slim Stone top bar with the search field |
| iPad landscape and laptop (1024px up, `lg`) | Full River rail 232px |
| Wide (1280px up, `xl`) | Same rail; dashboard gains its 320px "Today" column |
| Content column | max 1120px, 32px side padding (`lg`), 24px (`md`), 16px (phone) |
| Reading column (lessons) | max 680px, centred |
| Forms and dialogs | max 480px |
| Spacing | 4px grid: 4, 8, 12, 16, 20, 24, 32, 48. Between sections 40px |

### Alignment rules

1. **One left edge.** Page title, section titles, list rows and the feature
   panel's outer edge all start on the same vertical line. Nothing is centred in
   the app except empty states and the lesson-complete moment.
2. **Icons sit on the first text line**, not centred on a multi-line block.
3. **Numbers align right** and use `.tabular`. A column of numbers shares one
   right edge.
4. **Row anatomy is fixed:** 40px leading slot (icon tile or subject photo),
   12px gap, text block (title `.t-h3`, meta `.t-meta`), flexible space, trailing
   slot (value, chip or action). Every list in the app uses this.
5. **Section title rows:** title left, one optional `.btn-text` action right, on
   the same baseline.
6. **At 360px,** trailing slots drop under the text block, aligned to the text's
   left edge, never to the icon's.

### App shell (desktop, the inverted L)

```
+--------------+---------------------------------------------------------+
| NIGHT RAIL   |  Stone                                                  |
|              |  [ Search Ctrl K .................. ]   (bell) (avatar)  |  <- slim top bar, 56px, no fill
|  * Setu     |---------------------------------------------------------|
|              |                                                         |
|  Dashboard   |  Page title (Anek)                                      |
|              |  Meta line: General practice, Class 4                             |
|  Learn       |                                                         |
|  o My journey|  ...page content, one left edge...                      |
|  * Subjects  |                                                         |
|  o Library   |                                                         |
|              |                                                         |
|  Practise    |                                                         |
|  o Mistakes  |                                                         |
|  ...         |                                                         |
|              |                                                         |
|  ----------  |                                                         |
|  Level 4     |                                                         |
|  [====-- ]   |                                                         |
|  6-day streak|                                                         |
+--------------+---------------------------------------------------------+
  * = active item: white label, 8% white fill, 6px Marigold dot on the left
  o = inactive: sky-text label, sky-muted icon
```

### Devices: one product, three shells

The rule: anything reachable on a laptop is reachable on
a phone and an iPad. The navigation list in `shell.tsx` is the single source:
the rail, the compact rail and the More sheet all render from the same groups
(after the capability filter), so a new section can never be added to one and
forgotten in another.

| Width | Shell | Where every section lives |
|---|---|---|
| 360-767 (phone) | River top bar + bottom bar | 4 tabs + "More" sheet listing every section |
| 768-1023 (iPad portrait) | Compact River rail + Stone top bar | 5 rail items + "More" drawer listing every section |
| 1024+ (iPad landscape, laptop) | Full River rail + Stone top bar | All sections in the rail |

Test every touched page at 375, 768, 1024 and 1280 (and the 360 floor), light
and dark.

### App shell (phone, 360-767px)

```
+----------------------------------+
| NIGHT  * Setu  (srch)(mail)(bell)(avtr) 56px top bar, River, sticky
+----------------------------------+
| Stone                            |
|  Page title                      |
|  ...                             |
|                         (tutor)  |  tutor button: 56px, 16px above the bar
+----------------------------------+
| (home) (subj) (lib)   (rev) (more)| 64px bottom bar, Card fill, top hairline,
|  Home Subjects Library Revision More| edge to edge, labels always shown and
+----------------------------------+  never truncated; active = Teal icon+label
```

Tab labels are one short word each so they fit at 360px in English and Hindi
(no truncated labels). Mistakes moves into the sheet; "More" is active whenever the
current page is not one of the four tabs, so the student always sees where they
are.

### The More sheet (phone) and drawer (iPad portrait)

```
+----------------------------------+
|              ----                |  grab handle (decorative) + (x) close, 44px
|  Everything in Setu        (x)  |  Anek h2
|                                  |
|  NIGHT strip: Level 4 [====-- ]  |  the rail footer (level, XP, streak) moves
|  340 XP, 4-day streak            |  here, so phones keep it too
|                                  |
|  Learn                           |  same group labels as the rail
|  (compass) My journey            |  48px rows, row anatomy, active row marked
|  (layers)  Subjects              |  with the Marigold dot and Teal label
|  (book)    Library               |
|  Progress                        |
|  (refresh)  Revision             |
|  (notebook) Mistakes             |
|  You: Settings                   |
+----------------------------------+
```

Phone: bottom sheet, full width, 12px top radius, max 85% of the screen high,
scrolls inside. iPad portrait: a 320px drawer that slides from the compact rail,
full height. Both: River 60% scrim, Escape and scrim tap close it, focus moves in
and returns to the More button, the sheet closes on navigation. Every role gets
it (parent and teacher lists render the same way), so the
bottom bar never silently drops a section.

### App shell (iPad portrait, 768-1023px)

```
+----------+------------------------------------------------------+
|  NIGHT   | Stone [ Search .......... ]   (mail)(bell)(avatar)   |  56px top bar, bottom hairline
|    *     |------------------------------------------------------|
|          |                                                      |
|  (home)  |  Page title                                          |
|   Home   |  Meta line                                           |
|  (subj)  |                                                      |
| Subjects |  ...page content, 24px side padding...               |
|  (lib)   |                                                      |
| Library  |                                                      |
|  (lib)   |                                                      |
|  Library |                                                      |
|  (rev)   |                                                      |
| Revision |                                                      |
|  (more)  |                                                      |
|   More   |                                                      |
|          |                                                      |
|  Lv 4    |  level + streak only here (full detail in the drawer) |
|  4 days  |                                                      |
+----------+------------------------------------------------------+
  80px rail, icon (20px) over a 12px label, 56px rows, active = white label,
  8% white fill and the Marigold dot above the icon
```

### App shell (iPad landscape 1024px and laptop)

The full rail (wireframe above). At exactly 1024px the content column is 792px,
so pages use their single-column layout; two-column layouts (the dashboard's
"Today" column) start at 1280px.

### Student dashboard

```
Good evening, Riya                                           (Anek h1)
General practice, Class 4. 2 reviews due today.                        (meta)

+-- NIGHT feature panel ------------------------------------------------+
|  Up next                                                    (sky-muted)|
|                                                                        |
|   .  *---*---*---( * )   .       Ratio and proportion                 |
|   subject photo of the            Lesson 4 of 5, Mathematics           |
|   current unit (160x72)          [ Continue lesson ]  (Teal primary) |
+------------------------------------------------------------------------+

Your subjects                                               See all
------------------------------------------------------------------------
[sky tile] Mathematics      Unit 3: Ratio              [=====   ] 62%
           Amazing in 4 skills, developing in 2
------------------------------------------------------------------------
[sky tile] Science          Unit 2: Cells              [==      ] 20%
------------------------------------------------------------------------

Today                                         (desktop: right column 320px,
------------------------------                 mobile: below subjects)
(refresh) 2 reviews due          Review
(clipboard) Homework: Fractions  Due Fri
(flame) 6-day streak
```

The subject tiles are small (56x40) River tiles showing that subject's current
unit progress bar. No card grid, no stat-card row.

**Notices on the dashboard.** At most one dismissible notice card sits under
the Up next panel (for example the parent-consent note). If more
than one applies, show the most recent; the rest wait for the next visit. The
beta note is a `.t-meta` line under the greeting, not a card. Stacking two or
three notice cards pushes the subjects below the fold on a phone and was the
loudest thing on the screen.

| Width | Dashboard layout |
|---|---|
| 360-767 | One column: greeting, Up next (subject photo above the title, full width, 72px tall), one notice, subjects, Today |
| 768-1023 | One column; Up next keeps the side-by-side layout (subject photo left, text and button right) |
| 1024-1279 | One column at 792px content width; Today follows subjects |
| 1280+ | Subjects left, Today in a 320px right column |

### Subject page

```
(subject icon) Mathematics                                     (Anek h1)
General practice, Class 4. 5 units, 25 lessons.                          (meta)

[ Continue: Water, lesson 3 ]                     (primary)

Units
------------------------------------------------------------------------
| [ NIGHT tile 120x64   ]  Unit 1  Number sense            5 of 5 done  |
| [ *--*--*--*--*       ]  Mastery: Amazing                             |
------------------------------------------------------------------------
| [ NIGHT tile          ]  Unit 3  Ratio and proportion    3 of 5 done  |  <- current
| [ *--*--*--( * )  o   ]  (expanded below)                       (^)   |
|    1  Ratios in daily life            (check) Done                    |
|    2  Simplifying ratios              (check) Done                    |
|    3  Equivalent ratios               (check) Done                    |
|    4  Ratio problems                  [ Start ]                       |
|    5  Proportion                      Not started                     |
------------------------------------------------------------------------
| [ NIGHT tile          ]  Unit 4  Algebra basics          Not started  |
| [ o  o  o  o  o       ]                                         (v)   |
------------------------------------------------------------------------
```

At 360px the tile moves above the unit title and stretches to full width at
64px tall. From 768px the tile sits left of the title as drawn. The two header
buttons stack full width under 480px (primary first) and sit side by side above.
Lesson rows inside an expanded unit are 48px tall with the whole row as the tap
target; the "Start" button is the visible label, not a separate small target.

### Lesson page chrome (focus mode)

The rail and bottom bar are hidden; the lesson owns the screen.

```
+------------------------------------------------------------------------+
| (x)  Ratio problems                    (read aloud) (vocab)  4 of 9    |  56px, Card, bottom hairline
| [====|====|====|====|    |    |    |    |    ]                         |  segmented progress, Teal
+------------------------------------------------------------------------+
|                                                                        |
|              +-------------- 680px reading column ------------+        |
|              | You'll be able to: ...                (more)   |        |
|              |                                                |        |
|              |  Card (level 1): lesson step                   |        |
|              |  17px reading text, figures, real media        |        |
|              |  with credit line                              |        |
|              +------------------------------------------------+        |
|                                                                        |
+------------------------------------------------------------------------+
|  [ Back ]            [ Continue                                ]       |  sticky bottom bar, Card,
+------------------------------------------------------------------------+  top hairline; 56px buttons
```

The same chrome on every device: the rail, compact rail and bottom bar all hide.
On a phone the top bar keeps (x), the step count and one overflow button that
holds read aloud and vocabulary (two 44px icons plus a title do not fit at
360px); from 768px both tools show inline. The bottom bar respects
`env(safe-area-inset-bottom)`, and the tutor button sits above it, never over
the Continue button. On iPad landscape the reading column stays 680px centred;
it does not stretch.

(x) returns to the subject page with an `aria-label`. On completion, the
lesson-complete card shows the unit's progress bar on a River panel and plays
the one motion moment (Section 9).

---

## 5. Surfaces and cards, by hierarchy

| Level | Look | Use | Never |
|---|---|---|---|
| 0. Row | No fill; a `--hairline` divider between rows | Every collection: subjects, units, lessons, homework, reviews, settings | A card per row |
| 1. Card | Card fill, 1px `--hairline-strong` border, 12px radius, **no shadow** | Real objects: a lesson step, a question, a word card, a form | Card inside a card; hover lift |
| 2. River panel | River fill, 12px radius, no border in light mode, hairline in dark | The single most important thing on a page (Up next; lesson complete). **One per page, at most** | Two River panels on one screen; River panels for decoration |
| 3. Float | Card fill, `--shadow-float`, 12px radius | Dialogs, popovers, menus, toasts | Anything that sits in the page |
| Well | `--c-sunken` fill, no border | A nested area inside a card (vocabulary list, worked example) | |

Removed in v2: `.glass*` blur, translucent fills, `--shadow-card`, the
background gradient wash, the left accent stripe on the up-next card. The
`GlassCard` component keeps its API (`tone="default" | "raised" | "sunken" |
"flat"`); `raised` now renders the River panel.

### Radii

12px cards, panels, dialogs. 10px buttons, inputs, rows that highlight. 6px
chips. Full rounding for avatars, dots and progress tracks only.

---

## 6. Components

### Buttons

| Kind | Look | Use |
|---|---|---|
| Primary `.btn-primary` | Solid Teal, white text, 10px radius, 44px tall (40px with a fine pointer), 500 weight | The one main action per view. On River it stays Teal (5.2:1 white text in dark tones) |
| Secondary `.btn-secondary` / `.btn-ghost` | Card fill, 1px `--hairline-strong` border, Ink text | Every other action |
| Text `.btn-text` | No fill, Teal text, 44px hit area | "See all", "Skip", "Review" |
| Danger `.btn-danger` | Solid coral-400, white text | Delete, reset, leave. Always confirmed |
| On-sky secondary | Transparent, 1px `--c-sky-line` border, sky-fg text | Secondary actions inside a River panel |

No arrow icons on buttons except the single "Continue" in the lesson bottom bar.
No pills, no 3D bottom edge, no shine. Pressed: one step darker
(`--c-royal-600`). Disabled: inert surface, `--c-muted-3` text, never a faded
teal.

### Inputs

Card fill, 1px `--hairline-strong` border, 10px radius, 44px tall, 14px text
(16px on touch). Label above in `.t-label`, help text below in `.t-meta`, error
below in coral-300 with an icon. Focus: 2px Teal outline, 2px offset, on every
interactive element.

### Chips

12px Inter 500, 6px radius, 1px hairline, 4px 8px padding, optional 14px icon.
Status chips use a meaning tint (`bg-mint-400/10 text-mint-300`). At most two
chips per row. Class chips ("Class 4") are plain meta text unless they are a
filter.

### Banners

One strip at a time at the top of the page; if two exist (a notice, a
access notice) they share one strip separated by a divider, not stacked boxes.
Look: a meaning tint (`/10` fill) or Card fill, bottom hairline, Lucide icon
left, `.btn-text` action, close button with `aria-label` and 44px target.
In-page notices use the same anatomy inside the content column.

### Dialogs

Float level, max 480px, 24px padding, scrim River at 60%. Title `.t-h2`, body
`.t-body`, actions bottom right: secondary then primary (danger replaces
primary). Mobile: bottom sheet, full width, 12px top radius. Escape closes;
focus moves in and returns on close.

### Progress

`Bar`: 6px track `--c-faint-2`, Teal fill, square ends on the fill. `ProgressRing`
stays for single stats. Mastery words (Amazing / Developing / Needs work) always
appear as text next to any mastery colour, never colour alone.

### Navigation items

Rail: 36px rows (44px on touch), 16px icon, 13px label. Group labels in
`.t-label` sky-muted, sentence case. Count badges: 6px radius, sky-text on 12%
white. Active: white label, 8% white fill, 6px Marigold dot at the left edge.

Compact rail (iPad portrait): 80px wide, 56px items, 20px icon over a 12px
label (one line, never truncated), 10px radius active fill, Marigold dot above the
icon. Count badges become an 8px dot on the icon with the count in the
`aria-label`.

Bottom bar (phones): 5 equal slots, 20px icon over a 12px label, whole slot is
the target (at least 64x56). Active: Teal icon and label plus a 2px Teal
bar on the slot's top edge, so it reads without colour too. "More" uses the
menu icon, never an ellipsis character.

### Tutor button (FloatingTutor)

56px solid Teal circle, white sparkle icon, `--shadow-float`, no gradient or
glow. Bottom right, 16px from the edge, 16px above whichever bottom bar is
showing (app bar or lesson bar), plus the safe-area inset. Its panel opens as a
full-screen sheet on phones and a 400px side panel from 768px.

### Touch and pointer

No action is hover-only: anything revealed on hover (row actions, tooltips that
carry information) is also visible or one tap away on touch. Keyboard hints
like "Ctrl K" hide on coarse pointers, but the thing they open (search) stays
as a button. Wide content (tables, timetables, mark schemes) scrolls sideways
inside its own well with a visible edge fade; the page itself never scrolls
sideways at 360px.

---

## 7. Icons

Lucide only, from `@/components/icons` (never `lucide-react` directly). Stroke
1.75. 16px in rows and nav, 18px default, 20px in the mobile bars. Inherit
`currentColor`; `aria-hidden`; paired with visible text or an `aria-label`.
`SubjectIcon` mapping unchanged. Drawings (the app icon, charts,
lesson diagrams) are not icons.

---

## 8. Motion

| Rule | Detail |
|---|---|
| One orchestrated moment | The progress bar fill on lesson complete (Section 9). Nothing else in the app animates on its own |
| Feedback | The correct-answer state changes colour and shows a check; no glow, no bounce |
| Transitions | 120-180ms colour and opacity only, on hover, press and open/close |
| Removed | Staggered fade-up of dashboard sections, `ON_SCROLL` reveals in the app, background drift, shine and pulse. Nothing twinkles |
| Reduced motion | `prefers-reduced-motion: reduce` shows every end state instantly; framer-motion code checks `useReducedMotion` |

---

## 9. The one memorable element: real subject pictures

- Each subject has one real photo: `src/lib/subject-images.ts`, files in
  `public/subject-media/<id>.jpg` (240x170, cropped), credits on `/credits`.
  New photos only via `npm run fetch:commons` (CC0 / public domain / CC BY /
  CC BY-SA), never drawn, never AI-generated.
- Progress is shown as a bar and "Lesson n of m", never as stars.
- Rewards: XP and level are only ever earned by learning.

## 10. Copy and labels

| Rule | Do | Don't |
|---|---|---|
| Sentence case | "Start lesson" | "Start Lesson", "START LESSON" |
| Plain and active | "Check my answer" | "Submit response" |
| Kind | "Pick up where you left off" | "Don't lose your streak!" |
| For children | Short words, one idea per sentence | Jargon, exclamation chains |
| Never name another child | "A classmate finished this" | "<name> beat you" |
| Never label a child | "It might help to try read-aloud" | "This child may have dyslexia" |
| Say what is simulated | "Simulated: no SMS was sent" | Implying a real message went out |
| AI output is a draft | "AI draft, not yet checked" | Showing AI text to a child unchecked |
| Digits in UI | "3 lessons" | "three lessons" |

No emoji in UI chrome (headings, buttons, nav, chips, toasts, empty states).
Every new string has a Hindi version in `src/lib/i18n.tsx`.

---

## 11. Accessibility floor

44px targets on touch. Visible 2px Teal focus ring everywhere (white ring on
River). 4.5:1 text and 3:1 graphics in light and dark (checked against Stone,
Card and River). States never by colour alone. Reduced motion respected. Every
screen checked at 360px in both themes. Hindi checked on every heading change.

Device parity check, for every page touched: at 375, 768, 1024 and 1280 (and
360), list what is reachable and compare with 1280. If anything on the laptop is
missing on a phone or iPad, the page is not done. Nothing is hidden behind
`md:` or `lg:` without its phone or tablet alternative named in the same
change.

---

## 12. Principles

1. **The sky is structure, not decoration.** River appears in the rail, one panel
   and the brand tile. If you want River somewhere else, you are
   decorating.
2. **One bright star.** Marigold marks the next step and nothing else. Teal is
   for acting; gold is for "here".
3. **Rows before cards.** If it is a list, it is rows.
4. **The lesson is the hero.** During a lesson, chrome steps back.
5. **Compact, not cramped.** 14px UI, 17px reading, Anek headings that are tight
   but never small.
6. **One Hindi, one English.** Every heading must look as good in Devanagari.
7. **Same sky on every screen.** A phone, an iPad and a laptop show the same
   River strip, the same subject photos and every section. Smaller screens
   rearrange; they never remove.

---
