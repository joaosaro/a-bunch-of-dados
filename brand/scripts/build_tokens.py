"""Design tokens for the A Bunch of Dados brand.

Source of truth: brand/tokens/tokens.json (W3C DTCG). This script writes it from the rules below, then generates
  apps/web/src/styles/brand-tokens.css   CSS custom properties, light on :root and dark on [data-theme="dark"]
  apps/web/src/lib/brand/tokens.ts       typed values for docs, charts and canvas work
and checks contrast for every text/background and action pair the aliases imply, in both themes. It fails loudly on a miss.

Where the values come from (the mark):
  spacing  4 px base: the mark's gap (3.5) and pip (8) round to a 4-unit rhythm; pip step 11.5 ≈ 12.
  radius   the block corner is 3.5/41 of its size (8.5%) → md 8 px on a 96 px card; sm 4, lg 12, full for dots.
  colour   ink = the die (#1f3c6e), coral = the escaped dot (#e0654c), white + light grey (#f4f5f7) grounds.
  type     Inter Tight (the wordmark) for display and headings, Inter for reading, scale ratio 1.25.
"""
import json, math, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
TOK = ROOT / "brand" / "tokens"; TOK.mkdir(exist_ok=True)
WEB = ROOT / "apps" / "web" / "src"
CSS_OUT = WEB / "styles" / "brand-tokens.css"
TS_OUT = WEB / "lib" / "brand" / "tokens.ts"

