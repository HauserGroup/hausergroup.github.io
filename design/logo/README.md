# hg mark (proposed)

A logo mark that spells "hg" with four transmembrane helices. The g's tail is a
flat helix, like helix 8 of a GPCR. The site does not use it yet: the header and
favicon still use `public/favicon.svg`.

- `hg-mark.svg`, `hg-mark.png`: the mark, black on transparent.
- `hg-mark-construction.svg`: the mark on its guide lines (ascender, x-height,
  baseline, descender) with the stem-to-gap module.
- `build_mark.py`: the geometry, the design rules it follows, and the corner
  radii. Run `python3 design/logo/build_mark.py` to rebuild the three files
  (needs `~/.local/bin/vectorcraft-cli`). It also prints balance measurements.

Status: the silhouette is settled. Colour, a wordmark lockup and the favicon
are still open.
