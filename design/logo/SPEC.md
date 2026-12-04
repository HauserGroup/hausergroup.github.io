# hg mark: specification

This document is enough to redraw the mark in any vector editor without running
code. `build_mark.py` implements it: if you change one, change the other.

## Concept

The mark spells "hg" with four transmembrane helices, like part of a GPCR
crossing a membrane. The h is two helices, a tall one and a short one. The g is
two helices plus a tail that lies flat under them, like helix 8 of a GPCR, which
runs along the membrane. The baseline is the membrane surface.

## Grid

Everything is measured in one unit, **u**. Origin at the baseline on the left
edge of the h; x to the right, y up.

| Measure                     | Value       | Note                                          |
| --------------------------- | ----------- | --------------------------------------------- |
| Stem (helix) width          | 3 u         |                                               |
| Gap                         | 1 u         | The same everywhere, including under the bowl |
| x-height                    | 5 u         | Short helices                                 |
| Ascender above the x-height | 3.5 u       | Ascender line at 8.5 u                        |
| Tail thickness              | 2.1 u       | 0.7 of a stem (a horizontal looks heavier)    |
| Descender                   | 3.1 u       | Gap + tail thickness                          |
| Top cut                     | 0.6 u rise  | Across a stem: 11.3°, centred on its line     |
| Overall size                | 15 × 11.9 u | 8.8 u above the baseline, 3.1 u below         |

Each helix top is cut at 11.3°, alternating direction: the h stem rises to the
right, the h shoulder falls, the g bowl rises, the g stem falls. A cut is
centred on its guide line (0.3 u above, 0.3 u below), so it looks as tall as a
flat top would. The tail's left end is cut at the same angle measured against
the tail: it moves 0.42 u across its 2.1 u thickness.

## Shapes

Four closed shapes. Corners are listed in drawing order with their corner
radius.

| Shape           | Corners (x, y) and radius                                                                                     |
| --------------- | ------------------------------------------------------------------------------------------------------------- |
| h stem          | (0, 8.2) r 0.6 · (3, 8.8) r 0.3 · (3, 0) r 0.6 · (0, 0) r 0.6                                                 |
| h shoulder      | (4, 5.3) r 0.3 · (7, 4.7) r 0.6 · (7, 0) r 0.6 · (4, 0) r 0.6                                                 |
| g bowl          | (8, 4.7) r 0.6 · (11, 5.3) r 0.3 · (11, 0) r 0.6 · (8, 0) r 0.6                                               |
| g stem and tail | (12, 5.3) r 0.3 · (15, 4.7) r 0.6 · (15, −3.1) r 0.6 · (8.42, −3.1) r 0.78 · (8, −1) r 0.78 · (12, −1) r 0.15 |

The tail's top-left corner (8, −1) lines up with the bowl's left edge.

## Style

The canonical mark uses the site's cut-paper look: each shape is filled with its
colour, outlined in ink, and casts a hard ink shadow.

| Part    | Value                                                                    |
| ------- | ------------------------------------------------------------------------ |
| Fill    | Teal on the h, coral on the g (see Colour)                               |
| Outline | 0.3 u of ink, drawn inside each shape's edge                             |
| Shadow  | An ink copy of each shape, 0.6 u right and 0.6 u down, behind all shapes |

Because the outline is inside the edge, the silhouette, the gaps and the corner
radii in the tables above stay exactly as given. The shadow makes the whole mark
15.6 × 12.5 u. The shadow shows in the gaps, so the helices read as solid
blocks standing in a row.

## Corners

Corners are circular arcs that meet both edges smoothly.

| Corner                                        | Radius | Share of a stem |
| --------------------------------------------- | ------ | --------------- |
| Bottom corners, and the low end of each top   | 0.6 u  | 20%             |
| High end of each top                          | 0.3 u  | 10%             |
| Both corners at the tail's left end           | 0.78 u | 26%             |
| Inside corner where the g stem meets the tail | 0.15 u | 5%              |

The high ends stay sharper so each top still points like a cut helix. The tail's
end is the roundest corner. The inside corner stays almost sharp so the gap
above the tail stays crisp.

## Colour

| Part  | Colour      | Hex       | RGB        | OKLCH            | CMYK (approx.) |
| ----- | ----------- | --------- | ---------- | ---------------- | -------------- |
| h     | KU Teal 400 | `#0E5969` | 14 89 105  | 0.429 0.072 217° | 94 56 46 16    |
| g     | Coral       | `#CF7855` | 207 120 85 | 0.661 0.120 42°  | 19 62 73 0     |
| Ink   | KU black    | `#1D1D1D` | 29 29 29   | 0.231 0 –        | 0 0 0 90       |
| Black | Black       | `#000000` | 0 0 0      |                  | 0 0 0 100      |

