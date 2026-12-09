"""Hauser Group "hg" mark: four TM helices spelling h and g, the g's tail a flat
helix (H8). Geometry on a proportional grid (module m; y down, baseline at 0).

Run `python3 design/logo/build_mark.py` to rebuild hg-mark.svg/.png (the canonical
mark: colour, ink outline and shadow), hg-mark-flat.svg/.png (colour only),
hg-mark-black.svg/.png (one colour) and hg-mark-construction.svg with VectorCraft (~/.local/bin/vectorcraft-cli).

Guidelines applied:
  1. One module: every dimension is a simple multiple of m.
     stem S = 3m, gap = 1m, x-height X = 5m.
  2. Vertical metrics: ascender extension A and descender D in ratio with X,
     with the ascender a little longer than the descender, as in most typefaces
     (a large x-height reads friendly).
  3. Even rhythm: one gap everywhere, as in type, where the space between letters
     matches the space inside them. The h/g pairing comes from the h's ascender
     and the g's foot, not from wider spacing.
  4. Optical corrections: a horizontal looks heavier than a vertical of the same
     thickness, so the foot is thinner than the stems; a sloped top is centred on
     its guide line (half above, half below) so it looks as tall as a flat one.
  5. One angle: every helix end, the foot's end included, is cut at the same angle.
  6. Balance: the centre of ink sits on the vertical axis, and the h and g carry
     about the same ink. (A lowercase pair always has its ink below the middle,
     so centre the mark a little high in any circle or square it sits in.)
"""
import json, math, os, shutil, subprocess, sys, tempfile

# Chosen: S:GAP = 3:1, X = 5m, ascender 3.5m; foot 0.7 of a stem, its end aligned with
# the bowl's left edge; descender = one gap + the foot, so the gap under the bowl matches.
# Gives a ~5:4 box, ink centred left-right (0.51), g carrying ~17% more ink than h
# (low and central, so it reads as a base; thin FOOT to 0.65 if it feels heavy).
P = dict(S=3.0, GAP=1.0, X=5.0, A=3.5, RISE=0.6, FOOT=0.7, FOOT_END=2*(3.0+1.0))
P["D"] = P["GAP"] + P["FOOT"]*P["S"]

def shapes(S, GAP, X, A, D, RISE, FOOT, FOOT_END):
    r = RISE / 2
    x1, x2, x3, x4 = 0, S + GAP, 2*(S + GAP), 3*(S + GAP)
    asc, xh = -(X + A), -X
    F = FOOT * S                               # foot thickness (optical correction)
    ft = D - F                                 # foot top (y) below baseline
    fl = x3 if FOOT_END is None else FOOT_END  # foot's left end
    dx = RISE / S * F                          # same cut angle as the helix tops
    return [
      [(x1, asc+r), (x1+S, asc-r), (x1+S, 0), (x1, 0)],                 # h stem (TM1)
      [(x2, xh-r), (x2+S, xh+r), (x2+S, 0), (x2, 0)],                   # h shoulder (TM2)
      [(x3, xh+r), (x3+S, xh-r), (x3+S, 0), (x3, 0)],                   # g bowl (TM3)
      [(x4, xh-r), (x4+S, xh+r), (x4+S, D), (fl+dx, D), (fl, ft), (x4, ft)],  # g stem + foot
    ], F

def radii(S):
    # bottom corners and low ends of the tops 20% of the stem; high tips 10% so they
    # still point; foot end rounder but capped so both its fillets fit its thickness;
    # inside corner of the g nearly crisp
    lo, hi, inner = 0.20*S, 0.10*S, 0.05*S
    foot = min(0.26*S, 0.42*P["FOOT"]*S)
    return [[lo, hi, lo, lo], [hi, lo, lo, lo], [lo, hi, lo, lo], [hi, lo, lo, foot, foot, inner]]

