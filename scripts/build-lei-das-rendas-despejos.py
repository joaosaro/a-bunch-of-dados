"""Build the data for part 2 of the rent-law series (lei-das-rendas-despejos): how many evictions there are in Portugal
and how long they take, at the eviction counter (BNA, since January 2013; BAS, since 16 February 2024) and in court.

Usage: python3 -I scripts/build-lei-das-rendas-despejos.py [--cache DIR]

Standard library only. With --cache, every download is kept in DIR and reused on the next run.

Inputs:
- DGPJ open data (Direção-Geral da Política de Justiça, apiestatisticas.justica.gov.pt, listed on dados.gov.pt), CSV,
  quarterly, tribunais judiciais de 1.ª instância:
  - DownloadProcessosCiveisFindos: civil cases ended, by species and object of the action (1994–2026). Gives the
    eviction actions ("Despejo habitação - pagamento de rendas", "... - outro motivo", etc.). Only ended cases: the
    open data has no entries or pending cases by object of the action.
  - DownloadMovimentoProcessos: entered, ended and pending cases by species (2007–2026). Gives the court phase of the
    special eviction procedure (species «BNA - ação especial de despejo», «BAS - Ação Especial de Despejo», ...).
  - DownloadDuracoesMediasProcessosFindos: mean duration (months) of ended cases by species, quarterly.
  - DownloadEscaloesDuracaoProcessosFindos: ended cases by duration band (up to 3 months, 3–6, 6–12, 1–2 years,
    2–5, 5–8, more than 8 years) and species. Percentiles are interpolated inside the bands (see percentile()).
  The symbol «..» marks cells hidden by statistical secrecy. No published cell is 0, 1 or 2 (the smallest is 3), so
  «..» is read as 1 or 2: totals carry the number of hidden cells and a min–max range.
- PORDATA, «Duração média de alguns processos cíveis findos nos Tribunais Judiciais de 1.ª instância» (DGPJ/MJ),
  1993–2024, column «Despejos» (HTML table, parsed below).
- INE, Censos 2021, indicator 0014622: main-residence dwellings by tenure («Arrendamento ou subarrendamento»).
- Values that only exist in PDF reports or in the press, transcribed below with source and page in comments:
  the DGAJ report on the Balcão Nacional do Arrendamento (June 2018, data 2014–2017, IGFEJ extraction), the
  Ministério da Justiça figures given to the press (court evictions 2021–2025; counter requests 2019–2025), IGFEJ
  figures for 2024–2025 (DN, 29/09/2026) and the pandemic and later laws (Diário da República texts).

Outputs:
- apps/web/public/data/lei-das-rendas-despejos/*.csv
- apps/web/src/app/(public)/publicacoes/lei-das-rendas-despejos/evictions-data.ts
"""

import csv
import html
import io
import json
import re
import ssl
import sys
import urllib.request
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSV_DIR = ROOT / "apps" / "web" / "public" / "data" / "lei-das-rendas-despejos"
TS_OUT = ROOT / "apps" / "web" / "src" / "app" / "(public)" / "publicacoes" / "lei-das-rendas-despejos" / "evictions-data.ts"

CONSULTED = "2026-11-23"
DGPJ = "https://apiestatisticas.justica.gov.pt/OpenData/api/PT/Tribunais/Judiciais1Instancia/CSV/{name}"
PORDATA = "https://www.pordata.pt/Portugal/Dura%C3%A7%C3%A3o+m%C3%A9dia+de+alguns+processos+c%C3%ADveis+findos+nos+Tribunais+Judiciais+de+1.%C2%AA+inst%C3%A2ncia-992"
INE_CENSUS = "https://www.ine.pt/ine/json_indicador/pindica.jsp?op=2&varcd=0014622&Dim2=PT&lang=PT"
LAST_FULL_YEAR = 2025  # 2026 só tem os dois primeiros trimestres na DGPJ (atualização de 2026-10-30)
HIDDEN = ".."  # segredo estatístico: 1 ou 2 processos
HIDDEN_MID = 1.5

DGPJ_SOURCE = f"DGPJ, estatísticas da justiça, dados abertos (apiestatisticas.justica.gov.pt), {{name}}; cálculos nossos. Consulta: {CONSULTED}"

# Objetos da ação que são despejos (espécies «Comum» e «Ação declarativa (DL 108/2006)»), agrupados por motivo.
# Fica de fora «Outro ou N.E. - contrato de arrendamento», que não é necessariamente um despejo.
EVICTION_OBJECTS = {
    "Despejo habitação - pagamento de rendas": "habitacao_rendas",
    "Despejo habitação - outro motivo": "habitacao_outro",
    "Despejo comércio/indústria - pagamento de rendas": "nao_habitacional",
    "Despejo comércio/indústria - outro motivo": "nao_habitacional",
    "Despejo comércio/indústria - alteração do fim": "nao_habitacional",
    "Despejo profissão liberal - pagamento de rendas": "nao_habitacional",
    "Despejo profissão liberal - outro motivo": "nao_habitacional",
    "Despejo profissão liberal - alteração do fim": "nao_habitacional",
    "Outro ou N.E. - despejo prédio urbano": "urbano_ne",
    "Despejo de prédio rústico": "rustico",
}
EVICTION_GROUPS = ["habitacao_rendas", "habitacao_outro", "nao_habitacional", "urbano_ne", "rustico"]
EVICTION_SPECIES = {"Comum", "Ação declarativa (DL 108/2006)"}

# Espécies da fase judicial do procedimento especial de despejo (autos que o balcão manda a tribunal).
PED_SPECIES = [
    ("BNA - ação especial de despejo", "bna_acao", "BNA: ação especial de despejo (oposições e incidentes)"),
    ("BNA - Outros Procedimentos", "bna_outros", "BNA: outros procedimentos (autorização de entrada, diferimento, ...)"),
    ("BAS - Ação Especial de Despejo", "bas_acao", "BAS: ação especial de despejo (oposições e incidentes)"),
    ("BAS - Autorização judicial para entrada no domicílio", "bas_autorizacao", "BAS: autorização judicial para entrada no domicílio"),
    ("BAS - Outros procedimentos", "bas_outros", "BAS: outros procedimentos (diferimento, suspensão)"),
]
# Distribuições de duração a calcular: espécies de despejo e, só como referência, todas as ações declarativas comuns.
PERCENTILE_SPECIES = [
    ("BNA - ação especial de despejo", "bna_acao", 2014),
    ("BAS - Ação Especial de Despejo", "bas_acao", 2025),
    ("BAS - Autorização judicial para entrada no domicílio", "bas_autorizacao", 2025),
    ("Comum", "acoes_declarativas_comuns", 2007),
]
BANDS = [
    ("Até 3 meses", 0, 3),
    ("Mais de 3 a 6 meses", 3, 6),
    ("Mais de 6 a 12 meses", 6, 12),
    ("Mais de 1 a 2 anos", 12, 24),
    ("Mais de 2 a 5 anos", 24, 60),
    ("Mais de 5 a 8 anos", 60, 96),
    ("Mais de 8 anos", 96, None),
]
PERCENTILES = [0.1, 0.25, 0.5, 0.75, 0.9]

