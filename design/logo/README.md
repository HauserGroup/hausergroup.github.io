# hg mark (proposed)

A logo mark that spells "hg" with four transmembrane helices. The g's tail is a
flat helix, like helix 8 of a GPCR. The site does not use it yet: the header and
favicon still use `public/favicon.svg`.

The full specification (grid, shapes, corner radii, colours, clear space,
minimum size and usage) is in [SPEC.md](SPEC.md).

- `hg-mark.svg`, `hg-mark.png`: the canonical mark on transparent: the h in KU
  Teal 400 `#0E5969`, the g in coral `#CF7855`, with an ink outline and a hard
  ink shadow, like the site's cut-paper style.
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

The h is KU Teal 400 and the g is a coral of our own. The coral is not in the
KU palette: it is a lighter, more orange, softer relative of KU red (OKLCH
L 0.66, C 0.12, H 42, against Rød 300's 0.55, 0.19, 28). The two hues are
nearly opposite, so they clash a little, but the coral is gentle enough that
they don't fight. The lighter colour goes on the g because the g carries more
ink than the h.

Status: the silhouette, colours and style are settled. A wordmark lockup and
the favicon are still open.
