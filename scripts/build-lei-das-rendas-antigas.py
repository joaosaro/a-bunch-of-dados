"""Build the data for part 3 of the rent-law series (lei-das-rendas-antigas): how many rental contracts signed up to 1990
were still in force at the 2011 and 2021 censuses, and how much they paid.

Usage: python3 -I scripts/build-lei-das-rendas-antigas.py [--cache DIR]

Standard library only. With --cache, every download is kept in DIR and reused on the next run.

Inputs:
- INE, Censos 2021, indicator 0012508: rented main-residence classic dwellings («alojamentos familiares clássicos
  arrendados de residência habitual») by monthly rent band and period in which the current rental contract was signed
  («Época de celebração do contrato de arrendamento»). Portugal only (Dim2=PT).
- INE, Censos 2011, indicator 0006333: the same crossing, with other contract periods and rent bands.
- INE metadata of both indicators (pindicaMeta.jsp): name, unit, last update; printed and kept in the cache.
  The census records the date of the contract, not its legal regime: a contract moved to the NRAU keeps its old date
  (PlanAPP, pp. 11–12 and 23).
- PlanAPP, «Contratos de arrendamento anteriores ao Regime de Arrendamento Urbano: estudo de quantificação e
  caracterização», November 2023 (INE microdata crossed with AT records). Values transcribed below with the page.

Outputs:
- apps/web/public/data/lei-das-rendas-antigas/*.csv
- apps/web/src/app/(public)/publicacoes/lei-das-rendas-antigas/old-rents-data.ts
"""

import csv
import json
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSV_DIR = ROOT / "apps" / "web" / "public" / "data" / "lei-das-rendas-antigas"
TS_OUT = ROOT / "apps" / "web" / "src" / "app" / "(public)" / "publicacoes" / "lei-das-rendas-antigas" / "old-rents-data.ts"

CONSULTED = "2026-11-30"
INE = "https://www.ine.pt/ine/json_indicador/pindica.jsp?op=2&varcd={code}&Dim2=PT&lang=PT"
INE_META = "https://www.ine.pt/ine/json_indicador/pindicaMeta.jsp?varcd={code}&lang=PT"
INE_PAGE = "https://www.ine.pt/xurl/indx/{code}"
CENSUSES = {2011: "0006333", 2021: "0012508"}
CUT = 1990  # o RAU (DL 321-B/90, de 15 de outubro) aplica-se aos contratos celebrados depois de entrar em vigor
SHARE_BELOW = 200  # € por mês: o corte que os escalões de 2011 e 2021 têm em comum (a confirmar no main)
ATTEMPTS = 6

PLANAPP_URL = "https://www.planapp.gov.pt/wp-content/uploads/2024/10/PLANAPP-Estudo-ContratrosArrendamento.pdf"
PLANAPP = f"PlanAPP, «Contratos de arrendamento anteriores ao Regime de Arrendamento Urbano», novembro de 2023 ({PLANAPP_URL})"

