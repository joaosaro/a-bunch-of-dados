"""Build the map for the article on the formats of Europe's top football leagues (ligas-europeias).

Usage: python3 -I scripts/build-ligas-europeias-mapa.py [--cache DIR]

Standard library only. Downloads three files from Natural Earth (about 9 MB) or reads them from DIR, where it also writes them.

Inputs: Natural Earth, 1:50 million, public domain (https://www.naturalearthdata.com/about/terms-of-use/).
- ne_50m_admin_0_countries: most countries, with Kosovo apart from Serbia.
- ne_50m_admin_0_map_units: England, Scotland, Wales, Northern Ireland, and France with Corsica and without its overseas parts.
- ne_50m_admin_0_map_subunits: Crimea only.

Rules:
- Crimea is drawn as part of Ukraine, as the UN and the EU recognise it. Natural Earth puts it in Russia.
- The Azores, Madeira and the Canary Islands are kept apart, to be drawn in a small box.
- Borders are cut into arcs between the points where three areas (or two and the sea) meet, and each arc is simplified once
  (Douglas-Peucker, TOLERANCE; CONTEXT_TOLERANCE away from the 38 countries), so that two neighbours keep the same border. Islands and holes under MIN_AREA are dropped.

Outputs:
- apps/web/src/app/(public)/publicacoes/ligas-europeias/map-data.ts: rings in longitude and latitude; the page projects them.
- apps/web/public/images/publicacoes/ligas-europeias/bola-europa.svg: the cover, the same shapes on a football.
"""

import hashlib
import json
import math
import ssl
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SLUG = "ligas-europeias"
TS_OUT = ROOT / "apps" / "web" / "src" / "app" / "(public)" / "publicacoes" / SLUG / "map-data.ts"
COVER_OUT = ROOT / "apps" / "web" / "public" / "images" / "publicacoes" / SLUG / "bola-europa.svg"

CONSULTED = "2026-12-28"
SOURCE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/"
# O ramo master muda: a soma de verificação diz se os ficheiros já não são os que se usaram.
FILES = {
    "ne_50m_admin_0_countries": "3e458fc036ad0a66411f2c1e6cac49c5d7bfb81cb1123bc513b22511a2b7fdeb",
    "ne_50m_admin_0_map_units": "b8d421aca6e9e08e8cdf09cc26af111cc3e0deba4fe915611d58ade71e8a4db0",
    "ne_50m_admin_0_map_subunits": "b1df8433477614c89e6b724990a7ab3733ec647559863321b6255c3fa3fce3ec",
}

COUNTRIES = "PRT ESP BEL NLD IRL NOR SWE DNK FIN EST LVA LTU DEU AUT CHE CZE SVK POL HUN SVN ITA GRC HRV BIH SRB KOS ALB MKD ROU BGR MDA UKR TUR".split()
UNITS = {"FRA": "FXX", "ENG": "ENG", "SCT": "SCT", "WLS": "WLS", "NIR": "NIR"}
BOX = (-32, 72, 24, 75)  # longitude e latitude mínimas e máximas, com folga para lá da moldura do mapa
FRAME = (-2150, 2150, -2300, 2250)  # km na projeção: o fundo que fica todo fora daqui não se guarda
CENTRE = (13, 52)  # centro da projeção de Lambert equivalente; o mesmo de lib/charts/leagues-map.ts
RADIUS = 6371  # km
TOLERANCE = 2.5  # km
CONTEXT_TOLERANCE = 7  # km, nas costas e fronteiras que não tocam nos 38 países
MIN_AREA = 200  # km²
MIN_ISLAND_AREA = 50  # km², para os Açores, a Madeira e as Canárias
ISLANDS = {  # longitude e latitude mínimas e máximas
    "azores": ("PRT", (-32, -24, 36, 40)),
    "madeira": ("PRT", (-18, -16, 32, 34)),
    "canaries": ("ESP", (-19, -13, 27, 30)),
}


def load(name, cache):
    path = Path(cache) / f"{name}.geojson" if cache else None
    if path and path.exists():
        body = path.read_bytes()
    else:
        with urllib.request.urlopen(f"{SOURCE}{name}.geojson", timeout=120, context=ssl.create_default_context()) as response:
            body = response.read()
        if path:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(body)
    if hashlib.sha256(body).hexdigest() != FILES[name]:
        print(f"ATENÇÃO: {name} mudou desde {CONSULTED}; confere o mapa")
    return json.loads(body)["features"]


