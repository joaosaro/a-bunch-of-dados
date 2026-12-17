"""Build the data for the article on rents and wages (rendas-evolucao).

Usage: python3 -I scripts/build-rendas-evolucao.py [--cache DIR]

Standard library only. With --cache, downloads are read from (and written to) DIR: the INE server limits the number of
requests per minute, so the first run pauses between downloads.

Places: Portugal and the municipalities of Lisboa, Porto, Coimbra, Braga and Faro.

Inputs:
- Stock (every lease in force): INE, Censos 2001, 2011 and 2021, mean monthly rent (0000777, 0006995, 0012522) and
  dwellings by rent bracket and lease period (0003888, 0006333, 0012508). The INE computes the mean from the brackets:
  each bracket counts as a fixed value (see BRACKET_VALUES, copied from the formula in the metadata of each indicator).
- Stock before 2001: INE, Censos 1991 (regional volumes, table 3.13.1, and Portugal, table 3.13) and Censos 1981
  (Portugal, table 3.22), scanned PDFs, transcribed below; every row adds up to its printed total. In 1991 the table only
  covers tenants who were economically active. In 1981 the municipal table was not published.
- Flow (new leases): INE, median rent per m², Metodologia 2021 (0009631, 2017–2023; 0012600, 2020–2024) and
  Metodologia 2026 (0014698, yearly, 2020–2025; 0014696, last 12 months, quarterly).
- New leases, number per year: INE 0009632 (2017–2023) and 0012601 (2020–2024), Metodologia 2021, and 0014697 (2020–2025),
  Metodologia 2026. Only used to infer the 2025 stock.
- Social housing: INE, Censos 2021, dwellings by rent support and lease period (0012529).
- Wages: Quadros de Pessoal, full-time employees, October, by place of work. Mean by municipality: INE 0001982
  (2004–2012), 0009047 (2011–2022), 0012656 (2021–2024); PORDATA table 282 (1991, 2002 and, for Portugal, 2010),
  transcribed below. Median by municipality: INE 0013008 (2021–2024). National median, mainland, 2002–2024: the CSV of
  salario-minimo-mediana-media. National mean used as the shape for the missing years: salarios-1988-2025.csv.
- Wages in 2025 (estimate): the 2024 value times the national change of the mean gross monthly pay, every component, sector
  and firm size (INE 0011137). The same method is tested on every earlier year with known wages.
- Consumer price index, total and rents: the CSV of lei-das-rendas (INE 0014641).

Outputs:
- apps/web/public/data/rendas-evolucao/*.csv (real values: euros of 2025, deflated by the yearly mean of the total CPI)
- apps/web/src/app/(public)/publicacoes/rendas-evolucao/rents-wages-data.ts
"""

import csv
import json
import re
import ssl
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "apps" / "web" / "public" / "data"
CSV_DIR = DATA / "rendas-evolucao"
TS_OUT = ROOT / "apps" / "web" / "src" / "app" / "(public)" / "publicacoes" / "rendas-evolucao" / "rents-wages-data.ts"

CONSULTED = "2026-12-15"
INE = "https://www.ine.pt/ine/json_indicador/pindica.jsp?op=2&varcd={code}&Dim1=T{geo}&lang=PT"
PAUSE = 2  # segundos entre pedidos ao INE

# Código do concelho (DICOFRE). Nas séries por NUTS, o INE junta-lhe o prefixo da NUTS III, que muda com a versão.
PLACES = {"Portugal": "PT", "Lisboa": "1106", "Porto": "1312", "Coimbra": "0603", "Braga": "0303", "Faro": "0805"}
CITIES = [place for place in PLACES if place != "Portugal"]

CENSUS_MEAN = {2001: "0000777", 2011: "0006995", 2021: "0012522"}
CENSUS_BRACKETS = {2001: "0003888", 2011: "0006333", 2021: "0012508"}
CENSUS_YEARS = (2001, 2011, 2021)
# Valor que o INE dá a cada escalão para calcular a renda média (campo «Fórmula» da metainformação), por ordem crescente.
BRACKET_VALUES = {
    2001: [7.5, 20, 30, 47.5, 80, 125, 175, 225, 275, 350, 450, 600],
    2011: [10, 27.5, 42.5, 62.5, 87.5, 125, 175, 250, 350, 450, 575, 780],
    2021: [10, 35, 62.5, 87.5, 125, 175, 250, 350, 450, 575, 825, 1200],
}
# Épocas do contrato que formam os contratos recentes em cada Censo. A janela de 10 anos é a única comum aos três.
RECENT = {
    (2001, "10 anos"): ["Após 1990"],
    (2011, "10 anos"): ["2001 - 2005", "2006 - 2011"],
    (2021, "10 anos"): ["Entre 2012 e 2016", "Entre 2017 e 2021"],
    (2011, "5 anos"): ["2006 - 2011"],
    (2021, "5 anos"): ["Entre 2017 e 2021"],
}

ESCUDOS_PER_EURO = 200.482
# Escalões em contos (mil escudos). O escalão aberto vale 1,2 vezes o limite inferior, a regra implícita nas fórmulas do
# INE (2001: 600/498,80; 2011: 780/650; 2021: 1200/1000); nos outros, o ponto médio.
BOUNDS_1991 = [0, 1, 3, 7, 12, 20, 30, 45, 70]
BOUNDS_1981 = [0, 0.5, 1, 3, 5, 7, 9, 12, 15]
OPEN_BRACKET = 1.2
# Censos 1991, quadro 3.13.1 (páginas do PDF: Norte, 113-114; Centro, 98; Lisboa e Vale do Tejo, 65; Algarve, 42) e 3.13
# (Portugal, 68).
# Alojamentos clássicos arrendados, ocupados como residência habitual, de titulares economicamente ativos.
CENSUS_1991 = {
    "Portugal": (545710, [57595, 115887, 148807, 81721, 59446, 40343, 28320, 9977, 3614]),
    "Lisboa": (70159, [8264, 14741, 22593, 12239, 5414, 2540, 2100, 1269, 999]),
    "Porto": (31923, [3855, 8586, 9319, 3656, 2359, 1343, 1426, 976, 403]),
    "Coimbra": (8889, [902, 1718, 1932, 1051, 1079, 934, 939, 321, 13]),
    "Braga": (9760, [893, 1698, 2051, 1424, 1375, 1477, 752, 69, 21]),
    "Faro": (4162, [297, 741, 966, 557, 439, 389, 469, 273, 31]),
}
# Censos 1981, Portugal, quadro 3.22 (página 93 do PDF): total (mobilados + não mobilados) e titulares inativos (não dependentes,
# dependentes e outros), para medir quanto a renda média muda quando só se contam os ativos.
CENSUS_1981_ALL = [
    (30550, [5934, 4633, 10140, 4627, 2027, 1063, 754, 491, 881]),
    (1044040, [363376, 279403, 294012, 66711, 22382, 9798, 4967, 1956, 1435]),
]
CENSUS_1981_INACTIVE = [
    (4935, [2068, 983, 1075, 440, 159, 86, 60, 23, 41]),
    (785, [135, 113, 239, 122, 73, 32, 28, 17, 26]),
    (172, [27, 25, 58, 21, 15, 5, 4, 6, 11]),
    (246438, [140300, 61096, 37058, 5248, 1551, 635, 294, 155, 101]),
    (19560, [7586, 5320, 4959, 1011, 323, 153, 114, 58, 36]),
    (4054, [1893, 977, 881, 154, 76, 34, 22, 10, 7]),
]

