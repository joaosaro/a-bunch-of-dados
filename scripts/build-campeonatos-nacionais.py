"""Build the data for the article on the eras of Portuguese league football (campeonatos-nacionais).

Usage: python3 -I scripts/build-campeonatos-nacionais.py [--cache DIR]

Standard library only. With --cache, downloads are read from (and written to) DIR.

Scope: the 92 men's top-division championships recognised by the FPF and the Liga Portugal, 1934/35 to 2025/26. The
Campeonato de Portugal (1921/22-1937/38, a knock-out cup) is left out; it is only used in a sensitivity test.

Inputs:
- Champions, runners-up and points: RSSSF (Paulo Claro), list of champions. The list has no runners-up before 1938/39:
  those come from the RSSSF final tables of each season.
- Checks: the winners and final standings on zerozero.pt, and the honours on the Liga Portugal club pages (FC Porto,
  Benfica, Sporting). The build stops if a champion differs. The titles of Belenenses and Boavista were checked by hand in
  the season list of a Liga Portugal press kit (PDF, see the dossier).
- Matches 1934/35-1993/94: RSSSF (Jorge Miguel Teixeira), cross table of each season; copying allowed with credit. The
  build stops if a cross table does not add up to the final table (games, wins, draws, losses and goals of every club).
- Matches 1994/95-2025/26: football-data.co.uk, P1.csv of each season. Both sources are read for 1994/95-2004/05, and the
  build stops if the record of any of the big three against the other clubs differs.
- Arrivals of presidents and coaches: dates transcribed below, with the source of each one.

Rules:
- Era, step 1: the union of every window of 10 consecutive seasons with at least 7 titles of one club, trimmed to the club's
  first and last title in it. Step 2: the era widens to neighbouring titles of the same club if the owner's share of titles,
  rounded to the unit, does not fall. The longest such span wins, and it starts and ends with a title of the owner. Step 2
  was added (editor's decision) because of FC Porto, the only era it changes. The same two steps apply to every club and to
  every rule tested. The remaining seasons are periods without an owner.
- Mini-cycle: three or more titles in a row.
- Dominance (the width of the snake): titles of the most successful club in the 10 seasons around each one, the five before,
  the season itself and the four after. Near the ends of the list the window slides so that it always has 10 seasons.
- Arrival (hybrid rule): the first season counted is the first championship that starts with the person in office. For a
  president, count the whole term, up to the last season started in office; for a coach, the spell and 2 more seasons. A
  return joins the same spell if it starts before those 2 seasons are over or right after them. All the club's titles
  count, with any coach. The comparison is the 10 seasons before. The 2 is our choice: 0, 1 and 3 are also computed.

Outputs:
- apps/web/public/data/campeonatos-nacionais/*.csv
- apps/web/src/app/(public)/publicacoes/campeonatos-nacionais/championships-data.ts
"""

import csv
import html
import json
import re
import ssl
import sys
import time
import urllib.request
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SLUG = "campeonatos-nacionais"
CSV_DIR = ROOT / "apps" / "web" / "public" / "data" / SLUG
TS_OUT = ROOT / "apps" / "web" / "src" / "app" / "(public)" / "publicacoes" / SLUG / "championships-data.ts"

CONSULTED = "2026-12-16"
PAUSE = 1  # segundos entre pedidos
FIRST, LAST = 1934, 2025  # ano em que começa a época
YEARS = range(FIRST, LAST + 1)

RSSSF = "https://www.rsssf.org/tablesp/"
ZEROZERO = "https://www.zerozero.pt/competicao/liga-portuguesa/3/"
LIGA = "https://www.ligaportugal.pt/equipa/"
FOOTBALL_DATA = "https://www.football-data.co.uk/mmz4281/{code}/P1.csv"
FOOTBALL_DATA_FIRST = 1994  # a partir daqui, os jogos vêm do football-data.co.uk
CROSS_YEARS = range(FIRST, 2005)  # épocas com tabela cruzada na RSSSF; as que se repetem servem para comparar as fontes

CLUBS = {  # início do nome na RSSSF -> nome no artigo
    "FC Porto": "FC Porto",
    "SL Benfica": "Benfica",
    "Sporting CP": "Sporting",
    "CF \"Os Belenenses\"": "Belenenses",
    "CF Belenenses": "Belenenses",
    "Boavista FC": "Boavista",
    "Académica": "Académica",
    "Vitória FC Setúbal": "Vitória de Setúbal",
    "SC Braga": "SC Braga",
}
ZEROZERO_CHAMPIONS = {"FC Porto": "FC Porto", "Benfica": "Benfica", "Sporting": "Sporting", "Belenenses": "Belenenses", "Boavista FC": "Boavista"}
ZEROZERO_CODES = {
    "FCP": "FC Porto", "SLB": "Benfica", "SCP": "Sporting", "CFB": "Belenenses", "BFC": "Boavista", "AAC": "Académica",
    "VFC": "Vitória de Setúbal", "SCB": "SC Braga",
}
LIGA_PAGES = {"FC Porto": "157/fc-porto", "Benfica": "278/sl-benfica", "Sporting": "303/sporting-cp"}
BIG_THREE = ("Benfica", "FC Porto", "Sporting")
MATCH_CLUBS = {"Benfica": "Benfica", "Porto": "FC Porto", "Sp Lisbon": "Sporting"}
CROSS_CLUBS = {"SL Benfica": "Benfica", "FC Porto": "FC Porto", "Sporting CP": "Sporting", "CF Belenenses": "Belenenses"}
# Em 1990/91, a RSSSF troca jogos entre estes dois clubes: a soma dos dois bate certo com a classificação, cada um não.
# Nenhum é um dos três grandes, por isso a conta não muda.
CROSS_SWAPS = {1990: {"Gil Vicente FC", "FC Famalicão"}}

ERA_WINDOW, ERA_TITLES = 10, 7
# Limiares e janelas do teste de robustez.
ROBUSTNESS = [(10, 6), (10, 7), (10, 8), (8, 5), (8, 6), (12, 8), (12, 9), (10, 5), (10, 9)]
STREAK_MIN = 3
STREAK_NAMES = {3: "tri", 4: "tetra", 5: "penta"}
SPAN = 10  # épocas antes de uma chegada e à volta de cada época (grossura)
COACH_EXTRA = 2  # épocas que contam depois de um treinador sair
COACH_EXTRA_TESTS = (0, 1, 2, 3)

