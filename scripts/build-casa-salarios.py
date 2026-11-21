"""Build the data for the article on housing measured in wages (casa-em-anos-de-salario).

Usage: python3 -I scripts/build-casa-salarios.py [--cache DIR]

Standard library only. With --cache, downloads are read from (and written to) DIR,
because the INE servers can take minutes to answer.

Inputs:
- Price index and transactions: the CSVs of the preco-das-casas article (BIS/INE), already in the repo.
- Wages 2000–2024: the CSV of the salario-minimo-mediana-media article (Quadros de Pessoal).
- Wages 1991–1999: Quadros de Pessoal mean monthly earnings, mainland, from DataLABOR (GEP/MTSSS); 1988–1989
  from PORDATA (table 890). Transcribed below because neither has a stable download URL. 1990 and 2001 have no
  survey and are interpolated.
- Mortgage rates: ECB, national retail interest rates (RIR, Dec 1995–Sep 2003) and MFI interest rate
  statistics (MIR, since Jan 2000), new business, loans to households for house purchase, Portugal.
- Confidencial Imobiliário index: ECB residential property prices (RESR), 1988–2025, the series the BIS uses
  until 2007. It continues after 2008, so it can be compared with the INE index and gives a second version of
  every ratio before 2008.
- Deeds: INE indicator 0001077 (DGPJ), mean value of transacted units in horizontal property, 2000–2014. With
  it, the script estimates deed prices for 2004–2007 (corrected for the drift in the mix of homes sold, measured
  against the INE index in 2009–2014). Before 2004 the estimate follows the Confidencial Imobiliário index.
- New-lease rents: INE, Estatísticas de Rendas da Habitação ao nível local, 2.º trimestre de 2026, CSV of the
  release (rolling 12 months, Metodologia 2026, 1.º trimestre de 2020 to 2.º trimestre de 2026).

Outputs:
- apps/web/public/data/casa-em-anos-de-salario/*.csv
- apps/web/src/app/(public)/publicacoes/casa-em-anos-de-salario/affordability-data.ts
"""

import csv
import io
import json
import ssl
import sys
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "apps" / "web" / "public" / "data"
CSV_DIR = DATA / "casa-em-anos-de-salario"
TS_OUT = ROOT / "apps" / "web" / "src" / "app" / "(public)" / "publicacoes" / "casa-em-anos-de-salario" / "affordability-data.ts"

CONSULTED = "2026-10-27"
WAGES_CONSULTED = "2026-11-09"
ECB = "https://data-api.ecb.europa.eu/service/data/{flow}/{key}?format=csvdata"
ECB_RIR = ("RIR", "M.PT.A.A22.A.2251.Z01.N.Z.R")  # Loans for house purchase, new business, Dec 1995–Sep 2003
ECB_MIR = ("MIR", "M.PT.B.A2C.A.R.A.2250.EUR.N")  # Loans for house purchase, new business, since Jan 2000
# Confidencial Imobiliário, índice de preços residenciais, 1988–2025 (o que o BIS usa até 2007). Serve para medir a
# incerteza da série emendada: de 2008 a 2025 existe ao mesmo tempo que o índice do INE.
ECB_CI = ("RESR", "Q.PT._T.N._TR.TVAL.29.TB.N.IX")
MIR_FROM = 2000  # o MIR substitui o RIR a partir deste ano
# Escrituras: valor médio dos prédios transacionados em propriedade horizontal (DGPJ, via INE), 2000–2014. Serve para
# estimar quanto os preços de escritura se afastaram dos preços anunciados da Confidencial antes de 2008.
INE_DEEDS = "0001077"
DEEDS_TYPE = "Em propriedade horizontal"
# Anos em que as escrituras e o índice do INE coexistem: medem a deriva do valor médio por mudança no tipo de casas.
DEEDS_CALIBRATION = (2009, 2014)
# Anos em que as escrituras substituem os anúncios. Antes de 2004 (sisa), os valores declarados não são comparáveis.
DEEDS_BRIDGE = (2004, 2008)
INE_RENTS_ZIP = "https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=817241613&att_display=n&att_download=y"
RENT_PLACES = {"PT": "Portugal", "1A01106": "Lisboa", "11A1312": "Porto", "1920603": "Coimbra"}

