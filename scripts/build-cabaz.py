"""Build the data for the article on the CPI basket (cabaz-inflacao).

Usage: python3 -I scripts/build-cabaz.py [--cache DIR]

Standard library only. With --cache, INE JSON responses are read from (and
written to) DIR, because the INE API can take several minutes to answer.

Outputs:
- apps/web/public/data/cabaz-inflacao/*.csv
- apps/web/src/app/(public)/publicacoes/cabaz-inflacao/basket-data.ts

Class weights in the old COICOP (1999, 12 classes) are not available in any
current INE database table. They were transcribed from INE PDFs, one source per
year (see COICOP99_SOURCES); years with no primary source are left out on
purpose. Weights in ECOICOP 2 (13 classes, 2015–2026), the annual price indices and
the monthly special aggregates come straight from the INE API.
"""

import csv
import json
import ssl
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSV_DIR = ROOT / "apps" / "web" / "public" / "data" / "cabaz-inflacao"
TS_OUT = ROOT / "apps" / "web" / "src" / "app" / "(public)" / "publicacoes" / "cabaz-inflacao" / "basket-data.ts"

INE = "https://www.ine.pt/ine/json_indicador/pindica.jsp?op=2&varcd={code}&Dim1=T&lang=PT"
INE_WEIGHTS = "0014675"  # Ponderador IPC – Base 2025, ECOICOP 2, 2015–2026
INE_INDEX = "0014641"  # IPC base 2025, anual, por classe ECOICOP 2
INE_AGGREGATES = "0014640"  # IPC base 2025, mensal, agregados especiais
INE_NEW_RENTS = "0014698"  # Valor mediano das rendas de novos contratos, €/m², anual, Metodologia 2026
# Censos: renda média mensal dos alojamentos arrendados (2021, 2011, 2001) e casas arrendadas por escalão de renda e
# época de celebração do contrato (2021).
INE_CENSUS_AVG_RENT = {"2021": "0012522", "2011": "0006995", "2001": "0000777"}
INE_CENSUS_RENT_BY_EPOCH = "0012508"
INE_CENSUS_RENTED_AREA = "0012526"  # Censos 2021: casas arrendadas por área útil (e renda, grupo socioeconómico)
INE_MONTHLY_URL = "https://www.ine.pt/ine/json_indicador/pindica.jsp?op=2&varcd={code}&Dim1=T&Dim2=PT&lang=PT"
# Concelhos comparados com o país: o INE usa códigos diferentes nos Censos 2021 e nas rendas dos novos contratos
# (NUTS 2024), por isso cada um tem os dois.
LOCAL_RENTS = [
    {"name": "Lisboa", "census": "1106", "newRents": "1A01106"},
    {"name": "Porto", "census": "1312", "newRents": "11A1312"},
]
HISTORY_YEARS =["1948", "1975", "1990", "2000", "2015", "2025"]  # anos da «máquina do tempo»
AGGREGATES_FROM = "2018-01"  # um ano antes do primeiro mês mostrado, para a variação homóloga
MONTHLY_TS_OUT = TS_OUT.parent / "monthly-data.ts"
HOUSING_TS_OUT = TS_OUT.parent / "housing-data.ts"
EUROSTAT = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/{dataset}?{query}"
HBS_QUERY = "geo=PT"  # hbs_str_t211: estrutura da despesa de consumo das famílias (IDEF), ‰
TENURE_QUERY = "geo=PT&rskpovth=TOTAL&hhcomp=TOTAL&unit=PC"  # ilc_lvho02: regime de ocupação, % da população
PT_MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"]
INE_ATT = "https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui={}&att_display=n&att_download=y"
DOCMET = "https://www.ine.pt/publicacoes/DOCMET_PDF_246_1_0.pdf"