def rings_of(feature):
    """Todos os anéis, de fora e de dentro: o desenho usa a regra par-ímpar, por isso não é preciso distingui-los."""
    geometry = feature["geometry"]
    polygons = [geometry["coordinates"]] if geometry["type"] == "Polygon" else geometry["coordinates"]
    return [[tuple(point) for point in ring] for polygon in polygons for ring in polygon]


def union(rings):
    """Junta áreas vizinhas: as arestas comuns aparecem uma vez em cada sentido e anulam-se."""
    edges = {(a, b) for ring in rings for a, b in zip(ring, ring[1:])}
    following = {}
    for a, b in edges:
        if (b, a) not in edges:
            following.setdefault(a, []).append(b)
    result = []
    while following:
        start = min(following)
        ring, here = [start], start
        while True:
            options = following[here]
            here = options.pop()
            if not options:
                following = {k: v for k, v in following.items() if v}
            ring.append(here)
            if here == start:
                break
        result.append(ring)
    return result


def clip(ring):
    x0, x1, y0, y1 = BOX
    points = ring[:-1]
    for axis, limit, side in ((0, x0, 1), (0, x1, -1), (1, y0, 1), (1, y1, -1)):
        kept = []
        for i, p in enumerate(points):
            q = points[i - 1]
            inside, before = (p[axis] - limit) * side >= 0, (q[axis] - limit) * side >= 0
            if inside != before:
                t = (limit - q[axis]) / (p[axis] - q[axis])
                kept.append((q[0] + t * (p[0] - q[0]), q[1] + t * (p[1] - q[1])))
            if inside:
                kept.append(p)
        points = kept
        if not points:
            return []
    return points + [points[0]]


def rounded(ring):
    result = []
    for x, y in ring:
        point = (round(x, 2), round(y, 2))
        if not result or result[-1] != point:
            result.append(point)
    if result and result[0] != result[-1]:
        result.append(result[0])
    return result


def project(point):
    """Lambert azimutal equivalente, em km, com o y para baixo."""
    lon, lat = math.radians(point[0] - CENTRE[0]), math.radians(point[1])
    lat0 = math.radians(CENTRE[1])
    k = math.sqrt(2 / (1 + math.sin(lat0) * math.sin(lat) + math.cos(lat0) * math.cos(lat) * math.cos(lon)))
    return (RADIUS * k * math.cos(lat) * math.sin(lon),
            -RADIUS * k * (math.cos(lat0) * math.sin(lat) - math.sin(lat0) * math.cos(lat) * math.cos(lon)))


def area(ring):
    points = [project(p) for p in ring]
    return abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(points, points[1:]))) / 2


def simplify(arc, tolerance):
    """Douglas-Peucker. Um anel fechado divide-se primeiro no ponto mais afastado do início."""
    if len(arc) < 3:
        return arc
    points = [project(p) for p in arc]
    if arc[0] == arc[-1]:
        far = max(range(len(arc)), key=lambda i: math.dist(points[0], points[i]))
        return simplify(arc[:far + 1], tolerance)[:-1] + simplify(arc[far:], tolerance)
    (ax, ay), (bx, by) = points[0], points[-1]
    length = math.dist(points[0], points[-1])
    worst, index = 0, 0
    for i in range(1, len(points) - 1):
        px, py = points[i]
        t = max(0, min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / length ** 2))
        distance = math.dist((px, py), (ax + t * (bx - ax), ay + t * (by - ay)))
        if distance > worst:
            worst, index = distance, i
    if worst <= tolerance:
        return [arc[0], arc[-1]]
    return simplify(arc[:index + 1], tolerance)[:-1] + simplify(arc[index:], tolerance)