# Ganho médio mensal, Quadros de Pessoal, Continente. 1991–1999: DataLABOR (GEP/MTSSS), a mesma série da DGCP
# desde 2002, consultada a 2026-11-09. 1988–1989: PORDATA (quadro 890, atualizado a 2026-01-05), porque o DataLABOR
# só começa em 1991; nos anos comuns, a PORDATA fica 0,1% a 0,3% abaixo. 1990 não tem valor (não houve recolha).
EARLY_MEAN = {1988: 259.5, 1989: 290.9, 1991: 405.6, 1992: 470.9, 1993: 518.6, 1994: 563.3, 1995: 585.7,
              1996: 621.4, 1997: 640.0, 1998: 679.9, 1999: 702.4}
INTERPOLATED = (1990, 2001)
# INE, remuneração bruta total mensal média por trabalhador, 2025: +5,6% nominal (destaque do 4.º trimestre de 2025).
# Só serve para uma estimativa de 2025, marcada como tal: é outra fonte, com outro universo.
WAGE_GROWTH_2025 = 0.056
# A mesma casa em todos os anos: o valor médio das casas vendidas neste ano, levado aos outros com o índice de preços.
ANCHOR_YEAR = 2024
LOAN_TO_VALUE = 0.9
LOAN_YEARS = 30


def mortgage_payment(principal, annual_rate_percent, years):
    monthly_rate = annual_rate_percent / 100 / 12
    return principal * monthly_rate / (1 - (1 + monthly_rate) ** -(years * 12))


def fetch(url, cache, name):
    path = Path(cache) / name if cache else None
    if path and path.exists():
        return path.read_bytes()
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (a-bunch-of-dados)"})
    with urllib.request.urlopen(request, timeout=600, context=ssl.create_default_context()) as response:
        body = response.read()
    if path:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(body)
    return body


def read_csv(path):
    with open(path, newline="", encoding="utf-8") as handle:
        return list(csv.DictReader(handle))


def ecb_series(flow, key, cache):
    body = fetch(ECB.format(flow=flow, key=key), cache, f"ecb-{flow}-{key}.csv").decode("utf-8")
    return {row["TIME_PERIOD"]: float(row["OBS_VALUE"]) for row in csv.DictReader(io.StringIO(body)) if row["OBS_VALUE"]}


def quarter_key(label):
    # «2.ºT 2026» ou «4.ºT2025» → «2026-Q2»
    quarter, year = label.replace(" ", "").split(".ºT")
    return f"{year}-Q{quarter}"


def parse_number(text):
    return float(text.replace(",", ".")) if text.strip() else None


