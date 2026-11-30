"""Build the data for the article on births and fertility in Portugal (natalidade).

Usage: python3 -I scripts/build-natalidade.py [--cache DIR]

Standard library only. With --cache, downloads are read from (and written to) DIR.

Inputs:
- Eurostat (JSON-stat API), Portugal:
  - demo_gind: live births, crude birth rate, population on 1 January and average population, 1960–2025;
  - demo_find: total fertility rate (ISF), mean age of women at childbirth and at first birth, 1960–2024;
  - demo_frate: fertility rates by single year of age, 1960–2024 (used before 1990, when births by age are missing);
  - demo_fordagec: live births by mother's age (all birth orders), 1990–2024;
  - demo_pjan: female population on 1 January by single year of age, 1960–2025;
  - migr_pop1ctz: female population on 1 January by 5-year age group and citizenship, 2011–2025;
  - demo_faczc / demo_facbc: live births by mother's age and citizenship / country of birth, 2007–2024;
  - demo_find, all countries: total fertility rate in 2024 (European comparison).
- INE, transcribed (the INE servers did not answer from here on the consultation date):
  - ISF published by the INE, 1960–2025, with the 2021–2024 values revised on 22 June 2026 to the new resident
    population estimates (via PORDATA, page updated 2026-11-26, source INE);
  - ISF published by the INE before that revision: 2023 from INE indicator 0008274 (Wayback Machine copy of
    12/02/2026, INE update of 2024-06-18); 2024 and the resident population on 31 Dec 2023 and 2024 from the INE
    release "Estimativas de População Residente em Portugal 2024" (18/06/2025, Wayback Machine copy of 21/10/2025);
    2022 second-hand; 2021 = the value Eurostat still shows;
  - share of deliveries to mothers of foreign nationality, 2024 and 2025 (INE, Estatísticas dos partos 2025, via RTP).

Series break: the INE's provisional post-census estimates started in 2021 (Censos 2021). On 22/06/2026 the INE
replaced them, for 31 Dec 2021 to 31 Dec 2024, with estimates on an administrative base. Estimates up to 31 Dec 2020
(1 January 2021 in Eurostat) are the definitive intercensal ones and were not revised. In Eurostat, population on
1 January is "old" up to 2021 and "new" from 2022 (break flag in 2022); the 2021 average population, crude birth
rate and ISF still use the old 31 Dec 2021 estimate. Each output says which basis it uses: "definitiva" (until 2020),
"transição" (2021) or "nova" (from 2022).

Method (decomposition): births in year t are B = sum over ages a (15–49) of W_a × f_a, with W_a the mean female
population at age a (average of 1 January of t and t+1) and f_a = B_a / W_a. Births before 15 are counted at 15,
births at 50+ at 49, births of unknown age spread pro rata. Write W_a = N × s_a (N = women 15–49, s_a = share at
age a). The change in births between two years is split into three effects (number of women, age structure,
age-specific rates) with Das Gupta's symmetric three-factor method, age by age; the three effects add up exactly to
the change. Before 1990 (no births by age), f_a is Eurostat's rate and births are rebuilt as sum W_a × f_a.

Outputs:
- apps/web/public/data/natalidade/*.csv
- apps/web/src/app/(public)/publicacoes/natalidade/natalidade-data.ts
"""

import csv
import json
import ssl
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSV_DIR = ROOT / "apps" / "web" / "public" / "data" / "natalidade"
TS_OUT = ROOT / "apps" / "web" / "src" / "app" / "(public)" / "publicacoes" / "natalidade" / "natalidade-data.ts"

CONSULTED = "2026-11-28"
EUROSTAT = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/{code}?{query}&lang=EN"
FIRST_YEAR = 1960
AGES = range(15, 50)
AGE_GROUPS = ["Y15-19", "Y20-24", "Y25-29", "Y30-34", "Y35-39", "Y40-44", "Y45-49"]
# Último ano em que a população (média anual) é a definitiva; 2021 é de transição; a partir de 2022, a nova.
LAST_DEFINITIVE = 2020
TRANSITION = 2021

# Períodos da decomposição: ano inicial, ano final, descrição.
PERIODS = [
    (1960, 1990, "da fecundidade alta aos anos 90"),
    (1990, 2000, "anos 90"),
    (2000, 2013, "queda até ao mínimo de 2013"),
    (2013, 2019, "recuperação até à pandemia"),
    (2022, 2024, "série nova: os anos com população revista e dados por idade"),
    (2021, 2024, "do mínimo de nascimentos ao último ano com dados por idade (atravessa a quebra)"),
    (2019, 2024, "da pandemia ao último ano com dados por idade (atravessa a quebra)"),
    (1990, 2024, "o período inteiro com nascimentos por idade (atravessa a quebra)"),
]
# Contrafactuais (mulheres de um ano × taxas de outro), só com anos da mesma base de população.
COUNTERFACTUALS = [(2024, 2022), (2013, 2000)]
# Anos com a curva de fecundidade por idade, para o gráfico das curvas.
CURVE_YEARS = (1960, 1990, 2000, 2013, 2019, 2024)