def metrics(shp):
    def ac(p):
        a = cx = cy = 0
        for i in range(len(p)):
            (x0, y0), (x1, y1) = p[i], p[(i+1) % len(p)]
            c = x0*y1 - x1*y0; a += c; cx += (x0+x1)*c; cy += (y0+y1)*c
        a /= 2; return abs(a), cx/(6*a), cy/(6*a)
    xs = [x for p in shp for x, _ in p]; ys = [y for p in shp for _, y in p]
    W, H = max(xs)-min(xs), max(ys)-min(ys)
    parts = [ac(p) for p in shp]; tot = sum(a for a, _, _ in parts)
    cx = sum(a*x for a, x, _ in parts)/tot; cy = sum(a*y for a, _, y in parts)/tot
    return dict(ratio=W/H, ink=tot/(W*H), cx=(cx-min(xs))/W, cy=(cy-min(ys))/H,
                g_over_h=(parts[2][0]+parts[3][0])/(parts[0][0]+parts[1][0]))

def fillet_d(pts, rs, s, ox, oy):
    T = lambda x, y: f"{ox+x*s:.2f},{oy+y*s:.2f}"
    n = len(pts); segs = []
    for i, ((px, py), r) in enumerate(zip(pts, rs)):
        (ax, ay), (bx, by) = pts[i-1], pts[(i+1) % n]
        ux, uy = ax-px, ay-py; lu = math.hypot(ux, uy); ux, uy = ux/lu, uy/lu
        vx, vy = bx-px, by-py; lv = math.hypot(vx, vy); vx, vy = vx/lv, vy/lv
        th = math.acos(max(-1, min(1, ux*vx + uy*vy)))
        t = r/math.tan(th/2); h = 4/3*math.tan((math.pi-th)/4)*r
        p1 = (px+ux*t, py+uy*t); p2 = (px+vx*t, py+vy*t)
        segs.append((p1, (p1[0]-ux*h, p1[1]-uy*h), (p2[0]-vx*h, p2[1]-vy*h), p2))
    d = "M" + T(*segs[0][3])
    for p1, c1, c2, p2 in segs[1:] + segs[:1]:
        d += " L" + T(*p1) + " C" + T(*c1) + " " + T(*c2) + " " + T(*p2)
    return d + " Z"

# Colour version: four LEGO-inspired primary colours, one per helix, with the
# lightest primary (yellow) on the heaviest shape (the g stem + foot).
HELIX_COLORS = ("#1E4FC2", "#D92D1C", "#178553", "#F6C51B")

# Canonical style ("F", the site's cut-paper look): colour fill, an ink outline
# drawn inside each shape's edge (so the silhouette and gaps are unchanged), and a
# hard ink shadow: a copy of each shape offset right and down, behind everything.
INK = "#17171A"
OUTLINE = 0.3   # u, inside the edge
SHADOW = 0.6    # u, offset right and down

HERE = os.path.dirname(os.path.abspath(__file__))
TOP = P["X"] + P["A"] + P["RISE"]/2          # mark top above the baseline
W, H = 3*(P["S"]+P["GAP"]) + P["S"], TOP + P["D"]

def doc(width, height, name="Hauser Group hg mark"):
    return [{"command": "file.new", "params": {"name": name, "width": width, "height": height, "units": "Points",
             "colorMode": "rgb", "backgroundContents": "transparent"}}]

def add(steps, d, fill="#000000", stroke=None, weight=0.75, align="center"):
    steps.append({"command": "path.create", "params": {"d": d}}); ref = f"${len(steps)-1}.id"
    steps.append({"command": "paint.setFill", "params": {"ids": [ref], **({"color": fill} if fill else {"none": True})}})
    steps.append({"command": "paint.setStroke", "params": {"ids": [ref], **({"color": stroke} if stroke else {"none": True})}})
    if stroke: steps.append({"command": "stroke.set", "params": {"ids": [ref], "weight": weight, "align": align, "join": "round"}})

