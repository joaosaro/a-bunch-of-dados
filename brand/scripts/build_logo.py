"""Final logo family for A Bunch of Dados: "Fora da caixa", mark 15 with the bite corner, refined.

Construction (one rule set, two sizes):
  r    pip radius                 s = 2r + g   pip step (centre to centre)
  g    gap between pips           B = 2·pad + 2s + 2r   block size
  pad  pip edge → block edge      rc  block corner radius
  rd   escaped dot radius (optically ~7% larger than r)
  The escaped dot sits one pip step beyond the empty top-right slot, on the die's diagonal.
  The bite is a circle centred on the dot with radius rd + g, so the dot keeps the same gap to the block as pips keep to each other.

Needs PYTHONPATH with fontTools + uharfbuzz, and FONT pointing at Inter Tight (variable).
"""
import math, os, pathlib
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import uharfbuzz as hb

D = pathlib.Path(__file__).resolve().parent.parent
OUT = D / "logo"; OUT.mkdir(exist_ok=True)
INK, ACC, WHITE, GREY = "#1f3c6e", "#e0654c", "#ffffff", "#f4f5f7"

REGULAR = dict(r=4.0, g=3.5, pad=5.0, rc=3.5, rd=4.3)   # ≥ 32 px
SMALL   = dict(r=4.6, g=4.4, pad=4.4, rc=3.0, rd=5.1)   # ≤ 24 px: bigger pips, wider gaps

def f(x): return f"{x:.2f}".rstrip("0").rstrip(".")
def circ(cx, cy, r): return f"M{f(cx-r)} {f(cy)}a{f(r)} {f(r)} 0 1 1 {f(2*r)} 0a{f(r)} {f(r)} 0 1 1 {f(-2*r)} 0z"

def geometry(p):
    r, g, pad, rc, rd = p["r"], p["g"], p["pad"], p["rc"], p["rd"]
    s = 2*r + g; B = 2*pad + 2*s + 2*r
    c0 = pad + r
    slot = lambda i, j: (c0 + i*s, c0 + j*s)
    pips = [slot(0, 0), slot(1, 1), slot(0, 2), slot(2, 2)]          # die 5 without its top-right pip
    dx, dy = c0 + 3*s, c0 - s                                        # one step past the empty top-right slot
    R = rd + g
    x1 = dx - math.sqrt(R*R - dy*dy)                                 # bite meets the top edge
    y2 = dy + math.sqrt(R*R - (B - dx)**2)                           # bite meets the right edge
    block = (f"M{f(rc)} 0H{f(x1)}A{f(R)} {f(R)} 0 0 0 {f(B)} {f(y2)}V{f(B-rc)}"
             f"A{f(rc)} {f(rc)} 0 0 1 {f(B-rc)} {f(B)}H{f(rc)}A{f(rc)} {f(rc)} 0 0 1 0 {f(B-rc)}V{f(rc)}A{f(rc)} {f(rc)} 0 0 1 {f(rc)} 0z")
    block += "".join(circ(x, y, r) for x, y in pips)
    top = dy - rd; size = dx + rd                                     # composition is square: width == height
    return dict(block=block, dot=circ(dx, dy, rd), B=B, s=s, top=top, size=size, dot_d=2*rd, dx=dx, dy=dy)

def symbol_body(p, ink=INK, acc=ACC):
    G = geometry(p)
    return G, f'<path fill="{ink}" fill-rule="evenodd" d="{G["block"]}"/><path fill="{acc}" d="{G["dot"]}"/>'

def svg(viewbox, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}" role="img" aria-labelledby="t"><title id="t">{title}</title>'
            f'{body}</svg>\n')

# ---------- wordmark: Inter Tight 600, shaped with HarfBuzz (font kerning), then optical spacing by eye ----------
SP = os.environ["FONT"]
vf = TTFont(SP)
inst = instantiateVariableFont(vf, {"wght": 600}, inplace=False)
tmp = OUT.parent / "scripts" / ".intertight-600.ttf"; inst.save(tmp)
font_bytes = tmp.read_bytes(); tmp.unlink()
face = hb.Face(font_bytes); hbfont = hb.Font(face)
tt = TTFont(__import__("io").BytesIO(font_bytes)); gs = tt.getGlyphSet(); order = tt.getGlyphOrder()
UPM = tt["head"].unitsPerEm
XH = tt["OS/2"].sxHeight; ASC_B = gs["b"]._glyph if False else None