# INE, índice sintético de fecundidade (filhos por mulher), série atual: 2021–2024 revistos com as Estimativas de
# População Residente divulgadas a 22/06/2026. Transcrito da PORDATA (fonte: INE; página atualizada a 2026-11-26),
# porque o portal do INE não respondeu na data de consulta. O INE arredonda a 2 casas.
PORDATA_ISF = "https://www.pordata.pt/pt/estatisticas/populacao/nascimentos-e-fecundidade/indice-sintetico-de-fecundidade"
INE_ISF = dict(zip(range(1960, 2026), [
    3.14, 3.19, 3.23, 3.11, 3.19, 3.13, 3.14, 3.14, 3.11, 3.10,  # 1960–1969
    2.99, 2.99, 2.85, 2.76, 2.69, 2.75, 2.81, 2.68, 2.45, 2.31,  # 1970–1979
    2.25, 2.13, 2.08, 1.96, 1.91, 1.73, 1.67, 1.63, 1.62, 1.58,  # 1980–1989
    1.57, 1.56, 1.54, 1.52, 1.45, 1.41, 1.45, 1.47, 1.48, 1.51,  # 1990–1999
    1.55, 1.45, 1.47, 1.44, 1.41, 1.42, 1.38, 1.35, 1.40, 1.35,  # 2000–2009
    1.39, 1.35, 1.29, 1.21, 1.23, 1.31, 1.36, 1.38, 1.42, 1.43,  # 2010–2019
    1.41, 1.30, 1.34, 1.32, 1.27, 1.30,                          # 2020–2025
]))
WAYBACK_0008274 = ("http://web.archive.org/web/20260212151034/https://www.ine.pt/ine/json_indicador/pindica.jsp"
                   "?op=2&varcd=0008274&lang=PT")
WAYBACK_EPR_2024 = ("http://web.archive.org/web/20251021234128/https://www.ine.pt/ngt_server/attachfileu.jsp"
                    "?look_parentBoui=733216006&att_display=n&att_download=y")
# ISF publicado antes da revisão de 22/06/2026 (com as estimativas de população anteriores).
INE_ISF_BEFORE = {
    2021: (1.35, "Eurostat demo_find, que para 2021 ainda usa a população anterior à revisão", "fonte primária (Eurostat)"),
    2022: (1.43, "INE, publicações de 2024 sobre 2023 ('1,44 filhos por mulher (1,43 em 2022)'), citadas em segunda mão; "
                 "o INE, Atualidade 73 (https://alea-estp.ine.pt/images/factos_e_numeros/atualidades/atualidade_73/actualidade_73.pdf), deu 1,42", "segunda mão, não confirmado no INE"),
    2023: (1.44, f"INE, indicador 0008274, atualização de 2024-06-18, cópia da Wayback Machine de 12/02/2026 ({WAYBACK_0008274})",
           "fonte primária (cópia arquivada)"),
    2024: (1.40, f"INE, Estimativas de População Residente em Portugal 2024, 18/06/2025, p. 4 ({WAYBACK_EPR_2024})",
           "fonte primária (cópia arquivada)"),
}
# Segundo valor publicado para o mesmo ano, quando as fontes divergem (o INE, Atualidade 73, deu 1,42 para 2022).
INE_ISF_BEFORE_ALT = {2022: 1.42}
# População residente a 31/12, estimativas provisórias anteriores à revisão (INE, destaque de 18/06/2025).
POP_BEFORE = {2023: 10_639_726, 2024: 10_749_635}
# INE, Estatísticas dos partos 2025 (junho de 2026), via Lusa/RTP: partos de mães de nacionalidade estrangeira.
FOREIGN_DELIVERIES = {2024: 26.3, 2025: 28.8}
EU_COUNTRIES = ["AT", "BE", "BG", "CY", "CZ", "DE", "DK", "EE", "EL", "ES", "FI", "FR", "HR", "HU", "IE", "IT", "LT",
                "LU", "LV", "MT", "NL", "PL", "PT", "RO", "SE", "SI", "SK"]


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


def eurostat(code, query, cache):
    """Return {(non-trivial dims…, geo, time): (value, status)} and the update date of a JSON-stat dataset."""
    body = fetch(EUROSTAT.format(code=code, query=query), cache, f"eurostat-{code}-{query.replace('&', '_').replace('=', '-')}.json")
    data = json.loads(body)
    ids, sizes = data["id"], data["size"]
    categories = []
    for dim in ids:
        index = data["dimension"][dim]["category"]["index"]
        categories.append(sorted(index, key=index.get))
    status = data.get("status", {})
    keep = [d for d, size in zip(ids, sizes) if size > 1 or d in ("time", "geo")]
    out = {}
    for flat, value in data["value"].items():
        rest, key = int(flat), []
        for size, cats in zip(reversed(sizes), reversed(categories)):
            key.append(cats[rest % size])
            rest //= size
        key = dict(zip(ids, reversed(key)))
        out[tuple(key[d] for d in keep)] = (value, status.get(flat, ""))
    return out, data.get("updated", "")[:10]


def by_year(series, *prefix):
    """Pick (value, status) by year from a dict keyed by (*prefix, geo, year)."""
    return {int(key[-1]): value for key, value in series.items() if key[: len(prefix)] == prefix}


def basis(year):
    """Population basis of a yearly rate (mean population of the year)."""
    if year <= LAST_DEFINITIVE:
        return "definitiva"
    return "transição" if year == TRANSITION else "nova"