def main():
    cache = sys.argv[sys.argv.index("--cache") + 1] if "--cache" in sys.argv else None

    # Salários
    wages = {year: {"mean": value, "median": None, "kind": "observado"} for year, value in EARLY_MEAN.items()}
    for row in read_csv(DATA / "salario-minimo-mediana-media" / "smn-ganho-mediano-medio-2000-2024.csv"):
        year = int(row["ano"])
        wages[year] = {
            "mean": float(row["ganho_medio_eur_mes"]) if row["ganho_medio_eur_mes"] else None,
            "median": float(row["ganho_mediano_eur_mes"]) if row["ganho_mediano_eur_mes"] else None,
            "kind": "observado",
        }
    for year in INTERPOLATED:
        # Média geométrica dos anos vizinhos: o mesmo ritmo de crescimento nos dois anos.
        wages[year] = {
            "mean": round((wages[year - 1]["mean"] * wages[year + 1]["mean"]) ** 0.5, 1),
            "median": wages.get(year, {}).get("median"),
            "kind": "interpolado",
        }
    wages[2025] = {"mean": round(wages[2024]["mean"] * (1 + WAGE_GROWTH_2025), 1), "median": None, "kind": "estimativa"}

    # Juros dos novos créditos à habitação
    rir = ecb_series(*ECB_RIR, cache)
    mir = ecb_series(*ECB_MIR, cache)
    monthly_rates = sorted(
        [(month, value, "RIR") for month, value in rir.items() if int(month[:4]) < MIR_FROM]
        + [(month, value, "MIR") for month, value in mir.items()]
    )
    annual_rates = {}
    for year in sorted({int(month[:4]) for month, _, _ in monthly_rates}):
        values = [value for month, value, _ in monthly_rates if int(month[:4]) == year]
        annual_rates[year] = {"rate": round(sum(values) / len(values), 3), "months": len(values)}

    confidencial = ecb_series(*ECB_CI, cache)
    deeds_raw = json.loads(fetch(
        f"https://www.ine.pt/ine/json_indicador/pindica.jsp?op=2&varcd={INE_DEEDS}&Dim1=T&Dim2=PT&lang=PT", cache, f"ine-{INE_DEEDS}.json"
    ))[0]["Dados"]
    deeds = {
        int(period): float(row["valor"])
        for period, rows in deeds_raw.items()
        for row in rows
        if row.get("geocod") == "PT" and row.get("dim_3_t") == DEEDS_TYPE and row.get("valor")
    }

    # Rendas dos novos contratos, últimos 12 meses
    archive = zipfile.ZipFile(io.BytesIO(fetch(INE_RENTS_ZIP, cache, "ine-rendas-2026-2T.zip")))
    raw = archive.read("Ultimos 12 meses.csv").decode("cp1252")
    rows = list(csv.reader(io.StringIO(raw), delimiter=";"))
    measures, quarters = rows[1], rows[2]
    median_from = next(index for index, label in enumerate(measures) if label.startswith("Valor mediano"))
    rents = []
    for row in rows[3:]:
        if row and row[0] in RENT_PLACES:
            for index in range(median_from, len(row)):
                if not quarters[index].strip():
                    break
                value = parse_number(row[index])
                if value is not None:
                    rents.append({"quarter": quarter_key(quarters[index]), "place": RENT_PLACES[row[0]], "median": value})
    rents.sort(key=lambda row: (row["quarter"], list(RENT_PLACES.values()).index(row["place"])))

    CSV_DIR.mkdir(parents=True, exist_ok=True)
    wage_source = (
        "Quadros de Pessoal (GEP/MTSSS, DGCP/MTSSS): ganho mensal de outubro, trabalhadores por conta de outrem a "
        "tempo completo, continente. 1988-1989: PORDATA, quadro 890. 1991-1999: DataLABOR. 2000-2024: artigo "
        "salario-minimo-mediana-media (DGCP). 1990 e 2001: interpolação geométrica. 2025: estimativa, 2024 + 5,6% "
        f"(INE, remuneração bruta total mensal média). Consulta: {WAGES_CONSULTED}"
    )
    with open(CSV_DIR / "salarios-1988-2025.csv", "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(["ano", "ganho_medio_eur_mes", "ganho_mediano_eur_mes", "tipo", "fonte"])
        for year in sorted(wages):
            if year >= 1988:
                wage = wages[year]
                writer.writerow([year, wage["mean"], wage["median"] if wage["median"] is not None else "", wage["kind"], wage_source])

    rate_source = {
        "RIR": "BCE, Retail Interest Rates, RIR.M.PT.A.A22.A.2251.Z01.N.Z.R (novas operações, empréstimos à habitação)",
        "MIR": "BCE, MFI Interest Rate Statistics, MIR.M.PT.B.A2C.A.R.A.2250.EUR.N (novas operações, empréstimos à habitação)",
    }
    with open(CSV_DIR / "juros-credito-habitacao-1995-2026.csv", "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(["mes", "taxa_pct", "fonte"])
        for month, value, series in monthly_rates:
            writer.writerow([month, value, f"{rate_source[series]}. Consulta: {CONSULTED}"])

    rent_source = (
        "INE, valor mediano das rendas por m² de novos contratos de arrendamento de alojamentos familiares nos "
        "últimos 12 meses (Metodologia 2026), destaque de 29 de setembro de 2026. Consulta: " + CONSULTED
    )
    with open(CSV_DIR / "rendas-novos-contratos-2020-2026.csv", "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(["trimestre", "local", "eur_m2_mediana_12m", "fonte"])
        for row in rents:
            writer.writerow([row["quarter"], row["place"], row["median"], rent_source])

    with open(CSV_DIR / "indice-confidencial-imobiliario-1988-2025.csv", "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(["trimestre", "indice_2015_100", "fonte"])
        for quarter in sorted(confidencial):
            writer.writerow([quarter, confidencial[quarter], f"BCE, RESR.{ECB_CI[1]} (Confidencial Imobiliário). Consulta: {CONSULTED}"])

    # Rácios anuais, com as mesmas contas de apps/web/src/lib/housing/effort.ts (o teste compara os dois).
    quarters = {}
    for row in read_csv(DATA / "preco-das-casas" / "indice-precos-portugal-1988-2026.csv"):
        quarters.setdefault(int(row["trimestre"][:4]), []).append((float(row["indice_nominal_2010_100"]), row["base_de_precos"]))
    index = {year: (sum(v for v, _ in values) / 4, values[0][1]) for year, values in quarters.items() if len(values) == 4}
    # Estimativa de preços de escritura antes de 2008, com as mesmas contas de lib/housing/effort.ts (estimateDeedIndex).
    c0, c1 = DEEDS_CALIBRATION
    drift = ((deeds[c1] / deeds[c0]) / (index[c1][0] / index[c0][0])) ** (1 / (c1 - c0)) - 1
    b0, b1 = DEEDS_BRIDGE
    deed_index = {}
    for year in index:
        if year >= b1:
            deed_index[year] = index[year][0]
        elif year >= b0:
            deed_index[year] = index[b1][0] * (deeds[year] / deeds[b1]) * (1 + drift) ** (b1 - year)
    for year in index:
        if year < b0:
            deed_index[year] = deed_index[b0] * index[year][0] / index[b0][0]
    with open(CSV_DIR / "escrituras-propriedade-horizontal-2000-2014.csv", "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(["ano", "valor_medio_eur", "fonte"])
        for year in sorted(deeds):
            writer.writerow([year, deeds[year], f"INE (DGPJ, Operações sobre imóveis), indicador {INE_DEEDS}, valor médio dos prédios transacionados em propriedade horizontal, Portugal. Consulta: {CONSULTED}"])

    ci_quarters = {}
    for quarter, value in confidencial.items():
        ci_quarters.setdefault(int(quarter[:4]), []).append(value)
    ci_index = {year: sum(values) / 4 for year, values in ci_quarters.items() if len(values) == 4}
    anchor_value = next(
        float(row["valor_medio_eur"])
        for row in read_csv(DATA / "preco-das-casas" / "transacoes-portugal-2009-2026.csv")
        if int(row["ano"]) == ANCHOR_YEAR
    )
    with open(CSV_DIR / "esforco-anual-1988-2025.csv", "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow([
            "ano", "preco_mesma_casa_eur", "base_de_precos", "ganho_medio_eur_mes", "ganho_mediano_eur_mes", "tipo_salario",
            "anos_salario_medio", "anos_salario_mediano", "juro_pct", "prestacao_eur_mes", "prestacao_pct_salario_medio",
            "prestacao_pct_salario_mediano", "anos_salario_medio_confidencial", "prestacao_pct_salario_medio_confidencial",
            "preco_estimado_escrituras_eur", "anos_salario_medio_escrituras_estimadas", "prestacao_pct_salario_medio_escrituras_estimadas", "notas",
        ])
        for year in sorted(index):
            wage = wages.get(year)
            if not wage or not wage["mean"]:
                continue
            price = anchor_value * index[year][0] / index[ANCHOR_YEAR][0]
            rate = annual_rates.get(year)
            rate = rate["rate"] if rate and rate["months"] == 12 else None
            payment = mortgage_payment(price * LOAN_TO_VALUE, rate, LOAN_YEARS) if rate is not None else None
            monthly = lambda wage_value: wage_value * 14 / 12
            ci_price = anchor_value * ci_index[year] / ci_index[ANCHOR_YEAR] if year in ci_index else None
            ci_payment = mortgage_payment(ci_price * LOAN_TO_VALUE, rate, LOAN_YEARS) if ci_price and rate is not None else None
            deed_price = anchor_value * deed_index[year] / index[ANCHOR_YEAR][0]
            deed_payment = mortgage_payment(deed_price * LOAN_TO_VALUE, rate, LOAN_YEARS) if rate is not None else None
            writer.writerow([
                year, round(price), index[year][1], wage["mean"], wage["median"] or "", wage["kind"],
                round(price / (wage["mean"] * 14), 2),
                round(price / (wage["median"] * 14), 2) if wage["median"] else "",
                rate if rate is not None else "",
                round(payment) if payment else "",
                round(payment / monthly(wage["mean"]), 3) if payment else "",
                round(payment / monthly(wage["median"]), 3) if payment and wage["median"] else "",
                round(ci_price / (wage["mean"] * 14), 2) if ci_price else "",
                round(ci_payment / monthly(wage["mean"]), 3) if ci_payment else "",
                round(deed_price),
                round(deed_price / (wage["mean"] * 14), 2),
                round(deed_payment / monthly(wage["mean"]), 3) if deed_payment else "",
                f"Preço: valor médio das casas vendidas em {ANCHOR_YEAR} (INE), levado a cada ano com o índice de preços "
                f"(BIS/INE; colunas _confidencial: só o índice da Confidencial Imobiliário; colunas _escrituras_estimadas: antes de 2008, estimativa de preços de escritura a partir do valor médio das escrituras, DGPJ). Crédito de {LOAN_TO_VALUE:.0%} a {LOAN_YEARS} anos. Salário x14; prestação sobre o salário x14/12.",
            ])

    def ts(value):
        return json.dumps(value, ensure_ascii=False)

    wage_rows = [{"year": year, **wages[year]} for year in sorted(wages) if year >= 1988]
    rate_rows = [{"year": year, **annual_rates[year]} for year in sorted(annual_rates)]
    latest_month, latest_rate, _ = monthly_rates[-1]
    ci_rows = [
        {"quarter": quarter, "date": f"{quarter[:4]}-{(int(quarter[-1]) - 1) * 3 + 1:02d}-01", "nominal": value, "real": value, "basis": "oferta"}
        for quarter, value in sorted(confidencial.items())
    ]
    TS_OUT.parent.mkdir(parents=True, exist_ok=True)
    TS_OUT.write_text(
        f"""// Gerado por scripts/build-casa-salarios.py a partir do BCE, do INE, da PORDATA e dos Quadros de Pessoal.
// Consulta: {CONSULTED}. Não editar à mão.
import type {{ AnnualRate, NewLeaseRent, WageYear }} from '@/lib/housing/effort'
import type {{ LongPriceIndexDatum }} from '@/lib/housing/types'

/** Ganho mensal bruto (Quadros de Pessoal), €. 1990 e 2001 interpolados; 2025 estimado. */
export const wages: readonly WageYear[] = {ts(wage_rows)}

/** Taxa de juro média anual dos novos créditos à habitação, %. 1996–1999: RIR; desde 2000: MIR. */
export const mortgageRates: readonly AnnualRate[] = {ts(rate_rows)}

export const latestMortgageRate = {{ month: {ts(latest_month)}, rate: {latest_rate} }} as const

/** Confidencial Imobiliário (BCE, RESR), 2015 = 100. A série que o BIS usa até 2007, aqui até ao fim. */
export const confidencialIndex: readonly LongPriceIndexDatum[] = {ts(ci_rows)}

/** Escrituras em propriedade horizontal: valor médio por prédio (DGPJ, via INE, indicador {INE_DEEDS}), €. */
export const deedValues: ReadonlyArray<{{ year: number; value: number }}> = {ts([{"year": y, "value": deeds[y]} for y in sorted(deeds)])}

/** Renda mediana por m² dos novos contratos nos últimos 12 meses (INE, Metodologia 2026). */
export const newLeaseRents: readonly NewLeaseRent[] = {ts(rents)}
""",
        encoding="utf-8",
    )
    print(f"{len(wage_rows)} anos de salários, {len(monthly_rates)} meses de juros, {len(rents)} rendas")


if __name__ == "__main__":
    main()