# Datas: chegada e saída (`exit` None: ainda em funções). `spells`: primeira e última época começadas no cargo, por passagem
# (`None` no fim: em funções). `change`: mudança concreta no clube, documentada; vazio se não há. `verdict`: passa / exceção
# (sem mudança documentada, incluído por decisão do editor) / em aberto (a conta ainda não acabou) / comparação (outros
# treinadores, sem mudança documentada; `change` diz o que aconteceu).
ARRIVALS = [
    {"id": "ribeiro-ferreira", "person": "António Ribeiro Ferreira", "role": "presidente", "club": "Sporting",
     "arrival": "1946-01-19", "exit": "1953-02", "spells": [(1946, 1952)], "change": "Novos estatutos, obras no Stadium de Lisboa, nova sede, mais filiais, fundos para um estádio novo e Cândido de Oliveira a coordenar o futebol.",
     "verdict": "passa",
     "source": "A Bola (7-2 do Benfica pôs Cândido no Sporting); Observador (43 presidentes do Sporting); RTP, 2025"},
    {"id": "otto-gloria", "person": "Otto Glória", "role": "treinador", "club": "Benfica",
     "arrival": "1954-06-24", "exit": "1959", "spells": [(1954, 1958), (1968, 1969)], "change": "Com o presidente Bogalho: futebol profissional, Lar do Jogador, estágios e regras para os jogadores.",
     "verdict": "passa",
     "source": "Record (De Otto Glória a Jorge Jesus); DN, 2019; SL Benfica (Joaquim Ferreira Bogalho)"},
    {"id": "bogalho", "person": "Joaquim Ferreira Bogalho", "role": "presidente", "club": "Benfica",
     "arrival": "1952-03-15", "exit": "1957-03-30", "spells": [(1952, 1956)],
     "change": "Estádio da Luz (1954), futebol profissional e Lar do Jogador, com Otto Glória.", "verdict": "passa",
     "source": "SL Benfica (Joaquim Ferreira Bogalho)"},
    {"id": "guttmann", "person": "Béla Guttmann", "role": "treinador", "club": "Benfica",
     "arrival": "1959", "exit": "1962", "spells": [(1959, 1961), (1965, 1965)], "change": "Dispensou 20 jogadores para dar lugar a jovens do clube; o sistema 4-2-4 manteve-se depois de sair.",
     "verdict": "passa",
     "source": "SL Benfica (Maurício Vieira de Brito); FIFA; UEFA"},
    {"id": "pedroto", "person": "José Maria Pedroto", "role": "treinador", "club": "FC Porto",
     "arrival": "1976", "exit": "1983-12-04", "spells": [(1976, 1979), (1982, 1983)], "change": "Com Pinto da Costa a chefiar o futebol: equipa técnica com especialistas em preparação física e medicina desportiva.",
     "verdict": "passa",
     "source": "Público, 2010; Record (Futebol Clube Pedroto; eleição de Pinto da Costa); A Bola"},
    {"id": "pinto-da-costa", "person": "Jorge Nuno Pinto da Costa", "role": "presidente", "club": "FC Porto",
     "arrival": "1982-04-17", "exit": "2024-05-07", "spells": [(1982, 2023)], "change": "Regresso de Pedroto, rebaixamento do Estádio das Antas (1986), centro de treinos do Olival (2002) e Estádio do Dragão (2003).",
     "verdict": "passa",
     "source": "Record (eleição de Pinto da Costa); Notícias ao Minuto/Lusa, 2025; Observador, 2020"},
    {"id": "vieira", "person": "Luís Filipe Vieira", "role": "presidente", "club": "Benfica",
     "arrival": "2003-10-31", "exit": "2021-07-15", "spells": [(2004, 2020)], "change": "Centro de estágio do Seixal (2006) e aposta na formação; recuperação financeira do clube.",
     "verdict": "passa",
     "source": "SL Benfica (Luís Filipe Vieira); DN, 2018"},
    {"id": "jesus", "person": "Jorge Jesus", "role": "treinador", "club": "Benfica",
     "arrival": "2009-06-15", "exit": "2015-06", "spells": [(2009, 2014), (2020, 2021)], "change": "",
     "verdict": "exceção",
     "source": "Maisfutebol (cronologia); SL Benfica, 2020; DN, 2018"},
    {"id": "amorim", "person": "Ruben Amorim", "role": "treinador", "club": "Sporting",
     "arrival": "2020-03-05", "exit": "2024-11-10", "spells": [(2020, 2024)], "change": "Lançou jovens da Academia: dez jogadores lá formados foram campeões em 2020/21 e, juntos, somaram 10 768 minutos até à 32.ª jornada.",
     "verdict": "em aberto",
     "source": "DN, 5 mar. 2020, 13 mai. 2021 e 10 nov. 2024; A Bola, 12 nov. 2024"},
    {"id": "varandas", "person": "Frederico Varandas", "role": "presidente", "club": "Sporting",
     "arrival": "2018-09-08", "exit": None, "spells": [(2019, None)], "change": "Renovação da Academia e criação da Unidade de Performance para todos os escalões de formação, segundo o próprio.",
     "verdict": "em aberto",
     "source": "ECO, 2018; Notícias ao Minuto, 2022; Observador, 2026"},
    {"id": "vieira-de-brito", "person": "Maurício Vieira de Brito", "role": "presidente", "club": "Benfica",
     "arrival": "1957-03-30", "exit": "1962-03-31", "spells": [(1957, 1961)], "change": "Iluminação do estádio (1958), primeira fase do Terceiro Anel (1960) e contratação de Guttmann (1959).",
     "verdict": "passa",
     "source": "SL Benfica (Maurício Vieira de Brito)"},
    {"id": "flores", "person": "Quique Flores", "role": "treinador", "club": "Benfica",
     "arrival": "2008", "exit": "2009", "spells": [(2008, 2008)], "change": "Uma época, 3.º lugar. O título contado é de Jorge Jesus, na época seguinte.",
     "verdict": "comparação",
     "source": "A Bola (Quique Flores)"},
    {"id": "stessl", "person": "Hermann Stessl", "role": "treinador", "club": "FC Porto",
     "arrival": "1980", "exit": "1982", "spells": [(1980, 1981)], "change": "Duas épocas sem campeonato.",
     "verdict": "comparação",
     "source": "Observador, 2020; A Bola (treinadores de Pinto da Costa)"},
    {"id": "jesus-sporting", "person": "Jorge Jesus", "role": "treinador", "club": "Sporting",
     "arrival": "2015", "exit": "2018", "spells": [(2015, 2017)], "change": "Três épocas sem campeonato.",
     "verdict": "comparação",
     "source": "Maisfutebol; Record (De Otto Glória a Jorge Jesus)"},
    {"id": "gloria-porto", "person": "Otto Glória", "role": "treinador", "club": "FC Porto",
     "arrival": "1963", "exit": "1965", "spells": [(1964, 1964)], "change": "2.º lugar em 1964/65. Chegou com a época anterior em curso.",
     "verdict": "comparação",
     "source": "Record (Treinadores em Portugal; De Otto Glória a Jorge Jesus)"},
]

# Ficam fora das comparações, porque pegaram na equipa com o campeonato a decorrer e não começaram outro: Camacho (Benfica,
# 20 ago. 2007 a mar. 2008; a liga começou a 17 de agosto) e Guttmann (FC Porto, 1958/59).