def simplify_all(areas):
    """Simplifica cada troço de fronteira uma só vez, para dois vizinhos ficarem com a mesma linha."""
    neighbours, junctions = {}, set()
    for rings in areas.values():
        for ring in rings:
            for i, point in enumerate(ring[:-1]):
                pair = frozenset((ring[i - 1 if i else -2], ring[i + 1]))
                if neighbours.setdefault(point, pair) != pair:
                    junctions.add(point)
    done = {}

    def arc_of(arc, tolerance):
        key = min(tuple(arc), tuple(reversed(arc)))
        if key not in done:
            done[key] = simplify(list(key), tolerance)
        return done[key] if tuple(arc) == key else done[key][::-1]

    result = {}
    for code, rings in sorted(areas.items(), key=lambda item: item[0].startswith("-")):  # os 38 primeiro: mandam na linha comum
        tolerance = CONTEXT_TOLERANCE if code.startswith("-") else TOLERANCE
        result[code] = []
        for ring in rings:
            points = ring[:-1]
            starts = [i for i, p in enumerate(points) if p in junctions]
            first = starts[0] if starts else points.index(min(points))
            points = points[first:] + points[:first] + [points[first]]
            line, current = [points[0]], [points[0]]
            for point in points[1:]:
                current.append(point)
                if point in junctions or point is points[-1]:
                    line += arc_of(current, tolerance)[1:]
                    current = [point]
            if len(line) >= 4:
                result[code].append(line)
    return result


def inside(ring, box):
    x0, x1, y0, y1 = box
    return all(x0 <= x <= x1 and y0 <= y <= y1 for x, y in ring)


def in_frame(ring):
    xs, ys = zip(*(project(p) for p in ring))
    return max(xs) > FRAME[0] and min(xs) < FRAME[1] and max(ys) > FRAME[2] and min(ys) < FRAME[3]


def build(cache):
    countries, units, subunits = (load(name, cache) for name in FILES)
    by_code = {f["properties"]["ADM0_A3"]: f for f in countries}
    crimea = next(f for f in subunits if f["properties"]["SU_A3"] == "RUC")
    raw = {code: rings_of(by_code[code]) for code in COUNTRIES}
    raw["UKR"] = union(raw["UKR"] + rings_of(crimea))
    for code, unit in UNITS.items():
        raw[code] = rings_of(next(f for f in units if f["properties"]["GU_A3"] == unit))
    for code, feature in by_code.items():
        if code not in raw and code not in ("GBR", "RUS"):
            raw["-" + code] = rings_of(feature)
    raw["-RUS"] = [ring for f in subunits if f["properties"]["ADM0_A3"] == "RUS" and f["properties"]["SU_A3"] != "RUC" for ring in rings_of(f)]

    clipped = {code: [r for r in (rounded(clip(ring)) for ring in rings) if len(r) >= 4] for code, rings in raw.items()}
    before = sum(len(r) for rings in clipped.values() for r in rings)
    simple = simplify_all(clipped)
    islands = {name: [r for r in simple[code] if inside(r, box) and area(r) >= MIN_ISLAND_AREA] for name, (code, box) in ISLANDS.items()}
    apart = [ring for rings in islands.values() for ring in rings]
    boxes = [box for _, box in ISLANDS.values()]
    shapes = {}
    for code, rings in simple.items():
        rings = [r for r in rings if area(r) >= MIN_AREA and not any(inside(r, box) for box in boxes)]
        if rings:
            shapes[code] = sorted(rings, key=area, reverse=True)
    league = {code: shapes[code] for code in list(COUNTRIES) + list(UNITS)}
    around = [ring for code, rings in shapes.items() if code.startswith("-") for ring in rings]
    context = [ring for ring in around if in_frame(ring)]
    count = lambda rings: sum(len(r) for r in rings)
    print(f"pontos: {before} -> {sum(count(r) for r in league.values()) + count(context) + count(apart)}; países: {len(league)}; ilhas à parte: {({k: len(v) for k, v in islands.items()})}")
    if len(league) != 38 or not all(islands.values()):
        raise SystemExit("faltam países ou ilhas")
    return league, islands, context, around


def flat(ring):
    """Longitude e latitude em centésimos de grau, seguidas, sem repetir o ponto de fecho."""
    return "[" + ",".join(f"{round(x * 100)},{round(y * 100)}" for x, y in ring[:-1]) + "]"