# PlanAPP (nov. 2023). Valores do texto, com a página. (chave, valor, unidade, o que mede, página)
PLANAPP_FIGURES = [
    ("alojamentos_ate_1990", 151_620, "alojamentos",
     "Alojamentos familiares clássicos de residência habitual com contrato de arrendamento até 1990 (Censos 2021)", "p. 11; p. 12"),
    ("alojamentos_ate_1990_senhorio_publico_ou_sem_fins_lucrativos", 27_537, "alojamentos",
     "Dos anteriores, propriedade de entidade pública ou de instituição sem fins lucrativos", "p. 12; pp. 22–23"),
    ("alojamentos_ate_1990_restantes", 124_083, "alojamentos",
     "Restantes: «potencialmente suscetíveis de ser abrangidos pelo período transitório» (p. 12)", "p. 12; pp. 22–23; p. 102"),
    ("residentes_nos_restantes", 223_185, "pessoas",
     "Pessoas residentes nesses 124 083 alojamentos (notas do INE, anexo V)", "p. 102"),
    ("pedidos_rabc_2013_2022", 166_837, "pedidos",
     "Pedidos do comprovativo de rendimento anual bruto corrigido (RABC) à AT, 2013–2022", "p. 11"),
    ("arrendatarios_rabc_distintos", 43_295, "pessoas",
     "Pessoas singulares distintas que pediram o comprovativo, 2013–2022", "p. 11"),
    ("arrendatarios_rabc_fora_dos_censos", 21_681, "pessoas",
     "Das anteriores, as que o cruzamento não encontrou nos Censos 2021 com contrato anterior a 1990. A causa não é "
     "medida: o estudo atribui-as a morte, lar, mudança para casa de familiares ou outro fim do contrato", "p. 11"),
    ("arrendatarios_rabc_nos_censos", 21_614, "pessoas",
     "Pediram o comprovativo e constam dos Censos 2021 com contrato anterior a 1990 em vigor", "p. 11 (Tabela 1)"),
    ("arrendatarios_rabc_senhorio_publico", 530, "pessoas",
     "Dos 21 614, com senhorio público ou instituição sem fins lucrativos", "p. 11"),
    ("arrendatarios_rabc_senhorio_privado", 21_084, "pessoas",
     "Dos 21 614, com senhorio privado", "p. 11"),
    ("renda_media_rabc_senhorio_privado", 166.54, "€ por mês",
     "Renda média desses 21 084 (calculada pelos pontos médios dos escalões de renda dos Censos 2021; pp. 22 e 104)", "p. 13"),
]
# Tabela 1 (p. 11): pedidos de pessoas distintas que constam dos Censos, pelo último ano com pedido. Só para conferir.
PLANAPP_RABC_BY_YEAR = {2013: 5598, 2014: 3830, 2015: 2229, 2016: 1281, 2017: 1314, 2018: 1409, 2019: 1492, 2020: 736,
                        2021: 768, 2022: 2957}
# Tabela 6 (p. 16): os 21 614 por faixa etária (mulheres + homens = total).
PLANAPP_AGE = [("até 40", 15), ("41 a 50", 62), ("51 a 60", 413), ("61 a 70", 3635), ("71 a 80", 9693), ("81 a 90", 6729),
               ("mais de 90", 1067)]
PLANAPP_AGE_OVER_70 = ("71 a 80", "81 a 90", "mais de 90")
# Tabela 4 (p. 15): 18 462 agregados (dos 21 614) com rendimento declarado no IRS de 2020, por escalão.
PLANAPP_INCOME = [("até 7 479 €", 2829), ("7 480 a 11 284 €", 5317), ("11 285 a 15 992 €", 4871),
                  ("15 993 a 20 700 €", 2541), ("20 701 a 26 355 €", 1409), ("26 356 a 38 632 €", 1087),
                  ("38 633 a 50 483 €", 244), ("50 484 a 78 834 €", 140), ("mais de 78 835 €", 24)]
PLANAPP_INCOME_UP_TO_15992 = 3  # os três primeiros escalões
# Percentagens que o estudo publica, para conferir as contas: (> 70 anos, p. 16 e 25), (até 15 992 €, p. 15).
PLANAPP_PUBLISHED_PCT = {"over70": 80.9, "income_up_to_15992": 70.5}


def fetch(url, cache, name):
    path = Path(cache) / name if cache else None
    if path and path.exists() and path.stat().st_size:
        return path.read_bytes()
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    for attempt in range(1, ATTEMPTS + 1):
        try:
            with urllib.request.urlopen(request, timeout=120) as response:
                body = response.read()
            # Depois da manutenção de 2026-11-28 o INE respondeu 200 com o corpo vazio: não guardar nem aceitar isso.
            if not body.strip():
                raise ConnectionError("resposta vazia")
            break
        except (urllib.error.URLError, TimeoutError, ConnectionError) as error:
            print(f"{url}: tentativa {attempt} falhou ({error})", file=sys.stderr)
            if attempt == ATTEMPTS:
                raise
            time.sleep(30 * attempt)
    if path:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(body)
    return body


def period_end(label):
    """Último ano de uma época do contrato, pelo rótulo do INE; None se a época for aberta («… ou posterior»)."""
    text = label.lower()
    years = [int(y) for y in re.findall(r"(?<!\d)(1[89]\d\d|20\d\d)(?!\d)", text)]
    if not years:
        raise SystemExit(f"Época sem ano: {label!r}")
    if re.search(r"antes|anterior", text):
        return min(years) - 1
    if re.search(r"posterior|depois|após|mais recente", text):
        return None
    return max(years)