# ---------- colour maths: OKLCH ↔ sRGB ----------
def srgb_to_lin(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
def lin_to_srgb(c): return 12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055
def hex_to_oklch(h):
    r, g, b = (srgb_to_lin(int(h[i:i+2], 16) / 255) for i in (1, 3, 5))
    l = 0.4122214708*r + 0.5363325363*g + 0.0514459929*b
    m = 0.2119034982*r + 0.6806995451*g + 0.1073969566*b
    s = 0.0883024619*r + 0.2817188376*g + 0.6299787005*b
    l, m, s = (x ** (1/3) for x in (l, m, s))
    L = 0.2104542553*l + 0.7936177850*m - 0.0040720468*s
    A = 1.9779984951*l - 2.4285922050*m + 0.4505937099*s
    B = 0.0259040371*l + 0.7827717662*m - 0.8086757660*s
    return L, math.hypot(A, B), math.degrees(math.atan2(B, A)) % 360
def oklch_to_hex(L, C, H):
    for _ in range(60):  # reduce chroma until in gamut
        a, b = C * math.cos(math.radians(H)), C * math.sin(math.radians(H))
        l = (L + 0.3963377774*a + 0.2158037573*b) ** 3
        m = (L - 0.1055613458*a - 0.0638541728*b) ** 3
        s = (L - 0.0894841775*a - 1.2914855480*b) ** 3
        rgb = (4.0767416621*l - 3.3077115913*m + 0.2309699292*s,
               -1.2684380046*l + 2.6097574011*m - 0.3413193965*s,
               -0.0041960863*l - 0.7034186147*m + 1.7076147010*s)
        if all(-1e-4 <= x <= 1 + 1e-4 for x in rgb): break
        C *= 0.95
    return "#" + "".join(f"{round(max(0, min(1, lin_to_srgb(max(0, x)))) * 255):02x}" for x in rgb)
def lum(h):
    r, g, b = (srgb_to_lin(int(h[i:i+2], 16) / 255) for i in (1, 3, 5)); return 0.2126*r + 0.7152*g + 0.0722*b
def ratio(a, b): hi, lo = sorted([lum(a), lum(b)], reverse=True); return (hi + 0.05) / (lo + 0.05)

STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
LIGHT = {50: .975, 100: .945, 200: .89, 300: .81, 400: .71, 500: .61, 600: .52, 700: .44, 800: .37, 900: .29, 950: .22}
def scale(hex_anchor, anchor_step, chroma_curve, hue_shift=0.0, light=None):
    _, C0, H0 = hex_to_oklch(hex_anchor)
    out = {}
    for s in STEPS:
        out[s] = oklch_to_hex((light or {}).get(s, LIGHT[s]), C0 * chroma_curve(s), H0 + hue_shift * (s - 500) / 450)
    out[anchor_step] = hex_anchor  # brand values are pinned exactly
    return out
taper = lambda s: {50: .12, 100: .22, 200: .42, 300: .65, 400: .85, 500: 1, 600: 1, 700: 1, 800: 1, 900: .9, 950: .8}[s]
INK, CORAL, GREY = "#1f3c6e", "#e0654c", "#f4f5f7"
blue = scale(INK, 800, taper)
coral = scale(CORAL, 500, taper, hue_shift=4, light={300: .835})  # 300 lifted so the dark-mode chart highlight clears 3:1 against blue.600
_, _, HB = hex_to_oklch(INK)
neutral = {s: oklch_to_hex(LIGHT[s] if s != 50 else .97, {50: .004, 100: .006, 200: .008, 300: .01, 400: .012, 500: .014, 600: .016, 700: .018, 800: .02, 900: .02, 950: .02}[s], HB) for s in STEPS}
neutral[50] = GREY; neutral[0] = "#ffffff"
semantic = {"success": "#1f7a4d", "warning": "#9a5b00", "danger": "#b42318", "info": blue[600]}
semantic_dark = {"success": "#5fcf95", "warning": "#f0b45a", "danger": "#ff8a7a", "info": blue[300]}

# ---------- DTCG document ----------
def c(v, desc=None):
    d = {"$type": "color", "$value": v}
    if desc: d["$description"] = desc
    return d
ref = lambda p: "{" + p + "}"
prim = {
    "blue": {str(s): c(v, "Brand ink: the die" if s == 800 else None) for s, v in blue.items()},
    "coral": {str(s): c(v, "The escaped dot: outliers and highlights only" if s == 500 else None) for s, v in coral.items()},
    "neutral": {str(s): c(neutral[s], "Light grey ground" if s == 50 else None) for s in [0] + STEPS},
    "status": {k: c(v) for k, v in semantic.items()},
    "status-dark": {k: c(v) for k, v in semantic_dark.items()},
}
ALIASES = {  # name: (light ref, dark ref)
    "bg.default": ("neutral.0", "neutral.950"),
    "bg.subtle": ("neutral.50", "neutral.900"),
    "bg.inverse": ("blue.800", "blue.100"),
    "surface.default": ("neutral.0", "neutral.900"),
    "surface.raised": ("neutral.0", "neutral.800"),
    "text.default": ("neutral.900", "neutral.50"),
    "text.muted": ("neutral.600", "neutral.300"),
    "text.brand": ("blue.800", "blue.200"),
    "text.inverse": ("neutral.0", "blue.950"),
    "text.link": ("blue.700", "blue.200"),
    "border.default": ("neutral.200", "neutral.700"),
    "border.strong": ("neutral.500", "neutral.500"),
    "action.primary": ("blue.800", "blue.200"),
    "action.primary-hover": ("blue.900", "blue.100"),
    "action.on-primary": ("neutral.0", "blue.950"),
    "action.secondary": ("blue.50", "blue.900"),
    "action.secondary-hover": ("blue.100", "blue.800"),
    "action.on-secondary": ("blue.800", "blue.100"),
    "focus.ring": ("blue.600", "blue.300"),
    "outlier.default": ("coral.500", "coral.400"),
    "outlier.subtle": ("coral.50", "coral.950"),
    "chart.base": ("blue.800", "blue.600"),
    "chart.muted": ("neutral.300", "neutral.600"),
    "chart.highlight": ("coral.500", "coral.300"),
    "chart.grid": ("neutral.100", "neutral.800"),
    "status.success": ("status.success", "status-dark.success"),
    "status.warning": ("status.warning", "status-dark.warning"),
    "status.danger": ("status.danger", "status-dark.danger"),
    "status.info": ("status.info", "status-dark.info"),
}
def nest(d, path, v):
    *a, last = path.split("."); cur = d
    for k in a: cur = cur.setdefault(k, {})
    cur[last] = v
sem_light, sem_dark = {}, {}
for name, (l, dk) in ALIASES.items():
    nest(sem_light, name, c(ref(l))); nest(sem_dark, name, c(ref(dk)))

space = {str(k): {"$type": "dimension", "$value": f"{v}px"} for k, v in
         [(0, 0), (1, 4), (2, 8), (3, 12), (4, 16), (5, 20), (6, 24), (8, 32), (10, 40), (12, 48), (16, 64), (24, 96)]}
radius = {k: {"$type": "dimension", "$value": v} for k, v in [("sm", "4px"), ("md", "8px"), ("lg", "12px"), ("xl", "20px"), ("full", "999px")]}
stroke = {k: {"$type": "dimension", "$value": v} for k, v in [("hairline", "1px"), ("default", "1.5px"), ("strong", "2px"), ("focus", "3px")]}
fonts = {"display": {"$type": "fontFamily", "$value": ["Inter Tight", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]},
         "text": {"$type": "fontFamily", "$value": ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"]},
         "mono": {"$type": "fontFamily", "$value": ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"]}}
# ratio 1.25 from 16, rounded to whole pixels
ROLES = {  # name: (family, size px, line-height, weight, tracking em)
    "display": ("display", 61, 1.0, 600, -0.035),
    "heading-1": ("display", 49, 1.05, 600, -0.03),
    "heading-2": ("display", 39, 1.1, 600, -0.025),
    "heading-3": ("display", 31, 1.15, 600, -0.02),
    "heading-4": ("display", 25, 1.2, 600, -0.015),
    "body-lg": ("text", 20, 1.55, 400, -0.005),
    "body": ("text", 16, 1.6, 400, 0),
    "label": ("text", 14, 1.3, 500, 0),
    "caption": ("text", 12, 1.4, 500, 0.01),
    "overline": ("text", 12, 1.2, 600, 0.06),
    "code": ("mono", 14, 1.5, 500, 0),
}
typography = {k: {"$type": "typography", "$value": {"fontFamily": ref(f"font.{f}"), "fontSize": f"{s}px", "lineHeight": lh, "fontWeight": w, "letterSpacing": f"{t}em"}}
              for k, (f, s, lh, w, t) in ROLES.items()}
motion = {"duration": {"fast": {"$type": "duration", "$value": "120ms"}, "base": {"$type": "duration", "$value": "200ms"}, "slow": {"$type": "duration", "$value": "320ms"}},
          "easing": {"out": {"$type": "cubicBezier", "$value": [0.2, 0.7, 0.2, 1]}, "in-out": {"$type": "cubicBezier", "$value": [0.45, 0, 0.2, 1]}}}
shadow = {"sm": {"$type": "shadow", "$value": "0 1px 2px rgb(31 60 110 / 0.08)"},
          "md": {"$type": "shadow", "$value": "0 4px 12px rgb(31 60 110 / 0.10), 0 1px 2px rgb(31 60 110 / 0.06)"},
          "lg": {"$type": "shadow", "$value": "0 12px 32px rgb(31 60 110 / 0.14)"}}
doc = {"$description": "A Bunch of Dados brand tokens. Primitives → semantic (light, dark). Components use semantic tokens only.",
       "color": prim, "semantic": {"light": sem_light, "dark": sem_dark},
       "space": space, "radius": radius, "stroke": stroke, "font": fonts, "typography": typography, "motion": motion, "shadow": shadow}
(TOK / "tokens.json").write_text(json.dumps(doc, indent=2) + "\n")

# ---------- resolve + contrast ----------
def resolve(path):
    cur = doc["color"]
    for k in path.split("."): cur = cur[k]
    return cur["$value"]
theme = {t: {n: resolve(p[i]) for n, p in ALIASES.items()} for i, t in enumerate(("light", "dark"))}
PAIRS = [("text.default", "bg.default", 4.5), ("text.default", "bg.subtle", 4.5), ("text.muted", "bg.default", 4.5), ("text.muted", "bg.subtle", 4.5),
         ("text.brand", "bg.default", 4.5), ("text.brand", "bg.subtle", 4.5), ("text.link", "bg.default", 4.5), ("text.inverse", "bg.inverse", 4.5),
         ("action.on-primary", "action.primary", 4.5), ("action.on-primary", "action.primary-hover", 4.5),
         ("action.on-secondary", "action.secondary", 4.5), ("action.on-secondary", "action.secondary-hover", 4.5),
         ("focus.ring", "bg.default", 3.0), ("border.strong", "bg.default", 3.0), ("outlier.default", "bg.default", 3.0), ("outlier.default", "bg.subtle", 3.0),
         ("chart.base", "bg.default", 3.0), ("chart.highlight", "bg.default", 3.0), ("chart.highlight", "chart.base", 3.0),
         ("status.success", "bg.default", 4.5), ("status.warning", "bg.default", 4.5), ("status.danger", "bg.default", 4.5), ("status.info", "bg.default", 4.5)]
report, failed = [], False
for t in ("light", "dark"):
    for fg, bg, need in PAIRS:
        r = ratio(theme[t][fg], theme[t][bg]); ok = r >= need; failed |= not ok
        report.append({"theme": t, "fg": fg, "bg": bg, "ratio": round(r, 2), "min": need, "pass": ok})
(TOK / "contrast.json").write_text(json.dumps(report, indent=2) + "\n")

# ---------- CSS ----------
cssname = lambda p: "--" + p.replace(".", "-")
lines = ["/* Generated by brand/scripts/build_tokens.py from brand/tokens/tokens.json. Do not edit by hand. */", ":root {"]
for grp in ("blue", "coral", "neutral", "status"):
    for k, v in prim[grp].items(): lines.append(f"  --color-{grp}-{k}: {v['$value']};")
for k, v in space.items(): lines.append(f"  --space-{k}: {v['$value']};")
for k, v in radius.items(): lines.append(f"  --radius-{k}: {v['$value']};")
for k, v in stroke.items(): lines.append(f"  --stroke-{k}: {v['$value']};")
for k, v in fonts.items(): lines.append(f"  --font-{k}: {', '.join(repr(x).replace(chr(39), chr(34)) if ' ' in x else x for x in v['$value'])};")
for k, (f, s, lh, w, t) in ROLES.items():
    lines += [f"  --type-{k}-family: var(--font-{f});", f"  --type-{k}-size: {s / 16:g}rem;", f"  --type-{k}-line-height: {lh};",
              f"  --type-{k}-weight: {w};", f"  --type-{k}-tracking: {t}em;"]
for k, v in motion["duration"].items(): lines.append(f"  --duration-{k}: {v['$value']};")
for k, v in motion["easing"].items(): lines.append(f"  --easing-{k}: cubic-bezier({', '.join(map(str, v['$value']))});")
for k, v in shadow.items(): lines.append(f"  --shadow-{k}: {v['$value']};")
def alias_block(t):
    out = []
    for n, (l, dk) in ALIASES.items():
        p = l if t == "light" else dk
        grp, step = p.split(".")
        target = f"var(--color-{'status' if grp.startswith('status') else grp}-{step})" if not grp.startswith("status-dark") else theme["dark"][n]
        out.append(f"  --color-{n.replace('.', '-')}: {target};")
    return out
lines += ["  color-scheme: light;"] + alias_block("light") + ["}", "", '[data-theme="dark"] {', "  color-scheme: dark;"] + alias_block("dark") + ["}", ""]
CSS_OUT.parent.mkdir(parents=True, exist_ok=True); CSS_OUT.write_text("\n".join(lines))

# ---------- TS ----------
ts = ["// Generated by brand/scripts/build_tokens.py from brand/tokens/tokens.json. Do not edit by hand.",
      "// `vars` are CSS custom property references for styling; `values` are resolved values for docs, charts and canvas work.", ""]
ts.append("export const palette = " + json.dumps({g: {k: v["$value"] for k, v in prim[g].items()} for g in ("blue", "coral", "neutral", "status")}, indent=2) + " as const")
ts.append("")
ts.append("export const semantic = " + json.dumps(theme, indent=2) + " as const")
ts.append("")
ts.append("export const vars = " + json.dumps({
    "color": {n: f"var(--color-{n.replace('.', '-')})" for n in ALIASES},
    "space": {k: f"var(--space-{k})" for k in space}, "radius": {k: f"var(--radius-{k})" for k in radius},
    "stroke": {k: f"var(--stroke-{k})" for k in stroke}, "font": {k: f"var(--font-{k})" for k in fonts},
    "shadow": {k: f"var(--shadow-{k})" for k in shadow}}, indent=2) + " as const")
ts.append("")
ts.append("export const typeRoles = " + json.dumps({k: {"family": f, "size": s, "lineHeight": lh, "weight": w, "tracking": t} for k, (f, s, lh, w, t) in ROLES.items()}, indent=2) + " as const")
ts.append("")
ts.append("export const scales = " + json.dumps({"space": {k: v["$value"] for k, v in space.items()}, "radius": {k: v["$value"] for k, v in radius.items()},
                                             "stroke": {k: v["$value"] for k, v in stroke.items()}, "shadow": {k: v["$value"] for k, v in shadow.items()}}, indent=2) + " as const")
ts.append("")
ts.append("export const contrast = " + json.dumps(report, indent=2) + " as const")
ts.append("")
ts.append("export type TypeRole = keyof typeof typeRoles")
ts.append("export type ThemeName = keyof typeof semantic")
TS_OUT.parent.mkdir(parents=True, exist_ok=True); TS_OUT.write_text("\n".join(ts) + "\n")


bad = [r for r in report if not r["pass"]]
for r in bad: print("FAIL", r)
print(f"{len(report) - len(bad)}/{len(report)} contrast pairs pass")
sys.exit(1 if failed else 0)
