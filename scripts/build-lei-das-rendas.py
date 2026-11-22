"""Build the data for part 1 of the rent-law series (lei-das-rendas): how the Portuguese urban lease law changed.

Usage: python3 -I scripts/build-lei-das-rendas.py [--cache DIR]

Standard library only. Run scripts/fetch-legislacao-arrendamento.py first: it writes data/lei-das-rendas/artigos.json,
every version of every article of the lease law (PGDL).

Inputs:
- data/lei-das-rendas/artigos.json (PGDL, consolidated texts and every previous version of each article).
- data/lei-das-rendas/lei-31-2012-dr.txt: the official text of Lei n.º 31/2012 (Diário da República, 1.ª série,
  n.º 157, 14 August 2012), extracted column by column from the PDF with scripts/pdf-columns.swift (macOS):
    curl -o /tmp/lei-31-2012.pdf https://files.dre.pt/1s/2012/08/15700/0441104452.pdf
    swiftc -O scripts/pdf-columns.swift -o /tmp/pdf-columns
    /tmp/pdf-columns /tmp/lei-31-2012.pdf 40 > data/lei-das-rendas/lei-31-2012-dr.txt
  The law republishes the Civil Code lease chapter and the NRAU in their 2012 wording (annexes I and II). The 2012
  text of each article comes from there: the PGDL lost the 2012 version of several articles.
- INE, IPC base 2025, annual, indicator 0014641: total (T) and «04.1 Rendas efetivamente pagas pela habitação» (041),
  1976–2025. The INE chains several bases (1948, 1976, 1983, 1991, 1997, 2002, 2008, 2012, 2025); before 1976 it uses
  the 1948 base, whose coverage the file does not document, so those years are left out.
- Rent update coefficients, 1982–2027: Portal da Habitação (IHRU), «Coeficientes de atualização de rendas»,
  transcribed below with the diploma that set each one (the page is HTML, not an API).
- The mechanism table, the regimes for a new contract and the transition deadlines: read article by article from the
  versions in artigos.json and from the text of Proposta de Lei 103/XVII (AR); each row cites its article.
- The timeline of diplomas: each row cites its own source. Before 1990, secondary sources that quote the articles
  (F. Pereira Coelho, 2016; C. Nunes Silva, Análise Social, 1994; Provedor de Justiça).

Outputs:
- apps/web/public/data/lei-das-rendas/*.csv
- apps/web/src/app/(public)/publicacoes/lei-das-rendas/rent-law-data.ts
"""

import csv
import difflib
import json
import re
import ssl
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ARTICLES = ROOT / "data" / "lei-das-rendas" / "artigos.json"
CSV_DIR = ROOT / "apps" / "web" / "public" / "data" / "lei-das-rendas"
TS_OUT = ROOT / "apps" / "web" / "src" / "app" / "(public)" / "publicacoes" / "lei-das-rendas" / "rent-law-data.ts"

CONSULTED = "2026-11-14"
INE = "https://www.ine.pt/ine/json_indicador/pindica.jsp?op=2&varcd=0014641&Dim1=T&Dim2=PT&Dim3={code}&lang=PT"
BASE_YEAR = 2025  # base dos índices do INE
# Ano em que a renda real vale 100 (escolha do editor, 2026-11-21): a média de 2000 deixa ler subidas e descidas desde aí.
REAL_BASE_YEAR = 2000
# Primeiro ano da série: o da base de 1976. Antes, o INE usa a base de 1948 (= 100), de cobertura que o ficheiro não
# documenta: esses anos ficam de fora (decisão do editor, 2026-11-21).
SERIES_FROM = 1976
CRISTAS = "Lei n.º 31/2012, de 14/08"
SIMILAR = 0.9  # texto atual com pelo menos 90% das palavras do de 2012, pela mesma ordem = «igual ou quase»
MUCH_CHANGED_BELOW = 0.5  # abaixo disto, «muito alterado»; entre isto e SIMILAR, «alterado»

# Portal da Habitação (IHRU), «Coeficientes de atualização de rendas», consulta 2026-11-14. Até 1991, três colunas:
# habitação em renda livre, habitação em renda condicionada, não habitacional. 1982–1985 não têm renda livre.
COEFFICIENTS = [
    (1982, None, 1.15, 1.17, "Portarias n.º 63/82 e n.º 62/82"),
    (1983, None, 1.17, 1.17, "Portarias n.º 1014-B/82 e n.º 1014-A/82"),
    (1984, None, 1.17, 1.17, "Portarias n.º 1007/83, n.º 43-B/84 e n.º 1006/83"),
    (1985, None, 1.18, 1.18, "Portarias n.º 842-C/84 e n.º 842-B/84"),
    (1986, 1.13, 1.14, 1.14, "Portarias n.º 179/86, n.º 29/86 e n.º 926/85"),
    (1987, 1.085, 1.09, 1.09, "Portarias n.º 604/86, n.º 605/86 e n.º 617/86"),
    (1988, 1.074, 1.074, 1.074, "Portarias n.º 845/87, n.º 846/87 e n.º 847-A/87"),
    (1989, 1.073, 1.073, 1.073, "Portarias n.º 715/88 e n.º 725-A/88"),
    (1990, 1.10, 1.10, 1.10, "Portarias n.º 965-A/89 e n.º 965-D/89"),
    (1991, 1.11, 1.11, 1.11, "Portarias n.º 1101-A/90, n.º 1101-B/90 e n.º 1101-E/90"),
    (1992, 1.115, None, None, "Portaria n.º 1133-A/91"),
    (1993, 1.08, None, None, "Portaria n.º 1024/92"),
    (1994, 1.0675, None, None, "Portaria n.º 1103-A/93"),
    (1995, 1.045, None, None, "Portaria n.º 975-A/94"),
    (1996, 1.037, None, None, "Portaria n.º 1300-A/95"),
    (1997, 1.027, None, None, "Portaria n.º 616-A/96"),
    (1998, 1.023, None, None, "Portaria n.º 1089-C/97"),
    (1999, 1.023, None, None, "Portaria n.º 946-A/98"),
    (2000, 1.028, None, None, "Portaria n.º 982-A/99"),
    (2001, 1.028, None, None, "Portaria n.º 1062-A/2000"),
    (2002, 1.043, None, None, "Aviso n.º 13052-A/2001"),
    (2003, 1.036, None, None, "Aviso n.º 10012/2002"),
    (2004, 1.037, None, None, "Aviso n.º 10280/2003"),
    (2005, 1.025, None, None, "Aviso n.º 9277/2004"),
    (2006, 1.021, None, None, "Aviso n.º 8457/2005"),
    (2007, 1.031, None, None, "Aviso n.º 9635/2006 e Retificação n.º 1579/2006"),
    (2008, 1.025, None, None, "Aviso n.º 19303/2007"),
    (2009, 1.028, None, None, "Aviso n.º 23786/2008"),
    (2010, 1.0, None, None, "Aviso n.º 16247/2009"),
    (2011, 1.003, None, None, "Aviso n.º 18370/2010"),
    (2012, 1.0319, None, None, "Aviso n.º 19512/2011"),
    (2013, 1.0336, None, None, "Aviso n.º 12912/2012"),
    (2014, 1.0099, None, None, "Aviso n.º 11753/2013"),
    (2015, 0.9969, None, None, "Aviso n.º 11680/2014"),
    (2016, 1.0016, None, None, "Aviso n.º 10784/2015"),
    (2017, 1.0054, None, None, "Aviso n.º 11562/2016"),
    (2018, 1.0112, None, None, "Aviso n.º 11053/2017"),
    (2019, 1.0115, None, None, "Aviso n.º 13745/2018"),
    (2020, 1.0051, None, None, "Aviso n.º 15225/2019"),
    (2021, 0.9997, None, None, "Aviso n.º 15365/2020"),
    (2022, 1.0043, None, None, "Aviso n.º 17989/2021"),
    (2023, 1.02, None, None, "Artigo 2.º da Lei n.º 19/2022 (o coeficiente apurado era 1,0543; Aviso n.º 20809-A/2022)"),
    (2024, 1.0694, None, None, "Aviso n.º 20980-A/2023"),
    (2025, 1.0216, None, None, "Aviso n.º 23099/2024/2"),
    (2026, 1.0224, None, None, "Aviso n.º 23174/2025/2"),
    (2027, 1.0256, None, None, "Aviso n.º 24199/2026/2"),
]