# Quem treinava em cada título contado. Em 2018/19 e 2024/25 houve mudanças a meio da época.
TITLE_COACHES = {
    1946: ["Robert Kelly"], 1947: ["Cândido de Oliveira"], 1948: ["Cândido de Oliveira"],
    1950: ["Randolph Galloway"], 1951: ["Randolph Galloway"], 1952: ["Randolph Galloway"],
    1954: ["Otto Glória"], 1956: ["Otto Glória"], 1959: ["Béla Guttmann"], 1960: ["Béla Guttmann"],
    1962: ["Fernando Riera"], 1963: ["Lajos Czeizler"],
    1977: ["José Maria Pedroto"], 1978: ["José Maria Pedroto"], 1984: ["Artur Jorge"], 1985: ["Artur Jorge"],
    2004: ["Giovanni Trapattoni"], 2009: ["Jorge Jesus"], 2013: ["Jorge Jesus"], 2014: ["Jorge Jesus"],
    2015: ["Rui Vitória"], 2016: ["Rui Vitória"], 2018: ["Rui Vitória", "Bruno Lage"],
    2020: ["Ruben Amorim"], 2023: ["Ruben Amorim"], 2024: ["Ruben Amorim", "João Pereira", "Rui Borges"],
}
TITLE_COACHES_SOURCE = "A Bola, 2024, 2025 e 2026; Record, 2019; DN, 2022; Sábado, 2019; Lusa, 2025"

# A RSSSF ainda desconta ao FC Porto os 6 pontos do Apito Final, devolvidos a 5 de julho de 2017 pelo Conselho de Justiça da
# FPF (Lusa, «Marcos históricos de Pinto da Costa»). Sem desconto: 75 pontos contra 55 do Sporting.
GAP_CORRECTIONS = {2007: (14, 20, "A RSSSF dá 14 pontos, com os 6 descontados ao FC Porto e devolvidos em 2017"),
                   1986: (2, 3, "A lista de campeões da RSSSF dá 2 pontos; a classificação final da RSSSF e os resultados dos jogos dão 3 (49 contra 46)")}

SOURCE_CHAMPIONS = f"RSSSF, {RSSSF}portchamp.html; campeões iguais no zerozero ({ZEROZERO}vencedores). Consulta: {CONSULTED}"


def fetch(name, url, cache):
    path = Path(cache) / name if cache else None
    if path and path.exists():
        return path.read_bytes()
    time.sleep(PAUSE)
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (a-bunch-of-dados)"})
    with urllib.request.urlopen(request, timeout=120, context=ssl.create_default_context()) as response:
        body = response.read()
    if path:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(body)
    return body


def text_of(body, encoding):
    """HTML para texto: uma linha por linha de tabela ou parágrafo, células separadas por tabulações."""
    page = body.decode(encoding, "replace")
    page = re.sub(r"(?s)<(script|style|noscript)\b.*?</\1>", "", page)
    page = re.sub(r"(?i)</(tr|p|div|li|h\d|table)>|<br[^>]*>", "\n", page)
    page = re.sub(r"(?i)</t[dh]>", "\t", page)
    page = html.unescape(re.sub(r"<[^>]+>", "", page)).replace("\xa0", " ")
    return "\n".join(line.strip() for line in page.split("\n") if line.strip())


def label(year):
    return f"{year}/{(year + 1) % 100:02d}"


def start_year(season):
    return int(season[:4])


def club_name(raw):
    for prefix, name in CLUBS.items():
        if raw.startswith(prefix):
            return name
    raise ValueError(f"Clube desconhecido: {raw!r}")


def read_champions(cache):
    """Campeão, segundo e diferença de pontos por época."""
    page = text_of(fetch("rsssf-portchamp.html", RSSSF + "portchamp.html", cache), "cp1252")
    unofficial = page[page.index("Campeonato da Ia Liga 1934-1938 (unofficial)"):page.index("Campeonato da Ia Divisão 1938-\ncomplete")]
    rows = {}
    for season, club in re.findall(r"^(\d{4}/\d\d)\s+(.+?)\s*$", unofficial, re.M):
        rows[start_year(season)] = {"champion": club_name(club)}
    pattern = r"^(\d{4}/\d\d)\s+(.+?)\s+\(runners-up: (.+?)\s+(?:\*\s+)?(?:(\d+) points?\s+behind|equal on points)\)"
    league = page[page.index("Campeonato da Ia Divisão 1938-\ncomplete"):]
    for season, club, second, gap in re.findall(pattern, league, re.M):
        rows[start_year(season)] = {"champion": club_name(club), "runnerUp": club_name(second), "gap": int(gap or 0)}
    for year in range(FIRST, 1938):
        table = text_of(fetch(f"rsssf-{year}{(year + 1) % 100:02d}.html", f"{RSSSF}porthist{year}{(year + 1) % 100:02d}.html", cache), "cp1252")
        table = re.sub(r"[ \t]+", " ", table[table.index("Final Table"):])
        # Posição, clube, jogos, V, E, D, golos marcados- sofridos, pontos
        found = re.findall(r"^([12]) (.+?) \d+ \d+ \d+ \d+ \d+- ?\d+ (\d+)", table, re.M)[:2]
        (_, first, first_points), (_, second, second_points) = found
        if club_name(first) != rows[year]["champion"]:
            raise ValueError(f"{year}: {first} na classificação, {rows[year]['champion']} na lista")
        rows[year].update(runnerUp=club_name(second), gap=int(first_points) - int(second_points))
    for year, (published, corrected, _) in GAP_CORRECTIONS.items():
        if rows[year]["gap"] != published:
            raise ValueError(f"{label(year)}: a RSSSF já não dá {published} pontos de diferença")
        rows[year]["gap"] = corrected
    if sorted(rows) != list(YEARS):
        raise ValueError(f"Épocas em falta: {sorted(set(YEARS) - set(rows))}")
    return rows


def check_champions(rows, cache):
    """Compara com o zerozero e com a Liga Portugal. Devolve as divergências no segundo lugar."""
    winners = text_of(fetch("zz-vencedores.html", ZEROZERO + "vencedores", cache), "utf-8")
    zerozero = {start_year(s): ZEROZERO_CHAMPIONS[c] for s, c in re.findall(r"^(\d{4}/\d\d)\t+(.+?) #\d+\t", winners, re.M)}
    if zerozero != {year: row["champion"] for year, row in rows.items()}:
        raise ValueError("Os campeões do zerozero são diferentes")
    confirmed = 0
    for club, page in LIGA_PAGES.items():
        text = text_of(fetch(f"lp-{page.split('/')[1]}.html", LIGA + page, cache), "utf-8")
        honours = re.search(r"(\d+)\s+Campeonatos? da Liga Portugal 1\n([^\n]+)", text)
        listed = sorted(start_year(s) for s in re.findall(r"\d{4}/\d{2,4}", honours.group(2)))
        ours = sorted(year for year, row in rows.items() if row["champion"] == club)
        if listed != ours or int(honours.group(1)) != len(ours):
            raise ValueError(f"Liga Portugal, {club}: {set(listed) ^ set(ours)}")
        confirmed += len(listed)
    standings = text_of(fetch("zz-epoca-a-epoca.html", ZEROZERO + "epoca-a-epoca", cache), "utf-8")
    differences = []
    for season, first, second in re.findall(r"^(\d{4}/\d\d)\t([A-Z]+)\t([A-Z]+)\t", standings, re.M):
        year = start_year(season)
        if year in rows and ZEROZERO_CODES.get(second, second) != rows[year]["runnerUp"]:
            differences.append((season, rows[year]["runnerUp"], ZEROZERO_CODES.get(second, second)))
    print(f"== Campeões: 92 iguais na RSSSF e no zerozero; {confirmed} confirmados na Liga Portugal")
    print("== Segundos lugares diferentes (época, RSSSF, zerozero):", differences)
    return differences