# PORDATA, quadro 282 («Ganho médio mensal ... total e por sexo», municípios), exportação para Excel, 2026-12-15.
# Fonte original: GEP/MTSSS, Quadros de Pessoal. 1991: março; 2002 e 2010: outubro.
PORDATA_MEAN = {
    1991: {"Portugal": 405.1, "Lisboa": 576.6, "Porto": 453.7, "Coimbra": 385.3, "Braga": 325.8, "Faro": 451.5},
    2002: {"Portugal": 817.4, "Lisboa": 1248.6, "Porto": 974.9, "Coimbra": 794.6, "Braga": 697.3, "Faro": 828.8},
    2010: {"Portugal": 1075.3},  # o INE (0001982) não publica o valor do país em 2010
}
WAGE_INDICATORS = ("0001982", "0009047", "0012656")  # a mais recente prevalece nos anos comuns
MEDIAN_INDICATOR = "0013008"
PAYMENTS = 14  # salários por ano; a renda paga-se 12 vezes (lib/housing/effort.ts, monthlyEquivalent)
RENT_AREA = 70  # m², a mesma área de casa-em-anos-de-salario
FLOW_YEARS_WITH_WAGES = range(2017, 2026)
PAY_INDICATOR = "0011137"  # remuneração bruta mensal média por trabalhador (DMR e CGA)
ESTIMATED_YEAR = 2025  # os Quadros de Pessoal acabam no ano anterior
FLOW_START, FLOW_END = 2017, 2025
# Inferência da renda média de todos os contratos em meados de 2025 (o Censo foi a 19 de abril de 2021).
# Parte de cada ano nas duas janelas: a que o Censo de 2021 chama «2017 a 2021» e a que vai do Censo a meados de 2025.
CENSUS_WINDOW = {2017: 1, 2018: 1, 2019: 1, 2020: 1, 2021: 0.3}
INFERRED_WINDOW = {2021: 0.7, 2022: 1, 2023: 1, 2024: 1, 2025: 0.5}
EXIT_YEARS = 4.2 / 10  # as saídas medem-se entre dois Censos (10 anos) e aplicam-se a 4,2 anos
# Grupos de contratos pela idade em cada Censo: os antigos, os de 5 a 30 anos e os de menos de ~5 anos. A parte de cada grupo
# de 2011 que ainda existia em 2021 dá o ritmo das saídas.
AGE_2011 = {"old": ["Antes de 1975", "1975 - 1986", "1987 - 1990"], "middle": ["1991 - 2000", "2001 - 2005"], "young": ["2006 - 2011"]}
LEFT_2021 = {"old": ["Antes de 1987", "Entre 1987 e 1990"], "middle": ["Entre 1991 e 2005"], "young": ["Entre 2006 e 2011"]}
AGE_2021 = {
    "old": ["Antes de 1987", "Entre 1987 e 1990"],
    "middle": ["Entre 1991 e 2005", "Entre 2006 e 2011", "Entre 2012 e 2016"],
    "young": ["Entre 2017 e 2021"],
}
LINK_YEAR = 2020  # ano em que se ligam as duas metodologias do fluxo; a sensibilidade usa todos os anos comuns


def fetch_ine(code, cache, geo=None):
    name = f"ine-{code}{'-' + geo if geo else ''}.json"
    path = Path(cache) / name if cache else None
    if path and path.exists():
        return json.loads(path.read_text(encoding="utf-8"))[0]
    url = INE.format(code=code, geo=f"&Dim2={geo}" if geo else "")
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (a-bunch-of-dados)"})
    for attempt in range(6):
        time.sleep(PAUSE * (1 + 3 * attempt))
        try:
            with urllib.request.urlopen(request, timeout=600, context=ssl.create_default_context()) as response:
                body = response.read().decode("utf-8")
            break
        except urllib.error.HTTPError as error:
            if error.code != 429 or attempt == 5:
                raise
    payload = json.loads(body)
    if "Dados" not in payload[0]:
        raise ValueError(f"INE {code} {geo}: {body[:300]}")
    if path:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(body, encoding="utf-8")
    return payload[0]


def read_csv(path):
    with open(path, newline="", encoding="utf-8") as handle:
        return list(csv.DictReader(handle))


def by_place(payload, keep=lambda row: True):
    """{período: {local: valor}} para os seis locais."""
    out = {}
    for period, rows in payload["Dados"].items():
        for row in rows:
            code = row["geocod"]
            for place, wanted in PLACES.items():
                match = code == wanted or (place != "Portugal" and len(code) == 7 and code.endswith(wanted))
                if match and row.get("valor") and keep(row):
                    out.setdefault(period, {})[place] = float(row["valor"])
    return out


def lower_bound(label):
    numbers = [float(n.replace(",", ".")) for n in re.findall(r"\d+(?:,\d+)?", label)]
    return 0.0 if label.startswith("Menos") else numbers[0]


def weighted_mean(counts, values):
    return sum(n * v for n, v in zip(counts, values)) / sum(counts)


def quantile(counts, bounds, q=0.5):
    """Quantil interpolado dentro do escalão (distribuição uniforme). Devolve (valor, limite inferior, limite superior)."""
    target, seen = sum(counts) * q, 0
    for index, count in enumerate(counts):
        if seen + count >= target:
            low = bounds[index]
            if index + 1 == len(bounds):
                return None, low, None
            high = bounds[index + 1]
            return low + (high - low) * (target - seen) / count, low, high
        seen += count
    raise ValueError("Distribuição vazia")


def spread(counts, bounds, weight=1.0, factor=1.0):
    """Casas por escalão, com peso, e rendas atualizadas por `factor`: [(de, até, casas)]. O escalão aberto só fecha a lista."""
    tops = [*bounds[1:], bounds[-1] * 2]
    return [(low * factor, high * factor, count * weight) for low, high, count in zip(bounds, tops, counts)]


def mixed_median(parts):
    """Mediana de várias distribuições por escalões juntas (uniforme dentro de cada escalão)."""
    target = sum(count for *_, count in parts) / 2
    below = lambda rent: sum(count * min(1, max(0, (rent - low) / (high - low))) for low, high, count in parts)
    low, high = 0.0, max(top for _, top, _ in parts)
    for _ in range(60):
        middle = (low + high) / 2
        low, high = (middle, high) if below(middle) < target else (low, middle)
    return low


def bracket_values(bounds):
    return [(a + b) / 2 for a, b in zip(bounds, bounds[1:])] + [bounds[-1] * OPEN_BRACKET]


def add(*rows):
    return [sum(values) for values in zip(*rows)]


def drop_lowest(counts, amount):
    """Retira `amount` casas, a começar pelas rendas mais baixas."""
    out = []
    for count in counts:
        removed = min(count, amount)
        out.append(count - removed)
        amount -= removed
    return out


def anchored(shape, start, end):
    """Anos entre dois pontos observados, com a forma de `shape` e o desvio repartido de forma geométrica."""
    (y0, v0), (y1, v1) = start, end
    drift = (v1 / v0) / (shape[y1] / shape[y0])
    return {
        year: v0 * shape[year] / shape[y0] * drift ** ((year - y0) / (y1 - y0)) for year in range(y0 + 1, y1)
    }


def checked(rows):
    for total, counts in rows:
        if sum(counts) != total:
            raise ValueError(f"Transcrição dos Censos: {sum(counts)} != {total}")
    return add(*(counts for _, counts in rows))