# --- Valores transcritos ---------------------------------------------------------------------------------------------
DGAJ_2018 = "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf"
MJ_CNN = "Ministério da Justiça, dados cedidos à CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (W. Ledo, 12/05/2026), https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec"
DN_2026 = "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013"
DN_2024_02 = "Ministério da Justiça citado pelo DN/Dinheiro Vivo, «Pedidos de despejo aumentam 17%, a maioria por incumprimento» (S. Santos Pereira, 26/02/2024), https://www.dn.pt/1011466542/pedidos-de-despejo-aumentam-17-a-maioria-por-incumprimento"
DN_2024_11 = "DN, «Há 1950 pedidos de despejo num universo de 900 mil contratos» (S. Santos Pereira, 13/11/2024; DGAJ para os valores de 2024), https://www.dn.pt/5690571949/ha-1950-pedidos-de-despejo-num-universo-de-900-mil-contratos"
NEG_2023_03 = "Ministério da Justiça via Público, citado pelo Jornal de Negócios, «Depois do travão da pandemia, despejos aumentam em 2022» (03/03/2023), https://www.jornaldenegocios.pt/economia/habitacao/rendas/detalhe/depois-do-travao-da-pandemia-despejos-aumentam-em-2022"
NEG_2022_12 = "Ministério da Justiça citado pelo Jornal de Negócios, «Despejos ainda estão em linha com números do pré-pandemia» (F. Lança, 02/12/2022), https://www.jornaldenegocios.pt/economia/detalhe/despejos-estao-em-linha-com-numeros-do-pre-pandemia"
IDEALISTA_2026 = "IGFEJ/Ministério da Justiça via Público, citado pelo idealista, «Despejos de inquilinos em casas arrendadas disparam mais de 40%» (2026), https://www.idealista.pt/news/node/74532 (página recusa leitura automática, 403; valores do excerto do motor de pesquisa)"
OA_2025 = "DGAJ via Público, reproduzido pela Ordem dos Advogados, «Despejos sobem 14% e há milhares de processos em tribunal» (05/08/2025), https://portal.oa.pt/comunicacao/imprensa/2025/8/5/despejos-sobem-14-e-ha-milhares-de-processos-em-tribunal/"
EXPRESSO_2026 = "BAS via Expresso (30/10/2026), citado pelo ComparaJá, «Pedidos de despejo em Portugal demoram em média dez meses» (04/11/2026), https://www.comparaja.pt/credito-habitacao/noticias/pedidos-despejo-portugal-media-dez-meses-2026 (Expresso não lido)"

# Balcão (BNA até 15/02/2024, BAS desde 16/02/2024). (ano, indicador, valor, unidade, definição, fonte, estado)
COUNTER = [
    # DGAJ 2018, p. 4 e p. 6 (requerimentos de despejo entrados; recusados definitivamente, 1.ª e 2.ª recusa)
    *[(y, "pedidos", v, "requerimentos", "Requerimentos de despejo entrados no BNA", f"{DGAJ_2018}, pp. 4, 6", "definitivo (dados não consolidados)")
      for y, v in [(2014, 4166), (2015, 4589), (2016, 4361), (2017, 4051)]],
    *[(y, "recusados", v, "requerimentos", "Requerimentos recusados definitivamente pelo BNA (quadro «Recusados Definitivamente»; o texto do relatório diz «primeira e segunda recusa» e não diz se um pedido corrigido e reapresentado conta de novo nos entrados)", f"{DGAJ_2018}, p. 6", "definitivo (dados não consolidados)")
      for y, v in [(2014, 1407), (2015, 2082), (2016, 1697), (2017, 1482)]],
    # DGAJ 2018, p. 8 (oposições deduzidas; a % é sobre os requerimentos não recusados: 306 / (4166 − 1407) = 11,09%)
    *[(y, "oposicoes", v, "oposições", "Oposições deduzidas pelo inquilino (os autos seguem para tribunal)", f"{DGAJ_2018}, p. 8", "definitivo (dados não consolidados)")
      for y, v in [(2014, 306), (2015, 323), (2016, 323), (2017, 317)]],
    # DGAJ 2018, p. 9 (títulos de desocupação do locado emitidos no ano, qualquer que seja o ano de entrada)
    *[(y, "titulos", v, "títulos", "Títulos de desocupação do locado emitidos pelo BNA", f"{DGAJ_2018}, p. 9", "definitivo (dados não consolidados)")
      for y, v in [(2014, 1868), (2015, 1860), (2016, 1931), (2017, 1677)]],
    (2019, "pedidos", 3229, "pedidos", "Pedidos de procedimento especial de despejo no BNA", NEG_2023_03, "provisório (imprensa; outra fonte dá 3 090)"),
    (2019, "pedidos_alternativo", 3090, "pedidos", "Pedidos de procedimento especial de despejo no BNA (outra extração)", NEG_2022_12, "provisório (imprensa)"),
    (2019, "titulos", 1244, "títulos", "Títulos de desocupação emitidos", NEG_2023_03, "provisório (imprensa; outra fonte dá 1 228)"),
    (2019, "titulos_alternativo", 1228, "títulos", "Títulos de desocupação emitidos (outra extração)", NEG_2022_12, "provisório (imprensa)"),
    (2022, "pedidos", 2329, "pedidos", "Pedidos de procedimento especial de despejo no BNA (+24% face a 2021)", NEG_2023_03, "provisório (imprensa)"),
    (2022, "titulos", 1170, "títulos", "Títulos de desocupação emitidos (+33,5% face a 2021)", NEG_2023_03, "provisório (imprensa)"),
    (2023, "pedidos", 2672, "pedidos", "Pedidos especiais de despejo no BNA (+17% face a 2022)", DN_2024_02, "provisório (imprensa)"),
    (2023, "titulos", 1072, "títulos", "Títulos de desocupação do locado emitidos", DN_2024_02, "provisório (imprensa)"),
    (2024, "pedidos", 2478, "pedidos", "Pedidos de despejo (BNA até 15/02, BAS depois)", DN_2026, "provisório (imprensa)"),
    (2024, "desocupacoes", 1013, "desocupações", "Desocupações resultantes de processos de despejo", DN_2026, "provisório (imprensa)"),
    (2024, "desistencias", 152, "pedidos", "Desistências (renúncias) sem emissão de despejo", DN_2026, "provisório (imprensa)"),
    (2024, "remetidos_tribunal", 854, "encaminhamentos", "Encaminhamentos para os tribunais de 1.ª instância", DN_2026, "provisório (imprensa)"),
    (2025, "pedidos", 2530, "pedidos", "Pedidos de despejo no BAS (+2,1% face a 2024)", DN_2026, "provisório (imprensa; outra fonte dá 2 562)"),
    (2025, "pedidos_alternativo", 2562, "pedidos", "Pedidos de procedimento especial de despejo no BAS (outra extração)", IDEALISTA_2026, "provisório (imprensa, não lida na íntegra)"),
    (2025, "desocupacoes", 1393, "desocupações", "Desocupações resultantes de processos de despejo", DN_2026, "provisório (imprensa)"),
    (2025, "titulos_alternativo", 1447, "títulos", "Títulos de desocupação emitidos (+44% face a 2024)", IDEALISTA_2026, "provisório (imprensa, não lida na íntegra)"),
    (2025, "desistencias", 114, "pedidos", "Desistências sem emissão de despejo", DN_2026, "provisório (imprensa)"),
    (2025, "remetidos_tribunal", 2179, "encaminhamentos", "Encaminhamentos para os tribunais de 1.ª instância (+155%); inclui 972 autorizações judiciais de entrada no domicílio e 507 remessas para distribuição", DN_2026, "provisório (imprensa)"),
]