# Diplomas na linha do tempo do artigo. A data é a da publicação no Diário da República (para a proposta de lei, a da
# entrada no Parlamento). Cada linha tem a sua fonte: antes de 1990 são fontes académicas e institucionais que citam
# os artigos (não lemos esses diplomas no Diário da República).
PEREIRA_COELHO = "F. Pereira Coelho, Arrendamento. Direito substantivo e processual (reed. RED, 2016)"
PGDL = "PGDL, versões dos artigos"
TC_499 = "normas transcritas no Acórdão do TC n.º 499/2026, §14"
DIPLOMAS = [
    ("1948-06-22", "Lei n.º 2030", "Lei 2030", "Descongela as rendas, exceto em Lisboa e no Porto, onde o senhorio continua sem poder pedir a avaliação fiscal para as atualizar (art. 47.º, n.º 2).",
     f"C. Nunes Silva, Análise Social 127 (1994), p. 671; {PEREIRA_COELHO}, p. 48, nota 68"),
    ("1966-11-25", "DL n.º 47344/66", "Código Civil", "Renovação obrigatória: o senhorio não pode denunciar o contrato no fim do prazo (art. 1095.º); mantém o regime de Lisboa e Porto.",
     f"{PGDL} (Código Civil, art. 1095.º, versão original); {PEREIRA_COELHO}, p. 48, nota 68 (art. 10.º da lei preambular)"),
    ("1974-09-12", "DL n.º 445/74", "Lei do Arrendamento de 1974", "Estende a todo o país a proibição de atualizar rendas por avaliação fiscal; obriga a arrendar casas devolutas em 120 dias (art. 5.º).",
     f"{PEREIRA_COELHO}, p. 48, nota 68, e p. 62; Provedor de Justiça, O arrendamento urbano e as situações de degradação do património habitacional edificado, §171"),
    ("1985-09-20", "Lei n.º 46/85", "Lei das Rendas de 1985", "Atualização anual de todas as rendas de habitação por coeficiente; correção extraordinária das rendas anteriores a 1980.",
     f"{PEREIRA_COELHO}, pp. 48, 54 e 100 (Lei n.º 46/85, arts. 6.º e 11.º: última renda fixada até 31/12/1979)"),
    ("1990-10-15", "DL n.º 321-B/90", "RAU", "Contratos de duração efetiva (mínimo 5 anos) para os novos contratos; os antigos mantêm a renovação obrigatória.",
     f"{PGDL} (RAU, versão original, art. 98.º)"),
    ("2006-02-27", "Lei n.º 6/2006", "NRAU", "Prazo mínimo de 5 anos, renovações de 3 anos; atualização faseada das rendas antigas, até 4% do valor patrimonial.",
     f"{PGDL} (Código Civil, arts. 1095.º e 1096.º; NRAU, arts. 30.º a 49.º, versão original)"),
    ("2012-08-14", "Lei n.º 31/2012", "Lei Cristas", "Fim do prazo mínimo; despejo extrajudicial no Balcão Nacional do Arrendamento; transição das rendas antigas para o NRAU.",
     f"Lei n.º 31/2012, Diário da República, 1.ª série, n.º 157, de 14 de agosto de 2012; {PGDL}"),
    ("2014-12-19", "Lei n.º 79/2014", "1.ª revisão", "Revê o procedimento de despejo e a transição dos contratos antigos (proposta do mesmo Governo PSD/CDS).",
     f"{PGDL}; Observador, «O que muda na lei das rendas» (2 de outubro de 2014): proposta aprovada em Conselho de Ministros"),
    ("2017-06-14", "Lei n.º 43/2017", "Lei 43/2017", "Mora para despejo volta a 3 meses; período de transição dos contratos antigos passa de 5 para 8 anos (10 para quem tem 65 ou mais).",
     f"{PGDL}; {TC_499}"),
    ("2019-02-12", "Lei n.º 13/2019", "Lei 13/2019", "Prazo mínimo de 1 ano, renovações de 3 anos; a primeira oposição do senhorio só produz efeitos ao fim de 3 anos.",
     f"{PGDL} (Código Civil, arts. 1095.º a 1097.º)"),
    ("2020-03-31", "Lei n.º 2/2020", "OE 2020", "Período de transição dos contratos antigos de inquilinos com baixos rendimentos passa para 10 anos.",
     f"{PGDL}; {TC_499}"),
    ("2022-06-27", "Lei n.º 12/2022", "OE 2022", "Suspende em 2022 os prazos de transição dos contratos antigos (art. 228.º).",
     TC_499),
    ("2022-12-30", "Lei n.º 24-D/2022", "OE 2023", "Rendas antecipadas até 2 meses e caução até 2 rendas (art. 1076.º do Código Civil).",
     f"{PGDL} (Código Civil, art. 1076.º)"),
    ("2023-10-06", "Lei n.º 56/2023", "Mais Habitação", "Contratos antigos protegidos deixam de transitar; renda inicial limitada a +2% nas casas com contratos de outubro de 2018 a outubro de 2023; arrendamento forçado de devolutos.",
     f"{PGDL} (Lei n.º 56/2023, arts. 24.º, 34.º e 35.º)"),
    ("2024-07-02", "DL n.º 43/2024", "Revogação do arrendamento forçado", "Revoga o art. 108.º-C do RJUE (arrendamento forçado de casas devolutas).",
     "Decreto-Lei n.º 43/2024, de 2 de julho"),
    ("2026-08-12", "Proposta de Lei n.º 103/XVII", "Proposta do Governo (em comissão)", "Propõe acabar com o limite de 2%, com os mínimos das renovações e com a regra dos 3 anos; contratos antigos transitam, com exceções.",
     "Assembleia da República, Proposta de Lei n.º 103/XVII e anteprojeto de decreto-lei"),
]