# Old COICOP, ‰ of the total, as printed by INE (1 decimal).
COICOP99 = {
    2002: [200.8, 30.2, 69.7, 100.3, 80.6, 56.4, 191.3, 34.4, 50.1, 15.0, 107.9, 63.4],
    2008: [191.4, 29.5, 65.9, 105.8, 76.0, 55.1, 206.0, 28.2, 46.9, 18.2, 112.7, 64.3],
    2009: [189.4, 30.5, 51.9, 107.5, 61.3, 84.0, 160.6, 32.8, 67.3, 23.0, 108.0, 83.7],
    2012: [178.5, 33.5, 45.3, 120.5, 60.4, 81.7, 175.9, 31.0, 61.9, 23.2, 106.1, 81.9],
    2013: [196.1, 35.8, 66.6, 92.9, 63.8, 70.2, 143.4, 36.9, 78.6, 15.6, 94.9, 105.2],
    2014: [211.8, 37.9, 69.4, 91.3, 64.0, 72.0, 126.5, 36.3, 79.4, 15.7, 90.8, 105.0],
    2015: [215.7, 41.4, 70.9, 96.5, 65.0, 61.0, 134.3, 36.9, 76.9, 17.8, 82.7, 100.9],
    2016: [207.9, 40.2, 69.0, 102.7, 62.4, 63.4, 139.6, 36.8, 72.2, 16.7, 85.5, 103.6],
    2017: [203.9, 38.6, 73.6, 99.8, 61.7, 59.0, 153.5, 34.3, 71.8, 15.9, 88.2, 99.8],
    2018: [204.6, 36.5, 74.0, 97.9, 60.8, 62.6, 157.7, 31.3, 74.2, 15.2, 86.7, 98.6],
    2019: [202.1, 38.0, 71.9, 98.5, 61.0, 63.6, 158.0, 30.1, 76.4, 15.2, 85.1, 100.2],
    2020: [199.3, 37.2, 70.8, 91.9, 58.6, 67.4, 162.7, 29.4, 67.9, 20.0, 90.6, 104.2],
    2021: [224.4, 42.4, 52.8, 103.3, 71.3, 71.0, 144.0, 31.6, 66.6, 21.2, 60.9, 110.5],
    2022: [219.5, 38.3, 54.1, 96.5, 72.4, 68.7, 151.3, 30.9, 61.9, 19.7, 81.6, 105.0],
    2023: [219.3, 35.9, 58.6, 103.3, 74.7, 67.7, 144.4, 30.8, 63.2, 18.5, 77.2, 106.2],
    2024: [221.2, 35.7, 64.1, 87.4, 65.8, 68.3, 148.1, 28.7, 60.5, 18.9, 103.6, 97.8],
    2025: [225.2, 34.6, 60.1, 101.8, 56.7, 71.9, 149.8, 27.8, 63.4, 17.0, 92.9, 99.0],
}

COICOP99_SOURCES = {
    2002: ("INE, Documento metodológico IPC 2008, anexo base 2002, Quadro 7", DOCMET),
    2008: ("INE, destaque IPC janeiro 2009, pesos anteriores (série 2002 = 100)", INE_ATT.format(62096293)),
    2009: ("INE, destaque IPC janeiro 2009", INE_ATT.format(62096293)),
    2012: ("INE, destaque IPC janeiro 2013, pesos anteriores (série 2008 = 100)", INE_ATT.format(153438747)),
    2013: ("INE, destaque IPC janeiro 2013", INE_ATT.format(153438747)),
    2014: ("INE, destaque IPC janeiro 2014", INE_ATT.format(212754432)),
    2015: ("INE, destaque IPC janeiro 2015", INE_ATT.format(225821228)),
    2016: ("INE, destaque IPC janeiro 2016", INE_ATT.format(252527047)),
    2017: ("INE, destaque IPC janeiro 2017", INE_ATT.format(284381453)),
    2018: ("INE, destaque IPC janeiro 2018", INE_ATT.format(318438899)),
    2019: ("INE, destaque IPC janeiro 2019", INE_ATT.format(358281104)),
    2020: ("INE, destaque IPC fevereiro 2020", INE_ATT.format(422952463)),
    2021: ("INE, destaque IPC novembro 2021", INE_ATT.format(534973368)),
    2022: ("INE, destaque IPC dezembro 2022", INE_ATT.format(593306191)),
    2023: ("INE, destaque IPC setembro 2023", INE_ATT.format(630907862)),
    2024: ("INE, destaque IPC janeiro 2024", INE_ATT.format(651417467)),
    2025: ("INE, destaque IPC fevereiro 2025", INE_ATT.format(716869690)),
}