def period_start(label):
    text = label.lower()
    years = [int(y) for y in re.findall(r"(?<!\d)(1[89]\d\d|20\d\d)(?!\d)", text)]
    return None if re.search(r"antes|anterior", text) else min(years)


def band_bounds(label):
    """Limites [de, até[ de um escalão de renda, em € por mês, pelo rótulo do INE; até = None no último escalão."""
    text = label.lower().replace("\xa0", " ")
    numbers = [float(n.replace(".", "").replace(" ", "").replace(",", ".")) for n in re.findall(r"\d[\d. ]*(?:,\d+)?", text)]
    if not numbers:
        raise SystemExit(f"Escalão sem valores: {label!r}")
    def upper(value):  # «49,99» → 50
        return round(value + 0.01, 2) if value % 1 else value

    if re.search(r"menos de|inferior|até", text) and len(numbers) == 1:
        return 0.0, upper(numbers[0])
    if re.search(r"ou mais|mais de|superior|e mais", text) and len(numbers) == 1:
        return numbers[0], None
    if len(numbers) == 2:
        low, high = numbers
        return low, upper(high)
    raise SystemExit(f"Escalão por interpretar: {label!r}")


def census(year, cache):
    """Células de um censo para Portugal: lista de dicionários com época e escalão (código e rótulo) e alojamentos."""
    code = CENSUSES[year]
    payload = json.loads(fetch(INE.format(code=code), cache, f"ine-{code}.json"))[0]
    try:
        meta = json.loads(fetch(INE_META.format(code=code), cache, f"ine-{code}-meta.json"))[0]
    except (urllib.error.URLError, TimeoutError, ConnectionError, ValueError) as error:
        print(f"{code}: metadados indisponíveis ({error}); os dados seguem sem eles", file=sys.stderr)
        meta = {}
    cells = []
    for row in payload["Dados"][str(year)]:
        if row.get("geocod") != "PT":
            continue
        if "valor" not in row or row["valor"] in ("", None):
            raise SystemExit(f"{year}: célula sem valor (segredo estatístico?): {row}")
        cells.append({
            "period_code": row["dim_4"], "period": row["dim_4_t"],
            "band_code": row["dim_3"], "band": row["dim_3_t"],
            "value": int(float(row["valor"])),
        })
    return payload, meta, cells


def is_total(code, label):
    return code == "T" or label.strip().lower() == "total"