# Lei Cristas, mecanismo a mecanismo. Estados: «em vigor» (está como em 2012), «revertido», «revertido em parte».
# pl103: o que a Proposta de Lei 103/XVII faria. Fonte de cada célula: o artigo indicado, versões do PGDL e texto da AR.
MECHANISMS = [
    {
        "id": "prazo",
        "name": "Prazo mínimo de um contrato com prazo",
        "article": "Código Civil, art. 1095.º",
        "before": "5 anos",
        "cristas": "Nenhum",
        "after": "1 ano (Lei 13/2019)",
        "today": "1 ano",
        "status": "revertido em parte",
        "pl103": "1 ano (sem alteração)",
        "pl103Status": "não mexe",
    },
    {
        "id": "silencio",
        "name": "Contrato sem prazo escrito",
        "article": "Código Civil, art. 1094.º, n.º 3",
        "before": "Duração indeterminada",
        "cristas": "Prazo certo de 2 anos",
        "after": "Prazo certo de 5 anos (Lei 43/2017)",
        "today": "Prazo certo de 5 anos",
        "status": "revertido em parte",
        "pl103": "Sem alteração",
        "pl103Status": "não mexe",
    },
    {
        "id": "renovacao",
        "name": "Renovação automática",
        "article": "Código Civil, art. 1096.º",
        "before": "Por 3 anos, salvo outro prazo no contrato",
        "cristas": "Por períodos iguais ao contrato, salvo acordo em contrário",
        "after": "Iguais ao contrato, ou 3 anos se forem mais curtos (Lei 13/2019)",
        "today": "Mínimo de 3 anos",
        "status": "revertido",
        "pl103": "Por períodos iguais, sem mínimo",
        "pl103Status": "repõe 2012",
    },
    {
        "id": "oposicao",
        "name": "Senhorio recusa renovar no fim do prazo",
        "article": "Código Civil, art. 1097.º",
        "before": "Aviso com 1 ano de antecedência",
        "cristas": "Aviso com 240, 120 ou 60 dias, consoante o prazo",
        "after": "Mesmos avisos, mas a primeira recusa só produz efeitos 3 anos após a assinatura (Lei 13/2019)",
        "today": "Regra dos 3 anos",
        "status": "revertido em parte",
        "pl103": "Mesmos avisos, sem a regra dos 3 anos",
        "pl103Status": "repõe 2012",
    },
    {
        "id": "denuncia",
        "name": "Senhorio termina, sem motivo, um contrato sem prazo",
        "article": "Código Civil, art. 1101.º, al. c)",
        "before": "Aviso com 5 anos",
        "cristas": "Aviso com 2 anos",
        "after": "Aviso com 5 anos (Lei 13/2019)",
        "today": "5 anos",
        "status": "revertido",
        "pl103": "Aviso com 3 anos",
        "pl103Status": "repõe em parte",
    },
    {
        "id": "mora",
        "name": "Rendas em atraso para pôr fim ao contrato",
        "article": "Código Civil, art. 1083.º, n.º 3",
        "before": "Mais de 3 meses",
        "cristas": "2 meses",
        "after": "3 meses (Lei 43/2017)",
        "today": "3 meses",
        "status": "revertido",
        "pl103": "2 meses",
        "pl103Status": "repõe 2012",
    },
    {
        "id": "purga",
        "name": "Inquilino trava o despejo pagando o que deve",
        "article": "Código Civil, art. 1084.º",
        "before": "No prazo de 3 meses, sempre que quiser",
        "cristas": "No prazo de 1 mês, uma só vez por contrato",
        "after": "Sem alteração",
        "today": "1 mês, uma vez",
        "status": "em vigor",
        "pl103": "Sem alteração",
        "pl103Status": "não mexe",
    },
    {
        "id": "atrasos",
        "name": "Atrasos repetidos",
        "article": "Código Civil, art. 1083.º, n.º 4",
        "before": "Não previsto",
        "cristas": "Mais de 8 dias, mais de 4 vezes em 12 meses",
        "after": "Igual, com aviso obrigatório depois do 3.º atraso (Lei 13/2019)",
        "today": "4 vezes em 12 meses, com aviso",
        "status": "revertido em parte",
        "pl103": "Mais de 3 vezes em 12 meses ou de 4 em 18, aviso depois do 2.º",
        "pl103Status": "vai além",
    },
    {
        "id": "despejo",
        "name": "Despejo no balcão, sem ação em tribunal",
        "article": "NRAU, arts. 15.º a 15.º-S",
        "before": "Ação judicial ou execução",
        "cristas": "Procedimento especial de despejo no Balcão Nacional do Arrendamento",
        "after": "Mantido; o balcão passa a Balcão do Arrendatário e do Senhorio (Lei 56/2023)",
        "today": "Procedimento especial no BAS",
        "status": "em vigor",
        "pl103": "Mantido e simplificado",
        "pl103Status": "vai além",
    },
    {
        "id": "habitacao",
        "name": "Senhorio quer a casa para si ou para os filhos",
        "article": "Código Civil, art. 1102.º",
        "before": "Só se for dono há mais de 5 anos",
        "cristas": "Só se for dono há mais de 2 anos",
        "after": "Sem alteração",
        "today": "Dono há mais de 2 anos",
        "status": "em vigor",
        "pl103": "Sem alteração",
        "pl103Status": "não mexe",
    },
    {
        "id": "obras",
        "name": "Fim do contrato para obras profundas",
        "article": "Código Civil, art. 1103.º",
        "before": "Indemnização de pelo menos 2 anos de renda ou realojamento",
        "cristas": "Indemnização de 1 ano de renda ou realojamento",
        "after": "2 anos de renda, nunca menos de 2 × 1/15 do valor patrimonial, ou realojamento por 3 anos (Lei 43/2017)",
        "today": "2 anos de renda, com mínimo, ou realojamento",
        "status": "revertido",
        "pl103": "2 anos de renda sem mínimo, ou realojamento",
        "pl103Status": "repõe em parte",
    },
    {
        "id": "morte",
        "name": "Casa passa a quem vivia com o inquilino que morre",
        "article": "Código Civil, art. 1106.º",
        "before": "Cônjuge, unido de facto ou economia comum há mais de 1 ano",
        "cristas": "Igual, mas só se vivesse na casa há mais de 1 ano",
        "after": "Cai a exigência de residência (Lei 13/2019)",
        "today": "Sem exigência de residência",
        "status": "revertido",
        "pl103": "Exige residência; união de facto há mais de 2 anos; lista fechada de familiares",
        "pl103Status": "vai além",
    },
    {
        "id": "antigos",
        "name": "Contratos anteriores a 1990, inquilino com baixos rendimentos",
        "article": "NRAU, art. 35.º",
        "before": "Atualização faseada até 4% do valor patrimonial, se houvesse avaliação",
        "cristas": "5 anos com renda limitada; depois, passa ao regime novo",
        "after": "8 anos (Lei 43/2017), 10 anos (Lei 2/2020), prazo suspenso em 2022, nunca (Lei 56/2023)",
        "today": "Não passa ao regime novo; renda só com o coeficiente anual",
        "status": "revertido",
        "pl103": "Passa ao regime novo com prazo de 5 anos e a mesma renda",
        "pl103Status": "repõe em parte",
    },
    {
        "id": "idosos",
        "name": "Contratos anteriores a 1990, inquilino com 65 anos ou mais",
        "article": "NRAU, art. 36.º",
        "before": "Atualização faseada, em 10 anos",
        "cristas": "Só passa ao regime novo com acordo; renda até 1/15 do valor patrimonial",
        "after": "Renda limitada por 10 anos (Lei 43/2017); deixa de transitar e a renda só sobe com o coeficiente (Lei 56/2023)",
        "today": "Não passa ao regime novo; renda só com o coeficiente anual",
        "status": "revertido",
        "pl103": "Continua sem passar sem acordo; renda até 1/15 do valor patrimonial, salvo baixos rendimentos",
        "pl103Status": "repõe em parte",
    },
]