def rounded_share(titles, seasons):
    """Percentagem arredondada às unidades (meio para cima), só com inteiros."""
    return (200 * titles + seasons) // (2 * seasons)


def widen_era(champions, era):
    """Passo 2: a extensão mais comprida, entre títulos do clube, em que a percentagem arredondada não baixa."""
    won = [y for y in sorted(champions) if champions[y] == era["club"]]
    share = rounded_share(era["titles"], era["seasons"])
    best = (era["from"], era["to"])
    for first in (y for y in won if y <= era["from"]):
        for last in (y for y in won if y >= era["to"]):
            titles, seasons = sum(first <= y <= last for y in won), last - first + 1
            if rounded_share(titles, seasons) >= share and seasons > best[1] - best[0] + 1:
                best = (first, last)
    return {"club": era["club"], "from": best[0], "to": best[1], "seasons": best[1] - best[0] + 1,
            "titles": sum(best[0] <= y <= best[1] for y in won), "core": {k: era[k] for k in ("from", "to", "seasons", "titles")}}


def find_eras(champions, window, titles):
    """União das janelas de `window` épocas com pelo menos `titles` títulos do mesmo clube, aparada aos títulos e alargada.

    `core`: a era do passo 1, antes de se alargar.
    """
    years = sorted(champions)
    eras = []
    for club in sorted(set(champions.values())):
        spans = []
        for start in years[: len(years) - window + 1]:
            end = start + window - 1
            if sum(champions[y] == club for y in range(start, end + 1)) >= titles:
                if spans and start <= spans[-1][1] + 1:
                    spans[-1][1] = end
                else:
                    spans.append([start, end])
        for start, end in spans:
            won = [y for y in range(start, end + 1) if champions[y] == club]
            eras.append({"club": club, "from": won[0], "to": won[-1], "seasons": won[-1] - won[0] + 1, "titles": len(won)})
    eras = sorted((widen_era(champions, era) for era in eras), key=lambda e: e["from"])
    if any(a == b for a, b, _, _ in overlaps(eras)):
        raise ValueError(f"{titles} em {window}: duas eras do mesmo clube tocam-se depois de alargadas")
    return eras


def overlaps(eras):
    return [(a["club"], b["club"], max(a["from"], b["from"]), min(a["to"], b["to"]))
            for i, a in enumerate(eras) for b in eras[i + 1:] if max(a["from"], b["from"]) <= min(a["to"], b["to"])]


def find_periods(champions, eras):
    """Parte as 92 épocas em eras e períodos sem dono."""
    if overlaps(eras):
        raise ValueError("Eras sobrepostas: os períodos não formam uma partição")
    periods, cursor = [], FIRST
    for era in [*eras, {"from": LAST + 1, "to": None}]:
        if cursor < era["from"]:
            periods.append({"owner": None, "from": cursor, "to": era["from"] - 1, "core": None})
        if era["to"]:
            periods.append({"owner": era["club"], "from": era["from"], "to": era["to"], "core": era["core"]})
            cursor = era["to"] + 1
    for number, period in enumerate(periods, 1):
        won = Counter(champions[y] for y in range(period["from"], period["to"] + 1))
        period.update(id=number, seasons=period["to"] - period["from"] + 1, titles=dict(won.most_common()))
    return periods


def find_streaks(champions):
    streaks, start = [], FIRST
    for year in range(FIRST + 1, LAST + 2):
        if year > LAST or champions[year] != champions[start]:
            if year - start >= STREAK_MIN:
                streaks.append({"club": champions[start], "from": start, "to": year - 1, "titles": year - start, "name": STREAK_NAMES[year - start]})
            start = year
    return streaks


def titles_between(champions, club, start, end):
    """Títulos de `start` a `end` e número de épocas dessa janela que existem nos dados."""
    years = [y for y in range(start, end + 1) if FIRST <= y <= LAST]
    return sum(champions[y] == club for y in years), len(years)


