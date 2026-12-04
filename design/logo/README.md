# hg mark (proposed)

A logo mark that spells "hg" with four transmembrane helices. The g's tail is a
flat helix, like helix 8 of a GPCR. The site does not use it yet: the header and
favicon still use `public/favicon.svg`.

The full specification (grid, shapes, corner radii, colours, clear space,
minimum size and usage) is in [SPEC.md](SPEC.md).

- `hg-mark-colour.svg`, `hg-mark-colour.png`: the mark in colour on transparent.
  The h is KU Teal 400 `#0E5969`; the g is coral `#CF7855`.
- `hg-mark.svg`, `hg-mark.png`: the mark in black, for single-colour use.
- `hg-mark-construction.svg`: the mark on its guide lines (ascender, x-height,
  baseline, descender) with the stem-to-gap module.
- `build_mark.py`: the geometry, the design rules it follows, the corner radii
  and the colours. Run `python3 design/logo/build_mark.py` to rebuild the files
  (needs `~/.local/bin/vectorcraft-cli`). It also prints balance measurements.

## Colour

The h is KU Teal 400 and the g is a coral of our own. The coral is not in the
KU palette: it is a lighter, more orange, softer relative of KU red (OKLCH
L 0.66, C 0.12, H 42, against Rød 300's 0.55, 0.19, 28). The two hues are
nearly opposite, so they clash a little, but the coral is gentle enough that
they don't fight. The lighter colour goes on the g because the g carries more
ink than the h.

Status: the silhouette and colours are settled. A wordmark lockup and the
favicon are still open.
