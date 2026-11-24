"""brand/logo.html: construction, family, rules. Inlines the real files from brand/logo/."""
import ast, pathlib, re
D = pathlib.Path(__file__).resolve().parent.parent; L = D/"logo"
INK, ACC = "#1f3c6e", "#e0654c"
def inl(name, color=None, uid=""):
    s = (L/name).read_text().replace('role="img" aria-labelledby="t"', 'aria-hidden="true" focusable="false"')
    s = re.sub(r"<title[^>]*>.*?</title>", "", s).replace('xmlns="http://www.w3.org/2000/svg" ', "")
    return s.replace("currentColor", color) if color else s
# construction drawing: read the REGULAR rule set straight from build_logo.py so the two never drift
_src = ast.parse((D/"scripts"/"build_logo.py").read_text())
_node = next(n.value for n in _src.body if isinstance(n, ast.Assign) and getattr(n.targets[0], "id", "") == "REGULAR")  # REGULAR = dict(r=…, g=…)
REG = {k.arg: ast.literal_eval(k.value) for k in _node.keywords}
r, g, pad, rd = REG["r"], REG["g"], REG["pad"], REG["rd"]; s=2*r+g; B=2*pad+2*s+2*r; c0=pad+r; dx,dy=c0+3*s,c0-s; R=rd+g
sym = inl("symbol.svg")
inner = re.search(r'viewBox="[^"]+"[^>]*>(.*)</svg>', sym, re.S).group(1)
guides = "".join(f'<line x1="{c0+i*s}" y1="-12" x2="{c0+i*s}" y2="{B+4}" class="gd"/><line x1="-4" y1="{c0+i*s}" x2="{B+12}" y2="{c0+i*s}" class="gd"/>' for i in range(3))
guides += f'<line x1="{c0}" y1="{c0+2*s}" x2="{dx+4}" y2="{dy-4}" class="dg"/>'
guides += f'<circle cx="{c0+2*s}" cy="{c0}" r="{r}" class="slot"/>'
guides += f'<circle cx="{dx}" cy="{dy}" r="{R}" class="bite"/>'
lbl = lambda x,y,t,a="start": f'<text x="{x}" y="{y}" text-anchor="{a}" class="lb">{t}</text>'
guides += lbl(c0+s/2, -13.5, "step s = 2r + g", "middle") + lbl(dx+R+1.5, dy+1, "bite = dot + g") + lbl(c0+2*s, c0+r+4.2, "empty slot", "middle") + lbl(B+1.5, B+3.5, "B = 2·pad + 2s + 2r")
construction = f'<svg viewBox="-8 -18 76 66" role="img" aria-label="Construction drawing of the symbol"><g opacity=".9">{inner}</g>{guides}</svg>'
html = (D/"scripts"/"logo.tpl.html").read_text()
rep = {
 "{{CONSTRUCTION}}": construction,
 "{{SYM}}": inl("symbol.svg"), "{{SYMS}}": inl("symbol-small.svg"), "{{MONO}}": inl("symbol-mono.svg", INK),
 "{{REV}}": inl("symbol-reversed.svg"), "{{H}}": inl("lockup-horizontal.svg"), "{{HREV}}": inl("lockup-horizontal-reversed.svg"),
 "{{HMONO}}": inl("lockup-horizontal-mono.svg", INK), "{{ST}}": inl("lockup-stacked.svg"), "{{APP}}": inl("app-icon.svg"),
 "{{F16}}": inl("symbol-small.svg"), "{{F32}}": inl("symbol.svg"), "{{WM}}": inl("wordmark.svg"),
 "{{CLEAR}}": inl("lockup-horizontal.svg"), "{{DONT1}}": inl("symbol.svg").replace(ACC, "#2fa36b"),
 "{{DONT2}}": inl("lockup-horizontal.svg"), "{{DONT3}}": inl("symbol.svg"), "{{DONT4}}": inl("symbol-mono.svg", INK),
}
for k,v in rep.items(): html = html.replace(k, v)
(D/"logo.html").write_text(html); print("ok", B, s)