def dominance(champions, year):
    """Títulos do clube mais ganhador nas SPAN épocas à volta de uma época, e que clube (ou clubes, se empatados)."""
    first = max(FIRST, min(LAST - SPAN + 1, year - SPAN // 2))
    window = Counter(champions[y] for y in range(first, first + SPAN))
    most = max(window.values())
    return {"titles": most, "clubs": [c for c in CLUBS.values() if window[c] == most], "from": label(first), "to": label(first + SPAN - 1)}


def counted_seasons(role, spells, extra=COACH_EXTRA):
    """Primeira e última época da conta: o mandato de um presidente; a passagem de um treinador e mais `extra` épocas.

    Um regresso junta-se à passagem se começar antes de acabarem as COACH_EXTRA épocas, ou logo a seguir a elas.
    A última época pode ainda não ter acontecido; None: presidente em funções.
    """
    (first, last), *others = spells
    if role == "presidente":
        return first, last
    for start, end in others:
        if start <= last + COACH_EXTRA + 1:
            last = end
    return first, last + extra


def title_coaches(titles):
    """Os títulos juntos por quem treinava, por ordem; None se faltar algum (os mandatos longos)."""
    groups = []
    for year in titles:
        if year not in TITLE_COACHES:
            return None
        coaches = TITLE_COACHES[year]
        group = next((g for g in groups if g["coaches"] == coaches), None)
        if group:
            group["seasons"].append(label(year))
        else:
            groups.append({"coaches": coaches, "seasons": [label(year)]})
    return groups


def count_arrival(champions, item, extra=COACH_EXTRA):
    first, last = counted_seasons(item["role"], item["spells"], extra)
    open_count = last is None or last > LAST
    until = LAST if open_count else last
    titles = [y for y in range(first, until + 1) if champions[y] == item["club"]]
    return {"first": first, "last": last, "until": until, "open": open_count, "titles": titles, "seasons": until - first + 1}


def measure_arrivals(champions):
    out = []
    for item in ARRIVALS:
        count = count_arrival(champions, item)
        before, before_seasons = titles_between(champions, item["club"], count["first"] - SPAN, count["first"] - 1)
        if before_seasons != SPAN:
            raise ValueError(f"{item['person']}: só há {before_seasons} épocas antes da chegada")
        out.append({
            **{k: item[k] for k in ("id", "person", "role", "club", "arrival", "exit")},
            "firstSeason": label(count["first"]), "until": label(count["until"]), "planned": label(count["last"]) if count["last"] else None,
            "open": count["open"], "titles": len(count["titles"]), "seasons": count["seasons"], "before": before, "beforeSeasons": before_seasons,
            "titleSeasons": [label(y) for y in count["titles"]], "wonWith": title_coaches(count["titles"]),
            "documentedChange": item["change"] or None, "verdict": item["verdict"], "source": item["source"],
        })
    return sorted(out, key=lambda a: a["firstSeason"])


def extra_tests(champions):
    """A conta dos treinadores com 0, 1, 2 e 3 épocas depois da saída."""
    out = []
    for item in sorted((i for i in ARRIVALS if i["role"] == "treinador"), key=lambda i: i["spells"][0][0]):
        first = item["spells"][0][0]
        row = {"id": item["id"], "before": titles_between(champions, item["club"], first - SPAN, first - 1)[0], "counts": []}
        for extra in COACH_EXTRA_TESTS:
            count = count_arrival(champions, item, extra)
            row["counts"].append({"extra": extra, "titles": len(count["titles"]), "seasons": count["seasons"], "open": count["open"]})
        out.append(row)
    return out


def rsssf_name(year):
    return f"{year}{(year + 1) % 100:02d}"


def read_cross_table(year, cache):
    """Os jogos de uma época na RSSSF, como (casa, fora, resultado H/D/A), e os clubes pela ordem da classificação."""
    body = fetch(f"rsssf-{rsssf_name(year)}.html", f"{RSSSF}porthist{rsssf_name(year)}.html", cache)
    page = html.unescape(re.sub(r"<[^>]*>", "", body.decode("cp1252"))).replace("\r", "")
    final, cross = page[page.index("Final Table"):].split("Cross Table", 1)
    # Posição, clube, jogos, V, E, D, golos marcados- sofridos
    table = {" ".join(m[1].split()): tuple(map(int, m.groups()[1:])) for m in
             re.finditer(r"^ *\d+ +(.+?) +(\d+) +(\d+) +(\d+) +(\d+) +(\d+) *- *(\d+) ", final, re.M)}
    clubs = list(table)
    lines = re.findall(r"^ *\d+ +(.+?) +((?:(?:X|\d+- ?\d+) *)+)$", cross.split("Accumulated")[0], re.M)
    cells = [re.findall(r"X|\d+- ?\d+", line) for _, line in lines]
    if [" ".join(name.split()) for name, _ in lines] != clubs or any(len(row) != len(clubs) or row[i] != "X" for i, row in enumerate(cells)):
        raise ValueError(f"{label(year)}: a tabela cruzada da RSSSF está incompleta")
    matches, record = [], {club: [0] * 6 for club in clubs}
    for i, home in enumerate(clubs):
        for j, away in enumerate(clubs):
            if i == j:
                continue
            scored, conceded = map(int, cells[i][j].split("-"))
            for club, own, other in ((home, scored, conceded), (away, conceded, scored)):
                for k, value in enumerate((1, own > other, own == other, own < other, own, other)):
                    record[club][k] += value
            matches.append((CROSS_CLUBS.get(home, home), CROSS_CLUBS.get(away, away), "H" if scored > conceded else "A" if scored < conceded else "D"))
    different = {club for club in clubs if tuple(record[club]) != table[club]}
    if different != CROSS_SWAPS.get(year, set()) or different & set(CROSS_CLUBS):
        raise ValueError(f"{label(year)}: a tabela cruzada não bate certo com a classificação: {different}")
    return matches, [CROSS_CLUBS.get(club, club) for club in clubs]


def read_football_data(year, cache):
    """Os jogos de uma época no football-data.co.uk, como (casa, fora, resultado H/D/A)."""
    code = f"{year % 100:02d}{(year + 1) % 100:02d}"
    body = fetch(f"football-data-{code}.csv", FOOTBALL_DATA.format(code=code), cache)
    try:
        page = body.decode("utf-8-sig")
    except UnicodeDecodeError:
        page = body.decode("cp1252")
    return [(*(MATCH_CLUBS.get(m[k].strip(), m[k].strip()) for k in ("HomeTeam", "AwayTeam")), m["FTR"].strip())
            for m in csv.DictReader(page.splitlines()) if m.get("Div") == "P1" and m.get("FTR")]


def big_three_record(matches, leave_out=()):
    """Vitórias, empates e derrotas de cada um dos três grandes contra os outros clubes."""
    record = {club: Counter() for club in BIG_THREE}
    for home, away, outcome in matches:
        if (home in BIG_THREE) == (away in BIG_THREE) or home in leave_out or away in leave_out:
            continue
        big, won = (home, "H") if home in BIG_THREE else (away, "A")
        record[big]["won" if outcome == won else "drawn" if outcome == "D" else "lost"] += 1
    return record


def measure_gap(rows, cache):
    """Jogos dos três grandes contra os outros clubes, por época. Devolve também os jogos e as classificações da RSSSF."""
    cross = {year: read_cross_table(year, cache) for year in CROSS_YEARS}
    out, games_of, notes = [], {}, []
    for year in YEARS:
        matches = cross[year][0] if year < FOOTBALL_DATA_FIRST else read_football_data(year, cache)
        games_of[year] = matches
        clubs = {home for home, _, _ in matches}
        if len(matches) != len(clubs) * (len(clubs) - 1):
            raise ValueError(f"{label(year)}: {len(matches)} jogos para {len(clubs)} clubes")
        by_club = big_three_record(matches)
        if year >= FOOTBALL_DATA_FIRST and year in cross and by_club != big_three_record(cross[year][0]):
            raise ValueError(f"{label(year)}: a RSSSF e o football-data.co.uk dão resultados diferentes")
        result = sum(by_club.values(), Counter())
        games = sum(result.values())
        if games != 6 * (len(clubs) - 3):
            raise ValueError(f"{label(year)}: {games} jogos dos três grandes contra {len(clubs) - 3} clubes")
        # Verificação: o primeiro classificado calculado é o campeão, com a mesma diferença de pontos
        points = Counter()
        for home, away, outcome in matches:
            if outcome == "D":
                points.update((home, away))
            else:
                points[home if outcome == "H" else away] += 2 if year < 1995 else 3
        champion = rows[year]["champion"]
        own = points.pop(champion)
        (second, second_points), = points.most_common(1)
        if own - second_points != rows[year]["gap"]:
            notes.append((label(year), champion, own - second_points, second, rows[year]["gap"]))
        out.append({"season": label(year), "year": year, "clubs": len(clubs), "games": games, **{k: result[k] for k in ("won", "drawn", "lost")},
                    "wonShare": round(result["won"] / games, 4),
                    "byClub": {club: round(by_club[club]["won"] / sum(by_club[club].values()), 4) for club in BIG_THREE}})
    print(f"== Tabelas cruzadas da RSSSF: {len(cross)} iguais às classificações; {len([y for y in cross if y >= FOOTBALL_DATA_FIRST])} épocas iguais no football-data.co.uk")
    print("== Diferença de pontos do campeão recalculada com os jogos, casos diferentes:", notes)
    return out, games_of, {year: table for year, (_, table) in cross.items()}


def gap_source(first, last=None):
    names = [name for name, used in (
        ("RSSSF (Jorge Miguel Teixeira), porthist193435.html e seguintes", first < FOOTBALL_DATA_FIRST),
        ("football-data.co.uk, P1.csv", (last or first) >= FOOTBALL_DATA_FIRST)) if used]
    return f"{'; '.join(names)}. Consulta: {CONSULTED}"


def won_share(seasons):
    return round(sum(g["won"] for g in seasons) / sum(g["games"] for g in seasons), 4)


def gap_periods(gap, periods):
    """A mesma conta nos períodos da cobra: total de vitórias a dividir pelo total de jogos."""
    out = []
    for period in periods:
        chosen = [g for g in gap if period["from"] <= g["year"] <= period["to"]]
        out.append({"period": period["id"], "owner": period["owner"], "from": chosen[0]["season"], "to": chosen[-1]["season"], "seasons": len(chosen),
                    "fewestClubs": min(g["clubs"] for g in chosen), "mostClubs": max(g["clubs"] for g in chosen),
                    "won": sum(g["won"] for g in chosen), "drawn": sum(g["drawn"] for g in chosen), "lost": sum(g["lost"] for g in chosen),
                    "games": sum(g["games"] for g in chosen), "wonShare": won_share(chosen)})
    return out


def belenenses_check(period, games_of, tables):
    """No primeiro período, o Belenenses conta como «outro»: quantas vezes ficou nos três primeiros e a conta sem ele."""
    years = range(period["from"], period["to"] + 1)
    record = [sum(big_three_record(games_of[y], ("Belenenses",)).values(), Counter()) for y in years]
    won, games = sum(r["won"] for r in record), sum(sum(r.values()) for r in record)
    return {"topThree": sum("Belenenses" in tables[y][:3] for y in years), "seasons": len(years), "won": won, "games": games, "wonShare": round(won / games, 4)}


def write(name, header, rows):
    with open(CSV_DIR / name, "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(header)
        writer.writerows(rows)


def ts(value):
    return json.dumps(value, ensure_ascii=False)


def main():
    cache = sys.argv[sys.argv.index("--cache") + 1] if "--cache" in sys.argv else None
    rows = read_champions(cache)
    differences = {season: other for season, _, other in check_champions(rows, cache)}
    champions = {year: rows[year]["champion"] for year in YEARS}

    eras = find_eras(champions, ERA_WINDOW, ERA_TITLES)
    periods = find_periods(champions, eras)
    streaks = find_streaks(champions)
    arrivals = measure_arrivals(champions)
    extras = extra_tests(champions)
    gap, games_of, tables = measure_gap(rows, cache)
    gap_totals = gap_periods(gap, periods)
    early_belenenses = belenenses_check(periods[0], games_of, tables)

    totals = Counter(champions.values())
    running = Counter()
    season_rows = []
    for year in YEARS:
        club = champions[year]
        running[club] += 1
        period = next(p for p in periods if p["from"] <= year <= p["to"])
        streak = next((s for s in streaks if s["from"] <= year <= s["to"]), None)
        season_rows.append({
            "season": label(year), "year": year, "champion": club, "titleNumber": running[club], "runnerUp": rows[year]["runnerUp"],
            "gap": rows[year]["gap"], "pointsPerWin": 2 if year < 1995 else 3, "period": period["id"], "streak": streak["name"] if streak else None,
            "around": dominance(champions, year),
        })

    CSV_DIR.mkdir(parents=True, exist_ok=True)
    TS_OUT.parent.mkdir(parents=True, exist_ok=True)

    write("campeoes-por-epoca.csv",
          ["epoca", "campeao", "titulo_numero", "segundo", "diferenca_pontos", "pontos_por_vitoria", "periodo", "dono_do_periodo", "mini_ciclo", "titulos_do_mais_ganhador_em_10_epocas", "mais_ganhador_em_10_epocas", "nota", "fonte"],
          [[r["season"], r["champion"], r["titleNumber"], r["runnerUp"], r["gap"], r["pointsPerWin"], r["period"],
            periods[r["period"] - 1]["owner"] or "sem dono", r["streak"] or "", r["around"]["titles"], " e ".join(r["around"]["clubs"]),
            f"Segundo no zerozero: {differences[r['season']]}, com os mesmos pontos" if r["season"] in differences
            else GAP_CORRECTIONS[r["year"]][2] if r["year"] in GAP_CORRECTIONS else "", SOURCE_CHAMPIONS] for r in season_rows])
    write("periodos.csv", ["periodo", "dono", "de", "ate", "epocas", "titulos_do_dono", "titulos_por_clube", "so_com_o_passo_1", "regra", "fonte"],
          [[p["id"], p["owner"] or "sem dono", label(p["from"]), label(p["to"]), p["seasons"], p["titles"][p["owner"]] if p["owner"] else "",
            "; ".join(f"{c} {n}" for c, n in p["titles"].items()), f"{label(p['core']['from'])} a {label(p['core']['to'])}: {p['core']['titles']} em {p['core']['seasons']}" if p["core"] else "",
            f"1) {ERA_TITLES}+ títulos em {ERA_WINDOW} épocas seguidas; 2) alarga-se a títulos vizinhos do dono se a percentagem, arredondada, não baixar", SOURCE_CHAMPIONS] for p in periods])
    write("mini-ciclos.csv", ["clube", "de", "ate", "titulos_seguidos", "nome", "fonte"],
          [[s["club"], label(s["from"]), label(s["to"]), s["titles"], s["name"], SOURCE_CHAMPIONS] for s in streaks])
    robustness = []
    for window, titles in ROBUSTNESS:
        found = find_eras(champions, window, titles)
        shared = overlaps(found)
        for era in found:
            robustness.append({"window": window, "minTitles": titles, "club": era["club"], "from": label(era["from"]), "to": label(era["to"]),
                               "seasons": era["seasons"], "titles": era["titles"], "widened": era["seasons"] > era["core"]["seasons"],
                               "overlap": "; ".join(f"{b if a == era['club'] else a} {label(s)}-{label(e)}" for a, b, s, e in shared if era["club"] in (a, b) and era["from"] <= s <= era["to"])})
    write("robustez-das-eras.csv", ["janela_epocas", "titulos_minimos", "clube", "de", "ate", "epocas", "titulos", "alargada_no_passo_2", "sobreposicao", "fonte"],
          [[r["window"], r["minTitles"], r["club"], r["from"], r["to"], r["seasons"], r["titles"], "sim" if r["widened"] else "não", r["overlap"], SOURCE_CHAMPIONS] for r in robustness])
    write("chegadas.csv",
          ["pessoa", "cargo", "clube", "chegada", "saida", "primeira_epoca", "ultima_epoca_contada", "conta_ate", "em_aberto", "titulos_do_clube", "epocas",
           "titulos_10_epocas_antes", "epocas_com_titulo", "com_quem", "mudanca_ou_nota", "veredito", "fonte"],
          [[a["person"], a["role"], a["club"], a["arrival"], a["exit"] or "", a["firstSeason"], a["until"], a["planned"] or "fim do mandato", "sim" if a["open"] else "não",
            a["titles"], a["seasons"], a["before"], "; ".join(a["titleSeasons"]),
            "; ".join(f"{len(g['seasons'])} com {' e '.join(g['coaches'])}" for g in a["wonWith"]) if a["wonWith"] is not None else "vários treinadores",
            a["documentedChange"] or "", a["verdict"],
            f"Títulos: RSSSF. Datas: {a['source']}. Treinadores campeões: {TITLE_COACHES_SOURCE}. Consulta: {CONSULTED}"] for a in arrivals])
    by_id = {i["id"]: i for i in ARRIVALS}
    write("treinadores-mais-0-1-2-3-epocas.csv", ["treinador", "clube", "epocas_depois_da_saida", "titulos", "epocas", "em_aberto", "titulos_10_epocas_antes", "fonte"],
          [[by_id[e["id"]]["person"], by_id[e["id"]]["club"], c["extra"], c["titles"], c["seasons"], "sim" if c["open"] else "não", e["before"], SOURCE_CHAMPIONS]
           for e in extras for c in e["counts"]])
    for old in ("chegadas-antes-e-depois.csv", "contraexemplos.csv", "taxa-de-base-antes-e-depois.csv"):
        (CSV_DIR / old).unlink(missing_ok=True)
    write("tres-grandes-contra-os-outros.csv",
          ["epoca", "clubes", "jogos", "vitorias", "empates", "derrotas", "parte_de_vitorias", "benfica", "fc_porto", "sporting", "fonte"],
          [[g["season"], g["clubs"], g["games"], g["won"], g["drawn"], g["lost"], g["wonShare"], *(g["byClub"][c] for c in BIG_THREE),
            gap_source(g["year"])] for g in gap])
    write("tres-grandes-por-periodo.csv", ["periodo", "dono", "de", "ate", "epocas", "clubes_minimo", "clubes_maximo", "jogos", "vitorias", "empates", "derrotas", "parte_de_vitorias", "fonte"],
          [[g["period"], g["owner"] or "sem dono", g["from"], g["to"], g["seasons"], g["fewestClubs"], g["mostClubs"], g["games"], g["won"], g["drawn"], g["lost"], g["wonShare"],
            gap_source(start_year(g["from"]), start_year(g["to"]))] for g in gap_totals])

    period_rows = [{"id": p["id"], "owner": p["owner"], "from": label(p["from"]), "to": label(p["to"]), "seasons": p["seasons"],
                    "core": {**p["core"], "from": label(p["core"]["from"]), "to": label(p["core"]["to"])} if p["core"] else None,
                    "titles": [{"club": c, "titles": n} for c, n in p["titles"].items()]} for p in periods]
    streak_rows = [{**s, "from": label(s["from"]), "to": label(s["to"])} for s in streaks]
    arrival_rows = [{k: v for k, v in a.items() if k != "source"} for a in arrivals]
    TS_OUT.write_text(
        f"""// Do not edit by hand. Gerado por scripts/build-campeonatos-nacionais.py a partir da RSSSF, do zerozero e do football-data.co.uk.
// Consulta: {CONSULTED}.

export type ChampionClub = 'Benfica' | 'FC Porto' | 'Sporting' | 'Belenenses' | 'Boavista'
export type BigThreeClub = 'Benfica' | 'FC Porto' | 'Sporting'
export type StreakName = 'tri' | 'tetra' | 'penta'

/**
 * Campeão de cada época, 1934/35 a 2025/26. `year`: ano em que a época começa. `period`: id em `periods`.
 * `around`: títulos do clube mais ganhador (ou clubes, se empatados) nas 10 épocas à volta: cinco antes, a própria e quatro
 * depois; nas pontas da lista, as primeiras ou as últimas 10. É a grossura da cobra.
 * `gap`: pontos de avanço sobre o segundo (0: iguais em pontos); a vitória valia 2 pontos até 1994/95 (`pointsPerWin`).
 */
export type ChampionshipRow = {{
  season: string
  year: number
  champion: ChampionClub
  titleNumber: number
  runnerUp: string
  gap: number
  pointsPerWin: 2 | 3
  period: number
  streak: StreakName | null
  around: {{ titles: number; clubs: readonly ChampionClub[]; from: string; to: string }}
}}
export const championships: readonly ChampionshipRow[] = {ts(season_rows)}

export const titleTotals: ReadonlyArray<{{ club: ChampionClub; titles: number }}> = {ts([{"club": c, "titles": n} for c, n in totals.most_common()])}

/**
 * Era: união das janelas de `window` épocas seguidas com pelo menos `minTitles` títulos do mesmo clube (passo 1), alargada
 * a títulos vizinhos do clube se a percentagem de títulos, arredondada às unidades, não baixar (passo 2).
 */
export const eraRule = {ts({"window": ERA_WINDOW, "minTitles": ERA_TITLES})} as const

/** As épocas partidas em eras (`owner`) e períodos sem dono (`owner: null`). `core`: a era só com o passo 1 da regra. */
export type PeriodRow = {{
  id: number
  owner: ChampionClub | null
  from: string
  to: string
  seasons: number
  core: {{ from: string; to: string; seasons: number; titles: number }} | null
  titles: ReadonlyArray<{{ club: ChampionClub; titles: number }}>
}}
export const periods: readonly PeriodRow[] = {ts(period_rows)}

/** Três ou mais títulos seguidos. */
export type StreakRow = {{ club: ChampionClub; from: string; to: string; titles: number; name: StreakName }}
export const streaks: readonly StreakRow[] = {ts(streak_rows)}

/** As eras com outros limiares e janelas. `widened`: alargada no passo 2. `overlap`: outro clube com era nas mesmas épocas. */
export type EraRobustnessRow = {{
  window: number
  minTitles: number
  club: ChampionClub
  from: string
  to: string
  seasons: number
  titles: number
  widened: boolean
  overlap: string
}}
export const eraRobustness: readonly EraRobustnessRow[] = {ts(robustness)}

/** Épocas antes da chegada com que se compara. */
export const arrivalSpan = {SPAN}
/** Épocas que contam depois de um treinador sair. */
export const coachExtra = {COACH_EXTRA}
/**
 * Regra híbrida: os títulos do clube no mandato de um presidente, ou na passagem de um treinador e em mais `coachExtra`
 * épocas. Não prova causa.
 * `exit`: null se ainda em funções. `firstSeason` a `until`: as épocas contadas até agora (`seasons`). `planned`: a última
 * que a regra conta, mesmo que ainda não tenha acabado (null: até ao fim do mandato). `before`: títulos nas
 * `beforeSeasons` épocas anteriores. `wonWith`: quem treinava em cada título (null: vários, não discriminados).
 * `documentedChange`: a mudança no clube; nas comparações, o que aconteceu.
 */
export type ArrivalRow = {{
  id: string
  person: string
  role: 'presidente' | 'treinador'
  club: BigThreeClub
  arrival: string
  exit: string | null
  firstSeason: string
  until: string
  planned: string | null
  open: boolean
  titles: number
  seasons: number
  before: number
  beforeSeasons: number
  titleSeasons: readonly string[]
  wonWith: ReadonlyArray<{{ coaches: readonly string[]; seasons: readonly string[] }}> | null
  documentedChange: string | null
  verdict: 'passa' | 'exceção' | 'em aberto' | 'comparação'
}}
export const arrivals: readonly ArrivalRow[] = {ts(arrival_rows)}

/** A conta dos treinadores se contassem 0, 1, 2 ou 3 épocas depois da saída. `id`: o de `arrivals`. */
export const coachExtraTests: ReadonlyArray<{{
  id: string
  before: number
  counts: ReadonlyArray<{{ extra: number; titles: number; seasons: number; open: boolean }}>
}}> = {ts(extras)}

/** Jogos de Benfica, FC Porto e Sporting contra os outros clubes (sem os jogos entre os três). Partes de 0 a 1. */
export type BigThreeGapRow = {{
  season: string
  year: number
  clubs: number
  games: number
  won: number
  drawn: number
  lost: number
  wonShare: number
  byClub: Record<BigThreeClub, number>
}}
export const bigThreeGap: readonly BigThreeGapRow[] = {ts(gap)}

/**
 * A mesma conta nos períodos da cobra (vitórias a dividir por jogos). `period`: id em `periods`. `fewestClubs` e
 * `mostClubs`: os clubes do campeonato mais pequeno e do maior.
 */
export type BigThreeGapPeriod = {{
  period: number
  owner: BigThreeClub | null
  from: string
  to: string
  seasons: number
  fewestClubs: number
  mostClubs: number
  won: number
  drawn: number
  lost: number
  games: number
  wonShare: number
}}
export const bigThreeGapPeriods: readonly BigThreeGapPeriod[] = {ts(gap_totals)}

/** O Belenenses no primeiro período: épocas nos três primeiros e a mesma conta sem os jogos contra ele. */
export const earlyBelenenses = {ts(early_belenenses)} as const
""",
        encoding="utf-8",
    )

    # Verificações, para o dossier
    print("== Títulos:", dict(totals), "soma", sum(totals.values()))
    print("== Períodos")
    for p in periods:
        print(p["id"], p["owner"] or "sem dono", label(p["from"]), label(p["to"]), p["seasons"], p["titles"])
    owned = [p for p in periods if p["owner"]]
    print("   épocas em eras:", sum(p["seasons"] for p in owned), "títulos do dono:", sum(p["titles"][p["owner"]] for p in owned))
    for p in owned:
        club, core = p["owner"], p["core"]
        won = [y for y in YEARS if champions[y] == club]
        others = [(a, b, sum(a <= y <= b for y in won), b - a + 1) for a in won for b in won
                  if a <= core["from"] and b >= core["to"] and (a, b) not in ((core["from"], core["to"]), (p["from"], p["to"]))]
        others.sort(key=lambda o: -o[2] / o[3])
        print("   passo 2:", club, f"{core['titles']}/{core['seasons']} = {core['titles'] / core['seasons']:.1%} ->", f"{p['titles'][club]}/{p['seasons']} = {p['titles'][club] / p['seasons']:.1%};",
              "melhores extensões rejeitadas:", [f"{label(a)}-{label(b)} {t}/{n} = {t / n:.1%}" for a, b, t, n in others[:3]])
    print("== Mini-ciclos")
    for s in streaks:
        print("  ", s["name"], s["club"], label(s["from"]), label(s["to"]))
    print("== Robustez")
    for window, titles in ROBUSTNESS:
        found = find_eras(champions, window, titles)
        print(f"   {titles} em {window}:", "; ".join(f"{e['club']} {label(e['from'])}-{label(e['to'])} ({e['titles']}/{e['seasons']}{', alargada' if e['seasons'] > e['core']['seasons'] else ''})" for e in found), "| sobreposições:",
              [(a, b, label(s), label(e)) for a, b, s, e in overlaps(found)])
    print("== Máximo de títulos em 10 épocas seguidas desde 2013/14 ou mais tarde")
    for club in BIG_THREE:
        print("  ", club, max((titles_between(champions, club, y, y + 9)[0], label(y)) for y in range(2009, LAST - 8)))
    # Teste: contar como campeões os vencedores do Campeonato de Portugal de 1921/22 a 1933/34 (1.º parecer de 2021)
    page = text_of(fetch("rsssf-portchamp.html", RSSSF + "portchamp.html", cache), "cp1252")
    cup = page[page.index("\n1921/22"):page.index("Number of Wins Campeonato de Portugal")]
    cup_winners = {start_year(s): c for s, c in re.findall(r"^(\d{4}/\d\d)\s+(.+?)\s+\(runners-up", cup, re.M)}
    for name, until in (("1921/22-1933/34", 1933), ("1921/22-1937/38, em vez das ligas de 1934-38", 1937)):
        extended = {**{y: CLUBS.get(c, c) for y, c in cup_winners.items() if y <= until}, **{y: c for y, c in champions.items() if y > until}}
        print(f"== Com o Campeonato de Portugal ({name}):", Counter(extended.values()).most_common(5),
              [(e["club"], label(e["from"]), label(e["to"]), e["titles"]) for e in find_eras(extended, ERA_WINDOW, ERA_TITLES)])
    print("== Chegadas (regra híbrida)")
    for a in arrivals:
        print("  ", a["person"], a["club"], f"{a['firstSeason']}-{a['until']}", f"{a['titles']}/{a['seasons']}", f"antes {a['before']}/{a['beforeSeasons']}", "em aberto até " + (a["planned"] or "ao fim do mandato") if a["open"] else "", a["verdict"],
              [f"{len(g['seasons'])} {'/'.join(g['coaches'])}" for g in a["wonWith"]] if a["wonWith"] is not None else "vários")
    print("== Épocas depois da saída de um treinador")
    for e in extras:
        print("  ", e["id"], "antes", e["before"], " ".join(f"+{c['extra']}: {c['titles']}/{c['seasons']}{'*' if c['open'] else ''}" for c in e["counts"]))
    print("== Três grandes contra os outros")
    for g in gap_totals:
        print("  ", g["owner"] or "sem dono", g["from"], g["to"], f"{g['won']}/{g['games']} = {g['wonShare']:.1%}, {g['fewestClubs']} a {g['mostClubs']} clubes")
    middle = [g for g in gap if periods[1]["from"] <= g["year"] < periods[-1]["from"]]
    print("   do segundo ao penúltimo período:", f"{sum(g['won'] for g in middle)}/{sum(g['games'] for g in middle)} = {won_share(middle):.1%}",
          "épocas acima do último período:", [g["season"] for g in middle if g["wonShare"] > gap_totals[-1]["wonShare"]])
    print("   por décadas:", [(label(y), label(min(y + 9, LAST)), f"{won_share(gap[y - FIRST:y - FIRST + 10]):.1%}") for y in range(FIRST, LAST + 1, 10)])
    for size in (5, 10, 13):
        windows = [(won_share(gap[i:i + size]), gap[i]["season"], gap[i + size - 1]["season"]) for i in range(len(gap) - size + 1)]
        print(f"   {size} épocas seguidas: últimas {windows[-1]}; máximo só com épocas do meio {max(w for w in windows if w[1] >= middle[0]['season'] and w[2] <= middle[-1]['season'])};",
              f"máximo antes do último período {max(w for w in windows if w[2] <= middle[-1]['season'])}")
    print("   Belenenses no primeiro período:", early_belenenses)
    print("  ", [(g["season"], f"{g['wonShare']:.1%}") for g in gap])
    runs, start = [], FIRST
    for year in range(FIRST + 1, LAST + 2):
        if year > LAST or champions[year] == champions[year - 1]:
            runs.append((year - start, label(start), label(year - 1)))
            start = year
    print("== Mais épocas seguidas sem o campeão se repetir", sorted(runs, reverse=True)[:3])
    print("== Margens: iguais em pontos", [r["season"] for r in season_rows if r["gap"] == 0], "1 ponto", [r["season"] for r in season_rows if r["gap"] == 1])


if __name__ == "__main__":
    main()