def check_and_summarise(year, cells):
    """Confere que escalões e épocas somam os totais do INE e resume o censo."""
    grid = {(c["period"], c["band"]): c["value"] for c in cells}
    periods = sorted({c["period"] for c in cells if not is_total(c["period_code"], c["period"])},
                     key=lambda p: (period_start(p) or 0, period_end(p) or 9999))
    bands = sorted({c["band"] for c in cells if not is_total(c["band_code"], c["band"])}, key=lambda b: band_bounds(b)[0])
    total_period = next(c["period"] for c in cells if is_total(c["period_code"], c["period"]))
    total_band = next(c["band"] for c in cells if is_total(c["band_code"], c["band"]))
    if len(grid) != len(cells):
        raise SystemExit(f"{year}: células repetidas")
    for period in periods + [total_period]:
        added = sum(grid[(period, b)] for b in bands)
        if added != grid[(period, total_band)]:
            raise SystemExit(f"{year}, {period}: escalões somam {added}, total do INE {grid[(period, total_band)]}")
    for band in bands + [total_band]:
        added = sum(grid[(p, band)] for p in periods)
        if added != grid[(total_period, band)]:
            raise SystemExit(f"{year}, {band}: épocas somam {added}, total do INE {grid[(total_period, band)]}")
    # O corte em 1990 tem de existir: nenhuma época pode começar antes de 1991 e acabar depois de 1990.
    for p in periods:
        start, end = period_start(p), period_end(p)
        if (start is None or start <= CUT) and (end is None or end > CUT):
            raise SystemExit(f"{year}: a época {p!r} atravessa {CUT}")
    old = [p for p in periods if period_end(p) is not None and period_end(p) <= CUT]
    if not old or max(period_end(p) for p in old) != CUT:
        raise SystemExit(f"{year}: nenhuma época acaba em {CUT}: {periods}")
    # A época mais recente (a que acaba no ano do censo ou está aberta).
    latest = max(periods, key=lambda p: (period_start(p) or 0))
    # Os escalões têm um limite em SHARE_BELOW €?
    edges = {band_bounds(b)[1] for b in bands} | {band_bounds(b)[0] for b in bands}
    if SHARE_BELOW not in edges:
        raise SystemExit(f"{year}: os escalões não têm limite em {SHARE_BELOW} €: {bands}")

    def by_band(selected):
        return [sum(grid[(p, b)] for p in selected) for b in bands]

    def median_band(counts):
        half, running = sum(counts) / 2, 0
        for band, n in zip(bands, counts):
            running += n
            if running >= half:
                return band
        raise AssertionError

    def share_below(counts):
        below = sum(n for b, n in zip(bands, counts) if band_bounds(b)[1] is not None and band_bounds(b)[1] <= SHARE_BELOW)
        return round(below / sum(counts) * 100, 1)

    old_counts, latest_counts = by_band(old), by_band([latest])
    return {
        "year": year,
        "rented": grid[(total_period, total_band)],
        "upTo1990": sum(grid[(p, total_band)] for p in old),
        "periodsUpTo1990": old,
        "periods": periods,
        "bands": bands,
        "latestPeriod": latest,
        "upTo1990ByBand": old_counts,
        "latestByBand": latest_counts,
        "upTo1990MedianBand": median_band(old_counts),
        "latestMedianBand": median_band(latest_counts),
        "upTo1990ShareBelow200": share_below(old_counts),
        "latestShareBelow200": share_below(latest_counts),
        "grid": grid,
        "totalBand": total_band,
    }


def check_planapp():
    f = {k: v for k, v, *_ in PLANAPP_FIGURES}
    checks = [
        (f["alojamentos_ate_1990"] - f["alojamentos_ate_1990_senhorio_publico_ou_sem_fins_lucrativos"], f["alojamentos_ate_1990_restantes"], "151 620 − 27 537"),
        (f["arrendatarios_rabc_nos_censos"] - f["arrendatarios_rabc_senhorio_publico"], f["arrendatarios_rabc_senhorio_privado"], "21 614 − 530"),
        (f["arrendatarios_rabc_distintos"] - f["arrendatarios_rabc_fora_dos_censos"], f["arrendatarios_rabc_nos_censos"], "43 295 − 21 681"),
        (sum(PLANAPP_RABC_BY_YEAR.values()), f["arrendatarios_rabc_nos_censos"], "Tabela 1"),
        (sum(n for _, n in PLANAPP_AGE), f["arrendatarios_rabc_nos_censos"], "Tabela 6"),
    ]
    for got, expected, what in checks:
        if got != expected:
            raise SystemExit(f"PlanAPP: {what} dá {got}, o estudo diz {expected}")
    over70 = round(sum(n for a, n in PLANAPP_AGE if a in PLANAPP_AGE_OVER_70) / f["arrendatarios_rabc_nos_censos"] * 100, 1)
    income_total = sum(n for _, n in PLANAPP_INCOME)
    low_income = round(sum(n for _, n in PLANAPP_INCOME[:PLANAPP_INCOME_UP_TO_15992]) / income_total * 100, 1)
    if over70 != PLANAPP_PUBLISHED_PCT["over70"] or low_income != PLANAPP_PUBLISHED_PCT["income_up_to_15992"]:
        raise SystemExit(f"PlanAPP: percentagens não batem ({over70}, {low_income})")
    return f, over70, income_total, low_income