# Regras para um contrato novo, assinado em cada momento. Mesmas fontes da tabela acima.
REGIMES = [
    ("2006", "Em 2006 (NRAU)", "2006-06-28"),
    ("2012", "Em 2013 (Lei Cristas)", "2012-11-12"),
    ("2019", "Em 2019 (Lei 13/2019)", "2019-02-13"),
    ("hoje", "Hoje (novembro de 2026)", "2026-11-14"),
    ("pl103", "Com a proposta do Governo", None),
]
NEW_CONTRACT_RULES = [
    ("Prazo mínimo", ["5 anos", "Nenhum", "1 ano", "1 ano", "1 ano"]),
    ("Renovação automática, salvo acordo em contrário", ["Por 3 anos", "Pelo mesmo prazo do contrato", "Pelo mesmo prazo, ou 3 anos se for mais curto", "Pelo mesmo prazo, ou 3 anos se for mais curto", "Pelo mesmo prazo do contrato"]),
    ("O senhorio pode recusar renovar", ["Sim, com 1 ano de aviso", "Sim, com 120 dias de aviso num contrato de 1 a 6 anos", "Sim, mas só ao fim de 3 anos de contrato", "Sim, mas só ao fim de 3 anos de contrato", "Sim, com 120 dias de aviso num contrato de 1 a 6 anos"]),
    ("Rendas em atraso para pôr fim ao contrato", ["Mais de 3 meses", "2 meses", "3 meses", "3 meses", "2 meses"]),
    ("Despejo por falta de pagamento", ["Tribunal", "Balcão Nacional do Arrendamento", "Balcão Nacional do Arrendamento", "Balcão do Arrendatário e do Senhorio", "Balcão do Arrendatário e do Senhorio, mais rápido"]),
    ("Renda inicial", ["Livre", "Livre", "Livre", "No máximo +2% sobre a anterior, se a casa esteve arrendada nos 5 anos antes de outubro de 2023 e a renda passar os limites do arrendamento acessível", "Livre"]),
    ("Rendas adiantadas e caução", ["Até 3 meses; caução livre", "Até 3 meses; caução livre", "Até 3 meses; caução livre", "Até 2 meses; caução até 2 rendas", "Até 3 meses; caução livre"]),
]