def write_module(league, islands, context):
    rings = lambda items: "[" + ",".join(flat(r) for r in items) + "]"
    record = lambda items: "{\n" + "\n".join(f"  {key}: {rings(value)}," for key, value in items.items()) + "\n}"
    TS_OUT.write_text(f"""// Do not edit by hand. Gerado por scripts/build-ligas-europeias-mapa.py a partir do Natural Earth (1:50 milhões, domínio público).
// Consulta: {CONSULTED}. A Crimeia está na Ucrânia; o Natural Earth desenha-a na Rússia.

/** Um anel: longitude e latitude alternadas, em centésimos de grau, sem repetir o primeiro ponto no fim. */
export type MapRing = readonly number[]

/** Os 38 países, com os códigos de `leagues-data.ts`. Sem os Açores, a Madeira e as Canárias. */
export const leagueShapes: Readonly<Record<string, readonly MapRing[]>> = {record(league)}

/** As ilhas que vão num quadro à parte. */
export const islandShapes: Readonly<Record<'azores' | 'madeira' | 'canaries', readonly MapRing[]>> = {record(islands)}

/** Os países que não entram na comparação: só fundo. */
export const contextShapes: readonly MapRing[] = {rings(context)}
""", encoding="utf-8")
    print(f"{TS_OUT.relative_to(ROOT)}: {TS_OUT.stat().st_size / 1024:.0f} KB")


# --- capa -----------------------------------------------------------------------------------------------------------------

COVER = (1600, 727)
# A imagem aparece cortada entre 0,9:1 (destaque da primeira página) e 2,7:1 (topo do artigo no telemóvel).
COVER_CROPS = (0.9, 2.7)
BALL = 262  # raio da bola, em pontos da imagem
BALL_CENTRE = (5.5, 47.8)  # longitude e latitude no meio da bola
BALL_REACH = 2750  # km do meio à borda da bola
BALL_TURN = (32, 10, 35)  # graus: a Grã-Bretanha num gomo escuro e nenhuma costura por cima de Portugal
INK, NAVY, BLUE, DEEP, CORAL = "#262c35", "#1f3a6e", "#85a2d4", "#5577b5", "#e0654c"


def on_ball(point):
    """Um ponto do mapa na bola: a distância ao centro passa a ângulo, como se a Europa a cobrisse de um lado ao outro.
    Devolve também se fica do lado de cá."""
    lon, lat, lat0 = math.radians(point[0] - BALL_CENTRE[0]), math.radians(point[1]), math.radians(BALL_CENTRE[1])
    x, y = math.cos(lat) * math.sin(lon), math.cos(lat0) * math.sin(lat) - math.sin(lat0) * math.cos(lat) * math.cos(lon)
    far = math.atan2(math.hypot(x, y), math.sin(lat0) * math.sin(lat) + math.cos(lat0) * math.cos(lat) * math.cos(lon)) * RADIUS / BALL_REACH
    out = BALL * (math.sin(far * math.pi / 2) if far < 1 else 1 + (far - 1) / 5) / (math.hypot(x, y) or 1)
    return COVER[0] / 2 + out * x, COVER[1] / 2 - out * y, far < 1


def ball_path(rings):
    parts = []
    for ring in rings:
        points = [on_ball(p) for p in ring[:-1]]
        if any(near for _, _, near in points):
            parts.append("M" + "L".join(f"{x:.1f} {y:.1f}" for x, y, _ in points) + "Z")
    return "".join(parts)


def ball_panels():
    """Os pentágonos e as costuras do lado de cá da bola: um icosaedro com os vértices cortados a um terço de cada aresta."""
    unit = lambda v: tuple(c / math.hypot(*v) for c in v)
    between = lambda a, b, t: unit(tuple(p * (1 - t) + q * t for p, q in zip(a, b)))
    arc = lambda a, b: [between(a, b, i / 10) for i in range(11)]
    seen = lambda v: f"{COVER[0] / 2 + BALL * v[0]:.1f} {COVER[1] / 2 - BALL * v[1]:.1f}"

    def turn(v, i, j, angle):
        v = list(v)
        v[i], v[j] = v[i] * math.cos(angle) - v[j] * math.sin(angle), v[i] * math.sin(angle) + v[j] * math.cos(angle)
        return tuple(v)

    golden = (1 + math.sqrt(5)) / 2
    corners = [unit(v) for a in (1, -1) for b in (golden, -golden) for v in ((0, a, b), (a, b, 0), (b, 0, a))]
    spin, tilt, yaw = map(math.radians, BALL_TURN)
    start = math.atan2(1, golden)  # um pentágono de frente, antes de rodar
    corners = [turn(turn(turn(turn(v, 1, 2, start), 0, 1, spin), 1, 2, tilt), 2, 0, yaw) for v in corners]
    edge = min(math.dist(corners[0], v) for v in corners[1:])
    near = lambda a, b: abs(math.dist(a, b) - edge) < 1e-6
    pentagons, seams = [], []
    for v in corners:
        cuts = [between(v, u, 1 / 3) for u in corners if near(v, u)]
        ring = [cuts.pop()]
        while cuts:
            cuts.sort(key=lambda p: -math.dist(ring[-1], p))
            ring.append(cuts.pop())
        points = [p for a, b in zip(ring, ring[1:] + ring[:1]) for p in arc(a, b)[:-1]]
        if max(p[2] for p in points) > 0:
            pentagons.append("M" + "L".join(seen(p if p[2] >= 0 else unit((p[0], p[1], 0))) for p in points) + "Z")
    for i, a in enumerate(corners):
        for b in corners[i + 1:]:
            points = [p for p in arc(between(a, b, 1 / 3), between(a, b, 2 / 3)) if p[2] >= 0] if near(a, b) else []
            if len(points) > 1:
                seams.append("M" + "L".join(map(seen, points)))
    return "".join(pentagons), "".join(seams)