COICOP99_NAMES = [
    "Produtos alimentares e bebidas não alcoólicas",
    "Bebidas alcoólicas e tabaco",
    "Vestuário e calçado",
    "Habitação, água, eletricidade, gás e outros combustíveis",
    "Acessórios para o lar, equipamento doméstico e manutenção corrente da habitação",
    "Saúde",
    "Transportes",
    "Comunicações",
    "Lazer, recreação e cultura",
    "Educação",
    "Restaurantes e hotéis",
    "Bens e serviços diversos",
]

# IPC vs IHPC, 2025, ‰ (INE, destaque IPC fevereiro 2025, Quadro 2).
HICP_2025 = [211.4, 33.0, 60.4, 91.4, 53.4, 65.5, 148.8, 25.0, 47.2, 15.3, 157.7, 90.8]

# Subgroups (4 digits) charted in the article: the largest changes 2015 → 2026.
SUBGROUP_LIMIT = 8


def fetch_ine(code, cache, url=INE, geo=None):
    """Com `geo`, pede só essa localização (Dim2) e guarda-a num ficheiro de cache próprio."""
    if geo:
        url = url.replace("Dim2=PT", f"Dim2={geo}")
    path = cache / f"ine_{code[-5:]}{f'_{geo}' if geo else ''}.json" if cache else None
    if path and path.exists():
        return json.loads(path.read_text(encoding="utf-8"))[0]
    request = urllib.request.Request(url.format(code=code), headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(request, timeout=900, context=ssl.create_default_context()) as response:
        body = response.read()
    if path:
        path.write_bytes(body)
    return json.loads(body)[0]


def fetch_eurostat(dataset, query, cache):
    path = cache / f"estat_{dataset}.json" if cache else None
    if path and path.exists():
        data = json.loads(path.read_text(encoding="utf-8"))
    else:
        request = urllib.request.Request(EUROSTAT.format(dataset=dataset, query=query), headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(request, timeout=300, context=ssl.create_default_context()) as response:
            body = response.read()
        if path:
            path.write_bytes(body)
        data = json.loads(body)
    ids, sizes = data["id"], data["size"]
    cats = {dim: list(data["dimension"][dim]["category"]["index"]) for dim in ids}
    values = {}
    for key, value in data["value"].items():
        position, coords = int(key), []
        for size in reversed(sizes):
            coords.append(position % size)
            position //= size
        coords.reverse()
        values[tuple(cats[dim][coords[i]] for i, dim in enumerate(ids))] = value
    return values, data.get("updated")


def permille(value):
    return round(int(value) / 10000, 4)


def parse_month(key):
    """INE monthly keys: «Setembro de 2026» or period codes such as «S3A202609». Returns «2026-09»."""
    key = key.strip()
    if key.startswith("S3A") and len(key) == 9:
        return f"{key[3:7]}-{key[7:9]}"
    name, _, year = key.lower().partition(" de ")
    return f"{int(year):04d}-{PT_MONTHS.index(name) + 1:02d}"


def month_range(start, end):
    year, month = map(int, start.split("-"))
    out = []
    while f"{year:04d}-{month:02d}" <= end:
        out.append(f"{year:04d}-{month:02d}")
        year, month = (year + 1, 1) if month == 12 else (year, month + 1)
    return out


def monthly_set(data, start=None, names=None, weights=None):
    """Compact monthly series: {start, end, items: {code: {name, weight, values}}}, Portugal only."""
    series, labels = {}, {}
    for key, rows in data["Dados"].items():
        month = parse_month(key)
        for row in rows:
            if row.get("geocod") != "PT" or not row.get("valor"):
                continue
            code = "00" if row["dim_3"] == "T" else row["dim_3"]
            series.setdefault(code, {})[month] = round(float(row["valor"]), 3)
            labels[code] = row["dim_3_t"]
    detailed = [m for code, values in series.items() if code != "00" for m in values]
    first = start or min(detailed)
    last = max(m for values in series.values() for m in values)
    months = month_range(first, last)
    items = {
        code: {
            "name": (names or {}).get(code, labels[code]),
            "weight": (weights or {}).get(code),
            "values": [values.get(m) for m in months],
        }
        for code, values in sorted(series.items())
    }
    return {"start": first, "end": last, "items": items}


def main():
    cache = None
    if "--cache" in sys.argv:
        cache = Path(sys.argv[sys.argv.index("--cache") + 1])
        cache.mkdir(parents=True, exist_ok=True)

    for year, values in COICOP99.items():
        total = sum(values)
        if abs(total - 1000) > 0.3:
            raise SystemExit(f"COICOP 1999 {year}: soma {total:.1f}")

    weights = fetch_ine(INE_WEIGHTS, cache)
    ecoicop = []
    for year, rows in weights["Dados"].items():
        for row in rows:
            code = row["dim_3"]
            if code == "T" or not row.get("valor"):
                continue
            ecoicop.append({"year": int(year), "code": code, "name": row["dim_3_t"], "weight": permille(row["valor"])})
    ecoicop.sort(key=lambda row: (row["year"], row["code"]))

    for year in sorted({row["year"] for row in ecoicop}):
        total = sum(row["weight"] for row in ecoicop if row["year"] == year and len(row["code"]) == 2)
        if abs(total - 1000) > 0.01:
            raise SystemExit(f"ECOICOP 2 {year}: soma {total}")

    index = fetch_ine(INE_INDEX, cache)
    indices = []
    for year in ("2015", "2024", "2025"):
        for row in index["Dados"][year]:
            if row["geocod"] == "PT" and len(row["dim_3"]) <= 2:
                indices.append({"year": int(year), "code": "00" if row["dim_3"] == "T" else row["dim_3"], "index": float(row["valor"])})
    indices.sort(key=lambda row: (row["year"], row["code"]))
    # Total index in the first and last years of the old COICOP series, to express a basket in euros of either year.
    total_indices = {
        year: float(row["valor"])
        for year in (str(min(COICOP99)), str(max(COICOP99)))
        for row in index["Dados"][year]
        if row["geocod"] == "PT" and row["dim_3"] == "T"
    }

    # Annual index in reference years, every level, Portugal. Names from the latest weights, else from the index.
    history_values, history_names = {}, {}
    for year in HISTORY_YEARS:
        for row in index["Dados"][year]:
            if row["geocod"] != "PT" or not row.get("valor"):
                continue
            code = "00" if row["dim_3"] == "T" else row["dim_3"]
            history_values.setdefault(code, {})[year] = float(row["valor"])
            history_names[code] = row["dim_3_t"]
    latest_names = {row["code"]: row["name"] for row in ecoicop if row["year"] == max(r["year"] for r in ecoicop)}
    history = [
        {
            "code": code,
            "name": "Total" if code == "00" else latest_names.get(code, history_names[code]),
            "values": [values.get(year) for year in HISTORY_YEARS],
        }
        for code, values in sorted(history_values.items())
    ]
    if any(row["values"][-1] is None for row in history):
        raise SystemExit("Histórico: falta o índice de 2025 nalguma categoria")

    by_key = {(row["year"], row["code"]): row for row in ecoicop}
    subgroups = []
    for (year, code), row in by_key.items():
        if year != 2026 or len(code) != 4:
            continue
        start = by_key.get((2015, code))
        subgroups.append({"code": code, "name": row["name"], "from": start["weight"] if start else 0.0, "to": row["weight"]})
    subgroups.sort(key=lambda row: row["to"] - row["from"])
    movers = subgroups[:SUBGROUP_LIMIT] + subgroups[-SUBGROUP_LIMIT:]

    CSV_DIR.mkdir(parents=True, exist_ok=True)
    with open(CSV_DIR / "ponderadores-classes-coicop-2002-2025.csv", "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle, lineterminator="\n")
        writer.writerow(["ano", "codigo", "classe", "peso_permilagem", "fonte", "url"])
        for year, values in COICOP99.items():
            for i, value in enumerate(values):
                writer.writerow([year, f"{i + 1:02d}", COICOP99_NAMES[i], f"{value:.1f}", *COICOP99_SOURCES[year]])
    with open(CSV_DIR / "ponderadores-ecoicop2-2015-2026.csv", "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle, lineterminator="\n")
        writer.writerow(["ano", "codigo", "designacao", "nivel", "peso_permilagem"])
        levels = {2: "classe", 3: "grupo", 4: "subgrupo", 5: "subclasse"}
        for row in ecoicop:
            writer.writerow([row["year"], row["code"], row["name"], levels[len(row["code"])], f"{row['weight']:.4f}"])
    with open(CSV_DIR / "indices-precos-classes-2015-2025.csv", "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle, lineterminator="\n")
        writer.writerow(["ano", "codigo", "indice_2025_100"])
        for row in indices:
            writer.writerow([row["year"], row["code"], row["index"]])

    with open(CSV_DIR / "indices-precos-1948-2025.csv", "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle, lineterminator="\n")
        writer.writerow(["codigo", "categoria", *[f"indice_{year}" for year in HISTORY_YEARS]])
        for row in history:
            writer.writerow([row["code"], row["name"], *["" if value is None else value for value in row["values"]]])
    (TS_OUT.parent / "price-history-data.ts").write_text(
        "// Generated by scripts/build-cabaz.py. Do not edit by hand.\n"
        f"// INE data last updated {index['DataUltimoAtualizacao']}.\n"
        "import type { PriceHistoryRow } from '@/lib/cabaz/types'\n\n"
        f"export const priceHistoryYears = [{', '.join(HISTORY_YEARS)}] as const\n\n"
        "/** IPC anual por categoria ECOICOP 2, Portugal, 2025 = 100 (INE BD 0014641), séries retropoladas pelo INE. */\n"
        f"export const priceHistory: readonly PriceHistoryRow[] = {json.dumps(history, ensure_ascii=False, separators=(',', ':'))}\n",
        encoding="utf-8",
    )

    classes99 = [
        {"year": year, "code": f"{i + 1:02d}", "weight": value}
        for year, values in COICOP99.items()
        for i, value in enumerate(values)
    ]
    classes2 = [{"year": r["year"], "code": r["code"], "weight": round(r["weight"], 1)} for r in ecoicop if len(r["code"]) == 2]
    names2 = {r["code"]: r["name"] for r in ecoicop if len(r["code"]) == 2 and r["year"] == 2026}

    def ts(value):
        return json.dumps(value, ensure_ascii=False, indent=2)

    TS_OUT.parent.mkdir(parents=True, exist_ok=True)
    TS_OUT.write_text(
        "// Generated by scripts/build-cabaz.py. Do not edit by hand.\n"
        f"// INE data last updated {weights['DataUltimoAtualizacao']} (weights) and {index['DataUltimoAtualizacao']} (indices).\n"
        "import type { ClassIndex, ClassWeight, SubgroupChange } from '@/lib/cabaz/types'\n\n"
        "/** IPC weights, old COICOP (12 classes), ‰. Transcribed from INE PDFs; gaps are years with no primary source. */\n"
        f"export const coicopWeights: readonly ClassWeight[] = {ts(classes99)}\n\n"
        "/** IPC weights, ECOICOP 2 (13 classes), ‰. INE BD 0014675; 2015–2025 reclassified by INE. */\n"
        f"export const ecoicopWeights: readonly ClassWeight[] = {ts(classes2)}\n\n"
        f"export const ecoicopClassNames: Record<string, string> = {ts(names2)}\n\n"
        "/** IHPC weights 2025 by old COICOP class, ‰ (INE destaque IPC fevereiro 2025). */\n"
        f"export const hicpWeights2025: readonly number[] = {ts(HICP_2025)}\n\n"
        "/** Subgroups (ECOICOP 2, 4 digits) with the largest change in weight, 2015 → 2026, ‰. */\n"
        f"export const subgroupChanges: readonly SubgroupChange[] = {ts(movers)}\n\n"
        "/** Annual IPC by ECOICOP 2 class, Portugal, 2025 = 100 (INE BD 0014641). Code 00 = total. */\n"
        f"export const classIndices: readonly ClassIndex[] = {ts(indices)}\n\n"
        "/** Annual IPC total, Portugal, 2025 = 100 (INE BD 0014641), first and last years of the old COICOP series. */\n"
        f"export const totalIndices: Readonly<Record<number, number>> = {ts(total_indices)}\n",
        encoding="utf-8",
    )
    print(f"{len(classes99)} COICOP rows, {len(ecoicop)} ECOICOP rows, {len(indices)} indices, {len(movers)} subgroups")

    # Monthly series: special aggregates (embedded in the page) and every product (static JSON).
    aggregates_raw = fetch_ine(INE_AGGREGATES, cache, INE_MONTHLY_URL)
    aggregates = monthly_set(aggregates_raw, start=AGGREGATES_FROM)
    # Annual index for every category (all levels, every year the INE publishes), for the explorer and the
    # product calculator. Loaded by the page as static JSON.
    latest_year = max(row["year"] for row in ecoicop)
    latest_weights = {row["code"]: round(row["weight"], 2) for row in ecoicop if row["year"] == latest_year}
    latest_weights["00"] = 1000.0
    annual = {}
    for year, rows in index["Dados"].items():
        for row in rows:
            if row["geocod"] == "PT" and row.get("valor"):
                code = "00" if row["dim_3"] == "T" else row["dim_3"]
                annual.setdefault(code, {})[int(year)] = float(row["valor"])
    first_year, last_year = min(min(v) for v in annual.values()), max(max(v) for v in annual.values())
    products = {
        "start": first_year,
        "end": last_year,
        "items": {
            code: {
                "name": "Total" if code == "00" else latest_names.get(code, history_names.get(code, code)),
                "weight": latest_weights.get(code),
                "values": [values.get(year) for year in range(first_year, last_year + 1)],
            }
            for code, values in sorted(annual.items())
        },
    }
    # Products (subclasses) and total, 2015 onwards, embedded in the page for the «what rose most» chart.
    everyday_from = 2015
    everyday = {
        "start": everyday_from,
        "end": last_year,
        "items": {
            code: {"name": item["name"], "values": item["values"][everyday_from - first_year :]}
            for code, item in products["items"].items()
            if code == "00" or len(code) == 5
        },
    }
    (TS_OUT.parent / "everyday-prices-data.ts").write_text(
        "// Generated by scripts/build-cabaz.py. Do not edit by hand.\n"
        f"// INE data last updated {index['DataUltimoAtualizacao']}.\n"
        "import type { AnnualIndexSet } from '@/lib/cabaz/everyday'\n\n"
        f"/** IPC anual por produto (subclasse ECOICOP 2) e total (00), Portugal, {everyday_from}–{last_year}, 2025 = 100. INE 0014641. */\n"
        f"export const productIndices: AnnualIndexSet = {json.dumps(everyday, ensure_ascii=False, separators=(',', ':'))}\n",
        encoding="utf-8",
    )
    (CSV_DIR / "ipc-anual-por-produto.json").write_text(json.dumps(products, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"annual products {first_year}–{last_year} ({len(products['items'])} codes)")

    with open(CSV_DIR / "ipc-mensal-agregados.csv", "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle, lineterminator="\n")
        writer.writerow(["mes", "codigo", "agregado", "indice_2025_100"])
        months = month_range(aggregates["start"], aggregates["end"])
        for code, item in aggregates["items"].items():
            for month, value in zip(months, item["values"]):
                if value is not None:
                    writer.writerow([month, code, item["name"], value])

    MONTHLY_TS_OUT.write_text(
        "// Generated by scripts/build-cabaz.py. Do not edit by hand.\n"
        f"// INE data last updated {aggregates_raw['DataUltimoAtualizacao']}.\n"
        "import type { MonthlyIndexSet } from '@/lib/cabaz/monthly'\n\n"
        "/** IPC mensal por agregados especiais, Portugal, 2025 = 100 (INE BD 0014640). Código 00 = total. */\n"
        f"export const aggregateIndices: MonthlyIndexSet = {json.dumps(aggregates, ensure_ascii=False, indent=2)}\n",
        encoding="utf-8",
    )
    print(f"aggregates {aggregates['start']}–{aggregates['end']} ({len(aggregates['items'])} series)")

    # Housing: IPC weights by group of class 04, household spending with imputed rents (HBS) and tenure (EU-SILC).
    housing_groups = [
        {"year": row["year"], "code": row["code"], "weight": round(row["weight"], 1)}
        for row in ecoicop
        if row["code"] in ("04", "041", "043", "044", "045")
    ]
    hbs, hbs_updated = fetch_eurostat("hbs_str_t211", HBS_QUERY, cache)
    hbs_codes = {"CP04": "total", "CP041": "actualRent", "CP042": "imputedRent", "CP043": "maintenance", "CP044": "water", "CP045": "energy"}
    hbs_rows = []
    for year in sorted({key[-1] for key in hbs}):
        row = {"year": int(year)}
        for code, name in hbs_codes.items():
            row[name] = hbs.get(("A", code, "PM", "PT", year))
        if row["total"] is not None:
            hbs_rows.append(row)
    tenure, tenure_updated = fetch_eurostat("ilc_lvho02", TENURE_QUERY, cache)
    tenure_codes = {"OWN": "owner", "OWN_L": "ownerWithLoan", "OWN_NL": "ownerNoLoan", "RENT": "tenant", "RENT_MKT": "tenantMarket", "RENT_FR": "tenantReduced"}
    tenure_rows = []
    for year in sorted({key[-1] for key in tenure}):
        row = {"year": int(year), **{name: tenure.get(("A", "TOTAL", "TOTAL", code, "PC", "PT", year)) for code, name in tenure_codes.items()}}
        if row["tenant"] is not None:
            tenure_rows.append(row)
    def new_rents_of(raw, geo):
        return sorted(
            ({"year": int(year), "median": float(row["valor"])} for year, rows in raw["Dados"].items() for row in rows if row["geocod"] == geo and row.get("valor")),
            key=lambda row: row["year"],
        )

    def census_epochs_of(raw, geo):
        return [
            {"epoch": r["dim_4_t"], "bracket": r["dim_3_t"], "count": int(r["valor"]) if r.get("valor") else 0}
            for rows in raw["Dados"].values()
            for r in rows
            if r["geocod"] == geo and r["dim_4_t"] != "Total" and r["dim_3_t"] != "Total"
        ]

    def census_areas_of(raw, geo):
        return [
            {"bracket": r["dim_3_t"], "count": int(r["valor"]) if r.get("valor") else 0}
            for rows in raw["Dados"].values()
            for r in rows
            if r["geocod"] == geo and r["dim_4_t"] == "Total" and r["dim_5_t"] == "Total" and r["dim_3_t"] != "Total"
        ]

    new_rents_raw = fetch_ine(INE_NEW_RENTS, cache, INE_MONTHLY_URL)
    new_rents = new_rents_of(new_rents_raw, "PT")
    census_avg = []
    for year, code in INE_CENSUS_AVG_RENT.items():
        raw = fetch_ine(code, cache, INE_MONTHLY_URL)
        value = next(float(r["valor"]) for rows in raw["Dados"].values() for r in rows if r["geocod"] == "PT" and r.get("valor"))
        census_avg.append({"year": int(year), "average": value})
    census_avg.sort(key=lambda row: row["year"])
    census_epochs = census_epochs_of(fetch_ine(INE_CENSUS_RENT_BY_EPOCH, cache, INE_MONTHLY_URL), "PT")
    census_areas = census_areas_of(fetch_ine(INE_CENSUS_RENTED_AREA, cache, INE_MONTHLY_URL), "PT")
    local_rents = [
        {
            "name": place["name"],
            "newLease": new_rents_of(fetch_ine(INE_NEW_RENTS, cache, INE_MONTHLY_URL, place["newRents"]), place["newRents"]),
            "rentsByEpoch": census_epochs_of(fetch_ine(INE_CENSUS_RENT_BY_EPOCH, cache, INE_MONTHLY_URL, place["census"]), place["census"]),
            "rentedAreas": census_areas_of(fetch_ine(INE_CENSUS_RENTED_AREA, cache, INE_MONTHLY_URL, place["census"]), place["census"]),
        }
        for place in LOCAL_RENTS
    ]
    for place in local_rents:
        if not all(place.values()):
            raise SystemExit(f"{place['name']}: falta uma das séries de rendas")
    with open(CSV_DIR / "habitacao-cabaz-e-despesa.csv", "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle, lineterminator="\n")
        writer.writerow(["fonte", "ano", "componente", "valor", "unidade"])
        for row in housing_groups:
            writer.writerow(["INE IPC ponderadores (0014675)", row["year"], row["code"], row["weight"], "permilagem"])
        for row in hbs_rows:
            for name in hbs_codes.values():
                if row[name] is not None:
                    writer.writerow(["Eurostat hbs_str_t211", row["year"], name, row[name], "permilagem"])
        for row in tenure_rows:
            for name in tenure_codes.values():
                if row[name] is not None:
                    writer.writerow(["Eurostat ilc_lvho02", row["year"], name, row[name], "% da população"])
        for row in new_rents:
            writer.writerow(["INE rendas de novos contratos (0014698)", row["year"], "medianNewLeaseRent", row["median"], "€/m²"])
        for row in census_avg:
            writer.writerow(["INE Censos, renda média mensal", row["year"], "averageRentAllContracts", row["average"], "€/mês"])
        for row in census_areas:
            writer.writerow(["INE Censos 2021 (0012526)", 2021, f"área {row['bracket']}", row["count"], "n.º de alojamentos arrendados"])
        for row in census_epochs:
            writer.writerow(["INE Censos 2021 (0012508)", 2021, f"{row['epoch']} | {row['bracket']}", row["count"], "n.º de alojamentos"])
        for place in local_rents:
            where = f"concelho de {place['name']}"
            for row in place["newLease"]:
                writer.writerow([f"INE rendas de novos contratos (0014698), {where}", row["year"], "medianNewLeaseRent", row["median"], "€/m²"])
            for row in place["rentedAreas"]:
                writer.writerow([f"INE Censos 2021 (0012526), {where}", 2021, f"área {row['bracket']}", row["count"], "n.º de alojamentos arrendados"])
            for row in place["rentsByEpoch"]:
                writer.writerow([f"INE Censos 2021 (0012508), {where}", 2021, f"{row['epoch']} | {row['bracket']}", row["count"], "n.º de alojamentos"])
    HOUSING_TS_OUT.write_text(
        "// Generated by scripts/build-cabaz.py. Do not edit by hand.\n"
        f"// Eurostat hbs_str_t211 updated {hbs_updated}; ilc_lvho02 updated {tenure_updated}.\n"
        "import type { ClassWeight } from '@/lib/cabaz/types'\n\n"
        "/** Pesos no IPC da classe 04 e dos seus grupos (041 rendas, 043 manutenção, 044 água e outros, 045 energia), ‰. INE 0014675. */\n"
        f"export const housingWeights: readonly ClassWeight[] = {json.dumps(housing_groups, ensure_ascii=False)}\n\n"
        "/** Estrutura da despesa de consumo das famílias (Inquérito às Despesas das Famílias), habitação, ‰. Eurostat hbs_str_t211. */\n"
        f"export const householdHousingSpending = {json.dumps(hbs_rows, ensure_ascii=False, indent=2)} as const\n\n"
        "/** Regime de ocupação da habitação, % da população. Eurostat ilc_lvho02 (EU-SILC). */\n"
        f"export const housingTenure = {json.dumps(tenure_rows, ensure_ascii=False, indent=2)} as const\n\n"
        f"/** Valor mediano das rendas de novos contratos de arrendamento, Portugal, €/m² (INE 0014698, atualizado {new_rents_raw['DataUltimoAtualizacao']}). */\n"
        f"export const newLeaseRents = {json.dumps(new_rents, ensure_ascii=False)} as const\n\n"
        "/** Renda média mensal dos alojamentos familiares clássicos arrendados (todos os contratos), €, Censos (INE 0000777, 0006995, 0012522). */\n"
        f"export const censusAverageRents = {json.dumps(census_avg, ensure_ascii=False)} as const\n\n"
        "/** Censos 2021: alojamentos arrendados por época de celebração do contrato e escalão de renda mensal (INE 0012508). */\n"
        f"export const censusRentsByEpoch = {json.dumps(census_epochs, ensure_ascii=False)} as const\n\n"
        "/** Censos 2021: alojamentos arrendados por escalão de área útil (INE 0012526), pela ordem do INE. */\n"
        f"export const censusRentedAreas = {json.dumps(census_areas, ensure_ascii=False)} as const\n\n"
        "/** Concelhos de Lisboa e Porto: rendas dos novos contratos (€/m²) e as duas tabelas dos Censos 2021, como as do país. */\n"
        f"export const localRents = {json.dumps(local_rents, ensure_ascii=False)} as const\n",
        encoding="utf-8",
    )
    print(f"housing: {len(housing_groups)} IPC rows, HBS {[r['year'] for r in hbs_rows]}, tenure {[r['year'] for r in tenure_rows]}")


if __name__ == "__main__":
    main()