# O prazo que fugia: personagem fictícia (D. Amélia, contrato de 1978, baixos rendimentos, menos de 65 anos em 2012)
# que respondeu à carta do senhorio em março de 2013. Cada lei mudou o fim do período de transição (NRAU, art. 35.º).
DEADLINES = [
    ("2013-03-01", "Lei n.º 31/2012", "5 anos de transição", "2018-03-01", "prazo"),
    ("2017-06-14", "Lei n.º 43/2017", "Passa para 8 anos", "2021-03-01", "prazo"),
    ("2020-03-31", "Lei n.º 2/2020", "Passa para 10 anos", "2023-03-01", "prazo"),
    ("2022-06-27", "Lei n.º 12/2022", "Prazo suspenso em 2022", None, "suspenso"),
    ("2023-10-06", "Lei n.º 56/2023", "O contrato deixa de transitar", None, "nunca"),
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


def ine_annual(code, cache):
    data = json.loads(fetch(INE.format(code=code), cache, f"ine-0014641-{code}.json"))[0]["Dados"]
    return {int(year): float(rows[0]["valor"]) for year, rows in data.items() if rows and rows[0].get("valor")}


def constant_growth_run(series, min_steps=3):
    """The longest run of years in which the index rises by exactly the same rate (to 0.1 percentage points): a sign
    that the INE estimated those years. Returns the base year, the last year and the rate in %."""
    years = sorted(series)
    rates = {year: round((series[year] / series[prev] - 1) * 100, 1) for prev, year in zip(years, years[1:])}
    best, start = None, years[1]
    for prev, year in zip(years[1:], years[2:]):
        if rates[year] != rates[prev]:
            start = year
        steps = year - start + 1
        if steps >= min_steps and (best is None or steps > best["to"] - best["from"]):
            best = {"from": start - 1, "to": year, "rate": rates[year]}
    return best


def norm(text):
    return re.sub(r"\s+", " ", (text or "").replace("/prct.", "%")).strip()


def is_revoked(text):
    return norm(text).startswith("(Revogad")


def year_of(diploma):
    match = re.search(r"/(\d{2,4}),", diploma or "") or re.search(r"de (\d{4})$", diploma or "")
    if not match:
        return None
    year = int(match.group(1))
    return year if year > 1000 else (1900 + year if year > 30 else 2000 + year)


# Texto oficial da Lei n.º 31/2012: o PDF do Diário da República (1.ª série, n.º 157, 14 de agosto de 2012, pp.
# 4411–4452), extraído por colunas com scripts/pdf-columns.swift para data/lei-das-rendas/lei-31-2012-dr.txt. A lei
# republica em anexo o capítulo do Código Civil sobre locação (anexo I) e o NRAU (anexo II) na redação de 2012.
DR_TEXT = ROOT / "data" / "lei-das-rendas" / "lei-31-2012-dr.txt"
DR_URL = "https://files.dre.pt/1s/2012/08/15700/0441104452.pdf"
DR_HEADER = re.compile(r"D?i?ário da República, 1\.ª série — N\.º 157 — 14 de agosto de 201\d?\s*(?:\d{4}\s*)?")
DR_ARTICLE = re.compile(r"^«?Artigo (\d+)\.º(?:\s*-\s*([A-Z]+))?$")
DR_DIVISION = re.compile(r"^(TÍTULO|CAPÍTULO|SECÇÃO|SUBSECÇÃO|DIVISÃO|SUBDIVISÃO)\b")
# Abaixo desta semelhança, uma versão posterior a 2012 conta como alteração. Acima, as diferenças são do tipo das que
# separam o PDF do texto do PGDL no mesmo artigo (hifenização, travessões, a retificação de outubro de 2012).
CHANGED_BELOW = 0.97


def dr_lines():
    lines = []
    for line in DR_TEXT.read_text(encoding="utf-8").split("\n"):
        line = DR_HEADER.sub("", line)
        line = re.sub(r"^\d{4}(?:-\(\d+\))?\s+", "", line)  # número de página colado à primeira linha da coluna
        line = re.sub(r"^D(?=Artigo |SUBDIVISÃO|SUBSECÇÃO|SECÇÃO|CAPÍTULO)", "", line)  # o «D» de «Diário»
        if line.strip() and not re.fullmatch(r"\s*(\d{4}|D)\s*", line):
            lines.append(line)
    return lines


def dr_find(lines, pattern, start=0):
    for index in range(start, len(lines)):
        if re.match(pattern, lines[index]):
            return index
    raise SystemExit(f"Não encontrei {pattern} no texto da Lei 31/2012")


def dr_heads(lines, start, end):
    out = []
    for index in range(start + 1, end):
        match = DR_ARTICLE.match(lines[index].strip())
        if match:
            out.append((int(match.group(1)), match.group(2) or ""))
    return out


def dr_blocks(lines, start, end):
    marks = [(index, DR_ARTICLE.match(lines[index].strip())) for index in range(start, end)]
    marks = [(index, match) for index, match in marks if match]
    out = {}
    for position, (index, match) in enumerate(marks):
        stop = marks[position + 1][0] if position + 1 < len(marks) else end
        body = lines[index + 2:stop]
        for cut, text in enumerate(body):
            if DR_DIVISION.match(text.strip()):
                body = body[:cut]
                break
        out[(int(match.group(1)), match.group(2) or "")] = (lines[index + 1].strip(), "\n".join(body))
    return out


def words(text):
    """Palavras e números, sem pontuação nem hifenização: compara o PDF com o texto do PGDL sem ruído tipográfico."""
    text = (text or "").replace("/prct.", "%")
    text = re.sub(r"(\w)-\n-(\w)", r"\1-\2", text)
    text = re.sub(r"(\w)-\n(\w)", r"\1\2", text)
    text = re.sub(r"\s+-(?=\w)", "-", text)
    return re.findall(r"[a-zà-ú0-9]+", text.lower())


def similarity(a, b):
    return difflib.SequenceMatcher(None, a, b, autojunk=False).ratio()


def cristas_texts():
    """Os artigos do Código Civil e do NRAU a que a Lei 31/2012 deu texto (arts. 2.º, 4.º e 5.º da lei), com o texto
    de 2012 tirado dos anexos de republicação."""
    lines = dr_lines()
    art2, art3 = dr_find(lines, r"^Artigo 2\.º$"), None
    art3 = dr_find(lines, r"^Artigo 3\.º$", art2)
    art4 = dr_find(lines, r"^Artigo 4\.º$", art3)
    art5 = dr_find(lines, r"^Artigo 5\.º$", art4)
    art6 = dr_find(lines, r"^Artigo 6\.º$", art5)
    annex1 = dr_find(lines, r"^ANEXO I$")
    annex2 = dr_find(lines, r"^ANEXO II$", annex1)
    civil = [key for key in dr_heads(lines, art2, art3) if key[0] >= 1000]
    # Entre o art. 4.º e o art. 6.º da lei estão as alterações e os aditamentos ao NRAU; o próprio «Artigo 5.º» é da lei.
    nrau = [key for key in dr_heads(lines, art4, art6) if key[0] < 1000 and key != (5, "")]
    blocks1, blocks2 = dr_blocks(lines, annex1, annex2), dr_blocks(lines, annex2, len(lines))
    out = []
    for host, keys, blocks in (("Código Civil", civil, blocks1), ("NRAU", nrau, blocks2)):
        for key in keys:
            if key not in blocks:
                raise SystemExit(f"Artigo {key} sem texto no anexo da Lei 31/2012")
            out.append((host, key, *blocks[key]))
    return out


def find_article(articles, host, number, suffix):
    for article in articles:
        if article["host"].split(" (")[0] == host and article["number"] == number and article["suffix"] == suffix:
            return article
    raise SystemExit(f"{host} {number}{suffix} não está em artigos.json")


def cristas_survival(articles):
    """Each article that Lei 31/2012 wrote, its official 2012 text against today's (PGDL), and the first later law
    that changed it by more than the extraction noise."""
    rows = []
    for host, (number, suffix), heading, text2012 in cristas_texts():
        article = find_article(articles, host, number, suffix)
        # Texto de 2012: o do PGDL, quando o tem (compara-se texto com texto, sem ruído do PDF); senão, o do Diário da
        # República, e aí só conta como alteração o que fica abaixo de CHANGED_BELOW.
        pgdl2012 = next((v["text"] for v in article["versions"] if v["diploma"] == CRISTAS), None)
        written = words(pgdl2012 if pgdl2012 is not None else text2012)
        threshold = 0.999 if pgdl2012 is not None else CHANGED_BELOW
        later = [v for v in article["versions"] if v["diploma"] and (year_of(v["diploma"]) or 0) >= 2013]
        changers = [v["diploma"] for v in later if similarity(written, words(v["text"])) < threshold]
        current = article["versions"][-1]["text"]
        ratio = similarity(written, words(current))
        if is_revoked(current):
            status = "revogado"
        elif ratio >= SIMILAR or not changers:
            status = "igual"
        elif ratio >= MUCH_CHANGED_BELOW:
            status = "alterado"
        else:
            status = "muito alterado"
        rows.append(
            {
                "host": host,
                "article": f"Artigo {number}.º" + (f"-{suffix}" if suffix else ""),
                "heading": article["heading"] or heading,
                "status": status,
                "similarity": round(ratio, 3),
                "firstChangedBy": changers[0] if changers else None,
                "lastChangedBy": changers[-1] if changers else None,
                "changes": len(changers),
                "pgdlHas2012": any(v["diploma"] == CRISTAS for v in article["versions"]),
            }
        )
    order = {"igual": 0, "alterado": 1, "muito alterado": 2, "revogado": 3}
    rows.sort(key=lambda row: (order[row["status"]], row["host"], article_sort_key(row["article"])))
    return rows


def official_vs_pgdl(articles):
    """In the articles where PGDL keeps the 2012 version, how close it is to the official text (PDF): the noise that
    CHANGED_BELOW has to absorb in the other articles."""
    ratios = []
    for host, (number, suffix), _, text2012 in cristas_texts():
        article = find_article(articles, host, number, suffix)
        pgdl2012 = next((v["text"] for v in article["versions"] if v["diploma"] == CRISTAS), None)
        if pgdl2012 is not None:
            ratios.append(similarity(words(text2012), words(pgdl2012)))
    ratios.sort()
    middle = len(ratios) // 2
    median = ratios[middle] if len(ratios) % 2 else (ratios[middle - 1] + ratios[middle]) / 2
    return {"articles": len(ratios), "min": round(ratios[0], 3), "median": round(median, 3)}


def single_threshold(articles):
    """Sensitivity: the same CHANGED_BELOW threshold for every article, whether or not PGDL keeps the 2012 version."""
    same, first = 0, {}
    for host, (number, suffix), _, text2012 in cristas_texts():
        article = find_article(articles, host, number, suffix)
        pgdl2012 = next((v["text"] for v in article["versions"] if v["diploma"] == CRISTAS), None)
        written = words(pgdl2012 if pgdl2012 is not None else text2012)
        later = [v for v in article["versions"] if v["diploma"] and (year_of(v["diploma"]) or 0) >= 2013]
        changers = [v["diploma"] for v in later if similarity(written, words(v["text"])) < CHANGED_BELOW]
        current = article["versions"][-1]["text"]
        if not is_revoked(current) and (similarity(written, words(current)) >= SIMILAR or not changers):
            same += 1
        if changers:
            first[changers[0]] = first.get(changers[0], 0) + 1
    return {"same": same, "firstChangers": [{"diploma": d, "count": n} for d, n in sorted(first.items(), key=lambda x: -x[1])]}


def cristas_revocations(articles):
    """Whole articles that Lei 31/2012 revoked (its art. 13.º), and whether a later law brought them back."""
    rows = []
    for article in articles:
        if not any(v["diploma"] == CRISTAS and is_revoked(v["text"]) for v in article["versions"]):
            continue
        current = article["versions"][-1]
        rows.append(
            {
                "host": article["host"].split(" (")[0],
                "article": f"Artigo {article['number']}.º" + (f"-{article['suffix']}" if article["suffix"] else ""),
                "heading": article["heading"],
                "stillRevoked": is_revoked(current["text"]),
                "lastChangedBy": current["diploma"],
            }
        )
    rows.sort(key=lambda row: (row["host"], article_sort_key(row["article"])))
    return rows


def article_sort_key(label):
    match = re.search(r"(\d+)\.º(?:-([A-Z]+))?", label)
    return (int(match.group(1)), match.group(2) or "") if match else (0, "")


# O núcleo do regime: o Código Civil (1022.º–1120.º), o RAU e o NRAU. Ficam de fora a Lei 56/2023 (os seus próprios
# artigos são sobretudo alojamento local e impostos) e o regime das obras (DL 157/2006).
CORE_HOSTS = ("Código Civil", "RAU", "NRAU")
# O texto de 1966 é o ponto de partida, não uma mudança.
BASELINE = "DL n.º 47344/66, de 25/11"
CHURN_FROM = 1990
# Artigos que o PGDL mostra sem diploma: o texto original do próprio diploma, nunca alterado.
FOUNDING = {"NRAU": "Lei n.º 6/2006, de 27/02", "RAU": "DL n.º 321-B/90, de 15/10"}


def versions_by_diploma(articles, survival):
    """How many article versions each diploma wrote in the core of the lease regime: new texts, rewrites and
    revocations. Retificações are kept (they change the text) but flagged by name.

    The PGDL lost the 2012 version of some articles the Lei 31/2012 wrote and labels the text with the next law
    (usually Lei 79/2014). Those versions are given back to Lei 31/2012, checked against the official 2012 text."""
    counts = {}
    relabel = {}
    texts2012 = {(host, key): words(text) for host, key, _, text in cristas_texts()}
    for row in survival:
        if row["pgdlHas2012"]:
            continue
        number, suffix = re.search(r"(\d+)\.º(?:-([A-Z]+))?", row["article"]).groups()
        article = find_article(articles, row["host"], int(number), suffix or "")
        written = texts2012[(row["host"], (int(number), suffix or ""))]
        same = [v for v in article["versions"] if v["diploma"] and (year_of(v["diploma"]) or 0) >= 2013 and similarity(written, words(v["text"])) >= CHANGED_BELOW]
        # A primeira versão posterior igual ao texto de 2012 foi escrita pela Lei 31/2012, não pelo diploma do rótulo.
        if same:
            relabel[(article["id"], same[0]["n"])] = CRISTAS
        else:
            counts.setdefault(CRISTAS, {"diploma": CRISTAS, "year": 2012, "total": 0, "own": 0, "revocations": 0})["total"] += 1
    for article in articles:
        host = article["host"].split(" (")[0]
        if host not in CORE_HOSTS:
            continue
        for version in article["versions"]:
            diploma = relabel.get((article["id"], version["n"])) or version["diploma"] or FOUNDING.get(host)
            # O PGDL atribui à Lei 31/2012 versões de artigos que ela não alterou (o art. 21.º do NRAU, por exemplo):
            # só contam os artigos das listas dos arts. 2.º, 4.º e 5.º da lei e as revogações do seu art. 13.º.
            key = (host, (article["number"], article["suffix"]))
            if diploma == CRISTAS and key not in texts2012 and not is_revoked(version["text"]):
                continue
            if not diploma or diploma == BASELINE:
                continue
            row = counts.setdefault(diploma, {"diploma": diploma, "year": year_of(diploma), "total": 0, "own": 0, "revocations": 0})
            row["total"] += 1
            if is_revoked(version["text"]):
                row["revocations"] += 1
    # Antes de 1990 as grandes leis (1974, 1985) eram diplomas avulsos, fora destes três textos: a contagem só é
    # comparável desde o RAU.
    rows = [row for row in counts.values() if row["year"] and row["year"] >= CHURN_FROM and row["total"] > 0]
    rows.sort(key=lambda row: (row["year"], row["diploma"]))
    return rows


def write_csv(name, header, rows):
    CSV_DIR.mkdir(parents=True, exist_ok=True)
    with open(CSV_DIR / name, "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(header)
        writer.writerows(rows)


def main():
    cache = sys.argv[sys.argv.index("--cache") + 1] if "--cache" in sys.argv else None
    corpus = json.loads(ARTICLES.read_text(encoding="utf-8"))
    articles = corpus["articles"]

    total, rents = ine_annual("T", cache), ine_annual("041", cache)
    years = sorted(year for year in set(total) & set(rents) if year >= SERIES_FROM)
    base = rents[REAL_BASE_YEAR] / total[REAL_BASE_YEAR]
    real = [
        {
            "year": year,
            "cpi": total[year],
            "rentCpi": rents[year],
            "realRent": round(rents[year] / total[year] / base * 100, 2),
        }
        for year in years
    ]
    ine_source = f"INE, IPC base 2025, indicador 0014641 (Portugal; T e 04.1). Consulta: {CONSULTED}"
    write_csv(
        f"renda-real-{years[0]}-{years[-1]}.csv",
        f"ano,ipc_total_{BASE_YEAR}_100,ipc_rendas_{BASE_YEAR}_100,renda_real_{REAL_BASE_YEAR}_100,fonte".split(","),
        [[r["year"], r["cpi"], r["rentCpi"], r["realRent"], ine_source] for r in real],
    )
    flat = constant_growth_run({year: rents[year] for year in years})
    print(f"Rendas com a mesma subida anual: {flat}", file=sys.stderr)

    coef_source = f"Portal da Habitação (IHRU), Coeficientes de atualização de rendas. Consulta: {CONSULTED}"
    write_csv(
        "coeficientes-atualizacao-rendas-1982-2027.csv",
        ["ano", "habitacao_renda_livre", "habitacao_renda_condicionada", "nao_habitacional", "diploma", "fonte"],
        [[y, a if a is not None else "", b if b is not None else "", c if c is not None else "", d, coef_source] for y, a, b, c, d in COEFFICIENTS],
    )

    survival = cristas_survival(articles)
    pgdl_source = f"PGDL, Legislação (pgdlisboa.pt/leis): versões dos artigos; Lei 31/2012 conferida com o Diário da República; cálculos nossos. Consulta: {CONSULTED}"
    cristas_source = f"Texto de 2012: Lei n.º 31/2012, Diário da República, 1.ª série, n.º 157, anexos I e II ({DR_URL}). Texto de hoje: PGDL. Cálculos nossos. Consulta: {CONSULTED}"
    write_csv(
        "lei-cristas-artigos.csv",
        ["diploma", "artigo", "epigrafe", "estado_hoje", "semelhanca_texto_2012_hoje", "primeira_alteracao", "ultima_alteracao", "alteracoes_desde_2012", "pgdl_tem_versao_2012", "fonte"],
        [[r["host"], r["article"], r["heading"], r["status"], r["similarity"], r["firstChangedBy"] or "", r["lastChangedBy"] or "", r["changes"], "sim" if r["pgdlHas2012"] else "não", cristas_source] for r in survival],
    )

    revocations = cristas_revocations(articles)
    revocation_source = f"Lei n.º 31/2012, art. 13.º ({DR_URL}). Versão atual: PGDL. Consulta: {CONSULTED}"
    write_csv(
        "lei-cristas-revogacoes.csv",
        ["diploma", "artigo", "epigrafe", "continua_revogado", "versao_atual", "fonte"],
        [[r["host"], r["article"], r["heading"], "sim" if r["stillRevoked"] else "não", r["lastChangedBy"] or "", revocation_source] for r in revocations],
    )
    method = {
        "articlesDownloaded": len(articles),
        "similar": SIMILAR,
        "muchChangedBelow": MUCH_CHANGED_BELOW,
        "changedBelow": CHANGED_BELOW,
        "officialVsPgdl": official_vs_pgdl(articles),
        "singleThreshold": single_threshold(articles),
    }
    print(f"Revogados pela Lei 31/2012: {len(revocations)}; método: {method}", file=sys.stderr)

    churn = versions_by_diploma(articles, survival)
    write_csv(
        "versoes-de-artigos-por-diploma.csv",
        ["diploma", "ano", "versoes_de_artigos", "das_quais_revogacoes", "fonte"],
        [[r["diploma"], r["year"], r["total"], r["revocations"], pgdl_source] for r in churn],
    )

    law_source = f"Versões dos artigos no PGDL; Proposta de Lei 103/XVII e anteprojeto de decreto-lei (AR); normas transcritas no Acórdão do TC n.º 499/2026. Consulta: {CONSULTED}"
    write_csv(
        "lei-cristas-mecanismos.csv",
        ["mecanismo", "artigo", "antes_nrau_2006", "lei_cristas_2012", "depois", "hoje", "estado_hoje", "proposta_lei_103_xvii", "o_que_faz_a_proposta", "fonte"],
        [[m["name"], m["article"], m["before"], m["cristas"], m["after"], m["today"], m["status"], m["pl103"], m["pl103Status"], law_source] for m in MECHANISMS],
    )
    write_csv(
        "diplomas-1948-2026.csv",
        ["data", "diploma", "nome", "o_que_mudou", "fonte"],
        [[*row[:4], f"{row[4]}. Consulta: {CONSULTED}"] for row in DIPLOMAS],
    )

    if any(len(values) != len(REGIMES) for _, values in NEW_CONTRACT_RULES):
        raise SystemExit("NEW_CONTRACT_RULES: número de colunas errado")

    summary = {status: sum(1 for r in survival if r["status"] == status) for status in ("igual", "alterado", "muito alterado", "revogado")}
    print(f"Lei Cristas: {len(survival)} textos de artigos; {summary}", file=sys.stderr)

    def ts(value):
        return json.dumps(value, ensure_ascii=False, indent=2)

    TS_OUT.parent.mkdir(parents=True, exist_ok=True)
    TS_OUT.write_text(
        f"""// Gerado por scripts/build-lei-das-rendas.py a partir do PGDL, do INE (0014641), do Portal da Habitação e da AR.
// Consulta: {CONSULTED}. Não editar à mão.

export type RealRentYear = {{ year: number; cpi: number; rentCpi: number; realRent: number }}
export type CristasArticle = {{
  host: string
  article: string
  heading: string
  status: 'igual' | 'alterado' | 'muito alterado' | 'revogado'
  similarity: number
  firstChangedBy: string | null
  lastChangedBy: string | null
  changes: number
  pgdlHas2012: boolean
}}
export type DiplomaVersions = {{ diploma: string; year: number; total: number; own: number; revocations: number }}
export type Mechanism = {{
  id: string
  name: string
  article: string
  before: string
  cristas: string
  after: string
  today: string
  status: 'em vigor' | 'revertido' | 'revertido em parte'
  pl103: string
  pl103Status: 'repõe 2012' | 'repõe em parte' | 'não mexe' | 'vai além'
}}
export type Diploma = {{ date: string; diploma: string; name: string; summary: string; source: string }}
export type Coefficient = {{ year: number; free: number | null; conditioned: number | null; nonHousing: number | null; diploma: string }}
export type Deadline = {{ date: string; diploma: string; label: string; deadline: string | null; kind: 'prazo' | 'suspenso' | 'nunca' }}
export type CristasRevocation = {{ host: string; article: string; heading: string; stillRevoked: boolean; lastChangedBy: string | null }}

/** IPC total e das rendas ({BASE_YEAR} = 100, como o INE) e renda real = rendas ÷ total, com {REAL_BASE_YEAR} = 100. INE 0014641. */
export const realRentBase = {REAL_BASE_YEAR}

export const realRent: readonly RealRentYear[] = {ts(real)}

/** Primeiro ano da série, o da base de 1976. Antes, o INE usa a base de 1948, de cobertura que não documenta: fica de fora. */
export const realRentFrom = {SERIES_FROM}

/** Anos em que o IPC das rendas sobe exatamente a mesma taxa (sinal de valores estimados pelo INE). `from` é o ano base. */
export const rentFlatRun = {ts(flat)} as const

/** Artigos a que a Lei 31/2012 deu texto (sem as revogações): texto oficial de 2012 contra o de hoje. */
export const cristasArticles: readonly CristasArticle[] = {ts(survival)}

/** Artigos inteiros revogados pela Lei 31/2012 (art. 13.º) e se uma lei posterior os repôs. */
export const cristasRevocations: readonly CristasRevocation[] = {ts(revocations)}

/** Números do método: artigos descarregados, limiares da comparação de textos e testes de robustez. */
export const cristasMethod = {ts(method)} as const

/** Quantas versões de artigos escreveu cada diploma no Código Civil (1022.º–1120.º), RAU, NRAU, Lei 56/2023 e DL 157/2006. */
export const diplomaVersions: readonly DiplomaVersions[] = {ts(churn)}

export const mechanisms: readonly Mechanism[] = {ts(MECHANISMS)}

export const diplomas: readonly Diploma[] = {ts([dict(zip(("date", "diploma", "name", "summary", "source"), row)) for row in DIPLOMAS])}

export const regimes = {ts([{"id": i, "label": l, "inForce": d} for i, l, d in REGIMES])} as const

export const newContractRules: ReadonlyArray<{{ rule: string; values: readonly string[] }}> = {ts([{"rule": r, "values": v} for r, v in NEW_CONTRACT_RULES])}

export const churnFrom = {CHURN_FROM}

export const coefficients: readonly Coefficient[] = {ts([dict(zip(("year", "free", "conditioned", "nonHousing", "diploma"), row)) for row in COEFFICIENTS])}

export const transitionDeadlines: readonly Deadline[] = {ts([dict(zip(("date", "diploma", "label", "deadline", "kind"), row)) for row in DEADLINES])}
""",
        encoding="utf-8",
    )
    print(f"{TS_OUT.relative_to(ROOT)}", file=sys.stderr)


if __name__ == "__main__":
    main()
