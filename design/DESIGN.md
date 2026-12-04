# Design choices

How the Hauser Group website looks and why. Read this before changing styles or
adding a section. The code that carries these choices lives in
`src/styles/site.css` (tokens and components), `src/data/site.ts` (content),
and `src/components/` (logo and receptor drawing).

## The idea

Four primary colors, paper and building bricks, applied to receptor
pharmacology.

- **Four primaries** like a box of construction paper or building bricks. Each
  one also names one of the four scales of the group's work, so color always
  means something.
- **Paper**: shapes are cut out and lie on the page with a short, hard shadow.
  Nothing is glossy, blurred or floating.
- **Bricks**: halftone dot fields read as studs. Amino-acid residues are drawn
  as bricks, and a variant is a brick swapped out of the row.
- **Receptor**: the seven transmembrane helices of a GPCR are the hero image and
  the logo (seven tilted bars).

The calm, white, one-color-at-a-time treatment was inspired by
[Fuzzco](https://fuzzco.com/) and the
[TypeSafe launch site](https://www.framer.com/stories/typesafe/): big Title
Case type, lots of white space, halftone fields and small retro software
windows.

## Whimsy, in small doses

Calm is the base, but a page with only straight, pale boxes feels like a
template. A few hand-placed paper moments keep it playful. Use only these, and
only where listed:

- **Post-it** (`.sticker`): the soft Copenhagen butter/ochre (`#F3DE9B`) `34%`
  note with crisp `#1D1D1D` Fraunces numerals taped to the corner of the
  receptor animation.
- **The statement sheet**: a flat white sheet laid across the bottom of the hero
  with the group leader's quote in italic EB Garamond.
- **Tilted backing paper**: each portrait is pasted on a tilted outlined sheet
  in an airy sunlit tint (`#AFCDE3`, `#EDCFD4`, `#F3DE9B`, `#B7D7DE`); it
  straightens on hover.
- **The lifted brick**: the swapped `R3.50C` residue brick tucked beside the
  research heading.
- **Matching cut edges** (`.cut-bottom`, `.cut-top`): the June-sky hero's
  bottom edge and the warm ochre "Work With Us" sheet's top edge are cut with
  the same uneven line, so the page opens cool and closes warm.

Headings stay plain `#1D1D1D` ink: no colored highlights behind words, and no
corporate navy (`#103F65`) or multi-color gradients.

Tilts stay between 1° and 7°. Nothing animates except the receptor (which stays
calmly on its active scene until clicked) and the button press.

**One material.** Everything is flat cut paper: solid sunlit color or white,
square corners, short hard offset shadows (in ink or Risograph spot colors). No
glossy effects or gradients.

## How the homepage tells the story

- **Tell it on the page.** The homepage carries the whole story (what we study,
  what we have published, what we build, who we are, how to join), so readers
  don't need to click through. The header nav covers the subpages.
- **Few captions.** Don't label things that explain themselves. No eyebrows over
  headings, no notes under drawings. A short neutral tag (`.facts`) is fine when
  it carries information.
- **Order**: hero → statement → research → latest papers → software → people →
  work with us.
- **Short header & official KU marks.** Left: the 7-helix rosette + `Hauser
Group`. Right: four links (`Research`, `Publications`, `People`, `Join us`)
  and an official **KU Red (`#901A1E`)** brick button carrying KU's untouched
  **Negative White Mini-logo** (`public/ku-minilogo-en-white.svg`) + `↗`. The
  footer carries KU's untouched **official digital vector seal**
  (`public/ku-digi-logo-en.svg`). Never recolor or tilt KU's official logos.

## Color — KU on a sunny day

Built from the
[University of Copenhagen's Copenhagen-inspired hues](https://www.ku.dk/designguide/en/colours)
(red brick, lakes & sky, weathered copper roofs, green parks) lifted from
November overcast into crisp June daylight, plus Indre By's warm yellow plaster
and sunlit cream paper — keeping official **KU Red (`#901A1E`)** untouched on
the UCPH header button and footer seal:

| Role               | Token(s)                        | Hex                               | Use                                                                 |
| ------------------ | ------------------------------- | --------------------------------- | ------------------------------------------------------------------- |
| KU institutional   | `--ku-red`                      | `#901A1E`                         | Header UCPH button (with Negative White Mini-logo) and footer seal  |
| Sunlit lake blue   | `--sun-blue` / `-p` / `-t`      | `#2570AC` / `#AFCDE3` / `#E4EFF8` | Hero halftone sky, CurveBook, default brick buttons                 |
| Sunlit ochre       | `--sun-yellow` / `-p` / `-dot`  | `#F3DE9B` / `#F6E8BC` / `#B88B1E` | Taped `34%` post-it, _Work With Us_ sheet, scikit-opls, paper hover |
| Danish brick/blush | `--ku-red-300` / `--ku-red-200` | `#C73028` / `#EDCFD4`             | Swapped `R3.50C` brick, molecular pharmacology card, ligand spark   |
| Copper patina      | `--sun-teal` / `-p`             | `#1E8794` / `#B7D7DE`             | Peptide–receptor card, tilted portrait backing sheets               |
| Botanical green    | `--sun-green`                   | `#2D8259`                         | G-protein particle cluster & receptor accents                       |
| Ink / warm paper   | `--ink` / `--bg`                | `#1D1D1D` / `#FCF9F2`             | All headings, `1.5px` borders, sunlit page ground                   |

Rules:

- **Skip `-400` corporate dark shades** (`#103F65`, `#244C3A`, `#0E5969`,
  `#A5000C`) in UI chrome, and keep surfaces flat single-hue paper (no gradients).
- **Keep `#1D1D1D` ink text on yellow** (never red text on yellow).
- **Never alter KU logo colors** — use official untouched assets (`ku-minilogo-en-white.svg`
  on `#901A1E`, `ku-digi-logo-en.svg` on light ground).
- Light theme only, by choice. The paper metaphor depends on a light warm page.

## Type

| Role               | Face          | Weight  | Notes                                                               |
| ------------------ | ------------- | ------- | ------------------------------------------------------------------- |
| Display headings   | Fraunces      | 450–500 | `"SOFT" 55, "WONK" 0`, lining numerals, italic accent (`"SOFT" 65`) |
| Wordmark & `34%`   | Fraunces      | 600     | `"SOFT" 45–65, "WONK" 0`, lining numerals                           |
| Paper titles/quote | EB Garamond   | 400–500 | Official KU web serif; native Greek coverage (`β`, `µ`, `κ`)        |
| Body, nav, buttons | Inter         | 400–600 | Official KU web sans (`15.5 px`, line height `1.6`)                 |
| Data, lab chrome   | IBM Plex Mono | 400–600 | Scene controls, residue coordinates, dates, software tags           |

- All four faces are self-hosted from npm (Fontsource) and imported at the top
  of `src/layouts/Base.astro`, so visitors make no requests to Google.
- **Fraunces** runs with `"WONK" 0` (clean upright stems) and moderate `"SOFT"`
  (`45–65`) so display headings feel warm and playful without turning quirky.
- **EB Garamond** sets publication titles (on the homepage and `/publications/`)
  and the group leader's quote sheet, honoring KU's web typography while keeping
  Greek glyphs (`β-arrestin`, `µ`, `κ`) in a single native face.

## Components

**Halftone field (`.dots`)**: a pale tint with a 10 px grid of dots fading
upward (or downward in the hero so the text below stays clean). Used for the
hero, research banners, software icons and closing sheet.

**Hero**: the particle receptor sits directly on the flat June-sky halftone
field inside a soft circular white glow, with the taped ochre `34%` post-it on
its corner. The animation stays calmly on the selected scene until a visitor
clicks another view.

**Statement** (`src/components/Statement.astro`): the group leader's words in
italic EB Garamond on a flat white sheet tilted 1°, overlapping the bottom of
the hero. Hidden in production while `statement.text` is empty (shown in dev or
with `PUBLIC_SHOW_DRAFTS=1`).

**Three Lines Of Work** (`src/components/ResearchLines.astro`): the research
section (`/#research` and `/about/`), pairing the heading with the compact
inline `DRY` / `R3.50C` residue bricks and three compact cut-paper banners (sky
blue, copper patina, blush pink) casting colored Risograph offset shadows, each
linking to a representative paper. The copy lives in `researchLines` in
`src/data/site.ts`.

**Software** (`.tool`): two compact entries side by side under a 2 px ink
rule, like the scales and the join list. Each is a small halftone icon, the
name, one sentence, a couple of tags and a button. No boxes.

**Button (`.btn`)**: a brick. Solid primary fill, 1.5 px ink border, 3 px hard
ink shadow. On press it moves 3 px down and right and the shadow disappears, so
it seats like a brick clicking into place. Blue is the default; `.btn.y` is
yellow with ink text. External links end in `↗`.

**Residue bricks (`.res`)**: monospaced amino-acid letters in outlined boxes
with Ballesteros–Weinstein numbers below. The variant is red, lifted and
rotated. No caption: they name no receptor, so they make no claim.

## Layout and spacing

- Content width up to 1320 px, with a side gutter of at least 20 px.
- Sections are separated by generous space (140 px, 96 px on phones) rather
  than rules or boxes.
- Section heads are a two-column grid: big heading left, a short line of text
  right, aligned to the bottom.
- Corners are square. No rounded cards, no soft drop shadows.
- Grids collapse to two columns below 1000 px and one below 640 px.

## Content rules

- **People**: names, titles and photos only. No phone numbers or email
  addresses in the people section. The "Work With Us" options link to the job
  portal and to email enquiries with a subject line.
- **The residue row is illustrative.** It names no receptor, so it makes no
  claim about a specific variant, and it carries no caption.
- **The statement is Alex's own words.** Never publish placeholder or drafted
  text under his name.
- **The 34% figure** (share of approved drugs acting on a GPCR) comes from
  Hauser et al., _Nature Reviews Drug Discovery_, 2017.
- Keep copy plain and short: what the work is and why it matters, in a sentence
  or two per item.

## Where to change things

| To change…                | Edit                            |
| ------------------------- | ------------------------------- |
| Scales, join, statement   | `src/data/site.ts`              |
| People                    | `src/data/profiles.ts`          |
| Colors, type, spacing     | `src/styles/site.css` (`:root`) |
| Header, footer, page head | `src/layouts/Base.astro`        |
| Sections and software     | `src/pages/index.astro`         |
| Logo or receptor drawing  | `src/components/`               |
| Proposed hg logo mark     | `design/logo/` (see `SPEC.md`)  |

## Open questions

- **Fonts are loaded from Google Fonts**, which sends visitors' IP addresses to
  Google. Self-hosting them (for example with Fontsource) would avoid that.
- Alex's statement: wording, and whether to add a scanned signature.