# Motivos dos pedidos no balcão. Percentagens da DGAJ (2014–2017) e contagens do IGFEJ (2023–2025).
# DGAJ 2018, p. 13: % dos requerimentos entrados em cada ano.
COUNTER_REASONS_PCT = {
    "falta_pagamento": {2014: 90.67 + 3.39, 2015: 89.47 + 3.51, 2016: 89.38 + 3.51, 2017: 86.42 + 4.12},  # CC 1083.º, n.º 3 + n.º 4
    "oposicao_renovacao_senhorio": {2014: 1.68, 2015: 1.94, 2016: 3.07, 2017: 5.40},
    "denuncia_senhorio": {2014: 2.79, 2015: 2.78, 2016: 2.50, 2017: 2.27},
    "caducidade": {2014: 0.58, 2015: 1.52, 2016: 0.85, 2017: 1.26},
}
COUNTER_REASONS_N = [
    # (ano, motivo, n, fonte). 2023: DN 13/11/2024 (sem fonte nomeada); 2024–2025: IGFEJ via DN 29/09/2026.
    (2023, "falta_pagamento", 1809, f"{DN_2024_11} («resolução por incumprimento do contrato», categoria mais larga do que a falta de pagamento de 2024–2025: não comparável; fonte dos motivos não nomeada)"),
    (2023, "oposicao_renovacao_senhorio", 689, DN_2024_11),
    (2023, "caducidade", 79, DN_2024_11),
    (2024, "falta_pagamento", 1469 + 152, f"{DN_2026} (atraso ≥ 3 meses: 1 469; atraso > 8 dias mais de 4 vezes num ano: 152)"),
    (2024, "oposicao_renovacao_senhorio", 625, DN_2026),
    (2024, "caducidade", 143, DN_2026),
    (2024, "revogacao", 25, DN_2026),
    (2025, "falta_pagamento", 1482 + 143, f"{DN_2026} (atraso ≥ 3 meses: 1 482; atraso > 8 dias mais de 4 vezes num ano: 143)"),
    (2025, "oposicao_renovacao_senhorio", 666, DN_2026),
    (2025, "caducidade", 130, DN_2026),
    (2025, "revogacao", 24, DN_2026),
]
COUNTER_TOTAL_FOR_SHARE = {2023: 2672, 2024: 2478, 2025: 2530}

# Duração no balcão. Média, nunca mediana: nenhuma fonte publica a distribuição.
# Médias do pedido ao fim do procedimento, em dias, como a imprensa as publica (IGFEJ via DN; BAS via Expresso/ComparaJá).
COUNTER_MEAN_DAYS = 293
# Pedidos no BNA sobre casas de habitação, em % dos pedidos, mínimo e máximo de 2014–2017 (DGAJ, relatório de 2018, p. 14).
COUNTER_HOUSING_SHARE_2014_2017 = (72.5, 77.5)
COUNTER_MEAN_DAYS_EXPRESSO = 292

COUNTER_DURATION = [
    # (período, medida, meses, de, até, fonte). DGAJ 2018, p. 11: da entrada do requerimento à emissão do título (TDL).
    *[(str(y), f"média, {k}", v, "entrada do requerimento", "emissão do título de desocupação (não a entrega da casa)", f"{DGAJ_2018}, p. 11")
      for y, row in [(2014, (3.57, 6.85, 5.21)), (2015, (3.95, 7.88, 5.92)), (2016, (3.41, 10.59, 7.00)), (2017, (2.70, 9.8, 6.25))]
      for k, v in zip(("sem oposição", "com oposição", "global"), row)],
    ("não explicitado (o mesmo artigo do DN conta registos de 2013 a 17/07/2026)", "média", round(COUNTER_MEAN_DAYS / (365.25 / 12), 1), "entrada do pedido de despejo no BAS", f"termo de desocupação do locado ou outro motivo de extinção do procedimento ({COUNTER_MEAN_DAYS} dias)", DN_2026),
    ("não explicitado", "média", round(COUNTER_MEAN_DAYS_EXPRESSO / (365.25 / 12), 1), "pedido de despejo", f"desocupação da casa ({COUNTER_MEAN_DAYS_EXPRESSO} dias)", EXPRESSO_2026),
]

# Tribunais: valores do Ministério da Justiça à imprensa (não estão nos dados abertos por objeto da ação).
COURT_MJ = [
    # (ano, indicador, valor, fonte)
    (2025, "entradas", 2548, MJ_CNN),
    (2025, "findas", 2439, MJ_CNN),
    *[(y, "pendentes", v, MJ_CNN) for y, v in [(2021, 2367), (2022, 2306), (2023, 2452), (2024, 2561), (2025, 2670)]],
    *[(y, "duracao_media_meses", v, MJ_CNN) for y, v in [(2021, 11), (2022, 11), (2023, 11), (2024, 11), (2025, 12)]],
    (2024, "titulos_executivos_desocupacao", 284, MJ_CNN),
    (2025, "titulos_executivos_desocupacao", 227, MJ_CNN),
    (2023, "entradas", 2776, f"{DN_2024_11} (DGAJ)"),
    (2024, "entradas", 2724, OA_2025),
]
# DGAJ 2018, p. 12: ações de despejo de prédio urbano (habitação e profissão liberal), Citius via IGFEJ, da entrada
# à decisão final. Dados não consolidados; outra definição que a da DGPJ/PORDATA.
COURT_DGAJ = [(2011, 1500, 9.98), (2012, 1222, 8.37), (2016, 1623, 7.23), (2017, 1959, 8.36)]

CENSUS_SOURCE = f"INE, Censos 2021, indicador 0014622 (alojamentos familiares clássicos de residência habitual por regime de ocupação). Consulta: {CONSULTED}"
AT_CONTRACTS = (1_400_000, "contratos", "Contratos de arrendamento e subarrendamento comunicados à AT (período não indicado)", EXPRESSO_2026)