TEXT = "a bunch of dados"
TRACK = -10            # units/1000 em: Inter Tight is already tight; a touch less for a display setting
# Optical adjustments found by rendering and looking (font units at 2048 upm), applied after the glyph at that index:
OPTICAL = {"word_space": -25, ("o", "f"): -10, ("f", " "): -20, ("d", "o"): 0}

def wordmark_path(scale):
    buf = hb.Buffer(); buf.add_str(TEXT); buf.guess_segment_properties()
    hb.shape(hbfont, buf, {"kern": True, "liga": False})
    x = 0; parts = []
    infos, poss = buf.glyph_infos, buf.glyph_positions
    for k, (info, pos) in enumerate(zip(infos, poss)):
        name = order[info.codepoint]; ch = TEXT[info.cluster]
        pen = SVGPathPen(gs)
        gs[name].draw(TransformPen(pen, (scale, 0, 0, -scale, (x + pos.x_offset) * scale, 0)))
        d = pen.getCommands()
        if d: parts.append(d)
        adv = pos.x_advance + TRACK * UPM / 1000
        if ch == " ": adv += OPTICAL["word_space"]
        nxt = TEXT[infos[k+1].cluster] if k + 1 < len(infos) else None
        adv += OPTICAL.get((ch, nxt), 0)
        x += adv
    # ink bounds of 'b' ascender and baseline for alignment
    return "".join(parts), x * scale

def glyph_top(name):
    from fontTools.pens.boundsPen import BoundsPen
    bp = BoundsPen(gs); gs[name].draw(bp); return bp.bounds[3]

ASC = glyph_top("b")         # height of the ascender of b/d in font units

# ---------- build files ----------
files = {}
for tag, p in (("", REGULAR), ("-small", SMALL)):
    G, body = symbol_body(p)
    vb = f"0 {f(G['top'])} {f(G['size'])} {f(G['size'])}"
    files[f"symbol{tag}.svg"] = svg(vb, body, "A Bunch of Dados")
    _, mono = symbol_body(p, "currentColor", "currentColor")
    files[f"symbol{tag}-mono.svg"] = svg(vb, mono, "A Bunch of Dados")
    _, rev = symbol_body(p, WHITE, ACC)
    files[f"symbol{tag}-reversed.svg"] = svg(vb, f'<rect x="-6" y="{f(G["top"]-6)}" width="{f(G["size"]+12)}" height="{f(G["size"]+12)}" fill="{INK}"/>' + rev, "A Bunch of Dados")
    files[f"symbol{tag}-reversed.svg"] = files[f"symbol{tag}-reversed.svg"].replace(f'viewBox="{vb}"', f'viewBox="-6 {f(G["top"]-6)} {f(G["size"]+12)} {f(G["size"]+12)}"')

G = geometry(REGULAR)
# Lockup rule: wordmark baseline on the block's bottom edge, ascender at 85% of block height; the dot rises above everything.
scale = G["B"] / ASC
wpath, wwidth = wordmark_path(scale)
gap = G["s"] * 1.25                                    # symbol → wordmark gap: one and a quarter pip steps
files["wordmark.svg"] = svg(f"0 {f(-G['B'])} {f(wwidth)} {f(G['B'] + 0.25*G['B'])}", f'<path fill="{INK}" d="{wpath}"/>', "A Bunch of Dados")
files["wordmark-mono.svg"] = files["wordmark.svg"].replace(f'fill="{INK}"', 'fill="currentColor"')

def horizontal(ink, acc, word):
    _, sb = symbol_body(REGULAR, ink, acc)
    WS = 0.85                                          # wordmark ascender = 85% of the block, so the symbol leads
    w = G["size"] + gap + wwidth * WS
    body = f'{sb}<g transform="translate({f(G["size"] + gap)} {f(G["B"])}) scale({WS})"><path fill="{word}" d="{wpath}"/></g>'
    return svg(f"0 {f(G['top'])} {f(w)} {f(G['B'] - G['top'] + 1)}", body, "A Bunch of Dados")