def das_gupta(n0, s0, f0, n1, s1, f1):
    """Three-factor symmetric decomposition of sum_a n·s_a·f_a. Returns (effect_n, effect_s, effect_f)."""
    effect_n = effect_s = effect_f = 0.0
    for a in AGES:
        a0, b0, c0 = n0, s0[a], f0[a]
        a1, b1, c1 = n1, s1[a], f1[a]
        effect_n += (a1 - a0) * ((b0 * c0 + b1 * c1) / 3 + (b0 * c1 + b1 * c0) / 6)
        effect_s += (b1 - b0) * ((a0 * c0 + a1 * c1) / 3 + (a0 * c1 + a1 * c0) / 6)
        effect_f += (c1 - c0) * ((a0 * b0 + a1 * b1) / 3 + (a0 * b1 + a1 * b0) / 6)
    return effect_n, effect_s, effect_f


def status_label(flags):
    labels = {"p": "provisório", "e": "estimado", "b": "quebra de série"}
    return ", ".join(labels[f] for f in "peb" if f in flags)


def write_csv(name, header, rows):
    CSV_DIR.mkdir(parents=True, exist_ok=True)
    with open(CSV_DIR / name, "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(header)
        writer.writerows(rows)


def main():
    cache = sys.argv[sys.argv.index("--cache") + 1] if "--cache" in sys.argv else None

    gind, gind_updated = eurostat("demo_gind", "geo=PT", cache)
    find, find_updated = eurostat("demo_find", "geo=PT", cache)
    frate, _ = eurostat("demo_frate", "geo=PT", cache)
    births_age, _ = eurostat("demo_fordagec", "geo=PT&ord_brth=TOTAL", cache)
    pjan, _ = eurostat("demo_pjan", "geo=PT&sex=F", cache)
    pop_ctz, _ = eurostat("migr_pop1ctz", "geo=PT&sex=F&citizen=TOTAL&citizen=NAT", cache)
    citizenship, _ = eurostat("demo_faczc", "geo=PT", cache)
    birthplace, _ = eurostat("demo_facbc", "geo=PT&age=TOTAL", cache)
    europe, _ = eurostat("demo_find", "indic_de=TOTFERRT&time=2024", cache)

    births = by_year(gind, "LBIRTH")
    crude = by_year(gind, "GBIRTHRT")
    population = by_year(gind, "JAN")
    average_population = by_year(gind, "AVG")
    tfr = by_year(find, "TOTFERRT")
    mean_age = by_year(find, "AGEMOTH")
    mean_age_first = by_year(find, "AGEMOTH1")

    # A população média de 2021 no Eurostat é a média de 1/1/2021 e da estimativa ANTIGA de 31/12/2021.
    old_pop_2021 = round(2 * average_population[2021][0] - population[2021][0])

    def women(year):
        """Female population by single age on 1 January, or None."""
        values = {a: pjan.get((f"Y{a}", "PT", str(year))) for a in AGES}
        return None if any(v is None for v in values.values()) else {a: v[0] for a, v in values.items()}

    def births_by_age(year):
        """Births by mother's age 15–49 (folding <15 and 50+, spreading unknown), or None."""
        get = lambda age: (births_age.get((age, "PT", str(year))) or (0, ""))[0]
        if get("Y30") == 0:
            return None
        counts = {a: float(get(f"Y{a}")) for a in AGES}
        counts[15] += get("Y10-14")
        counts[49] += get("Y_GE50")
        total, unknown = get("TOTAL"), get("UNK")
        return {a: c * total / (total - unknown) for a, c in counts.items()}

    # Exposição (mulheres por idade, média de 1/1 de t e t+1), taxas por idade e nascimentos por idade.
    exposure, rates, model_births, own_tfr = {}, {}, {}, {}
    for year in range(FIRST_YEAR, 2025):
        start, end = women(year), women(year + 1)
        if not start or not end:
            continue
        exposure[year] = {a: (start[a] + end[a]) / 2 for a in AGES}
        counted = births_by_age(year)
        if counted:
            rates[year] = {a: counted[a] / exposure[year][a] for a in AGES}
        else:
            rates[year] = {a: frate[(f"Y{a}", "PT", str(year))][0] for a in AGES}
        model_births[year] = sum(exposure[year][a] * rates[year][a] for a in AGES)
        own_tfr[year] = sum(rates[year].values())

    women_jan = {year: sum(w.values()) for year in range(FIRST_YEAR, 2027) if (w := women(year))}
    women_mean = {year: sum(exposure[year].values()) for year in exposure}

    # 1. Série anual
    annual = []
    for year in range(FIRST_YEAR, max(births) + 1):
        b, b_flag = births.get(year, (None, ""))
        annual.append({
            "year": year,
            "births": b,
            "crudeBirthRate": crude.get(year, (None, ""))[0],
            "tfrEurostat": tfr.get(year, (None, ""))[0],
            "tfrIne": INE_ISF.get(year),
            "meanAgeMother": mean_age.get(year, (None, ""))[0],
            "meanAgeFirstChild": mean_age_first.get(year, (None, ""))[0],
            "women15to49": round(women_mean[year]) if year in women_mean else None,
            "women15to49Jan": women_jan.get(year),
            "populationBasis": basis(year),
            "status": status_label(b_flag + tfr.get(year, (None, ""))[1] + population.get(year, (None, ""))[1]),
        })
    write_csv(
        f"nascimentos-isf-{FIRST_YEAR}-{annual[-1]['year']}.csv",
        ["ano", "nados_vivos", "taxa_bruta_natalidade_por_mil", "isf_eurostat", "isf_ine", "idade_media_mae",
         "idade_media_mae_1o_filho", "mulheres_15_49_media_anual", "mulheres_15_49_1_janeiro", "base_populacao",
         "estado_eurostat", "fonte"],
        [[r["year"], r["births"], r["crudeBirthRate"], r["tfrEurostat"], r["tfrIne"], r["meanAgeMother"],
          r["meanAgeFirstChild"], r["women15to49"], r["women15to49Jan"], r["populationBasis"], r["status"],
          f"Eurostat demo_gind (nados-vivos, taxa bruta), demo_find (ISF, idades médias), demo_pjan (mulheres 15-49 a 1 de janeiro; média anual = média de 1/1 de t e t+1), atualizados a {gind_updated}; "
          f"isf_ine: INE via PORDATA ({PORDATA_ISF}), 2021-2024 revistos a 22/06/2026. "
          "base_populacao: definitiva (estimativas intercensitárias, até 2020), transição (2021: o Eurostat usa a estimativa antiga de 31/12/2021 na taxa bruta e no ISF; a média de mulheres mistura 1/1/2021 antigo e 1/1/2022 novo) ou nova (estimativas de base administrativa, desde 2022). "
          f"Não comparar valores de bases diferentes sem ressalva. Consulta: {CONSULTED}"]
         for r in annual],
    )

    # 2. Revisão do ISF com as novas estimativas de população
    revision = []
    for year in sorted(INE_ISF_BEFORE):
        before, source, quality = INE_ISF_BEFORE[year]
        revision.append({
            "year": year, "before": before, "beforeAlt": INE_ISF_BEFORE_ALT.get(year), "revisedIne": INE_ISF[year],
            "eurostat": tfr[year][0],
            "computed": round(own_tfr[year], 3), "sourceBefore": source, "beforeQuality": quality,
        })
    revision.append({"year": 2025, "before": None, "beforeAlt": None, "revisedIne": INE_ISF[2025], "eurostat": None, "computed": None,
                     "sourceBefore": "sem valor anterior: 2025 já foi publicado com as estimativas novas", "beforeQuality": ""})
    write_csv(
        "isf-revisao-2021-2025.csv",
        ["ano", "isf_antes_da_revisao", "isf_antes_da_revisao_alternativo", "qualidade_valor_anterior", "isf_ine_revisto", "isf_eurostat",
         "isf_calculado_eurostat_pjan", "fonte"],
        [[r["year"], r["before"], r["beforeAlt"], r["beforeQuality"], r["revisedIne"], r["eurostat"], r["computed"],
          f"Antes: {r['sourceBefore']}. Revisto: INE via PORDATA ({PORDATA_ISF}), não confirmado no portal do INE (inacessível). "
          f"Eurostat demo_find (atualizado a {find_updated}). Calculado: nascimentos por idade (demo_fordagec) / mulheres por idade "
          f"(demo_pjan, média de 1/1 de t e t+1; em 2021 mistura 1/1/2021 antigo e 1/1/2022 novo). Consulta: {CONSULTED}"]
         for r in revision],
    )
    population_revision = [
        {"date": f"{year}-12-31", "before": POP_BEFORE[year], "revised": population[year + 1][0]}
        for year in sorted(POP_BEFORE)
    ] + [{"date": "2021-12-31", "before": old_pop_2021, "revised": population[2022][0]}]
    population_revision.sort(key=lambda r: r["date"])
    write_csv(
        "populacao-revisao-2021-2024.csv",
        ["data", "populacao_antes_da_revisao", "populacao_revista", "diferenca", "fonte"],
        [[r["date"], r["before"], r["revised"], r["revised"] - r["before"],
          ("Antes (2021): calculado como 2 x população média de 2021 - população a 1/1/2021 (Eurostat demo_gind, que ainda usa a estimativa antiga de 31/12/2021). "
           if r["date"].startswith("2021") else
           f"Antes: INE, Estimativas de População Residente em Portugal 2024, 18/06/2025 ({WAYBACK_EPR_2024}). ")
          + f"Revista: Eurostat demo_gind, população a 1 de janeiro do ano seguinte (= INE, revisão de 22/06/2026). Consulta: {CONSULTED}"]
         for r in population_revision],
    )

    # 3. Decomposição
    def decompose(start, end, label, scale_start=1.0):
        n0, n1 = women_mean[start] * scale_start, women_mean[end]
        s0 = {a: exposure[start][a] / women_mean[start] for a in AGES}
        s1 = {a: exposure[end][a] / n1 for a in AGES}
        f0 = {a: rates[start][a] / scale_start for a in AGES}
        effect_n, effect_s, effect_f = das_gupta(n0, s0, f0, n1, s1, rates[end])
        b0, b1 = model_births[start], model_births[end]
        assert abs(effect_n + effect_s + effect_f - (b1 - b0)) < 1e-6
        same = basis(start) == basis(end) and basis(start) != "transição"
        return {
            "from": start, "to": end, "label": label,
            "birthsFrom": round(b0), "birthsTo": round(b1), "change": round(b1 - b0),
            "womenEffect": round(effect_n), "ageStructureEffect": round(effect_s), "ratesEffect": round(effect_f),
            "womenFrom": round(n0), "womenTo": round(n1),
            "tfrFrom": round(own_tfr[start] / scale_start, 3), "tfrTo": round(own_tfr[end], 3),
            "rebuilt": start < 1990, "sameSeries": same, "sensitivity": scale_start != 1.0,
        }

    decomposition = [decompose(*period) for period in PERIODS]
    # Sensibilidade: 2021 com as mulheres aumentadas até o ISF calculado bater no ISF revisto do INE (1,30).
    decomposition.append(decompose(2021, 2024, "sensibilidade: 2021 ajustado ao ISF revisto do INE (1,30)",
                                   own_tfr[2021] / INE_ISF[2021]))
    write_csv(
        "decomposicao-nascimentos.csv",
        ["ano_inicial", "ano_final", "periodo", "mesma_serie_populacao", "nascimentos_inicial", "nascimentos_final", "variacao",
         "efeito_numero_mulheres_15_49", "efeito_estrutura_etaria", "efeito_taxas_fecundidade", "mulheres_15_49_inicial",
         "mulheres_15_49_final", "isf_calculado_inicial", "isf_calculado_final", "fonte"],
        [[d["from"], d["to"], d["label"], "sim" if d["sameSeries"] else "não", d["birthsFrom"], d["birthsTo"], d["change"],
          d["womenEffect"], d["ageStructureEffect"], d["ratesEffect"], d["womenFrom"], d["womenTo"], d["tfrFrom"], d["tfrTo"],
          "Cálculo próprio (Das Gupta, 3 fatores, idade a idade 15-49) com Eurostat demo_fordagec (nascimentos por idade da mãe, 1990-2024), "
          "demo_frate (taxas por idade, antes de 1990) e demo_pjan (mulheres por idade, média de 1/1 de t e t+1). "
          + ("Nascimentos reconstruídos como soma de mulheres x taxas (sem nascimentos por idade antes de 1990). " if d["rebuilt"] else "")
          + ("Atravessa a quebra de série da população (2021/2022): parte do efeito 'mulheres' é mudança de método e o efeito 'taxas' fica subavaliado em módulo. " if not d["sameSeries"] else "")
          + ("Sensibilidade: mulheres de 2021 multiplicadas pelo fator que leva o ISF calculado (1,323) ao ISF revisto do INE (1,30); taxas divididas pelo mesmo fator. " if d["sensitivity"] else "")
          + f"Consulta: {CONSULTED}"]
         for d in decomposition],
    )

    # Contrafactuais: nascimentos de um ano com as taxas de outro (mesmas mulheres, mesma base de população).
    counterfactuals = []
    for women_year, rates_year in COUNTERFACTUALS:
        assert basis(women_year) == basis(rates_year)
        value = sum(exposure[women_year][a] * rates[rates_year][a] for a in AGES)
        counterfactuals.append({"womenYear": women_year, "ratesYear": rates_year, "births": round(value),
                                "actual": round(model_births[women_year])})
    write_csv(
        "contrafactuais-nascimentos.csv",
        ["mulheres_de", "taxas_de", "nascimentos_hipoteticos", "nascimentos_observados_ano_mulheres", "fonte"],
        [[c["womenYear"], c["ratesYear"], c["births"], c["actual"],
          "Cálculo próprio: soma por idade (15-49) das mulheres do ano 'mulheres_de' x taxas de fecundidade do ano 'taxas_de' "
          f"(os dois anos na mesma base de população). Eurostat demo_fordagec, demo_pjan. Consulta: {CONSULTED}"]
         for c in counterfactuals],
    )

    # 4. Curvas de fecundidade por idade
    curves = [{"year": y, "age": a, "rate": round(rates[y][a] * 1000, 2)} for y in CURVE_YEARS for a in AGES]
    write_csv(
        "taxas-fecundidade-idade.csv",
        ["ano", "idade", "nascimentos_por_mil_mulheres", "fonte"],
        [[c["year"], c["age"], c["rate"],
          ("Eurostat demo_frate" if c["year"] < 1990 else "Cálculo próprio: Eurostat demo_fordagec / demo_pjan")
          + f". Consulta: {CONSULTED}"] for c in curves],
    )

    # 5. Mães estrangeiras: nascimentos por nacionalidade e naturalidade da mãe
    foreign = []
    for year in range(2007, 2025):
        cit = lambda k: (citizenship.get(("TOTAL", k, "PT", str(year))) or (None, ""))[0]
        cob = lambda k: (birthplace.get((k, "PT", str(year))) or (None, ""))[0]
        total = cit("TOTAL")
        # Mães de 15 a 49 anos: soma das idades simples Y15…Y49 (o Eurostat publica também Y10-14, Y_GE50 e UNK,
        # que ficam de fora; os grupos de 5 anos faltam em alguns anos, as idades simples não).
        ages = lambda k: sum((citizenship.get((f"Y{a}", k, "PT", str(year))) or (0, ""))[0] for a in AGES)
        outside = lambda k: sum((citizenship.get((age, k, "PT", str(year))) or (0, ""))[0] for age in ("Y10-14", "Y_GE50", "UNK"))
        assert ages("TOTAL") + outside("TOTAL") == total, year
        foreign.append({
            "year": year, "births": total,
            "motherPortuguese": cit("NAT"), "motherForeign": cit("FOR"),
            "motherForeignShare": round(100 * cit("FOR") / total, 1),
            "motherBornPortugal": cob("NAT"), "motherBornAbroad": cob("FOR"),
            "motherBornAbroadShare": round(100 * cob("FOR") / cob("TOTAL"), 1) if cob("TOTAL") else None,
            "motherPortuguese15to49": ages("NAT"), "motherForeign15to49": ages("FOR"),
            "outside15to49": {"under15": (citizenship.get(("Y10-14", "TOTAL", "PT", str(year))) or (0, ""))[0],
                              "over49": (citizenship.get(("Y_GE50", "TOTAL", "PT", str(year))) or (0, ""))[0],
                              "unknownAge": (citizenship.get(("UNK", "TOTAL", "PT", str(year))) or (0, ""))[0]},
        })
    write_csv(
        "nascimentos-nacionalidade-mae-2007-2024.csv",
        ["ano", "nados_vivos", "mae_nacionalidade_portuguesa", "mae_nacionalidade_estrangeira", "pct_mae_estrangeira",
         "mae_nascida_em_portugal", "mae_nascida_no_estrangeiro", "pct_mae_nascida_no_estrangeiro",
         "mae_portuguesa_15_49", "mae_estrangeira_15_49", "nascimentos_mae_menos_15", "nascimentos_mae_50_mais",
         "nascimentos_idade_mae_desconhecida", "fonte"],
        [[r["year"], r["births"], r["motherPortuguese"], r["motherForeign"], r["motherForeignShare"],
          r["motherBornPortugal"], r["motherBornAbroad"], r["motherBornAbroadShare"],
          r["motherPortuguese15to49"], r["motherForeign15to49"], r["outside15to49"]["under15"],
          r["outside15to49"]["over49"], r["outside15to49"]["unknownAge"],
          f"Eurostat demo_faczc (nacionalidade da mãe; colunas _15_49 = soma das idades simples 15 a 49; menos de 15 = classe Y10-14, 50+ = Y_GE50, desconhecida = UNK, todas as nacionalidades) e demo_facbc (país de nascimento da mãe; sem dados em 2007-2009 e 2012). Consulta: {CONSULTED}"]
         for r in foreign],
    )
    by_cit = {r["year"]: r for r in foreign}

    def mothers_change(start, end):
        return {
            "from": start, "to": end,
            "total": by_cit[end]["births"] - by_cit[start]["births"],
            "portuguese": by_cit[end]["motherPortuguese"] - by_cit[start]["motherPortuguese"],
            "foreign": by_cit[end]["motherForeign"] - by_cit[start]["motherForeign"],
            "bornPortugal": by_cit[end]["motherBornPortugal"] - by_cit[start]["motherBornPortugal"],
            "bornAbroad": by_cit[end]["motherBornAbroad"] - by_cit[start]["motherBornAbroad"],
        }

    foreign_change, foreign_change_new = mothers_change(2021, 2024), mothers_change(2022, 2024)

    # 6. Mulheres de 15 a 49 anos por nacionalidade (1 de janeiro). Estrangeiras = total − portuguesas
    # (inclui apátridas e nacionalidade desconhecida).
    def women_ctz(citizen, group, year):
        value = pop_ctz.get((citizen, group, "PT", str(year)))
        return value[0] if value else None

    women_citizenship = []
    for year in range(2011, 2026):
        total = [women_ctz("TOTAL", g, year) for g in AGE_GROUPS]
        national = [women_ctz("NAT", g, year) for g in AGE_GROUPS]
        if None in total or None in national:
            continue
        t, n = sum(total), sum(national)
        assert t == women_jan[year], (year, t, women_jan[year])
        women_citizenship.append({"year": year, "total": t, "portuguese": n, "foreign": t - n,
                                  "foreignShare": round(100 * (t - n) / t, 1), "populationBasis": "nova" if year >= 2022 else "definitiva"})
    write_csv(
        "mulheres-15-49-nacionalidade-2011-2025.csv",
        ["ano_1_janeiro", "mulheres_15_49", "portuguesas", "estrangeiras", "pct_estrangeiras", "base_populacao", "fonte"],
        [[r["year"], r["total"], r["portuguese"], r["foreign"], r["foreignShare"], r["populationBasis"],
          "Eurostat migr_pop1ctz (população a 1 de janeiro por grupo etário, sexo e nacionalidade), mulheres 15-49; "
          "estrangeiras = total - nacionalidade portuguesa (inclui apátridas e desconhecida). O total coincide com demo_pjan. "
          f"Consulta: {CONSULTED}"]
         for r in women_citizenship],
    )

    # 7. Estimativa exploratória do ISF por nacionalidade da mãe (grupos de 5 anos). NÃO é um valor oficial e não vai
    # para a página: fica no CSV para o editor decidir. Nascimentos por grupo etário e nacionalidade da mãe (demo_faczc)
    # / mulheres por grupo etário e nacionalidade (migr_pop1ctz, média de 1/1 de t e t+1); ISF = 5 x soma das taxas.
    tfr_citizenship = []
    groups = [("Y15-19", ["Y10-14", "Y15-19"])] + [(g, [g]) for g in AGE_GROUPS[1:-1]] + [("Y45-49", ["Y45-49", "Y_GE50"])]
    for year in range(2013, 2025):
        row = {"year": year, "populationBasis": basis(year)}
        for label, code in (("portuguese", "NAT"), ("foreign", "FOR")):
            total_rate = 0.0
            for group, birth_codes in groups:
                group_births = sum((citizenship.get((age, code, "PT", str(year))) or (0, ""))[0] for age in birth_codes)

                def pop(y):
                    t, n = women_ctz("TOTAL", group, y), women_ctz("NAT", group, y)
                    return n if code == "NAT" else t - n

                total_rate += 5 * group_births / ((pop(year) + pop(year + 1)) / 2)
            row[label] = round(total_rate, 2)
        tfr_citizenship.append(row)
    write_csv(
        "isf-estimado-nacionalidade-mae-2013-2024.csv",
        ["ano", "isf_estimado_maes_portuguesas", "isf_estimado_maes_estrangeiras", "base_populacao", "fonte"],
        [[r["year"], r["portuguese"], r["foreign"], r["populationBasis"],
          "ESTIMATIVA PRÓPRIA, NÃO OFICIAL (o INE e o Eurostat não publicam ISF por nacionalidade): 5 x soma das taxas por grupo etário de 5 anos, "
          "nascimentos por idade e nacionalidade da mãe (Eurostat demo_faczc) / mulheres por grupo etário e nacionalidade (migr_pop1ctz, média de 1/1 de t e t+1). "
          f"Sensível a naturalizações e às estimativas de população estrangeira. Consulta: {CONSULTED}"]
         for r in tfr_citizenship],
    )

    # 7b. Mães estrangeiras: parte dos bebés vs parte das mulheres 15–49 (média de 1/1 de t e t+1), e a mesma relação
    # ajustada à idade (padronização indireta: nascimentos esperados de mãe estrangeira se as estrangeiras tivessem as
    # taxas por grupo etário das portuguesas). Nascimentos sem nacionalidade conhecida ficam de fora.
    relation = []
    for year in range(2011, 2025):
        def mean_women(code, group):
            values = []
            for y in (year, year + 1):
                t, n = women_ctz("TOTAL", group, y), women_ctz("NAT", group, y)
                values.append(n if code == "NAT" else t - n)
            return sum(values) / 2

        def group_births(code, birth_codes):
            return sum((citizenship.get((age, code, "PT", str(year))) or (0, ""))[0] for age in birth_codes)

        women_nat = sum(mean_women("NAT", g) for g, _ in groups)
        women_for = sum(mean_women("FOR", g) for g, _ in groups)
        births_nat, births_for = by_cit[year]["motherPortuguese"], by_cit[year]["motherForeign"]
        births_share = births_for / (births_nat + births_for)
        women_share = women_for / (women_nat + women_for)
        # Esperado: taxas das portuguesas por grupo etário aplicadas às estrangeiras.
        expected_for = sum(mean_women("FOR", g) * group_births("NAT", codes) / mean_women("NAT", g) for g, codes in groups)
        aged_nat = sum(group_births("NAT", codes) for _, codes in groups)
        aged_for = sum(group_births("FOR", codes) for _, codes in groups)
        expected_share = expected_for / (expected_for + aged_nat)
        relation.append({
            "year": year,
            "birthsShare": round(100 * births_share, 1),
            "womenShare": round(100 * women_share, 1),
            "ratio": round(births_share / women_share, 2),
            "expectedBirthsShare": round(100 * expected_share, 1),
            "ageAdjustedRatio": round(aged_for / expected_for, 2),
            "populationBasis": basis(year),
        })
    write_csv(
        "relacao-maes-estrangeiras-2011-2024.csv",
        ["ano", "pct_bebes_mae_estrangeira", "pct_estrangeiras_mulheres_15_49", "relacao", "pct_bebes_esperada_taxas_portuguesas",
         "relacao_ajustada_idade", "base_populacao", "fonte"],
        [[r["year"], r["birthsShare"], r["womenShare"], r["ratio"], r["expectedBirthsShare"], r["ageAdjustedRatio"], r["populationBasis"],
          "Cálculo próprio. pct_bebes: Eurostat demo_faczc (nados-vivos com mãe de nacionalidade estrangeira / mãe portuguesa + estrangeira). "
          "pct_estrangeiras: Eurostat migr_pop1ctz, mulheres 15-49 (estrangeiras = total - portuguesas), média de 1/1 de t e t+1. relacao = pct_bebes / pct_estrangeiras (NÃO ajustada à idade). "
          "pct_bebes_esperada: parte de bebés de mãe estrangeira se as estrangeiras tivessem as taxas por grupo etário de 5 anos das portuguesas; "
          "relacao_ajustada_idade = nascimentos observados de mãe estrangeira / esperados (padronização indireta; menos de 15 contado em 15-19, 50+ em 45-49). "
          "base_populacao: definitiva até 2020, transição em 2021 (mistura 1/1/2021 antigo e 1/1/2022 novo), nova desde 2022. "
          f"Consulta: {CONSULTED}"]
         for r in relation],
    )

    # 8. Europa
    eu = sorted(({"geo": key[0], "tfr": value[0]} for key, value in europe.items() if key[0] in EU_COUNTRIES),
                key=lambda r: r["tfr"])
    write_csv(
        "isf-ue-2024.csv",
        ["pais", "isf_2024", "fonte"],
        [[r["geo"], r["tfr"], f"Eurostat demo_find, TOTFERRT, 2024. Consulta: {CONSULTED}"] for r in eu],
    )

    # TypeScript
    def ts(value):
        return json.dumps(value, ensure_ascii=False)

    latest_births_year = max(births)
    TS_OUT.parent.mkdir(parents=True, exist_ok=True)
    TS_OUT.write_text(
        f"""// Gerado por scripts/build-natalidade.py a partir do Eurostat e do INE (via PORDATA e publicações do INE).
// Consulta: {CONSULTED}. Não editar à mão.

/** Base da população nos indicadores por mulher: até 2020 definitiva, 2021 transição, desde 2022 nova (revisão de 22/06/2026). */
export type PopulationBasis = 'definitiva' | 'transição' | 'nova'

export type BirthYear = {{
  year: number
  births: number | null
  crudeBirthRate: number | null
  tfrEurostat: number | null
  tfrIne: number | null
  meanAgeMother: number | null
  meanAgeFirstChild: number | null
  women15to49: number | null
  women15to49Jan: number | null
  populationBasis: PopulationBasis
  status: string
}}

/** Série anual {FIRST_YEAR}–{latest_births_year}: nados-vivos, taxa bruta (‰), ISF (Eurostat e INE), idades médias, mulheres 15–49. */
export const annualSeries: readonly BirthYear[] = {ts(annual)}

/** ISF antes e depois da revisão das estimativas de população (INE, 22/06/2026). */
export const tfrRevision: ReadonlyArray<{{ year: number; before: number | null; beforeAlt: number | null; revisedIne: number; eurostat: number | null; computed: number | null; sourceBefore: string; beforeQuality: string }}> = {ts(revision)}

/** População residente a 31/12, antes e depois da revisão. */
export const populationRevision: ReadonlyArray<{{ date: string; before: number; revised: number }}> = {ts(population_revision)}

/** Decomposição da variação dos nascimentos (Das Gupta, 3 fatores). sameSeries = os dois anos na mesma base de população. */
export const decomposition: ReadonlyArray<{{ from: number; to: number; label: string; birthsFrom: number; birthsTo: number; change: number; womenEffect: number; ageStructureEffect: number; ratesEffect: number; womenFrom: number; womenTo: number; tfrFrom: number; tfrTo: number; rebuilt: boolean; sameSeries: boolean; sensitivity: boolean }}> = {ts(decomposition)}

/** Nascimentos hipotéticos: mulheres de um ano com as taxas por idade de outro (mesma base de população). */
export const counterfactuals: ReadonlyArray<{{ womenYear: number; ratesYear: number; births: number; actual: number }}> = {ts(counterfactuals)}

/** Taxas de fecundidade por idade (nascimentos por mil mulheres). */
export const fertilityCurves: ReadonlyArray<{{ year: number; age: number; rate: number }}> = {ts(curves)}

/** Nados-vivos por nacionalidade e país de nascimento da mãe (Eurostat); *15to49 = só mães de 15 a 49 anos; outside15to49 = todas as nacionalidades. */
export const foreignMothers: ReadonlyArray<{{ year: number; births: number; motherPortuguese: number; motherForeign: number; motherForeignShare: number; motherBornPortugal: number | null; motherBornAbroad: number | null; motherBornAbroadShare: number | null; motherPortuguese15to49: number; motherForeign15to49: number; outside15to49: {{ under15: number; over49: number; unknownAge: number }} }}> = {ts(foreign)}

/** Variação dos nados-vivos 2021→2024 por nacionalidade e naturalidade da mãe (contagens: não dependem da população). */
export const foreignMothersChange = {ts(foreign_change)} as const

/** Idem, 2022→2024. */
export const foreignMothersChange2022 = {ts(foreign_change_new)} as const

/** Mulheres de 15 a 49 anos a 1 de janeiro, por nacionalidade (Eurostat migr_pop1ctz). */
export const womenByCitizenship: ReadonlyArray<{{ year: number; total: number; portuguese: number; foreign: number; foreignShare: number; populationBasis: PopulationBasis }}> = {ts(women_citizenship)}

/** Parte dos bebés com mãe estrangeira vs parte das estrangeiras nas mulheres 15–49 (média anual); ratio não ajustada à idade; ageAdjustedRatio = observados / esperados com as taxas por idade das portuguesas. */
export const foreignMothersRelation: ReadonlyArray<{{ year: number; birthsShare: number; womenShare: number; ratio: number; expectedBirthsShare: number; ageAdjustedRatio: number; populationBasis: PopulationBasis }}> = {ts(relation)}

/** Partos de mães de nacionalidade estrangeira, % (INE, Estatísticas dos partos 2025, via RTP/Lusa). */
export const foreignDeliveriesShare: ReadonlyArray<{{ year: number; share: number }}> = {ts([{"year": y, "share": v} for y, v in FOREIGN_DELIVERIES.items()])}

/** ISF em 2024 nos países da UE (Eurostat). */
export const europeTfr2024: ReadonlyArray<{{ geo: string; tfr: number }}> = {ts(eu)}
""",
        encoding="utf-8",
    )
    print(f"{len(annual)} anos, {len(decomposition)} decomposições, {len(foreign)} anos de mães estrangeiras, {len(eu)} países")
    for d in decomposition:
        print(f"  {d['from']}→{d['to']}{' (sens.)' if d['sensitivity'] else ''}{'' if d['sameSeries'] else ' [quebra]'}: {d['change']:+} = mulheres {d['womenEffect']:+} + estrutura {d['ageStructureEffect']:+} + taxas {d['ratesEffect']:+}"
              f"  (N {d['womenFrom']}→{d['womenTo']}, ISF {d['tfrFrom']}→{d['tfrTo']})")
    for c in counterfactuals:
        print(f"  mulheres {c['womenYear']} x taxas {c['ratesYear']}: {c['births']} (observado {c['actual']})")
    print("  mães 2021→2024:", foreign_change)
    print("  mães 2022→2024:", foreign_change_new)
    for r in women_citizenship:
        if r["year"] in (2019, 2021, 2022, 2024, 2025):
            print("  mulheres 15-49:", r)
    for r in tfr_citizenship:
        print("  ISF estimado por nacionalidade:", r)
    for r in population_revision:
        print("  população:", r, f"{r['revised'] / r['before'] - 1:+.2%}")


if __name__ == "__main__":
    main()
