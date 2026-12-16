# Design choices

How the Hauser Group website looks and why. The code that carries these choices lives in `src/styles/site.css` (tokens and components), `src/data/site.ts` (content), `src/data/profiles.ts` (people and alumni), and `src/components/`.

## The idea

A restrained **Nordic / Swiss laboratory** aesthetic: clean white ground, generous spacing, hairline borders (`#E4E4E7`), crisp geometric Inter typography, and the four **LEGO-inspired primaries** used purposefully as structural accents rather than heavy decoration.

- **Clean surfaces**: solid white (`#FFFFFF`) or quiet warm-gray (`#F5F5F3`) panels with `1px` borders and crisp square corners (no rounded cards, no soft blur shadows, no floating card lifts). No noise textures, no torn paper edges, no halftone dot grids, and no thick black neo-brutalist outlines.
- **Four primaries with restraint**: LEGO blue (`#1E4FC2`), red (`#D92D1C`), yellow (`#F6C51B`, darkened to `#8A6900` for accessible text), and green (`#147A4B`) accent the interactive GPCR hero particles, research illustrations, portrait backing sheets, and key controls.
- **Receptor & `hg` mark**: the seven transmembrane helices of a GPCR are both the interactive hero particle simulation and the `hg` logo mark (`public/hg-mark.svg`).
- **People portrait sheets**: each group member's portrait sits on a slightly tilted solid LEGO-primary backing sheet that straightens cleanly on hover, giving the people grid warmth and identity without cluttering the rest of the page.

## Layout & navigation

- **Order**: split hero (left-aligned copy + interactive particle figure right) → statement (hidden while empty) → three lines of work → latest papers → news carousel → software → people → work with us.
- **Sticky header & institutional marks**: Left carries the `hg` mark (`public/hg-mark.svg`) + `Hauser Group` in bold `Inter Variable`. Center carries concise navigation links (`About`, `Research`, `Publications`, `News`, `People`, `Join us`). Right carries the **GitHub** icon badge (`https://github.com/HauserGroup`), **CPDSE** lockup on `#3C5E3E` (`https://cpdse.dk/`), and the untouched **KU Red (`#901A1E`)** UCPH mini-logo button (`public/ku-minilogo-en-white.svg`).
- **Footer**: carries KU's untouched horizontal digital seal (`public/ku-digi-logo-en.svg`) on the left corner and CPDSE (`public/cpdse-logo-wide-black.svg`) to its right, alongside secondary links and affiliation text.

## Color tokens

| Role             | Token(s)                           | Hex                               | Use                                                                                            |
| ---------------- | ---------------------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------- |
| Blue             | `--blue` / `--blue-p` / `-t`       | `#1E4FC2` / `#C2D3F7` / `#E5ECFB` | Default links/buttons, pharmacogenomics accent, portrait frames                                |
| Red              | `--red` / `--red-p` / `-t`         | `#D92D1C` / `#F6C9C2` / `#FBE7E3` | Ligand sparks, molecular pharmacology accent, portrait frames                                  |
| Yellow           | `--yellow` / `--yellow-p` / `-t`   | `#F6C51B` / `#FAE490` / `#FDF4D2` | Yellow portrait frames, `scikit-opls` accent, `--yellow-text` (`#8A6900`) for AA text contrast |
| Green            | `--green` / `--green-p` / `-t`     | `#147A4B` / `#BAE3CF` / `#E1F1E8` | Peptide–receptor accent, G-protein particles, portrait frames                                  |
| KU institutional | `--ku-red`                         | `#901A1E`                         | Header UCPH button (Negative White Mini-logo) and footer arrow                                 |
| CPDSE            | `--cpdse-green`                    | `#3C5E3E`                         | Header CPDSE button (`cpdse-logo-wide-white.svg`) and footer arrow                             |
| Ground / ink     | `--bg` / `--surface-alt` / `--ink` | `#FFFFFF` / `#F5F5F3` / `#141416` | Page ground, subtle card surfaces, headings and body ink                                       |

## Typography

| Role               | Face          | Weight  | Notes                                                    |
| ------------------ | ------------- | ------- | -------------------------------------------------------- |
| Display & body     | Inter         | 400–700 | Self-hosted variable sans (`15.5 px`, line height `1.6`) |
| Group leader quote | EB Garamond   | 400     | Italic quote in `Statement.astro`                        |
| Metadata & dates   | IBM Plex Mono | 400–600 | Dates, years, software facts, back links, coordinates    |

## Rules

- Keep headings in sentence case (`Three lines of work`, `Latest papers`, `Work with us`), preserving proper nouns.
- Never alter official KU (`ku-minilogo-en-white.svg`, `ku-digi-logo-en.svg`) or CPDSE assets.
- Respect `prefers-reduced-motion: reduce` across all transitions and the particle simulation.