files["lockup-horizontal.svg"] = horizontal(INK, ACC, INK)
files["lockup-horizontal-mono.svg"] = horizontal("currentColor", "currentColor", "currentColor")
files["lockup-horizontal-reversed.svg"] = horizontal(WHITE, ACC, WHITE)

def stacked(ink, acc, word):
    _, sb = symbol_body(REGULAR, ink, acc)
    ws = 0.62                                          # wordmark scaled so its width ≈ 2.2 × symbol
    ww = wwidth * ws
    W = max(ww, G["size"])
    sx = (W - G["size"]) / 2
    ty = G["B"] + G["s"] * 1.4 + G["B"] * ws
    body = (f'<g transform="translate({f(sx)} 0)">{sb}</g>'
            f'<g transform="translate({f((W - ww)/2)} {f(ty)}) scale({ws})"><path fill="{word}" d="{wpath}"/></g>')
    return svg(f"0 {f(G['top'])} {f(W)} {f(ty - G['top'] + 2)}", body, "A Bunch of Dados")
files["lockup-stacked.svg"] = stacked(INK, ACC, INK)
files["lockup-stacked-mono.svg"] = stacked("currentColor", "currentColor", "currentColor")

# App icon: symbol centred on a light tile, optical centre nudged so the block (not the bbox) sits in the middle.
def app_icon(tile=WHITE, small=False):
    p = SMALL if small else REGULAR
    Gs, sb = symbol_body(p)
    S = 100; k = 62 / Gs["size"]
    ox = (S - Gs["size"]*k) / 2 - 1.5; oy = (S - Gs["size"]*k) / 2 + 1.5 - Gs["top"]*k
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}"><rect width="{S}" height="{S}" rx="22" fill="{tile}"/>'
            f'<g transform="translate({f(ox)} {f(oy)}) scale({f(k)})">{sb}</g></svg>\n')
files["app-icon.svg"] = app_icon()
files["favicon.svg"] = files["symbol-small.svg"]

for name, content in files.items():
    (OUT / name).write_text(content)
print("wrote", len(files), "files;", f"block {G['B']}, step {G['s']}, dot Ø {G['dot_d']}, wordmark width {wwidth:.1f}")

# ---------- TypeScript geometry for the app (apps/web/src/lib/brand/logo-geometry.ts) ----------
import json as _json
def _geo(p):
    Gx = geometry(p)
    return {"block": Gx["block"], "dot": Gx["dot"], "viewBox": [0, round(Gx["top"], 2), round(Gx["size"], 2), round(Gx["size"], 2)], "blockSize": Gx["B"], "step": Gx["s"]}
_ws = 0.85
_lock = {"gap": round(gap, 2), "wordmarkScale": _ws, "width": round(G["size"] + gap + wwidth * _ws, 2), "height": round(G["B"] - G["top"] + 1, 2)}
_ts = ("// Generated by brand/scripts/build_logo.py. Do not edit by hand.\n"
       "// Geometry of the A Bunch of Dados mark (\"Fora da caixa\"): a die five with one pip escaped one step along the diagonal.\n"
       "// `regular` is for 32 px and up, `small` for 24 px and below. Paths use fill-rule evenodd (pips are holes in the block).\n\n"
       f"export const symbolRegular = {_json.dumps(_geo(REGULAR), indent=2)} as const\n\n"
       f"export const symbolSmall = {_json.dumps(_geo(SMALL), indent=2)} as const\n\n"
       f"export const wordmark = {_json.dumps({'path': wpath, 'width': round(wwidth, 2), 'height': round(G['B'], 2)}, indent=2)} as const\n\n"
       f"export const lockup = {_json.dumps(_lock, indent=2)} as const\n\n"
       "export const SMALL_SYMBOL_MAX_PX = 24\n")
(D.parent / "apps" / "web" / "src" / "lib" / "brand" / "logo-geometry.ts").write_text(_ts)
print("wrote logo-geometry.ts")