- The teal is KU Teal 400 from KU's web palette. The coral is not a KU colour:
  it is a lighter, more orange, softer relative of KU red.
- The ink (outline and shadow) is KU black, the same ink as the site's borders
  and shadows. Its CMYK value is KU's own.
- The lighter colour always goes on the g, because the g carries about 17% more
  ink than the h. Never swap the two.
- The CMYK values were converted with a generic SWOP-like profile and are only a
  starting point. For print, give the printer the hex values, ask them to
  convert with their own profile, and check a proof.
- No Pantone colours are defined yet. If you need them, pick them by eye
  against a printed swatch book.

## Versions

| Version   | Use                                                                        | File                    |
| --------- | -------------------------------------------------------------------------- | ----------------------- |
| Canonical | The default, on white or light backgrounds, 48 px tall or more             | `hg-mark.svg/png`       |
| Flat      | Colour without outline or shadow, for sizes below 48 px or on busy layouts | `hg-mark-flat.svg/png`  |
| Black     | Single-colour print and documents                                          | `hg-mark-black.svg/png` |
| White     | Dark, coloured or photographic backgrounds. Fill every shape white         | not exported yet        |

The teal and the ink are too dark to show on dark backgrounds, so use the white
version there.

## Clear space and size

- **Clear space:** keep at least one stem width (3 u) empty on every side,
  measured from the shadow's edge. The exported files have only 1 u of margin,
  which is not enough clear space.
- **Minimum size:** measured by the mark's full height, shadow included.
  - Canonical: 48 px on screen, 10 mm in print. The outline is then about 1 px
    or 0.25 mm; any smaller and it breaks up.
  - Flat and black: 24 px on screen (a gap is then about 2 px), 8 mm in print
    (a gap is then about 0.7 mm). Below that, the gaps fill in. A simplified
    favicon is still to be designed.
- **Centring:** the mark's centre of ink sits 56% of the way down. When you
  centre it in a square or circle, move it up by about 0.7 u (6% of its height)
  so it looks centred.

## Don't

- Stretch, slant, rotate or flip it.
- Change the gaps, the angles or the radii.
- Recolour it or swap the two colours.
- Change the outline's width or the shadow's offset or direction.
- Draw it as outlines only, or add glows, gradients or textures.
- Put the colour version on a dark or busy background. Use the white version.

## Design rules

These are the reasons for the numbers above. Follow them if the mark ever needs
to change.

1. **One unit.** Every measure is a simple multiple of u.
2. **Type-style heights.** A large x-height reads as friendly. The ascender is
   a little longer than the descender, as in most typefaces.
3. **Even spacing.** One gap everywhere, as in type, where the space between
   letters matches the space inside them. The h and g read as letters because
   of the h's tall stem and the g's tail, not because of spacing.
4. **Optical corrections.** The tail is thinner than the stems, because a
   horizontal looks heavier than a vertical of the same thickness. Slanted tops
   are centred on their lines.
5. **One angle.** Every helix end, including the tail's, is cut at the same
   angle.
6. **Balance.** The centre of ink sits in the middle from left to right (at
   0.51 of the width). The tail reaches the bowl's left edge so the g reads
   clearly and the alignment looks deliberate.

## Files

| File                               | What it is                                                  |
| ---------------------------------- | ----------------------------------------------------------- |
| `hg-mark.svg`, `.png`              | The canonical mark, 1 u margin, transparent background      |
| `hg-mark-flat.svg`, `.png`         | Colour only, no outline or shadow                           |
| `hg-mark-black.svg`, `.png`        | One colour, black                                           |
| `hg-mark-construction.svg`         | The mark on its guide lines, with the stem:gap module       |
| `build_mark.py`                    | Builds all of the above from the values in this spec        |
| `explorations/outline-options.png` | The outline studies the canonical style was chosen from (F) |

To rebuild, run `python3 design/logo/build_mark.py`. It needs VectorCraft's
command-line tool (`~/.local/bin/vectorcraft-cli`) and prints the balance
measurements. Without VectorCraft, redraw the four shapes from the tables above,
round each corner by its radius, then add the outline and shadow from Style.

In the SVG files, the inside outline is written as a stroke twice as wide,
clipped to its shape, because SVG has no inside stroke. Browsers draw this
correctly.

## Still open

- A wordmark lockup: the mark next to the group's name.
- A simplified favicon for sizes under 24 px.
- An exported white version.
- Whether the shadow should be smaller (about 0.3 u) or cast by the whole
  silhouette, so the gaps between helices stay open.
