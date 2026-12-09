# hg mark

A logo mark that spells "hg" with four transmembrane helices. The g's tail is a
flat helix, like helix 8 of a GPCR. The site header uses the canonical non-flat
mark (`public/hg-mark.svg`) and the favicon uses `public/favicon.svg`.

The full specification (grid, shapes, corner radii, colours, clear space,
minimum size and usage) is in [SPEC.md](SPEC.md).

- `hg-mark.svg`, `hg-mark.png`: the canonical mark on transparent: the four
  helices in the site's four LEGO-inspired primaries (`#1E4FC2`, `#D92D1C`,
  `#178553`, `#F6C51B`), with an ink outline (`#17171A`) and a hard ink shadow,
  like the site's cut-paper style.
- `hg-mark-flat.svg`, `hg-mark-flat.png`: the same colours without outline or
  shadow, for small sizes.
- `hg-mark-black.svg`, `hg-mark-black.png`: the mark in black, for single-colour
  use.
- `hg-mark-construction.svg`: the mark on its guide lines (ascender, x-height,
  baseline, descender) with the stem-to-gap module.
- `build_mark.py`: the geometry, the design rules it follows, the corner radii
  and the colours. Run `python3 design/logo/build_mark.py` to rebuild the files
  (needs `~/.local/bin/vectorcraft-cli`). It also prints balance measurements.
- `explorations/`: studies kept for reference, in the order they were made:
  - `ku-colour-options.png`: six ways to colour the mark from the KU palette.
  - `two-tone-pairs.png`: six clashing h/g pairs of KU colours, with a
    greyscale check.
  - `colour-theory.png`: calmer pairs built in OKLCH, including teal and coral.
  - `coral-alignment.png`: the coral stepped toward KU red.
  - `outline-options.png`: six outline styles; the canonical style is F.

## Colour

Each of the four helices takes one of the website's four LEGO-inspired primary
colours: blue `#1E4FC2` (TM1), red `#D92D1C` (TM2), green `#178553` (TM3), and
yellow `#F6C51B` (TM4 + H8). The lightest primary sits on the g's stem and tail
because that shape carries the most ink.

Status: the silhouette, colours and style are settled. A simplified small-size
favicon is still open.