# Leis que mudam o tempo dos despejos. (data, diploma, o que mudou, fonte)
LAWS = [
    ("2012-08-14", "Lei n.º 31/2012", "Cria o procedimento especial de despejo e o Balcão Nacional do Arrendamento (NRAU, 15.º a 15.º-S): despejo sem ação em tribunal; com oposição, os autos vão a tribunal.", "Diário da República, 1.ª série, n.º 157; PGDL (data/lei-das-rendas/artigos.json)"),
    ("2013-01-08", "DL n.º 1/2013 e Portarias n.º 7/2013 e 9/2013", "O BNA começa a receber requerimentos (8 de janeiro de 2013).", f"{DGAJ_2018}, p. 2"),
    ("2014-12-19", "Lei n.º 79/2014", "Revê o procedimento (requerimento, recusa, diferimento da desocupação: NRAU, 15.º-B, 15.º-C, 15.º-N).", "PGDL (artigos.json)"),
    ("2017-06-14", "Lei n.º 43/2017", "Mora que permite resolver o contrato volta a 3 meses (dossier da parte 1, diplomas-1948-2026.csv).", "PGDL; dossier da parte 1"),
    ("2019-02-12", "Lei n.º 13/2019", "Prazo mínimo de 1 ano e renovações de 3 anos; cria a injunção em matéria de arrendamento (NRAU, 15.º-T).", "PGDL (artigos.json)"),
    ("2020-03-19", "Lei n.º 1-A/2020", "Suspende ações de despejo, procedimentos especiais de despejo e entregas de casa arrendada quando o inquilino possa ficar em situação de fragilidade por falta de habitação (art. 7.º, n.º 10 da redação inicial; n.º 11 depois da Lei 4-A/2020). Não é automático: depende de decisão.", "H. Castelo, «O arrendamento urbano nas leis temporárias de 2020», Revista do Ministério Público, n.º especial COVID-19 (2020), pp. 335–338"),
    ("2020-05-29", "Lei n.º 16/2020", "A suspensão passa para o art. 6.º-A, n.º 6, al. c), da Lei 1-A/2020 (mesma condição de fragilidade).", "Lei 16/2020 (texto da AT, p. 8)"),
    ("2020-12-30", "Lei n.º 75-A/2020", "Suspende até 30/06/2021 os efeitos das denúncias, da caducidade e da oposição à renovação pelo senhorio (art. 8.º da Lei 1-A/2020), desde que a renda seja paga.", "Lei 1-A/2020, texto consolidado da AT, art. 8.º"),
    ("2021-02-01", "Lei n.º 4-B/2021", "Suspende os atos de entrega do locado em despejos quando o inquilino o requeira e o tribunal confirme a fragilidade (art. 6.º-B, n.º 11; efeitos a 22/01/2021).", "Lei 4-B/2021 (texto da AT)"),
    ("2021-04-05", "Lei n.º 13-B/2021", "Acaba a suspensão geral de prazos; mantém suspensos os atos de execução da entrega do locado quando o inquilino possa ficar em fragilidade (art. 6.º-E, n.º 7, al. c); em vigor a 06/04/2021).", "Lei 13-B/2021 (texto da AT)"),
    ("2023-07-04", "Lei n.º 31/2023", "Revoga a Lei 1-A/2020; a revogação do art. 6.º-E, n.º 7, als. b) a e) (incluindo a suspensão das entregas) produz efeitos 30 dias depois da publicação.", "Lei 31/2023, arts. 2.º e 4.º (texto da AT)"),
    ("2023-10-06", "Lei n.º 56/2023 (Mais Habitação)", "O BNA passa a BAS; sem oposição, o processo vai logo ao juiz para decidir a entrada no domicílio (NRAU, 15.º-EA, novo) e a autorização autónoma do 15.º-L é revogada.", "PGDL (artigos.json)"),
    ("2024-02-16", "Portarias n.º 49/2024 e 50/2024", "O BAS começa a funcionar (portarias publicadas a 15/02/2024).", DN_2024_02),
    ("2026-08-12", "Proposta de Lei 103/XVII", "Simplifica o procedimento (dossier da parte 1, N88): sem oposição deixa de remeter para a revelia do CPC; o juiz só se pronuncia sobre rendas em atraso quando tiver de autorizar a entrada. Em especialidade; não está em vigor.", "AR; dossier da parte 1, N88"),
]


def fetch(url, cache, name):
    path = Path(cache) / name if cache else None
    if path and path.exists():
        return path.read_bytes()
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(request, timeout=600, context=ssl.create_default_context()) as response:
        body = response.read()
    if path:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(body)
    return body


def dgpj(name, cache):
    text = fetch(DGPJ.format(name=name), cache, f"dgpj-{name}.csv").decode("utf-8-sig")
    return list(csv.DictReader(io.StringIO(text)))


def count(value):
    """(número publicado, células escondidas): «..» conta 0 e uma célula escondida."""
    return (0, 1) if value == HIDDEN else (int(value), 0)


def quarter(row):
    return int(row["Trimestre"][0]) if row["Trimestre"][:1].isdigit() else None


def court_evictions(rows):
    """Ações de despejo findas por ano e motivo (soma dos trimestres; antes de 2007, o valor anual)."""
    totals = defaultdict(lambda: defaultdict(int))
    hidden = defaultdict(int)
    for row in rows:
        group = EVICTION_OBJECTS.get(row["ObjectoAccao"])
        if not group or row["Especie"] not in EVICTION_SPECIES or row["Trimestre"] == "Total":
            continue
        year = int(row["Ano"])
        value, h = count(row["NumeroProcessos"])
        totals[year][group] += value
        hidden[year] += h
    out = []
    for year in sorted(totals):
        if year > LAST_FULL_YEAR:
            continue
        published = sum(totals[year].values())
        out.append({
            "year": year,
            **{g: totals[year][g] for g in EVICTION_GROUPS},
            "total": published,
            "hiddenCells": hidden[year],
            "totalMax": published + 2 * hidden[year],
            "housing": totals[year]["habitacao_rendas"] + totals[year]["habitacao_outro"],
        })
    return out


def ped_court(movement, durations):
    """Fase judicial do procedimento especial de despejo, por espécie e ano (DGPJ)."""
    mov = defaultdict(dict)
    for row in movement:
        if row["AreaProcessual"] == "Justiça cível" and quarter(row):
            mov[(row["Especie"], int(row["Ano"]))][quarter(row)] = row
    dur = {(r["Especie"], int(r["Ano"]), quarter(r)): r["DuracaoMedia"] for r in durations if r["AreaProcessual"] == "Justiça cível" and quarter(r)}
    out = []
    for species, key, label in PED_SPECIES:
        for year in range(2013, LAST_FULL_YEAR + 1):
            quarters = mov.get((species, year))
            if not quarters:
                continue
            entered = [count(quarters[q]["Entrados"]) for q in sorted(quarters)]
            ended = {q: count(quarters[q]["Findos"]) for q in sorted(quarters)}
            if sum(v for v, _ in entered) + sum(v for v, _ in ended.values()) == 0:
                continue
            last = max(quarters)
            pending = count(quarters[last]["Pendentes"])
            weight = total = 0.0
            for q, (value, h) in ended.items():
                mean = dur.get((species, year, q))
                if mean in (None, HIDDEN):
                    continue
                w = value + HIDDEN_MID * h
                weight += w
                total += w * int(mean)
            out.append({
                "species": key,
                "label": label,
                "year": year,
                "quarters": len(quarters),
                "entered": sum(v for v, _ in entered),
                "enteredHidden": sum(h for _, h in entered),
                "ended": sum(v for v, _ in ended.values()),
                "endedHidden": sum(h for _, h in ended.values()),
                "pendingEnd": pending[0] if not pending[1] else None,
                "meanMonths": round(total / weight, 1) if weight else None,
            })
    return out


def percentile(counts, p):
    """Percentil p de uma distribuição por escalões, com os casos espalhados por igual dentro de cada escalão
    (interpolação linear). Devolve None se cair no último escalão, que não tem limite superior."""
    n = sum(counts)
    target, cum = p * n, 0.0
    for (_, lo, hi), c in zip(BANDS, counts):
        if c and cum + c >= target:
            return None if hi is None else round(lo + (target - cum) / c * (hi - lo), 1)
        cum += c
    return None


def percentile_band(counts, p):
    """Escalão onde cai o percentil p: (limite inferior, limite superior ou None no último). É a precisão que os dados
    permitem sem supor nada sobre a distribuição dentro do escalão."""
    n = sum(counts)
    target, cum = p * n, 0.0
    for (_, lo, hi), c in zip(BANDS, counts):
        if c and cum + c >= target:
            return lo, hi
        cum += c
    return None, None


def band_mean(counts):
    """Média aproximada a partir dos escalões (ponto médio; 96 meses para o último). Só serve para conferir o método
    contra a média publicada pela DGPJ."""
    mids = [(lo + hi) / 2 if hi else lo for _, lo, hi in BANDS]
    n = sum(counts)
    return round(sum(m * c for m, c in zip(mids, counts)) / n, 1) if n else None