def mark(steps, s, ox, oy, colors=("#000000",)*4, outline=None, shadow=0):
    shp, _ = shapes(**P)
    if shadow:
        for p, rs in zip(shp, radii(P["S"])): add(steps, fillet_d(p, rs, s, ox + shadow*s, oy + shadow*s), fill=outline)
    for p, rs, c in zip(shp, radii(P["S"]), colors):
        add(steps, fillet_d(p, rs, s, ox, oy), fill=c, stroke=outline, weight=OUTLINE*s, align="inside")

def find_cli():
    """Return the first available vectorcraft-cli executable path."""
    candidates = [
        shutil.which("vectorcraft-cli"),
        os.path.expanduser("~/.local/bin/vectorcraft-cli"),
        "/Applications/VectorCraft.app/Contents/MacOS/vectorcraft-cli",
    ]
    for path in candidates:
        if path and os.path.isfile(path) and os.access(path, os.X_OK):
            return path
    raise FileNotFoundError("vectorcraft-cli not found in PATH, ~/.local/bin, or /Applications/VectorCraft.app")

def run(steps, *outs):
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as f:
        json.dump(steps, f)
    cmd = [find_cli(), "run", "--commands", f.name]
    for o in outs: cmd += ["--export", os.path.join(HERE, o)]
    subprocess.run(cmd + ["--scale", "4"], check=True, stdout=subprocess.DEVNULL)
    os.unlink(f.name)

if __name__ == "__main__":
    print(json.dumps({k: round(v, 3) for k, v in metrics(shapes(**P)[0]).items()}))
    # the mark alone, one module of margin all round
    s, m = 8.0, 1.0
    steps = doc((W + SHADOW + 2*m)*s, (H + SHADOW + 2*m)*s)
    mark(steps, s, m*s, (m + TOP)*s, HELIX_COLORS, INK, SHADOW)
    run(steps, "hg-mark.svg", "hg-mark.png")
    steps = doc((W + 2*m)*s, (H + 2*m)*s, "Hauser Group hg mark, flat")
    mark(steps, s, m*s, (m + TOP)*s, HELIX_COLORS)
    run(steps, "hg-mark-flat.svg", "hg-mark-flat.png")
    steps = doc((W + 2*m)*s, (H + 2*m)*s, "Hauser Group hg mark, black")
    mark(steps, s, m*s, (m + TOP)*s)
    run(steps, "hg-mark-black.svg", "hg-mark-black.png")
    # construction: metric lines and the stem/gap module
    s, ml, mr, mt = 16.0, 20, 110, 24
    steps = doc(W*s + ml + mr, H*s + 2*mt + 30, "Hauser Group hg mark, construction")
    ox, oy = ml, mt + TOP*s
    for y, lbl in [(-(P["X"]+P["A"]), "ascender"), (-P["X"], "x-height"), (0, "baseline"), (P["D"], "descender")]:
        add(steps, f"M{ox-12},{oy+y*s:.2f} L{ox+W*s+12},{oy+y*s:.2f}", fill=None, stroke="#9a9a9a", weight=0.6)
        steps.append({"command": "text.create", "params": {"x": ox+W*s+18, "y": oy+y*s+3, "text": lbl, "size": 9, "color": "#555555"}})
    for x in [0, P["S"], P["S"]+P["GAP"]]:
        add(steps, f"M{ox+x*s:.2f},{oy+(P['D']+0.5)*s:.2f} L{ox+x*s:.2f},{oy+(P['D']+1.0)*s:.2f}", fill=None, stroke="#9a9a9a", weight=0.6)
    steps.append({"command": "text.create", "params": {"x": ox, "y": oy+(P["D"]+1.8)*s, "text": "stem 3 : gap 1", "size": 9, "color": "#555555"}})
    mark(steps, s, ox, oy)
    run(steps, "hg-mark-construction.svg")