def write_csv(name, header, rows):
    CSV_DIR.mkdir(parents=True, exist_ok=True)
    with open(CSV_DIR / name, "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(header)
        writer.writerows(rows)


def main():
    cache = sys.argv[sys.argv.index("--cache") + 1] if "--cache" in sys.argv else None
    planapp, over70, income_total, low_income = check_planapp()

    summaries, metas, sources = {}, {}, {}
    for year, code in CENSUSES.items():
        payload, meta, cells = census(year, cache)
        summaries[year] = check_and_summarise(year, cells)
        metas[year] = {
            "code": code,
            "name": meta.get("IndicadorNome") or payload.get("IndicadorDsg"),
            "lastUpdated": meta.get("DataUltimaAtualizacao") or payload.get("DataUltimoAtualizacao"),
            "unit": meta.get("UnidadeMedida"),
        }
        sources[year] = f"INE, Censos {year}, indicador {code} ({INE_PAGE.format(code=code)}). Consulta: {CONSULTED}"
        print(f"{year} {code}: {metas[year]['name']} | atualizado {metas[year]['lastUpdated']}", file=sys.stderr)
        print(f"  épocas: {summaries[year]['periods']}", file=sys.stderr)
        print(f"  escalões: {summaries[year]['bands']}", file=sys.stderr)

    s11, s21 = summaries[2011], summaries[2021]
    if s21["upTo1990"] != planapp["alojamentos_ate_1990"]:
        raise SystemExit(f"INE 2021 dá {s21['upTo1990']} contratos até 1990; o PlanAPP (p. 11) diz {planapp['alojamentos_ate_1990']}")

    def pct(a, b):
        return round(a / b * 100, 1)

    derived = {
        "upTo1990Share2021": pct(s21["upTo1990"], s21["rented"]),
        "upTo1990Share2011": pct(s11["upTo1990"], s11["rented"]),
        "upTo1990Change2011to2021": s21["upTo1990"] - s11["upTo1990"],
        "upTo1990Change2011to2021Pct": round((s21["upTo1990"] / s11["upTo1990"] - 1) * 100, 1),
        "rentedChange2011to2021Pct": round((s21["rented"] / s11["rented"] - 1) * 100, 1),
        "upTo1990MedianBand2021": s21["upTo1990MedianBand"],
        "latestMedianBand2021": s21["latestMedianBand"],
        "latestPeriod2021": s21["latestPeriod"],
        "upTo1990ShareBelow200_2021": s21["upTo1990ShareBelow200"],
        "latestShareBelow200_2021": s21["latestShareBelow200"],
        "upTo1990ShareBelow200_2011": s11["upTo1990ShareBelow200"],
        "privateLandlordUpTo1990Share2021": pct(planapp["alojamentos_ate_1990_restantes"], s21["upTo1990"]),
        "rabcPrivateShareOfPrivateUpTo1990": pct(planapp["arrendatarios_rabc_senhorio_privado"], planapp["alojamentos_ate_1990_restantes"]),
        "rabcOver70Pct": over70,
        "rabcIncomeUpTo15992Pct": low_income,
        "rabcIncomeKnown": income_total,
    }

    # 1. Contratos até 1990 e total de casas arrendadas, por censo
    write_csv(
        "contratos-ate-1990-2011-2021.csv",
        ["ano_censos", "contratos_ate_1990", "casas_arrendadas", "peso_pct", "epocas_somadas", "fonte"],
        [[y, s["upTo1990"], s["rented"], pct(s["upTo1990"], s["rented"]), " + ".join(s["periodsUpTo1990"]),
          f"{sources[y]}; cálculos nossos"] for y, s in summaries.items()],
    )
    # 2. Tabela completa: época do contrato × escalão de renda (inclui os totais do INE)
    detail = []
    for y, s in summaries.items():
        for period in s["periods"] + [next(p for (p, _) in s["grid"] if p not in s["periods"])]:
            for band in s["bands"] + [s["totalBand"]]:
                detail.append([y, period, band, s["grid"][(period, band)], sources[y]])
    write_csv(
        "rendas-por-epoca-do-contrato-2011-2021.csv",
        ["ano_censos", "epoca_do_contrato", "escalao_renda_mensal", "alojamentos", "fonte"],
        detail,
    )
    # 3. Escalões de renda em 2021: contratos até 1990 contra contratos da época mais recente
    rows = []
    for group, counts in (("ate_1990", s21["upTo1990ByBand"]), (s21["latestPeriod"], s21["latestByBand"])):
        running, total = 0, sum(counts)
        for band, n in zip(s21["bands"], counts):
            running += n
            rows.append([2021, group, band, n, pct(n, total), pct(running, total), f"{sources[2021]}; cálculos nossos"])
    write_csv(
        "renda-contratos-ate-1990-vs-recentes-2021.csv",
        ["ano_censos", "grupo", "escalao_renda_mensal", "alojamentos", "peso_pct", "peso_acumulado_pct", "fonte"],
        rows,
    )
    # 4. PlanAPP
    write_csv(
        "planapp-contratos-anteriores-1990.csv",
        ["indicador", "valor", "unidade", "o_que_mede", "fonte"],
        [[k, v, u, what, f"{PLANAPP}, {page}. Consulta: {CONSULTED}"] for k, v, u, what, page in PLANAPP_FIGURES],
    )

    print(f"2011: até 1990 {s11['upTo1990']} de {s11['rented']} ({derived['upTo1990Share2011']}%)", file=sys.stderr)
    print(f"2021: até 1990 {s21['upTo1990']} de {s21['rented']} ({derived['upTo1990Share2021']}%)", file=sys.stderr)
    print(f"Derivados: {json.dumps(derived, ensure_ascii=False)}", file=sys.stderr)

    def ts(value):
        return json.dumps(value, ensure_ascii=False, indent=2)

    census_out = [
        {k: s[k] for k in ("year", "rented", "upTo1990", "periodsUpTo1990", "periods", "bands", "latestPeriod",
                           "upTo1990ByBand", "latestByBand")}
        | {"code": CENSUSES[y], "lastUpdated": metas[y]["lastUpdated"], "source": sources[y]}
        for y, s in summaries.items()
    ]
    planapp_out = [{"key": k, "value": v, "unit": u, "what": what, "page": page} for k, v, u, what, page in PLANAPP_FIGURES]
    TS_OUT.parent.mkdir(parents=True, exist_ok=True)
    TS_OUT.write_text(
        f"""// Gerado por scripts/build-lei-das-rendas-antigas.py a partir do INE (Censos 2011, 0006333; Censos 2021, 0012508)
// e do estudo da PlanAPP (novembro de 2023). Consulta: {CONSULTED}. Não editar à mão.

export type CensusOldContracts = {{
  year: 2011 | 2021
  code: string
  lastUpdated: string | null
  /** Alojamentos familiares clássicos arrendados de residência habitual. */
  rented: number
  /** Dos quais com contrato celebrado até 1990 (data do contrato, não o regime legal). */
  upTo1990: number
  periodsUpTo1990: string[]
  periods: string[]
  /** Escalões de renda mensal do INE, por ordem; os de 2011 e 2021 não são iguais. */
  bands: string[]
  latestPeriod: string
  upTo1990ByBand: number[]
  latestByBand: number[]
  source: string
}}
export type PlanappFigure = {{ key: string; value: number; unit: string; what: string; page: string }}

export const consulted = '{CONSULTED}'

/** Censos 2011 e 2021, Portugal. Contas sobre os escalões publicados pelo INE. */
export const censuses: readonly CensusOldContracts[] = {ts(census_out)}

/** PlanAPP (nov. 2023): {PLANAPP_URL}. Os 21 084 e os 21 614 são só quem pediu o comprovativo de RABC. */
export const planapp: readonly PlanappFigure[] = {ts(planapp_out)}

/** Tabela 6 (p. 16): os 21 614 que pediram o comprovativo de RABC, por idade. */
export const planappAge = {ts([{"age": a, "n": n} for a, n in PLANAPP_AGE])} as const

/** Tabela 4 (p. 15): 18 462 desses agregados, por rendimento declarado no IRS de 2020. */
export const planappIncome = {ts([{"band": b, "n": n} for b, n in PLANAPP_INCOME])} as const

/** Contas derivadas citadas no dossier (percentagens em % do grupo indicado; variações em %). */
export const derived = {ts(derived)} as const
""",
        encoding="utf-8",
    )
    print(f"{TS_OUT.relative_to(ROOT)}", file=sys.stderr)


if __name__ == "__main__":
    main()