def write_cover(league, around):
    """A Europa nos gomos de uma bola, no meio do campo. Só Portugal tem outra cor: a capa não responde à pergunta do título."""
    width, height = COVER
    x, y = width / 2, height / 2
    if BALL > min(height * COVER_CROPS[0], width / COVER_CROPS[1]) / 2 - 20:
        sys.exit("capa: a bola fica cortada")
    land = ball_path(ring for code, rings in league.items() if code != "PRT" for ring in rings) + ball_path(around)
    portugal = ball_path(league["PRT"])
    pentagons, seams = ball_panels()
    stripes = "".join(f'<rect x="{i}" width="160" height="{height}" fill="#cfe5cb"/>' for i in range(0, width, 320))
    COVER_OUT.parent.mkdir(parents=True, exist_ok=True)
    COVER_OUT.write_text(f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}" role="img" aria-label="Uma bola de futebol no meio do campo, com o mapa da Europa desenhado nos gomos e Portugal a coral">
<!-- Do not edit by hand. Gerado por scripts/build-ligas-europeias-mapa.py; fronteiras do Natural Earth, domínio público. -->
<defs>
<clipPath id="ball"><circle cx="{x}" cy="{y}" r="{BALL}"/></clipPath>
<clipPath id="dark"><path d="{pentagons}"/></clipPath>
<radialGradient id="shade" cx=".36" cy=".3" r=".78"><stop offset=".55" stop-color="{NAVY}" stop-opacity="0"/><stop offset="1" stop-color="{NAVY}" stop-opacity=".26"/></radialGradient>
<path id="land" d="{land}" stroke-width="1.6" stroke-linejoin="round" fill-rule="evenodd"/>
</defs>
<rect width="{width}" height="{height}" fill="#d9ebd5"/>{stripes}
<g fill="none" stroke="#ffffff" stroke-width="7"><path d="M{x} 0V{height}M60 0V{height}M1540 0V{height}M60 150H260V577H60M1540 150H1340V577H1540"/><circle cx="{x}" cy="{y}" r="330"/></g>
<g clip-path="url(#ball)">
<circle cx="{x}" cy="{y}" r="{BALL}" fill="#ffffff"/>
<use href="#land" fill="{BLUE}" stroke="#ffffff"/>
<g clip-path="url(#dark)"><rect width="{width}" height="{height}" fill="{NAVY}"/><use href="#land" fill="{DEEP}" stroke="{NAVY}"/></g>
<path d="{portugal}" fill="{CORAL}" stroke="#ffffff" stroke-width="2" stroke-linejoin="round" fill-rule="evenodd"/>
<path d="{seams}{pentagons}" fill="none" stroke="{NAVY}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="{x}" cy="{y}" r="{BALL}" fill="url(#shade)"/>
</g>
<circle cx="{x}" cy="{y}" r="{BALL}" fill="none" stroke="{INK}" stroke-width="5"/>
</svg>
""", encoding="utf-8")
    print(f"{COVER_OUT.relative_to(ROOT)}: {COVER_OUT.stat().st_size / 1024:.0f} KB")


def main():
    cache = sys.argv[sys.argv.index("--cache") + 1] if "--cache" in sys.argv else None
    league, islands, context, around = build(cache)
    write_module(league, islands, context)
    write_cover(league, around)


if __name__ == "__main__":
    main()