def write(name, header, rows):
    with open(CSV_DIR / name, "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(header)
        writer.writerows(rows)


def main():
    cache = sys.argv[sys.argv.index("--cache") + 1] if "--cache" in sys.argv else None

    # Preços no consumidor (total e rendas)
    cpi, cpi_rents = {}, {}
    for row in read_csv(DATA / "lei-das-rendas" / "renda-real-1976-2025.csv"):
        cpi[int(row["ano"])] = float(row["ipc_total_2025_100"])
        cpi_rents[int(row["ano"])] = float(row["ipc_rendas_2025_100"])
    real = lambda value, year: value / cpi[year] * 100  # preços de 2025

    # Stock: renda média e casas por escalão de renda e época do contrato
    stock = {place: {} for place in PLACES}
    for year, code in CENSUS_MEAN.items():
        for place, value in by_place(fetch_ine(code, cache))[str(year)].items():
            stock[place][year] = value
    brackets, bounds = {}, {}
    for year, code in CENSUS_BRACKETS.items():
        for place, geo in PLACES.items():
            table = {}
            for row in fetch_ine(code, cache, geo)["Dados"][str(year)]:
                if row["dim_3_t"].strip() != "Total":
                    table.setdefault(row["dim_4_t"].strip(), {})[lower_bound(row["dim_3_t"])] = int(float(row.get("valor") or 0))
            bounds[year] = sorted(table["Total"])
            brackets[year, place] = {
                period: [counts.get(low, 0) for low in bounds[year]] for period, counts in table.items()
            }
    mean_of = lambda counts, year: weighted_mean(counts, BRACKET_VALUES[year])

    euros = lambda contos: contos * 1000 / ESCUDOS_PER_EURO
    values_1991 = [euros(value) for value in bracket_values(BOUNDS_1991)]
    values_1981 = [euros(value) for value in bracket_values(BOUNDS_1981)]
    stock_1991 = {place: weighted_mean(checked([row]), values_1991) for place, row in CENSUS_1991.items()}
    all_1981, inactive_1981 = checked(CENSUS_1981_ALL), checked(CENSUS_1981_INACTIVE)
    stock_1981 = weighted_mean(all_1981, values_1981)
    active_1981 = weighted_mean([a - b for a, b in zip(all_1981, inactive_1981)], values_1981)

    estimates = {}
    for place in PLACES:
        for start, end in zip(CENSUS_YEARS, CENSUS_YEARS[1:]):
            estimates.setdefault(place, {}).update(
                anchored(cpi_rents, (start, stock[place][start]), (end, stock[place][end]))
            )

    # Salários
    national = {int(row["ano"]): row for row in read_csv(DATA / "casa-em-anos-de-salario" / "salarios-1988-2025.csv")}
    shape = {year: float(row["ganho_medio_eur_mes"]) for year, row in national.items()}
    mean_wage = {place: {} for place in PLACES}
    for code in WAGE_INDICATORS:
        for period, values in by_place(fetch_ine(code, cache)).items():
            for place, value in values.items():
                mean_wage[place][int(period)] = (value, "observado", f"INE {code}")
    for year, values in PORDATA_MEAN.items():
        for place, value in values.items():
            mean_wage[place].setdefault(year, (value, "observado", "PORDATA, quadro 282 (GEP/MTSSS)"))
    # Erro do recuo de um ano com a variação nacional, medido nos anos em que o valor do concelho é conhecido.
    backcast = []
    for place in CITIES:
        for year in range(2004, 2024):
            ratio = mean_wage["Portugal"][year][0] / mean_wage["Portugal"][year + 1][0]
            backcast.append((abs(mean_wage[place][year + 1][0] * ratio / mean_wage[place][year][0] - 1), place, year))
    for place in PLACES:
        mean_wage[place][2001] = (
            mean_wage[place][2002][0] * shape[2001] / shape[2002], "estimativa",
            "PORDATA 2002 recuada um ano com a variação nacional (2001 não tem inquérito; interpolação 2000-2002)",
        )
        gap = anchored(shape, (2002, mean_wage[place][2002][0]), (2004, mean_wage[place][2004][0]))
        mean_wage[place][2003] = (gap[2003], "estimativa", "Entre 2002 (PORDATA) e 2004 (INE), com a forma da série nacional")
    median_wage = {place: {} for place in PLACES}
    medians = by_place(
        fetch_ine(MEDIAN_INDICATOR, cache), lambda row: row["dim_3_t"] == "HM" and row["dim_4_t"] == "2.º quartil"
    )
    for period, values in medians.items():
        for place, value in values.items():
            median_wage[place][int(period)] = value
    median_mainland = {
        year: float(row["ganho_mediano_eur_mes"]) for year, row in national.items() if row["ganho_mediano_eur_mes"]
    }
    # Salário de 2025: estimativa com a variação nacional da remuneração bruta total, e teste do método nos anos conhecidos.
    pay = {}
    for period, rows in fetch_ine(PAY_INDICATOR, cache)["Dados"].items():
        (pay[int(period)],) = [float(r["valor"]) for r in rows if r["dim_3"] == r["dim_4"] == r["dim_5"] == "T"]
    pay_growth = pay[ESTIMATED_YEAR] / pay[ESTIMATED_YEAR - 1]
    wage_tests = []
    observed_wages = [(place, "médio", {y: v[0] for y, v in mean_wage[place].items() if v[1] == "observado"}) for place in PLACES]
    observed_wages += [(place, "mediano", dict(median_wage[place])) for place in PLACES]
    observed_wages += [("Continente", "mediano", dict(median_mainland))]
    for place, measure, values in observed_wages:
        for year in range(min(pay), ESTIMATED_YEAR - 1):
            if year in values and year + 1 in values:
                estimate = values[year] * pay[year + 1] / pay[year]
                wage_tests.append((place, measure, year + 1, estimate, values[year + 1], estimate / values[year + 1] - 1))
    for place in PLACES:
        mean_wage[place][ESTIMATED_YEAR] = (
            mean_wage[place][ESTIMATED_YEAR - 1][0] * pay_growth, "estimativa",
            f"Valor de {ESTIMATED_YEAR - 1} com a variação nacional da remuneração bruta total (INE {PAY_INDICATOR}: {pay_growth - 1:+.1%})",
        )
        median_wage[place][ESTIMATED_YEAR] = median_wage[place][ESTIMATED_YEAR - 1] * pay_growth
    median_mainland[ESTIMATED_YEAR] = median_mainland[ESTIMATED_YEAR - 1] * pay_growth
    monthly = lambda wage: wage * PAYMENTS / 12

    # Fluxo: €/m², duas metodologias, sem emenda
    flow = {"Metodologia 2021": {}, "Metodologia 2026": {}}
    for code, method in (("0009631", "Metodologia 2021"), ("0012600", "Metodologia 2021"), ("0014698", "Metodologia 2026")):
        for period, values in by_place(fetch_ine(code, cache)).items():
            for place, value in values.items():
                known = flow[method].get((place, int(period)))
                if known and known[0] != value:
                    raise ValueError(f"{method} {place} {period}: {known[0]} != {value}")
                flow[method][place, int(period)] = known or (value, code)
    quarterly = []
    for period, values in by_place(fetch_ine("0014696", cache)).items():
        quarter = f"{period[-4:]}-Q{period[0]}"
        quarterly += [(quarter, place, values[place]) for place in PLACES]
    quarterly.sort(key=lambda row: (row[0], list(PLACES).index(row[1])))

    CSV_DIR.mkdir(parents=True, exist_ok=True)
    consulted = f"Consulta: {CONSULTED}"

    # 1. Stock
    stock_rows = [("Portugal", 1981, stock_1981, "observado", "INE, Censos 1981, Portugal, quadro 3.22 (ponto médio dos escalões)")]
    for place in PLACES:
        stock_rows.append((place, 1991, stock_1991[place], "observado só ativos",
                           "INE, Censos 1991, quadros 3.13 e 3.13.1: só titulares economicamente ativos (ponto médio dos escalões)"))
        for year in range(2001, 2022):
            if year in CENSUS_MEAN:
                stock_rows.append((place, year, stock[place][year], "observado", f"INE, Censos {year}, indicador {CENSUS_MEAN[year]}"))
            else:
                stock_rows.append((place, year, estimates[place][year], "estimativa",
                                   "Entre Censos: forma do IPC das rendas (INE 0014641), presa aos dois Censos"))
    stock_out = []
    for place, year, rent, kind, source in stock_rows:
        wage = mean_wage[place].get(year)
        stock_out.append({
            "place": place, "year": year, "rent": round(rent, 2), "realRent": round(real(rent, year), 2), "kind": kind,
            "meanWage": round(wage[0], 1) if wage else None, "wageKind": wage[1] if wage else None,
            "realMeanWage": round(real(wage[0], year), 1) if wage else None, "shareOfMean": round(rent / monthly(wage[0]), 4) if wage else None, "source": source,
        })
    write("stock-renda-media-censos.csv",
          ["local", "ano", "renda_media_eur_mes", "renda_media_eur_2025", "tipo", "ganho_medio_eur_mes", "tipo_salario",
           "ganho_medio_eur_2025", "renda_pct_salario_medio_x14_12", "fonte"],
          [[r["place"], r["year"], r["rent"], r["realRent"], r["kind"], r["meanWage"] or "", r["wageKind"] or "", r["realMeanWage"] or "",
            r["shareOfMean"] if r["shareOfMean"] is not None else "", f"{r['source']}. {consulted}"] for r in stock_out])

    # 2. Índices nacionais e por local, 2001 = 100
    index_out = []
    for place in PLACES:
        for year in range(2001, 2026):
            rent = stock[place].get(year) or estimates[place].get(year)
            wage = mean_wage[place].get(year)
            index_out.append({
                "place": place, "year": year,
                "stockRent": round(rent / stock[place][2001] * 100, 1) if rent else None,
                "cpiRents": round(cpi_rents[year] / cpi_rents[2001] * 100, 1) if place == "Portugal" else None,
                "cpi": round(cpi[year] / cpi[2001] * 100, 1) if place == "Portugal" else None,
                "meanWage": round(wage[0] / mean_wage[place][2001][0] * 100, 1) if wage else None,
                "estimated": bool(rent) and year not in CENSUS_MEAN,
                "wageEstimated": bool(wage) and wage[1] == "estimativa",
            })
            deflate = lambda value: round(value * cpi[2001] / cpi[year], 1) if value is not None else None
            row = index_out[-1]
            row.update({"realStockRent": deflate(row["stockRent"]), "realCpiRents": deflate(row["cpiRents"]),
                        "realMeanWage": deflate(row["meanWage"])})
    blank = lambda value: "" if value is None else value
    write("indices-2001-100.csv",
          ["local", "ano", "renda_media_todos_os_contratos", "ipc_rendas_so_pais", "ipc_total_so_pais", "ganho_medio", "renda_estimada",
           "salario_estimado", "renda_media_real", "ipc_rendas_real", "ganho_medio_real", "fonte"],
          [[r["place"], r["year"], blank(r["stockRent"]), blank(r["cpiRents"]), blank(r["cpi"]), blank(r["meanWage"]),
            "sim" if r["estimated"] else "não", "sim" if r["wageEstimated"] else "não",
            blank(r["realStockRent"]), blank(r["realCpiRents"]), blank(r["realMeanWage"]),
            f"INE, Censos e IPC (0014641); Quadros de Pessoal (INE, PORDATA). 2001 = 100; salários de 2001, 2003 e 2025 estimados; real: descontado o IPC total. {consulted}"]
           for r in index_out])

    # 3. Casas por escalão e época do contrato, e contratos recentes
    write("censos-casas-por-escalao-e-epoca.csv",
          ["local", "censo", "epoca_do_contrato", "escalao_desde_eur", "valor_usado_pelo_ine_eur", "casas", "fonte"],
          [[place, year, period, low, value, count, f"INE, Censos {year}, indicador {CENSUS_BRACKETS[year]}. {consulted}"]
           for year in CENSUS_YEARS for place in PLACES for period, counts in brackets[year, place].items()
           for low, value, count in zip(bounds[year], BRACKET_VALUES[year], counts)])
    recent_out = []
    for place in PLACES:
        support = {}
        for row in fetch_ine("0012529", cache, PLACES[place])["Dados"]["2021"]:
            support[row["dim_4_t"].strip(), row["dim_3_t"].strip()] = int(float(row.get("valor") or 0))
        for (year, window), periods in RECENT.items():
            counts = add(*(brackets[year, place][period] for period in periods))
            median, low, high = quantile(counts, bounds[year])
            wage = mean_wage[place][year]
            social = sum(support[period, "Renda social ou apoiada"] for period in periods) if year == 2021 else None
            recent_out.append({
                "place": place, "year": year, "window": window, "leases": sum(counts),
                "median": round(median, 1), "realMedian": round(real(median, year), 1), "low": low, "high": high,
                "q1": round(quantile(counts, bounds[year], 0.25)[0], 1),
                "q3": round(quantile(counts, bounds[year], 0.75)[0], 1) if quantile(counts, bounds[year], 0.75)[0] else None,
                "shareFrom400": round(sum(n for n, b in zip(counts, bounds[year]) if b >= 399) / sum(counts), 4),
                "shareOfMean": round(median / monthly(wage[0]), 4),
                "socialShare": round(social / sum(counts), 4) if social is not None else None,
                "medianWithoutSocial": round(quantile(drop_lowest(counts, social), bounds[year])[0], 1) if social is not None else None,
            })
    write("fluxo-contratos-recentes-censos.csv",
          ["local", "censo", "janela", "casas", "renda_mediana_interpolada_eur", "renda_mediana_eur_2025", "escalao_da_mediana_desde", "escalao_da_mediana_ate",
           "quartil_1_eur", "quartil_3_eur", "parte_com_400_eur_ou_mais", "mediana_pct_salario_medio_x14_12",
           "parte_renda_social", "mediana_sem_renda_social_limite_superior", "fonte"],
          [[r["place"], r["year"], r["window"], r["leases"], r["median"], r["realMedian"], r["low"], blank(r["high"]), r["q1"], blank(r["q3"]),
            r["shareFrom400"], r["shareOfMean"], blank(r["socialShare"]), blank(r["medianWithoutSocial"]),
            f"INE, Censos {r['year']}, indicador {CENSUS_BRACKETS[r['year']]}; mediana interpolada no escalão (cálculo nosso). {consulted}"]
           for r in recent_out])

    # 3b. Subida da renda mediana dos contratos recentes, 2001→2021. Os limites comparam os dois escalões onde caem as
    # medianas nas posições mais afastadas (fim de um escalão contra início do outro).
    rises = []
    for place in PLACES:
        first, last = (next(r for r in recent_out if (r["place"], r["year"], r["window"]) == (place, year, "10 anos"))
                       for year in (2001, 2021))
        rises.append({
            "place": place, "from": 2001, "to": 2021, "rise": round(last["median"] / first["median"] - 1, 4),
            "riseLow": round(last["low"] / first["high"] - 1, 4), "riseHigh": round(last["high"] / first["low"] - 1, 4),
            "wageRise": round(mean_wage[place][2021][0] / mean_wage[place][2001][0] - 1, 4),
        })
        rises[-1].update({
            f"real{key[0].upper()}{key[1:]}": round((1 + rises[-1][key]) * cpi[2001] / cpi[2021] - 1, 4)
            for key in ("rise", "riseLow", "riseHigh", "wageRise")
        })
    write("fluxo-contratos-recentes-subida-2001-2021.csv",
          ["local", "de", "a", "subida_renda_mediana", "subida_minima_pelos_escaloes", "subida_maxima_pelos_escaloes",
           "subida_ganho_medio", "subida_real_renda_mediana", "subida_real_minima", "subida_real_maxima", "subida_real_ganho_medio",
           "fonte"],
          [[*r.values(), "INE, Censos (0003888, 0012508), contratos com menos de ~10 anos; Quadros de Pessoal, salário de 2001 "
            f"estimado; cálculo nosso. {consulted}"] for r in rises])

    # 3c. Subida 2011→2021 da renda média, com o valor publicado e com o mesmo valor médio para 650 € ou mais nos dois Censos
    top_bracket = []
    for place in PLACES:
        top = weighted_mean(brackets[2021, place]["Total"][-2:], BRACKET_VALUES[2021][-2:])
        adjusted = weighted_mean(brackets[2011, place]["Total"], BRACKET_VALUES[2011][:-1] + [top])
        top_bracket.append({
            "place": place, "published": round(stock[place][2021] / stock[place][2011] - 1, 4),
            "sameTopBracket": round(stock[place][2021] / adjusted - 1, 4),
        })
    write("stock-subida-2011-2021-mesmo-escalao.csv",
          ["local", "subida_publicada", "subida_com_o_mesmo_valor_para_650_eur_ou_mais", "fonte"],
          [[*r.values(), f"INE, Censos 2011 e 2021 (0006995, 0012522, 0006333, 0012508); cálculo nosso. {consulted}"]
           for r in top_bracket])

    # 4. Porque sobe a renda média: contratos assinados entre os dois Censos contra contratos que já existiam
    survivors = {
        (2001, 2011): ["Antes de 1975", "1975 - 1986", "1987 - 1990", "1991 - 2000"],
        (2011, 2021): ["Antes de 1987", "Entre 1987 e 1990", "Entre 1991 e 2005", "Entre 2006 e 2011"],
    }
    drivers = []
    for place in PLACES:
        for (start, end), periods in survivors.items():
            old_all, new_all = brackets[start, place]["Total"], brackets[end, place]["Total"]
            old = add(*(brackets[end, place][period] for period in periods))
            recent = [a - b for a, b in zip(new_all, old)]
            before, after = mean_of(old_all, start), mean_of(new_all, end)
            expected = before * cpi_rents[end] / cpi_rents[start]
            share = sum(recent) / sum(new_all)
            # Decomposição clássica: contratos com menos e com mais de 10 anos em cada Censo.
            young0 = add(*(brackets[start, place][period] for period in RECENT[start, "10 anos"]))
            aged0 = [a - b for a, b in zip(old_all, young0)]
            w0 = sum(young0) / sum(old_all)
            m0, m1 = (mean_of(young0, start), mean_of(aged0, start)), (mean_of(recent, end), mean_of(old, end))
            mix = (share - w0) * ((m0[0] + m1[0]) / 2 - (m0[1] + m1[1]) / 2)
            drivers.append({
                "place": place, "from": start, "to": end, "meanBefore": round(before, 1), "meanAfter": round(after, 1),
                "cpiOnly": round(expected, 1), "newShare": round(share, 4), "newMean": round(m1[0], 1), "oldMean": round(m1[1], 1),
                "realNewMean": round(real(m1[0], end), 1), "realOldMean": round(real(m1[1], end), 1),
                "newContribution": round(share * (m1[0] - expected), 1), "oldContribution": round((1 - share) * (m1[1] - expected), 1),
                "shareUnderTenBefore": round(w0, 4), "meanUnderTenBefore": round(m0[0], 1), "meanOverTenBefore": round(m0[1], 1),
                "mixEffect": round(mix, 1), "mixShareOfChange": round(mix / (after - before), 3),
            })
    write("porque-sobe-a-renda-media.csv",
          ["local", "de", "a", "renda_media_inicial", "renda_media_final", "renda_media_se_seguisse_o_ipc_das_rendas",
           "parte_contratos_novos", "renda_media_contratos_novos", "renda_media_contratos_que_ja_existiam",
           "renda_media_contratos_novos_eur_2025", "renda_media_contratos_que_ja_existiam_eur_2025",
           "contributo_novos_acima_do_ipc_eur", "contributo_antigos_acima_do_ipc_eur", "parte_menos_10_anos_no_inicio",
           "renda_media_menos_10_anos_no_inicio", "renda_media_mais_10_anos_no_inicio", "efeito_composicao_eur",
           "efeito_composicao_parte_da_subida", "fonte"],
          [[*(r[key] for key in ("place", "from", "to", "meanBefore", "meanAfter", "cpiOnly", "newShare", "newMean", "oldMean", "realNewMean", "realOldMean",
                                 "newContribution", "oldContribution", "shareUnderTenBefore", "meanUnderTenBefore",
                                 "meanOverTenBefore", "mixEffect", "mixShareOfChange")),
            f"INE, Censos (0003888, 0006333, 0012508) e IPC das rendas (0014641); cálculo nosso com os valores por escalão do INE. {consulted}"]
           for r in drivers])

    # 5. Fluxo €/m² e quebra de metodologia
    flow_rows = sorted(
        ((place, year, method, value, code) for method, rows in flow.items() for (place, year), (value, code) in rows.items()),
        key=lambda row: (list(PLACES).index(row[0]), row[2], row[1]),
    )
    write("fluxo-renda-mediana-m2-anual.csv", ["local", "ano", "metodologia", "renda_mediana_eur_m2", "renda_mediana_eur_2025_m2", "fonte"],
          [[place, year, method, value, round(real(value, year), 2), f"INE, indicador {code} (novos contratos, mediana anual). {consulted}"]
           for place, year, method, value, code in flow_rows])
    write("fluxo-renda-mediana-m2-12-meses.csv", ["trimestre", "local", "renda_mediana_eur_m2", "fonte"],
          [[*row, f"INE, indicador 0014696 (novos contratos, últimos 12 meses, Metodologia 2026). {consulted}"] for row in quarterly])
    breaks = []
    for place in PLACES:
        for year in range(2020, 2025):
            old, new = flow["Metodologia 2021"][place, year][0], flow["Metodologia 2026"][place, year][0]
            breaks.append({"place": place, "year": year, "old": old, "new": new, "gap": round(new / old - 1, 4)})
    write("quebra-de-metodologia-2020-2024.csv", ["local", "ano", "metodologia_2021_eur_m2", "metodologia_2026_eur_m2", "diferenca", "fonte"],
          [[*r.values(), f"INE, indicadores 0012600 e 0014698. {consulted}"] for r in breaks])

    # 5a. Inferência da renda média de todos os contratos em 2025, e teste do método com os Censos
    new_counts = {"old": {}, "new": {}}
    for code, key in (("0009632", "old"), ("0012601", "old"), ("0014697", "new")):
        for period, values in by_place(fetch_ine(code, cache)).items():
            for place, value in values.items():
                new_counts[key][place, int(period)] = value

    def chained(old, new, place, year):
        """Metodologia 2021 até ao ano de ligação, Metodologia 2026 depois."""
        return old[place, year] if year <= LINK_YEAR else old[place, LINK_YEAR] * new[place, year] / new[place, LINK_YEAR]

    flow_old, flow_new = ({key: value for key, (value, _) in flow[m].items()} for m in ("Metodologia 2021", "Metodologia 2026"))

    def group(year, place, periods):
        """(casas, renda média) de um conjunto de épocas do contrato."""
        counts = add(*(brackets[year, place][period] for period in periods))
        return sum(counts), mean_of(counts, year)

    def blend(parts):
        """Renda média de vários grupos, dados como (casas, renda)."""
        return sum(n * rent for n, rent in parts) / sum(n for n, _ in parts)

    stays = {
        place: {age: group(2021, place, LEFT_2021[age])[0] / group(2011, place, AGE_2011[age])[0] for age in AGE_2011}
        for place in PLACES
    }
    recent_2001, recent_2011 = ["Após 1990"], ["2001 - 2005", "2006 - 2011"]
    recent_2021 = ["Entre 2012 e 2016", "Entre 2017 e 2021"]
    inference_tests = []
    for place in PLACES:
        # 2011→2021 e 2001→2011: sem o número de contratos novos (só existe desde 2017), a parte nova é a da década anterior.
        kept = stays[place]
        young, middle = (group(2011, place, periods) for periods in (["2006 - 2011"], ["2001 - 2005"]))
        kept_recent = (young[0] * kept["young"] + middle[0] * kept["middle"]) / (young[0] + middle[0])
        groups_2011 = [(group(2011, place, AGE_2011[age]), kept[age]) for age in AGE_2011]
        groups_2001 = [(group(2001, place, ["Antes de 1975", "Entre 1975 e 1986", "Entre 1987 e 1990"]), kept["old"]),
                       (group(2001, place, recent_2001), kept_recent)]
        for start, end, groups, signed, newest in ((2001, 2011, groups_2001, recent_2001, recent_2011),
                                                   (2011, 2021, groups_2011, recent_2011, recent_2021)):
            share = group(start, place, signed)[0] / group(start, place, ["Total"])[0]
            stayed = blend([(n * keep, rent) for (n, rent), keep in groups]) * cpi_rents[end] / cpi_rents[start]
            predicted = share * group(end, place, newest)[1] + (1 - share) * stayed
            actual = mean_of(brackets[end, place]["Total"], end)
            index_only = mean_of(brackets[start, place]["Total"], start) * cpi_rents[end] / cpi_rents[start]
            inference_tests.append({
                "place": place, "from": start, "to": end, "actual": round(actual, 1), "predicted": round(predicted, 1),
                "error": round(predicted / actual - 1, 4), "indexOnly": round(index_only, 1), "indexError": round(index_only / actual - 1, 4),
            })
    tens = lambda value: int(round(value, -1))
    worst = {place: max(abs(r["error"]) for r in inference_tests if r["place"] == place) for place in PLACES}
    inferred = []
    for place in PLACES:
        over = lambda weights, old, new: sum(chained(old, new, place, year) * w for year, w in weights.items())
        years = {"before": sum(CENSUS_WINDOW.values()), "after": sum(INFERRED_WINDOW.values())}
        rent_growth = (over(INFERRED_WINDOW, flow_old, flow_new) / years["after"]) / (over(CENSUS_WINDOW, flow_old, flow_new) / years["before"])
        count_growth = over(INFERRED_WINDOW, new_counts["old"], new_counts["new"]) / over(CENSUS_WINDOW, new_counts["old"], new_counts["new"])
        index = cpi_rents[ESTIMATED_YEAR] / cpi_rents[2021]
        groups = {age: group(2021, place, periods) for age, periods in AGE_2021.items()}
        stayed = [(n * stays[place][age] ** EXIT_YEARS, rent) for age, (n, rent) in groups.items()]
        new_leases, new_rent = groups["young"][0] * count_growth, groups["young"][1] * rent_growth
        old_rent = blend(stayed) * index
        share = new_leases / (new_leases + sum(n for n, _ in stayed))
        rent = share * new_rent + (1 - share) * old_rent
        index_only = stock[place][2021] * index
        # Margem: o maior erro do método nesse local, nunca abaixo do do país; em baixo, conta também o cenário só com o índice.
        margin = max(worst[place], worst["Portugal"])
        low, high = min(index_only, rent * (1 - margin)), rent / (1 - margin)
        wage = monthly(mean_wage[place][ESTIMATED_YEAR][0])
        base, base_real = stock[place][2021], real(stock[place][2021], 2021)
        inferred.append({
            "place": place, "year": ESTIMATED_YEAR, "rent": tens(rent), "low": tens(low), "high": tens(high), "exact": round(rent, 1),
            "indexOnly": round(index_only, 1), "margin": round(margin, 4), "newShare": round(share, 4), "newRent": round(new_rent, 1),
            "oldRent": round(old_rent, 1), "newRentGrowth": round(rent_growth - 1, 4), "newCountGrowth": round(count_growth - 1, 4),
            "rise": round(rent / base - 1, 4), "realRise": round(rent / base_real - 1, 4),
            "realRiseLow": round(low / base_real - 1, 4), "realRiseHigh": round(high / base_real - 1, 4),
            "shareOfMean": round(rent / wage, 4),
        })
    write("stock-2025-inferencia.csv",
          ["local", "ano", "renda_media_inferida_eur_mes", "minimo", "maximo", "valor_sem_arredondar", "so_com_o_indice_de_rendas", "margem",
           "parte_contratos_desde_abril_2021", "renda_desses_contratos", "renda_dos_contratos_anteriores", "subida_renda_contratos_novos",
           "variacao_numero_de_contratos_novos", "subida_nominal_desde_2021", "subida_real_desde_2021", "subida_real_minima",
           "subida_real_maxima", "pct_salario_medio_estimado_x14_12", "estado", "fonte"],
          [[*r.values(), "INFERÊNCIA NOSSA, não é um dado do INE",
            "Cálculo nosso com INE, Censos 2011 e 2021 (0006333, 0012508), novos contratos (0009631, 0012600, 0014698; número: 0009632, "
            f"0012601, 0014697) e IPC das rendas (0014641). Euros de 2025. {consulted}"] for r in inferred])
    write("stock-2025-teste-da-inferencia.csv",
          ["local", "de", "a", "renda_media_no_censo", "renda_prevista_pelo_metodo", "erro", "prevista_so_com_o_indice", "erro_so_com_o_indice", "fonte"],
          [[*r.values(), "Cálculo nosso com INE, Censos (0003888, 0006333, 0012508) e IPC das rendas (0014641). Usa informação do fim de cada "
            f"década: a renda dos contratos novos e o ritmo das saídas de 2011 a 2021. {consulted}"] for r in inference_tests])

    # 5a2. Renda mediana de todos os contratos: nos Censos, interpolada no escalão; em 2025, inferida com a mesma receita da
    # média, mas juntando as distribuições por escalão em vez das médias.
    median_stock = []
    for place in PLACES:
        for year in CENSUS_YEARS:
            value, low, high = quantile(brackets[year, place]["Total"], bounds[year])
            median_stock.append({
                "place": place, "year": year, "rent": round(value, 1), "realRent": round(real(value, year), 1), "low": low, "high": high,
                "realLow": round(real(low, year), 1), "realHigh": round(real(high, year), 1),
            })
    write("stock-renda-mediana-censos.csv",
          ["local", "ano", "renda_mediana_interpolada_eur_mes", "renda_mediana_eur_2025", "escalao_desde", "escalao_ate",
           "escalao_desde_eur_2025", "escalao_ate_eur_2025", "fonte"],
          [[*r.values(), f"INE, Censos {r['year']}, indicador {CENSUS_BRACKETS[r['year']]}; mediana interpolada no escalão (cálculo nosso). {consulted}"]
           for r in median_stock])
    counts_of = lambda year, place, periods: add(*(brackets[year, place][period] for period in periods))
    median_at = {(r["place"], r["year"]): r["rent"] for r in median_stock}
    median_tests = []
    for place in PLACES:
        kept = stays[place]
        young, middle = (group(2011, place, periods)[0] for periods in (["2006 - 2011"], ["2001 - 2005"]))
        kept_recent = (young * kept["young"] + middle * kept["middle"]) / (young + middle)
        cohorts_2001 = [(["Antes de 1975", "Entre 1975 e 1986", "Entre 1987 e 1990"], kept["old"]), (recent_2001, kept_recent)]
        cohorts_2011 = [(AGE_2011[age], kept[age]) for age in AGE_2011]
        for start, end, cohorts, signed, newest in ((2001, 2011, cohorts_2001, recent_2001, recent_2011),
                                                    (2011, 2021, cohorts_2011, recent_2011, recent_2021)):
            index = cpi_rents[end] / cpi_rents[start]
            old = [(counts_of(start, place, periods), keep) for periods, keep in cohorts]
            old_total = sum(sum(counts) * keep for counts, keep in old)
            new = counts_of(end, place, newest)

            def predict(share):
                parts = spread(new, bounds[end], share / sum(new))
                for counts, keep in old:
                    parts += spread(counts, bounds[start], keep * (1 - share) / old_total, index)
                return mixed_median(parts)

            actual = median_at[place, end]
            # `predicted`: com a parte de contratos novos medida no Censo (em 2025 vem da contagem do INE). `blind`: com a da
            # década anterior, como no teste da média.
            predicted = predict(sum(new) / sum(brackets[end, place]["Total"]))
            blind = predict(group(start, place, signed)[0] / group(start, place, ["Total"])[0])
            index_only = median_at[place, start] * index
            median_tests.append({
                "place": place, "from": start, "to": end, "actual": actual, "predicted": round(predicted, 1),
                "error": round(predicted / actual - 1, 4), "blind": round(blind, 1), "blindError": round(blind / actual - 1, 4),
                "indexOnly": round(index_only, 1), "indexError": round(index_only / actual - 1, 4),
            })
    worst_median = {place: max(abs(r["error"]) for r in median_tests if r["place"] == place) for place in PLACES}
    inferred_median = []
    for mean_row in inferred:
        place = mean_row["place"]
        index = cpi_rents[ESTIMATED_YEAR] / cpi_rents[2021]
        parts = spread(counts_of(2021, place, AGE_2021["young"]), bounds[2021], 1 + mean_row["newCountGrowth"], 1 + mean_row["newRentGrowth"])
        for age, periods in AGE_2021.items():
            parts += spread(counts_of(2021, place, periods), bounds[2021], stays[place][age] ** EXIT_YEARS, index)
        rent, index_only = mixed_median(parts), median_at[place, 2021] * index
        margin = max(worst_median[place], worst_median["Portugal"])
        base_real = real(median_at[place, 2021], 2021)
        inferred_median.append({
            "place": place, "year": ESTIMATED_YEAR, "rent": tens(rent), "low": tens(min(index_only, rent * (1 - margin))),
            "high": tens(rent / (1 - margin)), "exact": round(rent, 1), "indexOnly": round(index_only, 1), "margin": round(margin, 4),
            "newShare": mean_row["newShare"], "realRise": round(rent / base_real - 1, 4),
        })
    write("stock-2025-mediana-inferencia.csv",
          ["local", "ano", "renda_mediana_inferida_eur_mes", "minimo", "maximo", "valor_sem_arredondar", "so_com_o_indice_de_rendas", "margem",
           "parte_contratos_desde_abril_2021", "subida_real_desde_2021", "estado", "fonte"],
          [[*r.values(), "INFERÊNCIA NOSSA, não é um dado do INE",
            "Cálculo nosso com INE, Censos 2011 e 2021 (0006333, 0012508), novos contratos (0009631, 0012600, 0014698; número: 0009632, "
            f"0012601, 0014697) e IPC das rendas (0014641). Euros de 2025. {consulted}"] for r in inferred_median])
    write("stock-2025-mediana-teste-da-inferencia.csv",
          ["local", "de", "a", "renda_mediana_no_censo", "prevista_com_a_parte_nova_do_censo", "erro", "prevista_com_a_parte_nova_da_decada_anterior",
           "erro_com_a_parte_nova_da_decada_anterior", "prevista_so_com_o_indice", "erro_so_com_o_indice", "fonte"],
          [[*r.values(), "Cálculo nosso com INE, Censos (0003888, 0006333, 0012508) e IPC das rendas (0014641). Usa informação do fim de cada "
            f"década. A margem de 2025 vem da coluna «erro». {consulted}"] for r in median_tests])

    # 5b. Subida do fluxo, 2017→2025: Metodologia 2021 até ao ano de ligação, Metodologia 2026 depois
    linked = []
    deflator = cpi[FLOW_START] / cpi[FLOW_END]
    for place in PLACES:
        old, new = ({year: value for (name, year), (value, _) in flow[method].items() if name == place}
                    for method in ("Metodologia 2021", "Metodologia 2026"))
        for link in sorted(set(old) & set(new)):
            ratio = old[link] / old[FLOW_START] * new[FLOW_END] / new[link]
            linked.append({"place": place, "link": link, "rise": round(ratio - 1, 4), "realRise": round(ratio * deflator - 1, 4)})
    flow_rises = []
    for place in PLACES:
        options = {r["link"]: r for r in linked if r["place"] == place}
        wage = mean_wage[place][FLOW_END][0] / mean_wage[place][FLOW_START][0]
        new = flow["Metodologia 2026"]
        since_link = new[place, FLOW_END][0] / new[place, LINK_YEAR][0]
        flow_rises.append({
            "place": place, "rise": options[LINK_YEAR]["rise"], "realRise": options[LINK_YEAR]["realRise"],
            "realRiseLow": min(r["realRise"] for r in options.values()), "realRiseHigh": max(r["realRise"] for r in options.values()),
            "realRiseLinked2024": options[2024]["realRise"],
            "wageRise": round(wage - 1, 4), "realWageRise": round(wage * deflator - 1, 4),
            "realRiseSinceLink": round(since_link * cpi[LINK_YEAR] / cpi[FLOW_END] - 1, 4),
        })
    write("fluxo-subida-2017-2025-encadeada.csv", ["local", "ano_de_ligacao", "subida", "subida_real", "fonte"],
          [[*r.values(), "INE, 0009631 e 0012600 (Metodologia 2021) até ao ano de ligação, 0014698 (Metodologia 2026) depois; "
            f"real: descontado o IPC total. O artigo usa a ligação em {LINK_YEAR}. {consulted}"] for r in linked])

    # 6. Salários
    wages_out = []
    for place in PLACES:
        for year in sorted(mean_wage[place]):
            value, kind, source = mean_wage[place][year]
            wages_out.append({
                "place": place, "year": year, "mean": round(value, 1), "kind": kind,
                "median": round(median_wage[place][year], 2) if year in median_wage[place] else None,
                "medianMainland": round(median_mainland[year], 2) if place == "Portugal" and year in median_mainland else None,
                "medianKind": "estimativa" if year == ESTIMATED_YEAR else "observado" if year in median_wage[place] or place == "Portugal" and year in median_mainland else None,
                "realMean": round(real(value, year), 1),
                "realMedian": round(real(median_wage[place][year], year), 1) if year in median_wage[place] else None,
                "realMedianMainland": round(real(median_mainland[year], year), 1) if place == "Portugal" and year in median_mainland else None,
                "source": source,
            })
    write("salarios-por-local.csv",
          ["local", "ano", "ganho_medio_eur_mes", "tipo", "ganho_mediano_eur_mes", "ganho_mediano_continente_eur_mes",
           "tipo_mediano", "ganho_medio_eur_2025", "ganho_mediano_eur_2025", "ganho_mediano_continente_eur_2025", "fonte"],
          [[r["place"], r["year"], r["mean"], r["kind"], blank(r["median"]), blank(r["medianMainland"]), blank(r["medianKind"]),
            r["realMean"], blank(r["realMedian"]), blank(r["realMedianMainland"]),
            f"Quadros de Pessoal, ganho bruto de outubro (março em 1991), tempo completo, local de trabalho. Média: {r['source']}. "
            f"Mediana: INE {MEDIAN_INDICATOR}; continente: DGCP/MTSSS. {consulted}"] for r in wages_out])

    write("salario-2025-teste-do-metodo.csv",
          ["local", "salario", "ano", "estimativa_eur_mes", "observado_eur_mes", "erro", "fonte"],
          [[place, measure, year, round(estimate, 1), value, round(error, 4),
            f"Valor do ano anterior x variação nacional da remuneração bruta total (INE {PAY_INDICATOR}), contra os Quadros de Pessoal. {consulted}"]
           for place, measure, year, estimate, value, error in wage_tests])
    error_of = lambda measure: [abs(e) for place, m, *_, e in wage_tests if m == measure and place != "Continente"]
    wage_estimate = {
        "year": ESTIMATED_YEAR, "payBefore": pay[ESTIMATED_YEAR - 1], "payAfter": pay[ESTIMATED_YEAR], "growth": round(pay_growth - 1, 4),
        "from": min(pay) + 1, "to": ESTIMATED_YEAR - 1,
        **{f"{key}{stat}": round(value, 4) for key, measure in (("mean", "médio"), ("median", "mediano"))
           for stat, value in (("Error", sum(error_of(measure)) / len(error_of(measure))), ("MaxError", max(error_of(measure))))},
    }

    # 7. Peso de um contrato novo de 70 m²
    burden = []
    for method, rows in flow.items():
        for place in PLACES:
            for year in FLOW_YEARS_WITH_WAGES:
                if (place, year) not in rows:
                    continue
                rent, mean, median = rows[place, year][0] * RENT_AREA, mean_wage[place][year][0], median_wage[place].get(year)
                burden.append({
                    "place": place, "year": year, "method": method, "rent": round(rent, 1), "realRent": round(real(rent, year), 1),
                    "wageKind": mean_wage[place][year][1],
                    "shareOfMean": round(rent / monthly(mean), 4),
                    "shareOfMedian": round(rent / monthly(median), 4) if median else None,
                })
    write("peso-contrato-novo-70m2.csv",
          ["local", "ano", "metodologia", "renda_70m2_eur_mes", "renda_70m2_eur_2025", "tipo_salario", "pct_salario_medio_x14_12", "pct_salario_mediano_x14_12", "fonte"],
          [[*(blank(value) for value in r.values()),
            f"INE (renda mediana por m² x {RENT_AREA}) e Quadros de Pessoal do mesmo concelho (bruto x {PAYMENTS}/12). {consulted}"] for r in burden])

    ts = lambda value: json.dumps(value, ensure_ascii=False)
    strip = lambda rows: [{key: value for key, value in row.items() if key != "source"} for row in rows]
    TS_OUT.parent.mkdir(parents=True, exist_ok=True)
    TS_OUT.write_text(
        f"""// Do not edit by hand. Gerado por scripts/build-rendas-evolucao.py a partir do INE, da PORDATA e dos Quadros de Pessoal.
// Consulta: {CONSULTED}.

export type RentPlace = {' | '.join(f"'{place}'" for place in PLACES)}

/** Renda média de todos os contratos, €/mês. «estimativa»: entre Censos. «observado só ativos»: 1991. */
export type StockRow = {{
  place: RentPlace
  year: number
  rent: number
  realRent: number
  kind: 'observado' | 'observado só ativos' | 'estimativa'
  meanWage: number | null
  wageKind: 'observado' | 'estimativa' | null
  realMeanWage: number | null
  shareOfMean: number | null
}}
export const stockRents: readonly StockRow[] = {ts(strip(stock_out))}

/**
 * INFERÊNCIA, não é um dado do INE: renda média de todos os contratos em 2025, arredondada às dezenas, com intervalo.
 * `exact`: antes de arredondar. `indexOnly`: a renda de 2021 atualizada só com o índice nacional de rendas.
 */
export type InferredStockRow = {{
  place: RentPlace
  year: number
  rent: number
  low: number
  high: number
  exact: number
  indexOnly: number
  margin: number
  newShare: number
  newRent: number
  oldRent: number
  newRentGrowth: number
  newCountGrowth: number
  rise: number
  realRise: number
  realRiseLow: number
  realRiseHigh: number
  shareOfMean: number
}}
export const inferredStock: readonly InferredStockRow[] = {ts(inferred)}

/** O mesmo método aplicado de um Censo para o seguinte, contra o valor do Censo e contra a conta só com o índice. */
export type InferenceTestRow = {{
  place: RentPlace
  from: number
  to: number
  actual: number
  predicted: number
  error: number
  indexOnly: number
  indexError: number
}}
export const inferenceTests: readonly InferenceTestRow[] = {ts(inference_tests)}

/**
 * Renda mediana de todos os contratos nos Censos, €/mês por casa, interpolada dentro do escalão (cálculo nosso). `low` e
 * `high`: limites do escalão; com `real`, em euros de 2025.
 */
export type MedianStockRow = {{
  place: RentPlace
  year: number
  rent: number
  realRent: number
  low: number
  high: number
  realLow: number
  realHigh: number
}}
export const medianStock: readonly MedianStockRow[] = {ts(median_stock)}

/** INFERÊNCIA, não é um dado do INE: renda mediana de todos os contratos em 2025, arredondada às dezenas, com intervalo. */
export type InferredMedianRow = {{
  place: RentPlace
  year: number
  rent: number
  low: number
  high: number
  exact: number
  indexOnly: number
  margin: number
  newShare: number
  realRise: number
}}
export const inferredMedians: readonly InferredMedianRow[] = {ts(inferred_median)}

/**
 * O teste da mediana de um Censo para o seguinte. `error`: com a parte de contratos novos medida no Censo (dá a margem).
 * `blindError`: com a parte da década anterior.
 */
export type MedianTestRow = {{
  place: RentPlace
  from: number
  to: number
  actual: number
  predicted: number
  error: number
  blind: number
  blindError: number
  indexOnly: number
  indexError: number
}}
export const medianTests: readonly MedianTestRow[] = {ts(median_tests)}

/** 2001 = 100. O IPC só existe para o país. */
export type IndexRow = {{
  place: RentPlace
  year: number
  stockRent: number | null
  cpiRents: number | null
  cpi: number | null
  meanWage: number | null
  estimated: boolean
  wageEstimated: boolean
  realStockRent: number | null
  realCpiRents: number | null
  realMeanWage: number | null
}}
export const indices2001: readonly IndexRow[] = {ts(index_out)}

/** Contratos recentes em cada Censo, €/mês por casa. `low` e `high`: limites do escalão onde cai a mediana. */
export type RecentLeasesRow = {{
  place: RentPlace
  year: number
  window: '10 anos' | '5 anos'
  leases: number
  median: number
  realMedian: number
  low: number
  high: number | null
  q1: number
  q3: number | null
  shareFrom400: number
  shareOfMean: number
  socialShare: number | null
  medianWithoutSocial: number | null
}}
export const recentLeases: readonly RecentLeasesRow[] = {ts(recent_out)}

/**
 * Subida da renda mediana dos contratos recentes (menos de ~10 anos) e do ganho médio. `riseLow` e `riseHigh`: a menor e
 * a maior subida possíveis, conforme a posição das medianas dentro dos seus escalões.
 */
export type RecentLeaseRiseRow = {{
  place: RentPlace
  from: number
  to: number
  rise: number
  riseLow: number
  riseHigh: number
  wageRise: number
  realRise: number
  realRiseLow: number
  realRiseHigh: number
  realWageRise: number
}}
export const recentLeaseRises: readonly RecentLeaseRiseRow[] = {ts(rises)}

/** Subida da renda média de 2011 a 2021: a publicada e a que daria o mesmo valor para 650 € ou mais nos dois Censos. */
export const stockRiseTopBracket: ReadonlyArray<{{
  place: RentPlace
  published: number
  sameTopBracket: number
}}> = {ts(top_bracket)}

/** Renda média de cada Censo contra a do Censo anterior atualizada pelo IPC das rendas. */
export type StockDriverRow = {{
  place: RentPlace
  from: number
  to: number
  meanBefore: number
  meanAfter: number
  cpiOnly: number
  newShare: number
  newMean: number
  oldMean: number
  realNewMean: number
  realOldMean: number
  newContribution: number
  oldContribution: number
  shareUnderTenBefore: number
  meanUnderTenBefore: number
  meanOverTenBefore: number
  mixEffect: number
  mixShareOfChange: number
}}
export const stockDrivers: readonly StockDriverRow[] = {ts(drivers)}

export type FlowMethod = 'Metodologia 2021' | 'Metodologia 2026'
/** Renda mediana dos contratos novos, €/m², por ano. `realMedian`: euros de 2025. As duas metodologias não se emendam. */
export const newLeaseRentsByYear: ReadonlyArray<{{
  place: RentPlace
  year: number
  method: FlowMethod
  median: number
  realMedian: number
}}> = {ts([{"place": p, "year": y, "method": m, "median": v, "realMedian": round(real(v, y), 2)} for p, y, m, v, _ in flow_rows])}

/** O ano em que a subida dos contratos novos passa da Metodologia 2021 para a 2026. */
export const flowLinkYear = {LINK_YEAR}
/**
 * Subida de {FLOW_START} a {FLOW_END}, ligada em {LINK_YEAR}. `realRiseLow` e `realRiseHigh`: a menor e a maior, conforme o ano de ligação.
 * `realRiseSinceLink`: de {LINK_YEAR} a {FLOW_END}, só com a Metodologia 2026. O salário de {FLOW_END} é estimado.
 */
export type FlowRiseRow = {{
  place: RentPlace
  rise: number
  realRise: number
  realRiseLow: number
  realRiseHigh: number
  realRiseLinked2024: number
  wageRise: number
  realWageRise: number
  realRiseSinceLink: number
}}
export const flowRises: readonly FlowRiseRow[] = {ts(flow_rises)}

/** Renda mediana dos contratos novos dos últimos 12 meses, €/m² (Metodologia 2026). */
export const newLeaseRents12Months: ReadonlyArray<{{ quarter: string; place: RentPlace; median: number }}> = {ts([{"quarter": q, "place": p, "median": v} for q, p, v in quarterly])}

/** Ganho mensal bruto por local de trabalho, €. `medianMainland`: mediana do continente, desde 2002. */
export type LocalWageRow = {{
  place: RentPlace
  year: number
  mean: number
  kind: 'observado' | 'estimativa'
  median: number | null
  medianMainland: number | null
  medianKind: 'observado' | 'estimativa' | null
  realMean: number
  realMedian: number | null
  realMedianMainland: number | null
}}
export const localWages: readonly LocalWageRow[] = {ts(strip(wages_out))}

/** A estimativa do salário de 2025 e o erro do mesmo método nos anos conhecidos (frações; erros em valor absoluto). */
export const wageEstimate = {ts(wage_estimate)} as const

export const burdenArea = {RENT_AREA}
/** Contrato novo de {RENT_AREA} m² em parte do salário mensal equivalente (bruto x {PAYMENTS}/12) do mesmo local. */
export type BurdenRow = {{
  place: RentPlace
  year: number
  method: FlowMethod
  rent: number
  realRent: number
  wageKind: 'observado' | 'estimativa'
  shareOfMean: number
  shareOfMedian: number | null
}}
export const newLeaseBurden: readonly BurdenRow[] = {ts(burden)}
""",
        encoding="utf-8",
    )

    # Verificações, para o dossier
    print("== Renda média recalculada com a fórmula do INE (publicada)")
    for year in CENSUS_YEARS:
        print(year, {p: (round(mean_of(brackets[year, p]["Total"], year), 1), stock[p][year]) for p in PLACES})
    print(f"== 1981, Portugal: todos {stock_1981:.2f} €, só ativos {active_1981:.2f} € (+{active_1981 / stock_1981 - 1:.1%})")
    print("== Recuo de um ano do salário: erro médio "
          f"{sum(e for e, _, _ in backcast) / len(backcast):.2%}, maiores {[(f'{e:.1%}', p, y) for e, p, y in sorted(backcast)[-3:]]}")
    print(f"== Salário de {ESTIMATED_YEAR}: {pay[ESTIMATED_YEAR - 1]:.0f} -> {pay[ESTIMATED_YEAR]:.0f} ({pay_growth - 1:+.2%})")
    for measure in ("médio", "mediano"):
        tests = sorted((t for t in wage_tests if t[1] == measure), key=lambda t: -abs(t[5]))
        print(measure, len(tests), f"erro médio {sum(abs(t[5]) for t in tests) / len(tests):.2%}, com sinal {sum(t[5] for t in tests) / len(tests):+.2%}",
              [(t[0], t[2], f"{t[5]:+.1%}") for t in tests[:3]])
    print(wage_estimate)
    print("== Fluxo 2017-2025 encadeado")
    for r in flow_rises:
        print(r)
    print("== Stock de 2025, inferência")
    for r in inferred:
        print(r, {age: round(value, 2) for age, value in stays[r["place"]].items()})
    for r in inference_tests:
        print(r)
    print("== Renda mediana de todos os contratos: Censos, 2025 e teste")
    for r in [*median_stock, *inferred_median, *median_tests]:
        print(r)
    print("== Estimativas entre Censos: maior diferença para uma interpolação geométrica simples")
    for place in PLACES:
        worst = max(
            (abs(value / (stock[place][s] * (stock[place][s + 10] / stock[place][s]) ** ((year - s) / 10)) - 1), year)
            for year, value in estimates[place].items() for s in [2001 if year < 2011 else 2011]
        )
        print(place, f"{worst[0]:.1%} em {worst[1]}")
    print("== Escalão aberto de 2011 com o valor médio das rendas de 650 € ou mais em 2021")
    for r in top_bracket:
        print(r["place"], f"{r['sameTopBracket']:.1%} em vez de {r['published']:.1%}")


if __name__ == "__main__":
    main()