def duration_percentiles(bands_rows, durations, movement):
    band_names = [b[0] for b in BANDS]
    bands = defaultdict(lambda: [[0.0, 0.0, 0.0] for _ in BANDS])  # [central, min, max]
    hidden = defaultdict(int)
    for row in bands_rows:
        if row["AreaProcessual"] != "Justiça cível" or not quarter(row) or row["EscalaoDuracao"] not in band_names:
            continue
        if row["Especie"] == "Comum" and row["TipoEspecie"] != "Ações declarativas":
            continue
        key = (row["Especie"], int(row["Ano"]))
        i = band_names.index(row["EscalaoDuracao"])
        value, h = count(row["NumeroProcessos"])
        for j, add in enumerate((HIDDEN_MID, 1, 2)):
            bands[key][i][j] += value + add * h
        hidden[key] += h
    # média oficial anual: média dos trimestres pesada pelos findos
    ended = {}
    for row in movement:
        if row["AreaProcessual"] == "Justiça cível" and quarter(row) and (row["Especie"] != "Comum" or row["TipoEspecie"] == "Ações declarativas"):
            value, h = count(row["Findos"])
            ended[(row["Especie"], int(row["Ano"]), quarter(row))] = value + HIDDEN_MID * h
    official = defaultdict(lambda: [0.0, 0.0])
    for row in durations:
        if row["AreaProcessual"] != "Justiça cível" or not quarter(row) or row["DuracaoMedia"] == HIDDEN:
            continue
        if row["Especie"] == "Comum" and row["TipoEspecie"] != "Ações declarativas":
            continue
        w = ended.get((row["Especie"], int(row["Ano"]), quarter(row)), 0)
        official[(row["Especie"], int(row["Ano"]))][0] += w * int(row["DuracaoMedia"])
        official[(row["Especie"], int(row["Ano"]))][1] += w
    out = []
    # findos do movimento por ano: servem para mostrar quantos findos têm escalão (os escalões contam menos processos;
    # a diferença dispara no 3.º trimestre de 2014, o da reorganização judiciária)
    ended_year = defaultdict(float)
    for (sp, yr, _), v in ended.items():
        ended_year[(sp, yr)] += v
    for species, key, first in PERCENTILE_SPECIES:
        for year in range(first, LAST_FULL_YEAR + 1):
            b = bands.get((species, year))
            if not b:
                continue
            central = [x[0] for x in b]
            n = sum(central)
            if n < 30:
                continue
            p50_lo, p50_hi = sorted([percentile([x[1] for x in b], 0.5) or 0, percentile([x[2] for x in b], 0.5) or 0])
            o = official.get((species, year))
            p50_band, p90_band = percentile_band(central, 0.5), percentile_band(central, 0.9)
            ended_mov = ended_year.get((species, year))
            out.append({
                "species": key,
                "year": year,
                "n": round(n),
                "hiddenCells": hidden[(species, year)],
                "endedMovement": round(ended_mov) if ended_mov else None,
                "shareOfEndedWithBand": round(n / ended_mov * 100, 1) if ended_mov else None,
                "bands": [round(c, 1) for c in central],
                **{f"p{int(p * 100)}": percentile(central, p) for p in PERCENTILES},
                "p50Min": p50_lo,
                "p50Max": p50_hi,
                "p50Band": list(p50_band),
                "p90Band": list(p90_band),
                "meanFromBands": band_mean(central),
                "meanOfficial": round(o[0] / o[1], 1) if o and o[1] else None,
                "shareUpTo3Months": round(central[0] / n * 100, 1),
                "shareUpTo6Months": round(sum(central[:2]) / n * 100, 1),
                "shareOver1Year": round(sum(central[3:]) / n * 100, 1),
                "shareOver2Years": round(sum(central[4:]) / n * 100, 1),
            })
    return out


def pordata_evictions(cache):
    """Coluna «Despejos» da tabela PORDATA (DGPJ/MJ): duração média, em meses, das ações de despejo findas."""
    page = fetch(PORDATA, cache, "pordata-992.html").decode("utf-8", errors="replace")
    page = re.sub(r"(?s)<script.*?</script>|<style.*?</style>", " ", page)
    tokens = [t.strip() for t in html.unescape(re.sub(r"<[^>]+>", "|", page)).split("|") if t.strip()]
    start = next(i for i in range(len(tokens) - 1) if tokens[i] == "Anos" and tokens[i + 1] == "Divórcios e separações")
    columns = tokens[start + 1:start + 8]
    col = columns.index("Despejos")
    values, revised, i = {}, set(), start + 8
    while not tokens[i].startswith("Fontes"):
        year = int(tokens[i])
        row, i = [], i + 1
        while len(row) < len(columns):
            if tokens[i].startswith("("):
                if len(row) == col + 1:
                    revised.add(year)
            else:
                row.append(int(tokens[i]))
            i += 1
        while tokens[i].startswith("("):
            i += 1
        values[year] = row[col]
    updated = next((t.split(":", 1)[1].strip() for t in tokens if t.startswith("Última actualização")), "")
    return values, revised, updated


def census(cache):
    data = json.loads(fetch(INE_CENSUS, cache, "ine-0014622.json"))[0]["Dados"]["2021"]
    return {row["dim_3_t"]: int(row["valor"]) for row in data if row["geocod"] == "PT"}


