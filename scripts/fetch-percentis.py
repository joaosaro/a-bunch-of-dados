"""Build data/portugal-percentis.csv from official sources.

Usage: python3 -I scripts/fetch-percentis.py

Standard library only. Values are stored as published (nominal). For the
Quadros de Pessoal rows, real_2024 restates each value at October 2024 prices
using the INE October CPI for mainland Portugal, the same method as
editorial/salario-minimo-mediana-media/artigo-original.md. For the EU-SILC rows, real_2024 restates the
income at 2024 prices using the Eurostat annual average HICP for Portugal of
the income year (survey year − 1).
"""

import csv
import io
import json
import re
import ssl
import sys
import urllib.request
import zipfile
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "data" / "portugal-percentis.csv"
# Copy offered for download on the article page.
PUBLIC_OUT = (
    Path(__file__).resolve().parent.parent
    / "apps/web/public/data/percentis-salarios-rendimento/portugal-percentis.csv"
)

QP_XLSX = (
    "https://www.dgcp.mtsss.gov.pt/documents/10182/10928/"
    "seriesqp_2014_2024.xlsx/d0805880-6aef-4eb1-8602-56c1b8a989a1"
)
EUROSTAT = "https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1/data/"
OECD = (
    "https://sdmx.oecd.org/public/rest/data/OECD.ELS.SAE,DSD_EARNINGS@DEC_I,/"
    "PRT......?startPeriod=2000&format=csvfilewithlabels"
)
INE_CPI = (
    "https://www.ine.pt/ine/json_indicador/pindica.jsp"
    "?op=2&varcd=0014640&Dim1=S3A{year}10&Dim2=1&Dim3=T&lang=PT"
)

QP_GEO = "PT-continente"

# Quadros de Pessoal 2002–2013: only the median and the mean per decile are
# published, not decile cut-offs. Source: DGCP/MTSSS, "Quadros de Pessoal
# 2002–2014, Séries Cronológicas", table "Ganho mensal mediano, médio por decil
# e limiar de baixos salários" (seriesqp_2002_2014.pdf). 2011–2013 cross-checked
# against the 2011–2021 series.
QP_2002_2013_YEARS = list(range(2002, 2014))
QP_2002_2013_GANHO = {
    "median": [589, 607, 626, 647, 667, 693, 722, 740, 768, 776, 784, 785],
    "mean_d1": [355, 366, 375, 385, 397, 413, 435, 457, 489, 498, 502, 502],
    "mean_d2": [409, 422, 431, 442, 456, 475, 497, 514, 549, 559, 566, 566],
    "mean_d3": [451, 466, 476, 489, 504, 523, 550, 567, 598, 608, 614, 612],
    "mean_d4": [499, 516, 528, 544, 562, 582, 609, 623, 654, 664, 671, 669],
    "mean_d5": [556, 575, 590, 608, 627, 650, 680, 696, 728, 737, 744, 743],
    "mean_d6": [628, 650, 672, 692, 714, 738, 770, 789, 823, 829, 836, 837],
    "mean_d7": [735, 760, 786, 810, 835, 865, 903, 926, 962, 967, 976, 976],
    "mean_d8": [908, 941, 973, 1005, 1033, 1067, 1114, 1145, 1185, 1189, 1203, 1202],
    "mean_d9": [1228, 1279, 1322, 1368, 1404, 1450, 1506, 1547, 1590, 1590, 1607, 1607],
    "mean_d10": [2426, 2549, 2643, 2748, 2826, 2888, 3040, 3100, 3186, 3205, 3237, 3225],
    "low_pay_threshold": [393, 405, 417, 431, 445, 462, 481, 493, 512, 517, 522, 524],
}

# Banco de Portugal, Boletim Económico, junho de 2026, Caixa 5 (pp. 33–34).
# Social Security microdata, full-time employees with 30 declared days and pay
# at or above 80% of the minimum wage. Only ratios are published.
BDP_RATIOS = [
    ("salario_base_mensal", 2010, "ratio_p90_p10", 3.4),
    ("salario_base_mensal", 2025, "ratio_p90_p10", 2.4),
    ("salario_base_mensal", 2010, "ratio_p50_p10", 1.4),
    ("salario_base_mensal", 2025, "ratio_p50_p10", 1.1),
    ("salario_base_mensal", 2010, "ratio_p90_p50", 2.4),
    ("salario_base_mensal", 2025, "ratio_p90_p50", 2.1),
    ("salario_total_mensal", 2010, "ratio_p90_p10", 4.1),
    ("salario_total_mensal", 2025, "ratio_p90_p10", 3.3),
]

SES_TABLES = ["earn_ses_mdeci", "earn_ses10_mdeci", "earn_ses14_mdeci",
              "earn_ses18_mdeci", "earn_ses22_mdeci"]
SES_STATS = {"P10": "p10", "MED": "median", "P90": "p90"}
OECD_STATS = {"D9_1": "ratio_p90_p10", "D9_5": "ratio_p90_p50", "D5_1": "ratio_p50_p10"}

FIELDS = ["source", "measure", "unit", "geo", "year", "stat", "value", "flag", "real_2024"]