def write_csv(name, header, rows):
    CSV_DIR.mkdir(parents=True, exist_ok=True)
    with open(CSV_DIR / name, "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(header)
        writer.writerows(rows)


def blank(value):
    return "" if value is None else value


def main():
    cache = sys.argv[sys.argv.index("--cache") + 1] if "--cache" in sys.argv else None
    civil = dgpj("DownloadProcessosCiveisFindos", cache)
    movement = dgpj("DownloadMovimentoProcessos", cache)
    durations = dgpj("DownloadDuracoesMediasProcessosFindos", cache)
    bands = dgpj("DownloadEscaloesDuracaoProcessosFindos", cache)

    # 1. Ações de despejo findas nos tribunais (DGPJ), 1994–2025
    evictions = court_evictions(civil)
    src = DGPJ_SOURCE.format(name="DownloadProcessosCiveisFindos (espécies Comum e DL 108/2006; objetos «Despejo …» e «Outro ou N.E. - despejo prédio urbano»)")
    write_csv(
        f"acoes-despejo-findas-{evictions[0]['year']}-{evictions[-1]['year']}.csv",
        ["ano", *EVICTION_GROUPS, "total_publicado", "celulas_escondidas", "total_maximo", "fonte"],
        [[r["year"], *[r[g] for g in EVICTION_GROUPS], r["total"], r["hiddenCells"], r["totalMax"], src] for r in evictions],
    )

    # 2. Duração média das ações de despejo (PORDATA ← DGPJ), mais 2025 (MJ) e a extração da DGAJ
    pordata, revised, pordata_updated = pordata_evictions(cache)
    duration = [{"year": y, "months": m, "revised": y in revised, "source": "pordata"} for y, m in sorted(pordata.items())]
    for year, indicator, value, _ in COURT_MJ:
        if indicator == "duracao_media_meses" and year not in pordata:
            duration.append({"year": year, "months": value, "revised": False, "source": "mj"})
    dgaj_alt = {y: m for y, _, m in COURT_DGAJ}
    pordata_src = f"PORDATA, Duração média de alguns processos cíveis findos nos Tribunais Judiciais de 1.ª instância (fonte: DGPJ/MJ), coluna Despejos; atualizada em {pordata_updated}. Consulta: {CONSULTED}"
    write_csv(
        f"acoes-despejo-duracao-media-{duration[0]['year']}-{duration[-1]['year']}.csv",
        ["ano", "duracao_media_meses", "revisto", "duracao_media_meses_extracao_dgaj_2018", "fonte"],
        [[d["year"], d["months"], "sim" if d["revised"] else "não", blank(dgaj_alt.get(d["year"])),
          (pordata_src if d["source"] == "pordata" else f"{MJ_CNN}. Consulta: {CONSULTED}") + (f" | Coluna DGAJ: {DGAJ_2018}, p. 12" if d["year"] in dgaj_alt else "")]
         for d in duration],
    )

    # 3. Tribunais: o que o MJ deu à imprensa (entradas, pendentes, títulos) e a extração da DGAJ
    write_csv(
        "acoes-despejo-ministerio-justica-2021-2025.csv",
        ["ano", "indicador", "valor", "fonte"],
        [[y, i, v, f"{s}. Consulta: {CONSULTED}"] for y, i, v, s in sorted(COURT_MJ)]
        + [[y, "findas_extracao_dgaj", n, f"{DGAJ_2018}, p. 12 (despejo de prédio urbano: habitação e profissão liberal). Consulta: {CONSULTED}"] for y, n, _ in COURT_DGAJ],
    )

    # 4. Fase judicial do procedimento especial de despejo (DGPJ)
    ped = ped_court(movement, durations)
    write_csv(
        f"procedimento-despejo-fase-judicial-2013-{LAST_FULL_YEAR}.csv",
        ["especie", "ano", "trimestres", "entrados", "entrados_celulas_escondidas", "findos", "findos_celulas_escondidas", "pendentes_fim_do_ano", "duracao_media_meses", "fonte"],
        [[r["label"], r["year"], r["quarters"], r["entered"], r["enteredHidden"], r["ended"], r["endedHidden"], blank(r["pendingEnd"]), blank(r["meanMonths"]),
          DGPJ_SOURCE.format(name="DownloadMovimentoProcessos e DownloadDuracoesMediasProcessosFindos (média anual = média dos trimestres pesada pelos findos)")] for r in ped],
    )

    # 5. Distribuição da duração: percentis por interpolação dentro dos escalões
    pct = duration_percentiles(bands, durations, movement)
    write_csv(
        f"duracao-percentis-escaloes-2007-{LAST_FULL_YEAR}.csv",
        ["especie", "ano", "processos_findos", "celulas_escondidas", "findos_movimento", "pct_findos_com_escalao", *[f"escalao_{b[0]}" for b in BANDS],
         "p10_meses", "p25_meses", "p50_mediana_meses", "p75_meses", "p90_meses", "p50_min", "p50_max",
         "p50_escalao_de", "p50_escalao_ate", "p90_escalao_de", "p90_escalao_ate",
         "media_dos_escaloes_meses", "media_oficial_meses", "pct_ate_3_meses", "pct_ate_6_meses", "pct_mais_de_1_ano", "pct_mais_de_2_anos", "fonte"],
        [[r["species"], r["year"], r["n"], r["hiddenCells"], blank(r["endedMovement"]), blank(r["shareOfEndedWithBand"]), *r["bands"],
          *[blank(r[f"p{int(p * 100)}"]) for p in PERCENTILES],
          r["p50Min"], r["p50Max"], *[blank(x) for x in r["p50Band"]], *[blank(x) for x in r["p90Band"]], r["meanFromBands"], blank(r["meanOfficial"]), r["shareUpTo3Months"], r["shareUpTo6Months"], r["shareOver1Year"], r["shareOver2Years"],
          DGPJ_SOURCE.format(name="DownloadEscaloesDuracaoProcessosFindos e DownloadMovimentoProcessos (findos_movimento); percentis por interpolação linear dentro dos escalões, aproximados (p50_escalao_*/p90_escalao_*: escalão onde caem, sem interpolação; vazio no limite superior = último escalão, aberto); «..» = 1,5 (p50_min/p50_max com 1 e 2)")]
         for r in pct],
    )

    # 6. Balcão: pedidos, desfechos, motivos e duração (fontes transcritas)
    write_csv(
        "balcao-despejo-indicadores-2014-2025.csv",
        ["ano", "indicador", "valor", "unidade", "definicao", "estado", "fonte"],
        [[y, i, v, u, d, e, f"{s}. Consulta: {CONSULTED}"] for y, i, v, u, d, s, e in sorted(COUNTER, key=lambda r: (r[0], r[1]))],
    )
    reasons = [
        {"year": y, "reason": r, "share": round(v, 1), "n": None, "source": f"{DGAJ_2018}, p. 13"}
        for r, by_year in COUNTER_REASONS_PCT.items() for y, v in by_year.items()
    ] + [
        {"year": y, "reason": r, "share": round(n / COUNTER_TOTAL_FOR_SHARE[y] * 100, 1), "n": n, "source": s}
        for y, r, n, s in COUNTER_REASONS_N
    ]
    reasons.sort(key=lambda r: (r["year"], r["reason"]))
    write_csv(
        "balcao-despejo-motivos-2014-2025.csv",
        ["ano", "motivo", "pedidos", "pct_dos_pedidos", "fonte"],
        [[r["year"], r["reason"], blank(r["n"]), r["share"], f"{r['source']}. Consulta: {CONSULTED}" + ("" if r["n"] is None else f" (% sobre {COUNTER_TOTAL_FOR_SHARE[r['year']]} pedidos)")] for r in reasons],
    )
    write_csv(
        "balcao-despejo-duracao.csv",
        ["periodo", "medida", "meses", "desde", "ate", "fonte"],
        [[p, m, v, a, b, f"{s}. Consulta: {CONSULTED}"] for p, m, v, a, b, s in COUNTER_DURATION],
    )

    # 7. Escala: casas arrendadas (Censos 2021) e rácios
    tenure = census(cache)
    rented = tenure["Arrendamento ou subarrendamento"]
    pedidos = {y: v for y, i, v, *_ in COUNTER if i == "pedidos"}
    vacated_2025 = next(v for y, i, v, *_ in COUNTER if y == 2025 and i == "desocupacoes")
    housing_2025 = next(r["housing"] for r in evictions if r["year"] == 2025)
    scale = {
        "rentedDwellings2021": rented,
        "mainResidences2021": tenure["Total"],
        "rentedShare2021": round(rented / tenure["Total"] * 100, 1),
        "atContracts": AT_CONTRACTS[0],
        "counterRequestsPer1000Rented2025": round(pedidos[2025] / rented * 1000, 1),
        "counterVacatedPer1000Rented2025": round(vacated_2025 / rented * 1000, 1),
        "courtHousingEndedPer1000Rented2025": round(housing_2025 / rented * 1000, 1),
    }
    write_csv(
        "escala-casas-arrendadas.csv",
        ["indicador", "valor", "unidade", "fonte"],
        [
            ["alojamentos de residência habitual arrendados ou subarrendados (2021)", rented, "alojamentos", CENSUS_SOURCE],
            ["alojamentos de residência habitual, total (2021)", tenure["Total"], "alojamentos", CENSUS_SOURCE],
            ["contratos de arrendamento comunicados à AT", AT_CONTRACTS[0], AT_CONTRACTS[1], f"{AT_CONTRACTS[3]} (secundária). Consulta: {CONSULTED}"],
            ["pedidos de despejo no balcão por 1000 casas arrendadas (2025 sobre 2021)", scale["counterRequestsPer1000Rented2025"], "por 1000", f"{DN_2026}; {CENSUS_SOURCE}; cálculo nosso (inclui pedidos não habitacionais)"],
            ["desocupações pelo balcão por 1000 casas arrendadas (2025 sobre 2021)", scale["counterVacatedPer1000Rented2025"], "por 1000", f"{DN_2026}; {CENSUS_SOURCE}; cálculo nosso"],
            ["ações de despejo de habitação findas em tribunal por 1000 casas arrendadas (2025 sobre 2021)", scale["courtHousingEndedPer1000Rented2025"], "por 1000", f"{src}; {CENSUS_SOURCE}; cálculo nosso"],
        ],
    )

    # Contas derivadas citadas no dossier (fluxos do ano, não coortes: um título de 2016 pode vir de um pedido de 2015)
    def value(year, indicator):
        return next(v for y, i, v, *_ in COUNTER if y == year and i == indicator)

    def change(a, b):
        return round((a / b - 1) * 100, 1)

    by_year = {r["year"]: r for r in evictions}
    mj = {(y, i): v for y, i, v, _ in COURT_MJ}
    reason_share = {(r["year"], r["reason"]): r["share"] for r in reasons}
    derived = {
        "counterSharesOfRequests2014to2017": {
            y: {k: round(value(y, k) / value(y, "pedidos") * 100, 1) for k in ("recusados", "oposicoes", "titulos")} for y in range(2014, 2018)
        },
        "counterVacatedShareOfRequests": {y: round(value(y, "desocupacoes") / value(y, "pedidos") * 100, 1) for y in (2024, 2025)},
        "requests2025vs2015Pct": change(value(2025, "pedidos"), value(2015, "pedidos")),
        "requests2025vs2019Pct": [change(value(2025, "pedidos"), value(2019, "pedidos")), change(value(2025, "pedidos"), value(2019, "pedidos_alternativo"))],
        "requests2025vs2024Pct": change(value(2025, "pedidos"), value(2024, "pedidos")),
        "requests2023vs2022Pct": change(value(2023, "pedidos"), value(2022, "pedidos")),
        "vacated2025vs2024Pct": change(value(2025, "desocupacoes"), value(2024, "desocupacoes")),
        "vacated2025vsTitles2016Pct": change(value(2025, "desocupacoes"), value(2016, "titulos")),
        "courtEnded2025vs2007Pct": change(by_year[2025]["total"], by_year[2007]["total"]),
        "courtEnded2006vs2025Ratio": round(by_year[2006]["total"] / by_year[2025]["total"], 1),
        "courtPending2025vs2022Pct": change(mj[(2025, "pendentes")], mj[(2022, "pendentes")]),
        "courtEndedMj2025vsOpenDataPct": change(mj[(2025, "findas")], by_year[2025]["total"]),
        "housingOtherReasonShare": {y: round(by_year[y]["habitacao_outro"] / by_year[y]["housing"] * 100, 1) for y in (2007, 2014, 2019, 2025)},
        "counterNonPaymentShare": {y: reason_share[(y, "falta_pagamento")] for y in (2014, 2017, 2023, 2024, 2025)},
        "counterNonRenewalShare": {y: reason_share[(y, "oposicao_renovacao_senhorio")] for y in (2014, 2017, 2023, 2024, 2025)},
        "counterMeanDays293InMonths": round(COUNTER_MEAN_DAYS / (365.25 / 12), 1),
        "counterHousingShareRange2014to2017": list(COUNTER_HOUSING_SHARE_2014_2017),
        "counterMeanDays": COUNTER_MEAN_DAYS,
        "counterMeanDaysExpresso": COUNTER_MEAN_DAYS_EXPRESSO,
        # Conferência do método: média pelos pontos médios dos escalões menos a média oficial (meses), [mín., máx.]
        "bandMeanMinusOfficialRange": {
            k: [min(d), max(d)] for k in ("bna_acao", "bas_acao", "bas_autorizacao", "acoes_declarativas_comuns", "all")
            for d in [[round(r["meanFromBands"] - r["meanOfficial"], 1) for r in pct
                       if r["meanOfficial"] is not None and r["meanFromBands"] is not None and (k == "all" or r["species"] == k)]] if d
        },
        # Fase judicial do BNA: mín. da % até 3 meses e máx. da % > 1 ano, (a) fora de 2020–2021 (pandemia) e (b) também
        # sem 2025, ano em que a espécie BNA só tem processos residuais (desde o 2.º trimestre de 2025 entram no BAS)
        **{
            name: {
                "minShareUpTo3Months": min(r["shareUpTo3Months"] for r in pct if r["species"] == "bna_acao" and r["year"] not in skip),
                "maxShareOver1Year": max(r["shareOver1Year"] for r in pct if r["species"] == "bna_acao" and r["year"] not in skip),
            }
            for name, skip in (("bnaOutside2020to2021", (2020, 2021)), ("bnaOutside2020to2021And2025", (2020, 2021, 2025)))
        },
        # Comparação da própria DGAJ (2018, pp. 11–12; mesma extração do IGFEJ): balcão (pedido → título, média global)
        # contra tribunal (entrada → decisão final, prédio urbano), em meses, e a diferença balcão − tribunal
        "dgajCounterVsCourt": {
            y: {"counter": c, "court": t, "difference": round(c - t, 2)}
            for y, c, t in [(y, next(v for p_, m, v, *_ in COUNTER_DURATION if p_ == str(y) and m == "média, global"),
                             next(d for yy, _, d in COURT_DGAJ if yy == y)) for y in (2016, 2017)]
        },
        # Fase judicial em 2025: processos entrados em tribunal (ação especial BAS + BNA) face aos pedidos no balcão.
        # Não é a mesma coorte: um processo entrado em 2025 pode vir de um pedido de 2024.
        "pedCourtActionEntries2025ShareOfRequests": round(
            sum(r["entered"] for r in ped if r["year"] == 2025 and r["species"] in ("bas_acao", "bna_acao")) / value(2025, "pedidos") * 100, 1),
        # Fase judicial em 2014–2017 (revisão 2, R1): processos de ação especial (oposições e incidentes) entrados em
        # tribunal face aos pedidos no balcão do mesmo ano. Mesma ressalva de coorte; as oposições (N10) são só uma parte.
        "pedCourtActionEntriesShareOfRequests2014to2017": {
            y: round(next(r["entered"] for r in ped if r["year"] == y and r["species"] == "bna_acao") / value(y, "pedidos") * 100, 1)
            for y in range(2014, 2018)
        },
        # Revisão 3, B1: no BNA havia, além da ação especial, «outros procedimentos» em tribunal (como a autorização
        # judicial de entrada no domicílio do art. 15.º-L e os diferimentos), face aos pedidos do mesmo ano; e a soma das
        # duas espécies (todos os processos do BNA entrados em tribunal). Mesma ressalva de coorte.
        "bnaOtherProceduresShareOfRequests2014to2017": {
            y: round(next(r["entered"] for r in ped if r["year"] == y and r["species"] == "bna_outros") / value(y, "pedidos") * 100, 1)
            for y in range(2014, 2018)
        },
        "pedCourtAllEntriesShareOfRequests2014to2017": {
            y: round(sum(r["entered"] for r in ped if r["year"] == y and r["species"] in ("bna_acao", "bna_outros")) / value(y, "pedidos") * 100, 1)
            for y in range(2014, 2018)
        },
        # Todos os processos do procedimento entrados em tribunal em 2025 (BNA e BAS: ação especial, autorizações de
        # entrada, outros procedimentos) face aos pedidos. Primeiro ano completo do BAS; não é a mesma coorte. Só dossier.
        "pedCourtAllEntries2025ShareOfRequests": round(
            sum(r["entered"] for r in ped if r["year"] == 2025) / value(2025, "pedidos") * 100, 1),
        # Encaminhamentos do balcão para tribunal face aos pedidos (IGFEJ). Não comparável com os rácios de 2014–2017:
        # incluem autorizações de entrada, remessas para distribuição e outros; 2025 é o primeiro ano completo do BAS.
        "counterSentToCourt2025ShareOfRequests": round(value(2025, "remetidos_tribunal") / value(2025, "pedidos") * 100, 1),
        "counterSentToCourt2024ShareOfRequests": round(value(2024, "remetidos_tribunal") / value(2024, "pedidos") * 100, 1),
        "bnaShareOfEndedWithBandRange": [
            min(r["shareOfEndedWithBand"] for r in pct if r["species"] == "bna_acao"),
            max(r["shareOfEndedWithBand"] for r in pct if r["species"] == "bna_acao"),
        ],
    }
    print(f"Derivados: {json.dumps(derived, ensure_ascii=False)}", file=sys.stderr)

    write_csv(
        "leis-tempo-despejo-2012-2026.csv",
        ["data", "diploma", "o_que_mudou", "fonte"],
        [[*row[:3], f"{row[3]}. Consulta: {CONSULTED}"] for row in LAWS],
    )

    # Resumo para o dossier (stderr)
    print(f"Ações de despejo findas: 1994 {by_year[1994]['total']}, 2006 {by_year[2006]['total']}, 2007 {by_year[2007]['total']}, "
          f"2019 {by_year[2019]['total']}, 2024 {by_year[2024]['total']}, 2025 {by_year[2025]['total']}–{by_year[2025]['totalMax']}", file=sys.stderr)
    print(f"Duração média PORDATA (revistos: {sorted(revised)}): {[(d['year'], d['months']) for d in duration if d['year'] >= 2007]}", file=sys.stderr)
    for r in pct:
        if r["species"] != "acoes_declarativas_comuns" or r["year"] in (2007, 2019, 2024, 2025):
            print(f"Percentis {r['species']} {r['year']}: n={r['n']} p10={r['p10']} p25={r['p25']} p50={r['p50']} p75={r['p75']} p90={r['p90']} "
                  f"média escalões={r['meanFromBands']} oficial={r['meanOfficial']} >1 ano={r['shareOver1Year']}%", file=sys.stderr)
    print(f"Escala: {scale}", file=sys.stderr)

    def ts(value):
        return json.dumps(value, ensure_ascii=False, indent=2)

    TS_OUT.parent.mkdir(parents=True, exist_ok=True)
    TS_OUT.write_text(
        f"""// Gerado por scripts/build-lei-das-rendas-despejos.py a partir da DGPJ (dados abertos), da PORDATA, do INE (0014622),
// do relatório da DGAJ sobre o BNA (2018) e de valores do Ministério da Justiça/IGFEJ publicados na imprensa.
// Consulta: {CONSULTED}. Não editar à mão.

export type CourtEvictionYear = {{
  year: number
  habitacao_rendas: number
  habitacao_outro: number
  nao_habitacional: number
  urbano_ne: number
  rustico: number
  /** Soma das células publicadas; «..» (1 ou 2 processos) conta 0. */
  total: number
  hiddenCells: number
  /** Total se todas as células escondidas valessem 2. */
  totalMax: number
  housing: number
}}
export type CourtDurationYear = {{ year: number; months: number; revised: boolean; source: 'pordata' | 'mj' }}
export type PedCourtYear = {{
  species: string
  label: string
  year: number
  quarters: number
  entered: number
  enteredHidden: number
  ended: number
  endedHidden: number
  pendingEnd: number | null
  meanMonths: number | null
}}
export type DurationPercentiles = {{
  species: 'bna_acao' | 'bas_acao' | 'bas_autorizacao' | 'acoes_declarativas_comuns'
  year: number
  n: number
  hiddenCells: number
  /** Findos no movimento processual do ano (os escalões contam menos processos). */
  endedMovement: number | null
  shareOfEndedWithBand: number | null
  /** Processos findos por escalão: ≤3, 3–6, 6–12 meses, 1–2, 2–5, 5–8, >8 anos. */
  bands: number[]
  p10: number | null
  p25: number | null
  p50: number | null
  p75: number | null
  p90: number | null
  p50Min: number
  p50Max: number
  /** Escalão onde cai a mediana / o p90, sem interpolação: [de, até]; `null` no limite superior = último escalão, aberto. */
  p50Band: [number | null, number | null]
  p90Band: [number | null, number | null]
  meanFromBands: number | null
  meanOfficial: number | null
  shareUpTo3Months: number
  shareUpTo6Months: number
  shareOver1Year: number
  shareOver2Years: number
}}
export type CounterIndicator = {{ year: number; indicator: string; value: number; unit: string; definition: string; source: string; status: string }}
export type CounterReason = {{ year: number; reason: string; share: number; n: number | null; source: string }}
export type CounterDuration = {{ period: string; measure: string; months: number; from: string; to: string; source: string }}
export type CourtMjFigure = {{ year: number; indicator: string; value: number; source: string }}
export type LawChange = {{ date: string; diploma: string; summary: string; source: string }}

export const consulted = '{CONSULTED}'
export const lastFullYear = {LAST_FULL_YEAR}

/** Ações de despejo findas nos tribunais judiciais de 1.ª instância (DGPJ, dados abertos), por motivo. Quebra de série em 2007 (Citius). */
export const courtEvictions: readonly CourtEvictionYear[] = {ts(evictions)}

/** Duração média (meses) das ações de despejo findas, da entrada à decisão final na 1.ª instância. PORDATA ← DGPJ; 2025: MJ. */
export const courtEvictionDuration: readonly CourtDurationYear[] = {ts(duration)}

/** Extração da DGAJ (Citius via IGFEJ; não consolidada): [ano, findas, duração média em meses]. Outra definição. */
export const courtEvictionDurationDgaj = {ts(COURT_DGAJ)} as const

/** Valores do Ministério da Justiça à imprensa (entradas, findas, pendentes, duração, títulos). */
export const courtMinistryFigures: readonly CourtMjFigure[] = {ts([dict(zip(("year", "indicator", "value", "source"), r)) for r in sorted(COURT_MJ)])}

/** Fase judicial do procedimento especial de despejo (DGPJ): autos que o BNA/BAS manda a tribunal. */
export const pedCourt: readonly PedCourtYear[] = {ts(ped)}

/** Percentis da duração (meses), por interpolação linear dentro dos escalões da DGPJ: aproximados e, quando caem num escalão largo, só fiáveis como «entre» (`p50Band`, `p90Band`). Preferir as percentagens por escalão (`shareUpTo3Months`, `shareOver1Year`), que não dependem da interpolação. `acoes_declarativas_comuns` é só referência: não são despejos. */
export const durationPercentiles: readonly DurationPercentiles[] = {ts(pct)}

export const durationBands = {ts([b[0] for b in BANDS])} as const

/** Balcão (BNA até 15/02/2024, BAS depois): pedidos e desfechos. Fontes misturadas: ver `source` e `status`. */
export const counterIndicators: readonly CounterIndicator[] = {ts([dict(zip(("year", "indicator", "value", "unit", "definition", "source", "status"), r)) for r in sorted(COUNTER, key=lambda r: (r[0], r[1]))])}

/** Motivos dos pedidos no balcão (% dos pedidos do ano). `falta_pagamento` = CC 1083.º, n.º 3 e n.º 4. */
export const counterReasons: readonly CounterReason[] = {ts(reasons)}

/** Duração no balcão: só médias. */
export const counterDuration: readonly CounterDuration[] = {ts([dict(zip(("period", "measure", "months", "from", "to", "source"), r)) for r in COUNTER_DURATION])}

export const scale = {ts(scale)} as const

/** Contas derivadas citadas no dossier (percentagens e rácios). Fluxos do ano, não coortes. */
export const derived = {ts(derived)} as const

export const lawChanges: readonly LawChange[] = {ts([dict(zip(("date", "diploma", "summary", "source"), r)) for r in LAWS])}
""",
        encoding="utf-8",
    )
    print(f"{TS_OUT.relative_to(ROOT)}", file=sys.stderr)


if __name__ == "__main__":
    main()