def fetch(url, insecure=False):
    # dgcp.mtsss.gov.pt serves an incomplete certificate chain.
    context = ssl._create_unverified_context() if insecure else None
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0", "Accept": "*/*"})
    # The INE API intermittently stalls; retry with a short timeout.
    for attempt in range(8):
        try:
            with urllib.request.urlopen(request, context=context, timeout=8) as response:
                return response.read()
        except OSError:
            if attempt == 7:
                raise


def read_csv(url):
    return list(csv.DictReader(io.StringIO(fetch(url).decode("utf-8"))))


def xlsx_sheets(data, names):
    """Return {sheet name: [[cell values]]} for the requested sheets."""
    book = zipfile.ZipFile(io.BytesIO(data))
    strings = [
        re.sub(r"<[^>]+>", "", item)
        for item in re.findall(r"<si>(.*?)</si>", book.read("xl/sharedStrings.xml").decode(), re.S)
    ]
    rels = book.read("xl/_rels/workbook.xml.rels").decode()
    targets = {}
    for rel in re.findall(r"<Relationship [^>]*>", rels):
        targets[re.search(r'Id="([^"]+)"', rel).group(1)] = re.search(r'Target="([^"]+)"', rel).group(1)
    workbook = book.read("xl/workbook.xml").decode()
    sheets = {}
    for name, rid in re.findall(r'<sheet [^>]*name="([^"]+)"[^>]*r:id="([^"]+)"', workbook):
        if name.strip() not in names:
            continue
        xml = book.read("xl/" + targets[rid].replace("/xl/", "").lstrip("/")).decode()
        rows = []
        for row in re.findall(r"<row [^>]*>(.*?)</row>", xml, re.S):
            cells = []
            for attrs, body in re.findall(r"<c ([^>]*?)(?:/>|>(.*?)</c>)", row, re.S):
                value = re.search(r"<v>(.*?)</v>", body or "")
                if value:
                    text = value.group(1)
                    cells.append(strings[int(text)] if 't="s"' in attrs else text)
            if cells:
                rows.append(cells)
        sheets[name.strip()] = rows
    return sheets


def qp_rows():
    sheets = xlsx_sheets(fetch(QP_XLSX, insecure=True), {"q31", "q33"})
    rows = []
    for sheet, measure in (("q31", "remuneracao_base_mensal"), ("q33", "ganho_mensal")):
        table = sheets[sheet]
        header = next(r for r in table if len(r) > 5 and all(c.isdigit() for c in r))
        years = [int(y) for y in header]
        section = None
        for row in table:
            label = row[0].strip()
            if "decis" in label:
                section = "p"
            elif "média por decil" in label:
                section = "mean_d"
            if len(row) != len(years) + 1:
                continue
            if "mediana" in label or "mediano" in label:
                stat = "median"
            elif label.startswith("Limiar de baixos"):
                stat = "low_pay_threshold"
            elif match := re.match(r"(\d+)\.º decil", label):
                decile = int(match.group(1))
                stat = f"p{decile * 10}" if section == "p" else f"mean_d{decile}"
            else:
                continue
            for year, value in zip(years, row[1:]):
                rows.append(("qp", measure, "EUR_mes", QP_GEO, year, stat, float(value), ""))
    for stat, values in QP_2002_2013_GANHO.items():
        for year, value in zip(QP_2002_2013_YEARS, values):
            rows.append(("qp", "ganho_mensal", "EUR_mes", QP_GEO, year, stat, float(value), ""))
    return rows


def silc_rows():
    deciles = "+".join(f"D{d}" for d in range(1, 10))
    rows = []
    for record in read_csv(f"{EUROSTAT}ilc_di01/A.{deciles}.TC.EUR.PT?format=SDMX-CSV"):
        year = int(record["TIME_PERIOD"])
        if year < 2000 or not record["OBS_VALUE"]:
            continue
        stat = f"p{int(record['quant_inc'][1:]) * 10}"
        rows.append(("silc", "rendimento_disponivel_equivalente", "EUR_ano", "PT", year, stat,
                     float(record["OBS_VALUE"]), record["OBS_FLAG"]))
    return rows


def ses_rows():
    rows = []
    for table in SES_TABLES:
        for record in read_csv(f"{EUROSTAT}{table}/?format=SDMX-CSV&geo=PT"):
            quantile = record.get("quantile") or record.get("quant_inc")
            if (record["geo"] != "PT" or record["unit"] != "EUR" or record["worktime"] != "FT"
                    or quantile not in SES_STATS or not record["OBS_VALUE"]):
                continue
            rows.append(("ses", "ganho_mensal_ses", "EUR_mes", "PT", int(record["TIME_PERIOD"]),
                         SES_STATS[quantile], float(record["OBS_VALUE"]), record["OBS_FLAG"]))
    return rows


def oecd_rows():
    rows = []
    for record in read_csv(OECD):
        if record["SEX"] != "_T" or record["AGGREGATION_OPERATION"] not in OECD_STATS:
            continue
        rows.append(("oecd", "ganho_bruto_tempo_completo", "racio", "PT", int(record["TIME_PERIOD"]),
                     OECD_STATS[record["AGGREGATION_OPERATION"]], float(record["OBS_VALUE"]),
                     record["OBS_STATUS"]))
    return rows


def bdp_rows():
    return [("bdp", measure, "racio", "PT", year, stat, value, "")
            for measure, year, stat, value in BDP_RATIOS]


def october_cpi(years):
    cpi = {}
    for year in years:
        data = json.loads(fetch(INE_CPI.format(year=year)))[0]["Dados"]
        cpi[year] = float(next(iter(data.values()))[0]["valor"])
    return cpi


def annual_hicp():
    url = f"{EUROSTAT}prc_hicp_aind/A.INX_A_AVG.CP00.PT?format=SDMX-CSV&startPeriod=1995"
    return {int(r["TIME_PERIOD"]): float(r["OBS_VALUE"]) for r in read_csv(url) if r["OBS_VALUE"]}


# Inflation by household income quintile (estimate, not an official statistic).
# Weights: HBS consumption structure by income quintile (hbs_str_t223, waves
# 1999–2020), imputed rent CP042 excluded as in the HICP. Prices: HICP annual
# average by COICOP. Chained yearly with the latest wave before each year.
HBS_WAVES = [1999, 2005, 2010, 2015, 2020]
HBS_TOP = ["CP01", "CP02", "CP03", "CP05", "CP06", "CP07", "CP08", "CP09", "CP10", "CP11", "CP12"]
HBS_HOUSING = ["CP041", "CP043", "CP044", "CP045"]
QUINTILES = ["QU1", "QU2", "QU3", "QU4", "QU5"]


def group_inflation_rows():
    shares = {
        (int(r["TIME_PERIOD"]), r["quant_inc"], r["coicop"]): float(r["OBS_VALUE"])
        for r in read_csv(f"{EUROSTAT}hbs_str_t223/?format=SDMX-CSV&geo=PT")
        if r["geo"] == "PT" and r["OBS_VALUE"]
    }
    prices = {
        (r["coicop"], int(r["TIME_PERIOD"])): float(r["OBS_VALUE"])
        for r in read_csv(f"{EUROSTAT}prc_hicp_aind/A.INX_A_AVG..PT?format=SDMX-CSV&startPeriod=1999")
        if r["OBS_VALUE"]
    }

    def weights(wave, quintile):
        values = {c: shares[(wave, quintile, c)] for c in HBS_TOP}
        for c in HBS_HOUSING:
            if (wave, quintile, c) in shares:
                values[c] = shares[(wave, quintile, c)]
            else:
                # The 2020 wave only publishes CP04; split it with the quintile's 2015 housing mix.
                values[c] = shares[(wave, quintile, "CP04")] * shares[(2015, quintile, c)] / shares[(2015, quintile, "CP04")]
        total = sum(values.values())
        return {c: v / total for c, v in values.items()}

    last_year = max(year for _, year in prices)
    rows = []
    for quintile in QUINTILES:
        index = 100.0
        rows.append(("hbs_hicp", "inflacao_por_quintil", "indice", "PT", 1999, f"q{quintile[-1]}", index, ""))
        for year in range(2000, last_year + 1):
            w = weights(max(wave for wave in HBS_WAVES if wave <= year - 1), quintile)
            index *= sum(w[c] * prices[(c, year)] / prices[(c, year - 1)] for c in w)
            rows.append(("hbs_hicp", "inflacao_por_quintil", "indice", "PT", year, f"q{quintile[-1]}", index, ""))
    for year in range(1999, last_year + 1):
        value = prices[("CP00", year)] / prices[("CP00", 1999)] * 100
        rows.append(("hbs_hicp", "inflacao_por_quintil", "indice", "PT", year, "media", value, ""))
    return rows


def fmt(value, decimals):
    return f"{value:.{decimals}f}".rstrip("0").rstrip(".")


def main():
    rows = qp_rows() + silc_rows() + ses_rows() + oecd_rows() + bdp_rows() + group_inflation_rows()
    cpi = october_cpi(sorted({r[4] for r in rows if r[0] == "qp"} | {2024}))
    hicp = annual_hicp()

    rows.sort(key=lambda r: (r[0], r[1], r[4], r[5]))
    OUT.parent.mkdir(exist_ok=True)
    with OUT.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle, lineterminator="\n")
        writer.writerow(FIELDS)
        for source, measure, unit, geo, year, stat, value, flag in rows:
            decimals = 4 if unit in ("racio", "indice") else 2
            if source == "qp":
                real = fmt(value * cpi[2024] / cpi[year], 2)
            elif source == "silc":
                # Survey year t measures income of year t − 1: deflate by that year's HICP.
                real = fmt(value * hicp[2024] / hicp[year - 1], 2)
            else:
                real = ""
            writer.writerow([source, measure, unit, geo, year, stat, fmt(value, decimals), flag, real])
    PUBLIC_OUT.parent.mkdir(parents=True, exist_ok=True)
    PUBLIC_OUT.write_bytes(OUT.read_bytes())
    print(f"Wrote {len(rows)} rows to {OUT}", file=sys.stderr)


if __name__ == "__main__":
    main()
