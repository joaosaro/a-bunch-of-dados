"""Build the data for the article on the formats of Europe's top football leagues (ligas-europeias).

Usage: python3 -I scripts/build-ligas-europeias.py [--verificar] [--cache DIR]

Standard library only. The data are transcribed below, each with its source. Without options the script validates them, counts
and writes the files, with no network. --verificar also downloads the sources that can be read by a program and compares them
with the transcribed values (about 450 pages the first time, one per second); with --cache, downloads are read from (and
written to) DIR.

Scope: the men's top division of 38 European countries chosen by the editor, in 2016/17 and 2026/27. The seven leagues played
within a calendar year (Estonia, Finland, Ireland, Latvia, Lithuania, Norway, Sweden) are compared in 2016 and 2026.

Inputs:
- Clubs, rounds and matches of every season from 2016/17 to 2025/26: RSSSF, one page per country and season; copying allowed
  with credit. Some 2026 and 2026/27 pages were already there on the consultation date.
- 2026/27: competition rules, leagues and federations, or the press when nothing official could be read; the source of each
  league is in the table. Clubs also counted in the results of football-data.co.uk (20 leagues).
- Population: Eurostat (tps00001), 1 January 2026; the exceptions are in POPULATION.

Rules:
- Clubs: those that started the season, even if one withdrew later.
- Category: how the champion is decided. "duas-voltas": the champion is the first after everyone plays everyone twice.
  "mais-voltas": the same, with three or more rounds and no split. "fase-final": after a regular season, the top clubs play a
  second stage among themselves, which decides the champion; the number of rounds before it doesn't matter.
- Play-offs only for European places, relegation or promotion are kept apart and don't change the category.
- History: the format planned for each season. The seasons cut short by the pandemic keep the planned format when it is known.
- Matches per club are computed from clubs, rounds and groups and must match the published number, typed separately.

Outputs:
- apps/web/public/data/ligas-europeias/*.csv
- apps/web/src/app/(public)/publicacoes/ligas-europeias/leagues-data.ts
"""

import csv
import html
import io
import json
import math
import random
import re
import ssl
import sys
import time
import urllib.error
import urllib.request
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SLUG = "ligas-europeias"
CSV_DIR = ROOT / "apps" / "web" / "public" / "data" / SLUG
TS_OUT = ROOT / "apps" / "web" / "src" / "app" / "(public)" / "publicacoes" / SLUG / "leagues-data.ts"

CONSULTED = "2026-12-28"
PAUSE = 0.7  # segundos entre pedidos
FIRST, LAST = 2016, 2026  # ano em que começa a época

RSSSF = "https://rsssf.org/tables"
FOOTBALL_DATA = "https://www.football-data.co.uk/"
EUROSTAT = "https://ec.europa.eu/eurostat/databrowser/view/tps00001/default/table?lang=en"
EUROSTAT_API = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/tps00001?format=JSON&lang=en&sinceTimePeriod=2022"
ONS = "https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationestimates/bulletins/annualmidyearpopulationestimates/mid2025"
ASK = "https://askdata.rks-gov.net/api/v1/en/ASKdata/Population/Estimate%2C%20projection%20and%20structure%20of%20population/Population%20estimate/estimationCensus1921_2024.px"

CATEGORIES = {
    "duas-voltas": "Duas voltas",
    "mais-voltas": "Três ou quatro voltas",
    "fase-final": "Fase regular e fase final",
}
FULL, HALF = "por inteiro", "metade"


def season(clubs, rounds, games, groups=(), points="", final="", apart="", played="", source="", url="", trust="alta"):
    """Uma época de uma liga. `groups`: (clubes, voltas) de cada grupo da segunda fase, o do título primeiro. `games`: mínimo e
    máximo de jogos por clube publicados (ou só um número), para conferir com a conta. `final`: o que a segunda fase tem e que
    não é um grupo. `apart`: play-offs que não decidem o campeão. `played`: diferença entre o previsto e o que se jogou."""
    low, high = games if isinstance(games, tuple) else (games, games)
    return {"clubs": clubs, "rounds": rounds, "groups": groups, "points": points, "min": low, "max": high, "final": final,
            "apart": apart, "played": played, "source": source, "url": url, "trust": trust}


def phase(start, clubs, category, note=""):
    """Um período sem mudanças: primeira época, clubes, categoria e voltas/fase final em texto."""
    return {"from": start, "clubs": clubs, "category": category, "note": note}


TWO, MORE, SPLIT = "duas-voltas", "mais-voltas", "fase-final"

# Por país: código (ISO 3166-1 alfa-3 ou código do Natural Earth para os países do Reino Unido), nome, liga, pasta e nome da
# página na RSSSF, ano civil, época de 2016/17, época de 2026/27, história e mudanças já aprovadas para depois.
# Na época antiga, a fonte é sempre a página da RSSSF, salvo indicação.
LEAGUES = [
    {"code": "PRT", "name": "Portugal", "league": "Primeira Liga", "rsssf": "p/port",
     "old": season(18, 2, 34),
     "new": season(18, 2, 34, apart="16.º contra o 3.º da segunda divisão, pela permanência", source="Flashscore (formato); football-data.co.uk (18 clubes)",
                   url="https://www.flashscore.pt/noticias/liga-portugal-formato-e-criterios-de-classificacao/YasGteoI/"),
     "history": [phase(2016, 18, TWO, "duas voltas")]},
    {"code": "ESP", "name": "Espanha", "league": "La Liga", "rsssf": "s/span",
     "old": season(20, 2, 38),
     "new": season(20, 2, 38, source="LaLiga (calendário); football-data.co.uk (20 clubes)",
                   url="https://www.laliga.com/noticias/ya-se-conoce-el-calendario-al-completo-de-laliga-ea-sports-2026-27"),
     "history": [phase(2016, 20, TWO, "duas voltas")]},
    {"code": "FRA", "name": "França", "league": "Ligue 1", "rsssf": "f/fran",
     "old": season(20, 2, 38, apart="Play-off de permanência"),
     "new": season(18, 2, 34, apart="16.º contra o vencedor dos play-offs da segunda divisão, pela permanência", source="Ligue 1 (34.ª e última jornada); football-data.co.uk (18 clubes)",
                   url="https://ligue1.com/fr/articles/l1_article_5284-ligue-1-mc-donald-s-le-calendrier-de-la-saison-26-27"),
     "history": [phase(2016, 20, TWO, "duas voltas"), phase(2023, 18, TWO, "duas voltas")]},
    {"code": "BEL", "name": "Bélgica", "league": "Pro League", "rsssf": "b/belg",
     "old": season(16, 2, (30, 40), groups=((6, 2),), points=HALF, apart="Play-off europeu com o 7.º ao 15.º e três clubes da segunda divisão"),
     "new": season(18, 2, 34, source="Sporza (reforma aprovada); football-data.co.uk (18 clubes)",
                   url="https://sporza.be/nl/2025/06/16/competitiehervorming-eindelijk-goedgekeurd-maar-echte-strijd-barst-straks-wellicht-pas-los~1750085737752/"),
     "history": [phase(2016, 16, SPLIT, "duas voltas e fase final a 6"), phase(2020, 18, SPLIT, "duas voltas e fase final a 4"),
                 phase(2023, 16, SPLIT, "duas voltas e fase final a 6"), phase(2026, 18, TWO, "duas voltas")]},
    {"code": "NLD", "name": "Países Baixos", "league": "Eredivisie", "rsssf": "n/ned",
     "old": season(18, 2, 34, apart="Play-offs europeu e de permanência"),
     "new": season(18, 2, 34, apart="Play-offs europeu e de permanência (2025/26)", source="KNVB (calendário, 34 jornadas); football-data.co.uk (18 clubes)",
                   url="https://www.knvb.nl/downloads/bestand/30062/definitiefcompetitieprogrammavriendenloterijeredivisie"),
     "history": [phase(2016, 18, TWO, "duas voltas")]},
    {"code": "ENG", "name": "Inglaterra", "league": "Premier League", "rsssf": "e/eng",
     "old": season(20, 2, 38),
     "new": season(20, 2, 38, source="Premier League", url="https://www.premierleague.com/en/news/4324541"),
     "history": [phase(2016, 20, TWO, "duas voltas")]},
    {"code": "SCT", "name": "Escócia", "league": "Scottish Premiership", "rsssf": "s/scot",
     "old": season(12, 3, 38, groups=((6, 1), (6, 1)), points=FULL, apart="Play-off de permanência"),
     "new": season(12, 3, 38, groups=((6, 1), (6, 1)), points=FULL, apart="Play-off de permanência", source="SPFL (33.ª e 38.ª jornadas); football-data.co.uk (12 clubes); RSSSF 2025/26 (divisão)",
                   url="https://spfl.co.uk/news/key-dates-for-202627"),
     "history": [phase(2016, 12, SPLIT, "três voltas e dois grupos de 6")]},
    {"code": "WLS", "name": "País de Gales", "league": "Cymru Premier", "rsssf": "w/wal",
     "old": season(12, 2, 32, groups=((6, 2), (6, 2)), points=FULL, apart="Play-off europeu"),
     "new": season(16, 2, (33, 35), groups=((6, 1), (4, 1), (6, 1)), points=FULL, apart="Play-offs europeu e de permanência", source="Federação de Gales (FAW)",
                   url="https://faw.cymru/cymru-leagues/news/the-new-structure-how-the-novira-cymru-premier-will-work/"),
     "history": [phase(2016, 12, SPLIT, "duas voltas e dois grupos de 6"), phase(2026, 16, SPLIT, "duas voltas e grupos de 6, 4 e 6")]},
    {"code": "NIR", "name": "Irlanda do Norte", "league": "NIFL Premiership", "rsssf": "n/nil",
     "old": season(12, 3, 38, groups=((6, 1), (6, 1)), points=FULL, apart="Play-offs europeu e de permanência"),
     "new": season(12, 3, 38, groups=((6, 1), (6, 1)), points=FULL, apart="Play-offs europeu e de permanência (2025/26)", source="Glentoran (calendário: 33 jornadas, divisão e mais 5); 12 clubes no calendário do Soccerway",
                   url="https://www.glentoran.com/news/2026-27-boylesports-premiership-fixtures-released/", trust="média"),
     "history": [phase(2016, 12, SPLIT, "três voltas e dois grupos de 6")]},
    {"code": "IRL", "name": "Irlanda", "league": "League of Ireland Premier Division", "rsssf": "i/ier", "civil": True,
     "old": season(12, 3, 33, apart="Play-off de permanência"),
     "new": season(10, 4, 36, apart="Play-off de permanência", source="football-data.co.uk (resultados da época completa)", url=FOOTBALL_DATA + "ireland.php"),
     "history": [phase(2016, 12, MORE, "três voltas"), phase(2018, 10, MORE, "quatro voltas")]},
    {"code": "NOR", "name": "Noruega", "league": "Eliteserien", "rsssf": "n/noo", "civil": True, "oldLeague": "Tippeligaen",
     "old": season(16, 2, 30, apart="Play-off de permanência"),
     "new": season(16, 2, 30, apart="Play-off de permanência (2025)", source="football-data.co.uk (resultados da época completa)", url=FOOTBALL_DATA + "norway.php"),
     "history": [phase(2016, 16, TWO, "duas voltas")]},
    {"code": "SWE", "name": "Suécia", "league": "Allsvenskan", "rsssf": "z/zwed", "civil": True,
     "old": season(16, 2, 30, apart="Play-off de permanência"),
     "new": season(16, 2, 30, apart="Play-off de permanência", source="RSSSF; football-data.co.uk (resultados da época completa)", url=RSSSF + "z/zwed2026.html"),
     "history": [phase(2016, 16, TWO, "duas voltas")]},
    {"code": "DNK", "name": "Dinamarca", "league": "Superliga", "rsssf": "d/den",
     "old": season(14, 2, (32, 36), groups=((6, 2), (4, 2), (4, 2)), points=FULL, apart="Play-offs europeu e de permanência, a eliminar"),
     "new": season(12, 2, 32, groups=((6, 2), (6, 2)), points=FULL, apart="Play-off europeu (2025/26)", source="Superliga (jornadas 1–22, fase regular; 23–32, fase final); football-data.co.uk (12 clubes)",
                   url="https://cms.superliga.dk/media/amockaym/datoplan-efter%C3%A5r-2026.pdf"),
     "history": [phase(2016, 14, SPLIT, "duas voltas e grupos de 6, 4 e 4"), phase(2020, 12, SPLIT, "duas voltas e dois grupos de 6")]},
    {"code": "FIN", "name": "Finlândia", "league": "Veikkausliiga", "rsssf": "f/fin", "civil": True,
     "old": season(12, 3, 33, apart="Play-off de permanência"),
     "new": season(12, 2, (27, 32), groups=((6, 2), (6, 1)), points=FULL, apart="Play-off de permanência", source="football-data.co.uk (resultados da época completa); Flashscore (formato)",
                   url="https://www.flashscore.com/news/soccer-veikkausliiga-veikkausliiga-2026-season-preview-kups-title-again-or-can-hjk-bounce-back/OSSLRfPG"),
     "history": [phase(2016, 12, MORE, "três voltas"), phase(2019, 12, SPLIT, "duas voltas e dois grupos de 6; desde 2025, o do título a duas voltas")]},
    {"code": "EST", "name": "Estónia", "league": "Meistriliiga", "rsssf": "e/est", "civil": True,
     "old": season(10, 4, 36, apart="Play-off de permanência"),
     "new": season(10, 4, 36, apart="Play-off de permanência", source="RSSSF", url=RSSSF + "e/est2026.html"),
     "history": [phase(2016, 10, MORE, "quatro voltas"), phase(2020, 10, SPLIT, "três voltas e grupos de 6 e 4"), phase(2022, 10, MORE, "quatro voltas")]},
    {"code": "LVA", "name": "Letónia", "league": "Virslīga", "rsssf": "l/let", "civil": True,
     "old": season(8, 4, 28, apart="Play-off de permanência"),
     "new": season(10, 4, 36, apart="Play-off de permanência", source="RSSSF", url=RSSSF + "l/let2026.html"),
     "history": [phase(2016, 8, MORE, "quatro voltas"), phase(2019, 9, MORE, "quatro voltas"), phase(2020, 10, MORE, "três voltas"),
                 phase(2021, 9, MORE, "quatro voltas"), phase(2022, 10, MORE, "quatro voltas")]},
    {"code": "LTU", "name": "Lituânia", "league": "TOPLYGA", "rsssf": "l/lito", "civil": True, "oldLeague": "A Lyga",
     "old": season(8, 4, (28, 33), groups=((6, 1),), points=FULL, final="O 7.º e o 8.º não jogam a segunda fase", apart="Play-off de permanência"),
     "new": season(10, 4, 36, apart="Play-off de permanência", played="Um clube, o Riteriai, foi excluído depois da 17.ª jornada e os resultados anulados: cada um dos outros nove acabou com 32 jogos",
                   source="Federação da Lituânia (regulamento); RSSSF", url="https://toplyga.lt/uploads/files/2026-sezono-TOPLYGA-cempionato-varzybu-nuostatai.pdf"),
     "history": [phase(2016, 8, SPLIT, "quatro voltas e fase final a 6"), phase(2020, 6, MORE, "previstas seis voltas, jogadas quatro (pandemia)"), phase(2021, 10, MORE, "quatro voltas")]},
    {"code": "DEU", "name": "Alemanha", "league": "Bundesliga", "rsssf": "d/duit",
     "old": season(18, 2, 34, apart="Play-off de permanência"),
     "new": season(18, 2, 34, apart="Play-off de permanência", source="Bundesliga (34.ª jornada); football-data.co.uk (18 clubes)",
                   url="https://www.bundesliga.com/de/bundesliga/news/rahmenterminkalender-saison-start-termine-daten-spieltage-winterpause-22043"),
     "history": [phase(2016, 18, TWO, "duas voltas")]},
    {"code": "AUT", "name": "Áustria", "league": "Bundesliga", "rsssf": "o/oost",
     "old": season(10, 4, 36),
     "new": season(12, 2, 32, groups=((6, 2), (6, 2)), points=FULL, apart="Play-off europeu", source="Bundesliga austríaca (regulamento de 2026/27)",
                   url="https://cdn.bundesliga.at/website_content/2026-06-17/BL1-Spielbetriebsrichtlinien_ab%2001072026.pdf"),
     "history": [phase(2016, 10, MORE, "quatro voltas"), phase(2018, 12, SPLIT, "duas voltas e dois grupos de 6; até 2025/26 os pontos eram cortados a metade")]},
    {"code": "CHE", "name": "Suíça", "league": "Super League", "rsssf": "z/zwit",
     "old": season(10, 4, 36),
     "new": season(12, 3, 38, groups=((6, 1), (6, 1)), points=FULL, apart="Play-off de permanência", source="Swiss Football League (33.ª e 38.ª jornadas); football-data.co.uk (12 clubes)",
                   url="https://sfl.ch/de/articles/die-sfl-prasentiert-den-datenplan-fur-die-saison-202627"),
     "history": [phase(2016, 10, MORE, "quatro voltas"), phase(2023, 12, SPLIT, "três voltas e dois grupos de 6")]},
    {"code": "CZE", "name": "Chéquia", "league": "Chance Liga", "rsssf": "t/tsje", "oldLeague": "Synot liga",
     "old": season(16, 2, 30),
     "new": season(16, 2, 35, groups=((6, 1), (6, 1)), points=FULL, final="Do 7.º ao 10.º, eliminatórias de classificação (2 ou 4 jogos)", apart="Play-off de permanência",
                   source="ČTK/České noviny (30 jornadas e fase final de cinco); RSSSF 2025/26 (grupos)", url="https://www.ceskenoviny.cz/zpravy/2841606"),
     "history": [phase(2016, 16, TWO, "duas voltas"), phase(2018, 16, SPLIT, "duas voltas e dois grupos de 6"), phase(2020, 18, TWO, "duas voltas"),
                 phase(2021, 16, SPLIT, "duas voltas e dois grupos de 6")]},
    {"code": "SVK", "name": "Eslováquia", "league": "Niké liga", "rsssf": "s/slow", "oldLeague": "Fortuna liga",
     "old": season(12, 3, 33, played="Um clube, o Spartak Myjava, desistiu na pausa de inverno e os resultados foram anulados: os outros onze acabaram com 30 jogos"),
     "new": season(12, 2, 32, groups=((6, 2), (6, 2)), points=FULL, apart="Play-offs europeu e de permanência", source="Slovakfutball (calendário); RSSSF 2025/26 (grupos e pontos)",
                   url="https://slovakfutball.com/news/nike-liga-2026-2027-majster-odstartuje-sezonu-u-novacika/", trust="média"),
     "history": [phase(2016, 12, MORE, "três voltas"), phase(2017, 12, SPLIT, "duas voltas e dois grupos de 6")]},
    {"code": "POL", "name": "Polónia", "league": "Ekstraklasa", "rsssf": "p/pol",
     "old": season(16, 2, 37, groups=((8, 1), (8, 1)), points=HALF),
     "new": season(18, 2, 34, source="Eska (calendário, 34 jornadas); football-data.co.uk (18 clubes)",
                   url="https://www.eska.pl/news/sport/znamy-pelny-terminarz-ekstraklasy-na-sezon-202627-wielkie-hity-i-historyczny-jubileusz-aa-YCKn-DrVa-1PDt.html"),
     "history": [phase(2016, 16, SPLIT, "duas voltas e dois grupos de 8"), phase(2020, 16, TWO, "duas voltas"), phase(2021, 18, TWO, "duas voltas")]},
    {"code": "HUN", "name": "Hungria", "league": "NB I", "rsssf": "h/hong",
     "old": season(12, 3, 33),
     "new": season(12, 3, 33, apart="Play-off de permanência (novo em 2026/27)", source="Pénzcentrum, com informação da federação (33.ª e última jornada); Telex (12 clubes)",
                   url="https://www.penzcentrum.hu/sport/20260622/sorsoltak-a-hazai-bajnoksagban-kiderult-hol-kezd-a-fradi-a-gyor-vagy-az-ujpest-1200851/amp", trust="média"),
     "history": [phase(2016, 12, MORE, "três voltas")]},
    {"code": "SVN", "name": "Eslovénia", "league": "PrvaLiga", "rsssf": "s/slov",
     "old": season(10, 4, 36, apart="Play-off de permanência"),
     "new": season(10, 4, 36, apart="Play-off de permanência (2025/26)", source="Global Sports Archive (10 clubes, 18 jornadas até dezembro); RSSSF 2025/26 (quatro voltas)",
                   url="https://globalsportsarchive.com/en/soccer/competition/prvaliga-telemach-2026-2027/80337", trust="média"),
     "history": [phase(2016, 10, MORE, "quatro voltas")]},
    {"code": "ITA", "name": "Itália", "league": "Serie A", "rsssf": "i/ital",
     "old": season(20, 2, 38),
     "new": season(20, 2, 38, source="Sky TG24 (calendário da Lega Serie A, 38 jornadas); football-data.co.uk (20 clubes)",
                   url="https://tg24.sky.it/sport/2026/06/05/sorteggio-calendario-serie-a-2026-2027"),
     "history": [phase(2016, 20, TWO, "duas voltas")]},
    {"code": "GRC", "name": "Grécia", "league": "Super League", "rsssf": "g/grk",
     "old": season(16, 2, 30, apart="Play-off europeu a duas voltas, do 2.º ao 5.º; o campeão já estava decidido"),
     "new": season(14, 2, (32, 36), groups=((4, 2), (4, 2), (6, 2)), points=FULL, final="No grupo do 5.º ao 8.º, os pontos são cortados a metade",
                   source="Sport-FM (datas da fase regular, dos play-offs e dos play-outs); football-data.co.uk (14 clubes); RSSSF 2025/26 (grupos e pontos)",
                   url="https://www.sport-fm.gr/article/podosfairo/superleague1/Stoiximan-Super-League-2026-27-olokliro-to-programma/5136409", trust="média"),
     "history": [phase(2016, 16, TWO, "duas voltas"), phase(2019, 14, SPLIT, "duas voltas e grupos de 6 e 8; desde 2024/25, de 4, 4 e 6")]},
    {"code": "HRV", "name": "Croácia", "league": "HNL", "rsssf": "k/kroa",
     "old": season(10, 4, 36, apart="Play-off de permanência"),
     "new": season(10, 4, 36, source="Federação da Croácia (decisão de 2022 sobre o sistema de competições, «2024/25 e seguintes»); RSSSF 2025/26",
                   url="https://hns-cff.hr/files/documents/24410/Odluka%20o%20sustavu%20stalnih%20natjecanja.pdf", trust="média"),
     "history": [phase(2016, 10, MORE, "quatro voltas")]},
    {"code": "BIH", "name": "Bósnia e Herzegovina", "league": "Premijer liga", "rsssf": "b/bih",
     "old": season(12, 2, 32, groups=((6, 2), (6, 2)), points=FULL),
     "new": season(10, 4, 36, source="Federação da Bósnia e Herzegovina (regulamento de 2026/27)",
                   url="https://www.nfsbih.ba/images/2026-D/Dokumenti_2026/Propozicije_i_kalendar_WWIN_Liga_i_KUP_BiH_2026_27.pdf"),
     "history": [phase(2016, 12, SPLIT, "duas voltas e dois grupos de 6"), phase(2018, 12, MORE, "três voltas"), phase(2025, 10, MORE, "quatro voltas")]},
    {"code": "SRB", "name": "Sérvia", "league": "SuperLiga", "rsssf": "s/serv",
     "old": season(16, 2, 37, groups=((8, 1), (8, 1)), points=HALF),
     "new": season(14, 2, (31, 33), groups=((6, 1), (8, 1)), points=FULL, final="Pontos por inteiro em 2025/26; não encontrámos indicação de mudança", source="Telegraf e Mozzart Sport (anúncio da liga)",
                   url="https://www.telegraf.rs/sport/fudbal/4341816-prvi-veciti-derbi-igra-se-na-marakani-izasao-raspored-takmicenja-super-lige-za-sezonu-202627", trust="média"),
     "history": [phase(2016, 16, SPLIT, "duas voltas e dois grupos de 8"), phase(2020, 20, TWO, "duas voltas"), phase(2021, 16, SPLIT, "duas voltas e dois grupos de 8"),
                 phase(2026, 14, SPLIT, "duas voltas e grupos de 6 e 8")],
     "next": "12 clubes a partir de 2027/28", "nextUrl": "https://www.021.rs/info/sport/411110/fss-superliga-srbije-se-smanjuje-12-umesto-16-kluba"},
    {"code": "KOS", "name": "Kosovo", "league": "Superliga", "rsssf": "k/kosovo",
     "old": season(12, 3, 33, apart="Play-off de permanência"),
     "new": season(10, 4, 36, apart="Play-off de permanência (2025/26)", source="Dailysports (10 clubes); RSSSF 2025/26 (quatro voltas)", url="https://dailysports.net/tournaments/kosovo-superliga/", trust="baixa"),
     "history": [phase(2016, 12, MORE, "três voltas"), phase(2020, 10, MORE, "quatro voltas")]},
    {"code": "ALB", "name": "Albânia", "league": "Kategoria Superiore", "rsssf": "a/alba",
     "old": season(10, 4, 36),
     "new": season(10, 3, (36, 37), groups=((6, 2), (4, 3)), points=HALF, apart="Play-off de permanência", source="Federação da Albânia (FSHF)",
                   url="https://fshf.org/sq/komiteti-ekzekutiv-i-fshf-se-miraton-ndryshimin-e-formatit-te-kampionatit-abissnet-superiore-per-sezonet-2026-2027-2027-2028-dhe-2028-2029/"),
     "history": [phase(2016, 10, MORE, "quatro voltas"), phase(2023, 10, SPLIT, "quatro voltas e «Final 4» entre os quatro primeiros"),
                 phase(2026, 10, SPLIT, "três voltas e grupos de 6 e 4")],
     "next": "12 clubes, duas voltas e fase final a partir de 2027/28",
     "nextUrl": "https://fshf.org/sq/komiteti-ekzekutiv-i-fshf-se-miraton-ndryshimin-e-formatit-te-kampionatit-abissnet-superiore-per-sezonet-2026-2027-2027-2028-dhe-2028-2029/"},
    {"code": "MKD", "name": "Macedónia do Norte", "league": "Prva Liga", "rsssf": "n/nmkd", "oldRsssf": ("f/fyrom", 2019),
     "old": season(10, 4, 36, apart="Play-off de permanência"),
     "new": season(10, 4, 36, apart="Play-off de permanência", source="Macedonian Football (calendário da federação)", url="https://macedonianfootball.com/?p=83312", trust="média"),
     "history": [phase(2016, 10, MORE, "quatro voltas"), phase(2020, 12, MORE, "três voltas"), phase(2026, 10, MORE, "quatro voltas")]},
    {"code": "ROU", "name": "Roménia", "league": "SuperLiga", "rsssf": "r/roem", "oldLeague": "Liga I",
     "old": season(14, 2, (36, 40), groups=((6, 2), (8, 2)), points=HALF, apart="Play-off de permanência"),
     "new": season(16, 2, (39, 40), groups=((6, 2), (10, 1)), points=HALF, apart="Play-offs europeu e de permanência", source="Flashscore (formato); football-data.co.uk (16 clubes)",
                   url="https://www.flashscore.ro/stiri/fotbal-superliga-format-play-off-play-out-criterii-de-departajare/rZ4ZSdJl/"),
     "history": [phase(2016, 14, SPLIT, "duas voltas e grupos de 6 e 8"), phase(2020, 16, SPLIT, "duas voltas e grupos de 6 e 10")]},
    {"code": "BGR", "name": "Bulgária", "league": "efbet Liga", "rsssf": "b/bulg", "oldLeague": "Parva Liga",
     "old": season(14, 2, (32, 36), groups=((6, 2), (4, 2), (4, 2)), points=FULL, apart="Play-offs europeu e de permanência, a eliminar"),
     "new": season(14, 2, (31, 32), groups=((4, 2), (4, 2), (6, 1)), points=FULL, apart="Play-offs europeu e de permanência (2025/26)", source="Topsport (formato); RSSSF 2025/26 (pontos)",
                   url="https://topsport.bg/parva-liga/noviyat-sezon-v-parva-liga-zapochva-sled-kraya-na-svetovnoto-parvenstvo.html", trust="média"),
     "history": [phase(2016, 14, SPLIT, "duas voltas e fase final a 6"), phase(2022, 16, SPLIT, "duas voltas e fase final a 6; desde 2024/25, a 4"), phase(2026, 14, SPLIT, "duas voltas e grupos de 4, 4 e 6")]},
    {"code": "MDA", "name": "Moldávia", "league": "Liga 7777", "rsssf": "m/mold", "oldLeague": "Divizia Națională",
     "old": season(11, 3, 30, apart="Um jogo de desempate decidiu o título entre dois clubes com os mesmos pontos"),
     "new": season(8, 3, (21, 31), groups=((6, 2),), points=HALF, final="O 7.º e o 8.º juntam-se a quatro clubes da segunda divisão, pela permanência", source="Federação da Moldávia (regulamento de 2026/27); RSSSF",
                   url="https://fmf.md/cdn/docs/Regulamentul%20Campionatului%20RM%20la%20fotbal%20(ComEx%2019.06.2026).pdf"),
     "civilYears": (2017, 2018, 2019), "pages": {2017: "2017a", 2018: "2018", 2019: "2019", 2020: "2020"},
     "history": [phase(2016, 11, MORE, "três voltas"), phase(2017, 10, TWO, "duas voltas, época curta de transição para o ano civil"), phase(2018, 8, MORE, "quatro voltas, em ano civil"), phase(2020, 10, MORE, "quatro voltas, de novo do verão à primavera"),
                 phase(2021, 8, MORE, "quatro voltas"), phase(2022, 8, SPLIT, "duas voltas e fase final a 6; desde 2025/26, três voltas")]},
    {"code": "UKR", "name": "Ucrânia", "league": "Premier-Liha", "rsssf": "o/oekr",
     "old": season(12, 2, 32, groups=((6, 2), (6, 2)), points=FULL),
     "new": season(16, 2, 30, apart="Play-off de permanência", source="Federação da Ucrânia (regulamento de 2026/27); RSSSF", url="https://uaf.ua/storage/documents/01KY221YR02T3ZYSFSNE293CG6.pdf"),
     "history": [phase(2016, 12, SPLIT, "duas voltas e dois grupos de 6"), phase(2020, 14, TWO, "duas voltas"), phase(2021, 16, TWO, "duas voltas")]},
    {"code": "TUR", "name": "Turquia", "league": "Süper Lig", "rsssf": "t/tur",
     "old": season(18, 2, 34),
     "new": season(18, 2, 34, source="Habertürk (18 clubes); football-data.co.uk; RSSSF 2025/26 (duas voltas)", url="https://www.haberturk.com/super-lig-de-statlar-yeni-sezona-hazir-3904791-spor"),
     "history": [phase(2016, 18, TWO, "duas voltas"), phase(2020, 21, TWO, "duas voltas"), phase(2021, 20, TWO, "duas voltas"), phase(2022, 19, TWO, "duas voltas"),
                 phase(2023, 20, TWO, "duas voltas"), phase(2024, 19, TWO, "duas voltas"), phase(2025, 18, TWO, "duas voltas")]},
]

# Eurostat, população a 1 de janeiro de 2026 (código do país no Eurostat, valor, provisório ou estimado).
JAN_2026 = "2026-01-01"
POPULATION = {
    "PRT": ("PT", 11424031, ""), "ESP": ("ES", 49590099, "provisório"), "FRA": ("FR", 69112309, "provisório"), "BEL": ("BE", 11955308, "provisório"),
    "NLD": ("NL", 18130208, ""), "IRL": ("IE", 5510565, ""), "NOR": ("NO", 5627400, ""), "SWE": ("SE", 10605529, ""), "DNK": ("DK", 6025603, ""),
    "FIN": ("FI", 5652881, ""), "EST": ("EE", 1360745, ""), "LVA": ("LV", 1845096, ""), "LTU": ("LT", 2887592, ""), "DEU": ("DE", 83467117, ""),
    "AUT": ("AT", 9215956, ""), "CHE": ("CH", 9124288, "provisório"), "CZE": ("CZ", 10915839, ""), "SVK": ("SK", 5409407, ""), "POL": ("PL", 36332765, ""),
    "HUN": ("HU", 9488428, ""), "SVN": ("SI", 2135107, ""), "ITA": ("IT", 58942828, "provisório"), "GRC": ("EL", 10366586, "estimado e provisório"),
    "HRV": ("HR", 3876002, ""), "BIH": ("BA", 3396134, "provisório"), "SRB": ("RS", 6532019, ""), "ALB": ("AL", 2335930, ""), "MKD": ("MK", 1819074, ""),
    "ROU": ("RO", 19041322, "estimado"), "BGR": ("BG", 6423207, ""), "MDA": ("MD", 2365645, ""),
}
POPULATION_NOTES = {
    "SRB": "Sem o Kosovo.",
    "FRA": "Com os departamentos ultramarinos.",
    "MDA": "Só o território controlado pelo governo, sem a Transnístria. O Sheriff e o Dinamo-Auto, de Tiraspol, jogaram na liga moldava; o Sheriff está na de 2026/27.",
}
# Fora do Eurostat de 2026: valor, data de referência, estado, fonte, ligação e nota.
OTHER_POPULATION = {
    "ENG": (58834800, "2025-06-30", "", "ONS", ONS, ""),
    "SCT": (5545500, "2025-06-30", "", "ONS (National Records of Scotland)", ONS, ""),
    "WLS": (3175200, "2025-06-30", "", "ONS", ONS, ""),
    "NIR": (1928400, "2025-06-30", "", "ONS (NISRA)", ONS, ""),
    "TUR": (85664944, "2025-01-01", "", "Eurostat (tps00001)", EUROSTAT, "O Eurostat ainda não tem 2026."),
    "KOS": (1582322, "2025-12-31", "estimado", "Agência de Estatísticas do Kosovo (ASK)", ASK, "Estimativa a partir dos Censos de 2024. O Eurostat só tem dados até 2022, de antes dos Censos."),
    "UKR": (28500000, "2026-06-30", "estimado", "Instituto de Demografia Ptukha, citado pelo Big Kyiv (território), https://bigkyiv.com.ua/naselennya-ukrayiny-skorotylosya-do-285-miljona-lyudej-libanova/, e pelo Ukrainska Pravda", "https://www.pravda.com.ua/eng/news/2026/10/22/8059280/",
            "Só o território controlado pelo governo; não há número oficial publicado. O último do Eurostat é 40 997 698, a 1 de janeiro de 2022, sem a Crimeia."),
}
UKRAINE_2022 = 40997698

# Épocas em que a tabela da RSSSF não mostra o que estava previsto: clubes e jogos na tabela, e porquê.
RSSSF_EXCEPTIONS = {
    ("ALB", 2018): "um clube excluído, fora da linha de classificação", ("BIH", 2020): "um clube desistiu", ("SVK", 2016): "um clube desistiu",
    ("SVN", 2025): "um clube desistiu", ("LVA", 2017): "um clube excluído", ("LVA", 2021): "um clube desistiu", ("LTU", 2019): "um clube excluído",
    ("LTU", 2026): "um clube excluído", ("MDA", 2016): "dois clubes na mesma linha de classificação", ("MDA", 2021): "um clube excluído",
    ("MKD", 2022): "um clube desistiu antes de começar", ("MKD", 2024): "dois clubes desistiram", ("KOS", 2021): "tabela partida em duas",
    ("WLS", 2022): "um clube fora da linha de classificação", ("TUR", 2022): "dois clubes desistiram depois do sismo",
}
FD_LEAGUES = {"ENG": "E0", "ESP": "SP1", "FRA": "F1", "DEU": "D1", "ITA": "I1", "NLD": "N1", "BEL": "B1", "PRT": "P1", "TUR": "T1", "GRC": "G1", "SCT": "SC0",
              "AUT": "AUT", "DNK": "DNK", "FIN": "FIN", "IRL": "IRL", "NOR": "NOR", "POL": "POL", "ROU": "ROU", "SWE": "SWE", "CHE": "SWZ"}


def label(year, league=None):
    civil = league and (league.get("civil") or year in league.get("civilYears", ()))
    return str(year) if civil else f"{year}/{(year + 1) % 100:02d}"


def rsssf_url(league, year):
    """A RSSSF dá às páginas o ano em que a época acaba."""
    stem = league["rsssf"]
    if "oldRsssf" in league and year + 1 <= league["oldRsssf"][1]:
        stem = league["oldRsssf"][0]
    page = league.get("pages", {}).get(year, year if league.get("civil") else year + 1)
    return f"{RSSSF}{stem}{page}.html"


def category(spec):
    if spec["groups"]:
        return SPLIT
    return TWO if spec["rounds"] == 2 else MORE


def champion_games(spec):
    """Jogos do campeão: a fase regular e o grupo do título, que é o primeiro."""
    extra = (spec["groups"][0][0] - 1) * spec["groups"][0][1] if spec["groups"] else 0
    return (spec["clubs"] - 1) * spec["rounds"] + extra


def matches(spec):
    """Jogos por clube (mínimo e máximo) e total de jogos, sem os play-offs à parte."""
    regular = (spec["clubs"] - 1) * spec["rounds"]
    extra = [(size - 1) * rounds for size, rounds in spec["groups"]]
    grouped = sum(size for size, _ in spec["groups"])
    total = spec["clubs"] * regular // 2 + sum(size * (size - 1) * rounds // 2 for size, rounds in spec["groups"])
    per_club = [regular + e for e in extra] or [regular]
    if grouped < spec["clubs"] and spec["groups"] and "eliminatórias" not in spec["final"]:
        per_club.append(regular)  # clubes que ficam de fora da segunda fase
    return min(per_club), max(per_club), total


ROUND_WORDS = {1: "uma volta", 2: "duas voltas", 3: "três voltas", 4: "quatro voltas"}


def describe(spec):
    text = ROUND_WORDS[spec["rounds"]]
    if not spec["groups"]:
        return text
    if len(spec["groups"]) == 1:
        size, rounds = spec["groups"][0]
        return f"{text}; depois, os {size} primeiros jogam entre si a {ROUND_WORDS[rounds]}"
    parts = [f"{size} clubes a {ROUND_WORDS[rounds]}" for size, rounds in spec["groups"]]
    return f"{text}; depois, grupos: {', '.join(parts[:-1])} e {parts[-1]}"


def check(condition, message):
    if not condition:
        sys.exit("ERRO: " + message)


def validate():
    check(len(LEAGUES) == 38 and len({x["code"] for x in LEAGUES}) == 38, "são 38 países, sem repetições")
    check(set(POPULATION) | set(OTHER_POPULATION) == {x["code"] for x in LEAGUES}, "população em falta ou a mais")
    check(not set(POPULATION) & set(OTHER_POPULATION), "país com duas populações")
    for x in LEAGUES:
        for key, year in (("old", FIRST), ("new", LAST)):
            spec = x[key]
            low, high, _ = matches(spec)
            check((low, high) == (spec["min"], spec["max"]), f"{x['name']} {year}: a conta dá {low}–{high} jogos, a fonte {spec['min']}–{spec['max']}")
            check(sum(size for size, _ in spec["groups"]) <= spec["clubs"], f"{x['name']} {year}: grupos com clubes a mais")
            check(bool(spec["groups"]) == bool(spec["points"]), f"{x['name']} {year}: falta dizer o que acontece aos pontos")
            check(spec["trust"] in ("alta", "média", "baixa"), f"{x['name']} {year}: confiança")
            check(key == "old" or (spec["source"] and spec["url"].startswith("https://")), f"{x['name']}: falta a fonte de {year}")
            current = x["history"][0 if key == "old" else -1]
            check((current["clubs"], current["category"]) == (spec["clubs"], category(spec)), f"{x['name']} {year}: a história não bate certo com a época")
        starts = [p["from"] for p in x["history"]]
        check(starts[0] == FIRST and starts == sorted(set(starts)) and starts[-1] <= LAST, f"{x['name']}: história fora de ordem")


def population(code):
    if code in POPULATION:
        eurostat, value, status = POPULATION[code]
        return {"value": value, "date": JAN_2026, "status": status or "definitivo", "source": "Eurostat (tps00001)", "url": EUROSTAT, "note": POPULATION_NOTES.get(code, "")}
    value, date, status, source, url, note = OTHER_POPULATION[code]
    return {"value": value, "date": date, "status": status or "definitivo", "source": source, "url": url, "note": note}


def build():
    rows = []
    for x in LEAGUES:
        civil = bool(x.get("civil"))
        old, new, history = x["old"], x["new"], x["history"]
        clubs_changed, format_changed = old["clubs"] != new["clubs"], category(old) != category(new)
        change = {(True, True): "ambos", (True, False): "clubes", (False, True): "formato", (False, False): "nada"}[(clubs_changed, format_changed)]
        # O formato atual e o número atual de clubes, juntos, sem interrupção até hoje
        start = len(history) - 1
        while start > 0 and (history[start - 1]["clubs"], history[start - 1]["category"]) == (new["clubs"], category(new)):
            start -= 1  # só mudaram os grupos ou as voltas dentro do mesmo formato
        since = history[start]["from"]
        same_ends = change == "nada" and len(history) > 1
        middle = [p for p in history if (p["clubs"], p["category"]) not in ((old["clubs"], category(old)), (new["clubs"], category(new)))]
        middle += [p for i, p in enumerate(history) if 0 < i < len(history) - 1 and p not in middle]
        middle = sorted((p for p in middle if p["from"] < since), key=lambda p: p["from"])
        pop = population(x["code"])
        rows.append({"league": x, "civil": civil, "change": change, "since": since, "sameEnds": same_ends, "middle": middle, "population": pop,
                     "perClub": pop["value"] / new["clubs"]})
    for i, row in enumerate(sorted(rows, key=lambda r: r["perClub"]), 1):
        row["rank"] = i
    return rows


TREND = {}
GROUP_MOVES = {}
SHUFFLES = 10000
# Acima desta população, a relação com o número de clubes é bem mais fraca.
POPULOUS = 12_500_000
UK = ("ENG", "SCT", "WLS", "NIR")
GROUPS = ["Países pequenos, ligas pequenas", "Países médios, ligas médias", "Países médios, ligas grandes", "Países grandes, ligas grandes"]


def standardize(values):
    mean = sum(values) / len(values)
    deviation = math.sqrt(sum((v - mean) ** 2 for v in values) / len(values))
    return [(v - mean) / deviation for v in values]


def cluster(people, clubs, scale=math.log10, weight=1.0):
    """k-means com quatro grupos sobre a população (em logaritmo) e o número de clubes, ambos padronizados; a melhor de 200 partidas.
    Devolve o grupo de cada país, de 0 (menos população) a 3."""
    points = list(zip(standardize([scale(p) for p in people]), (weight * c for c in standardize(clubs))))
    best = None
    for seed in range(200):
        centres = random.Random(seed).sample(points, len(GROUPS))
        while True:
            groups = [min(range(len(centres)), key=lambda i: math.dist(p, centres[i])) for p in points]
            members = [[p for p, g in zip(points, groups) if g == i] for i in range(len(centres))]
            moved = [tuple(sum(axis) / len(m) for axis in zip(*m)) if m else centres[i] for i, m in enumerate(members)]
            if moved == centres:
                break
            centres = moved
        spread = sum(math.dist(p, centres[g]) ** 2 for p, g in zip(points, groups))
        if best is None or spread < best[0] - 1e-9:
            best = (spread, groups)
    groups = best[1]
    order = sorted(set(groups), key=lambda g: sum(math.log(p) for p, h in zip(people, groups) if h == g) / groups.count(g))
    return [order.index(g) for g in groups]


def add_groups(rows):
    """Põe em cada linha o grupo e se é de fronteira: se muda de grupo com outra escala, outro peso ou a população da Ucrânia de 2022."""
    people = [r["population"]["value"] for r in rows]
    clubs = [r["league"]["new"]["clubs"] for r in rows]
    base = cluster(people, clubs)
    ukraine = [UKRAINE_2022 if r["league"]["code"] == "UKR" else p for r, p in zip(rows, people)]
    others = [cluster(people, clubs, scale=lambda p: p), cluster(people, clubs, scale=math.sqrt), cluster(people, clubs, weight=0.7),
              cluster(people, clubs, weight=1.4), cluster(ukraine, clubs)]
    for i, r in enumerate(rows):
        r["group"] = base[i]
        r["edge"] = any(other[i] != base[i] for other in others)
    print("== Grupos por população e número de clubes")
    for g, name in enumerate(GROUPS):
        members = [r for r in rows if r["group"] == g]
        formats = Counter(category(r["league"]["new"]) for r in members)
        print(f"   {name} ({len(members)}): " + ", ".join(r["league"]["name"] for r in sorted(members, key=lambda r: r["population"]["value"])), dict(formats))
    moved = [sum(a != b for a, b in zip(base, o)) for o in others]
    GROUP_MOVES.update({"fewest": min(moved), "most": max(moved)})
    print("   de fronteira:", ", ".join(r["league"]["name"] for r in rows if r["edge"]), "| mudam em cada variante:", moved)


def slope_and_r2(points):
    """Declive e R² da regressão dos clubes sobre log2(milhões de habitantes), para uma lista de (população, clubes)."""
    x = [math.log2(p / 1e6) for p, _ in points]
    y = [c for _, c in points]
    mx, my = sum(x) / len(x), sum(y) / len(y)
    sxx, sxy = sum((a - mx) ** 2 for a in x), sum((a - mx) * (b - my) for a, b in zip(x, y))
    return sxy / sxx, sxy ** 2 / sxx / sum((b - my) ** 2 for b in y)


def trend_checks(rows):
    """As contas que o Método cita sobre a regressão e os grupos. Se deixarem de valer, o script para."""
    data = {r["league"]["code"]: (r["population"]["value"], r["league"]["new"]["clubs"]) for r in rows}
    without = lambda codes: slope_and_r2([v for code, v in data.items() if code not in codes])
    slope = slope_and_r2(list(data.values()))[0]
    one_out = [without({code})[0] for code in data]
    no_uk = without(UK)[0]
    ukraine = slope_and_r2([(UKRAINE_2022, v[1]) if code == "UKR" else v for code, v in data.items()])[0]
    populous = [v for v in data.values() if v[0] > POPULOUS]
    weak_slope, weak_r2 = slope_and_r2(populous)
    hits = lambda key: sum(max(Counter(category(r["league"]["new"]) for r in rows if key(r) == k).values()) for k in {key(r) for r in rows})
    by_clubs, by_group = hits(lambda r: r["league"]["new"]["clubs"]), hits(lambda r: r["group"])
    print(f"   declive sem um país: {min(one_out):.2f} a {max(one_out):.2f}; sem o Reino Unido: {no_uk:.2f}; Ucrânia de 2022: {ukraine:.2f}")
    print(f"   acima de {POPULOUS / 1e6} milhões ({len(populous)} países): declive {weak_slope:.2f}, R2 {weak_r2:.2f}")
    print(f"   formato certo só com o número de clubes: {by_clubs} de {len(rows)}; com os grupos: {by_group}")
    check(all(abs(s - slope) < 0.1 for s in [*one_out, no_uk, ukraine]), "a regressão já não é estável")
    check(weak_r2 < 0.4, "acima do limite a relação já não é bem mais fraca")
    check(by_clubs >= by_group, "os grupos já dizem mais sobre o formato do que o número de clubes")


def trend(rows):
    """Regressão linear do número de clubes sobre o logaritmo de base 2 da população: `slope` é o que muda quando a população duplica.
    O intervalo de 95% usa erros-padrão HC3 e t(36) = 2,028."""
    x = [math.log2(r["population"]["value"] / 1e6) for r in rows]
    y = [r["league"]["new"]["clubs"] for r in rows]
    n, mx, my = len(x), sum(x) / len(x), sum(y) / len(y)
    sxx = sum((v - mx) ** 2 for v in x)
    slope = sum((a - mx) * (b - my) for a, b in zip(x, y)) / sxx
    intercept = my - slope * mx
    residuals = [b - intercept - slope * a for a, b in zip(x, y)]
    r2 = 1 - sum(e * e for e in residuals) / sum((b - my) ** 2 for b in y)
    error = math.sqrt(sum(((a - mx) * e / (1 - 1 / n - (a - mx) ** 2 / sxx)) ** 2 for a, e in zip(x, residuals))) / sxx
    for r, a in zip(rows, x):
        r["expected"] = intercept + slope * a
    shuffled, generator, as_good = y[:], random.Random(1), 0
    for _ in range(SHUFFLES):
        generator.shuffle(shuffled)
        as_good += abs(sum((a - mx) * (b - my) for a, b in zip(x, shuffled)) / sxx) >= abs(slope)
    print(f"== Regressão: clubes = {intercept:.2f} + {slope:.2f} * log2(milhões); R2 {r2:.3f}; IC95 {slope - 2.028 * error:.2f} a {slope + 2.028 * error:.2f}; baralhamentos tão fortes: {as_good} em {SHUFFLES}")
    check(as_good == 0, "um baralhamento deu uma relação tão forte")
    trend_checks(rows)
    return {"intercept": round(intercept, 4), "perDoubling": round(slope, 4), "r2": round(r2, 4), "low": round(slope - 2.028 * error, 4), "high": round(slope + 2.028 * error, 4),
            "confidence": 95, "shuffles": SHUFFLES, "populous": POPULOUS, "ukLeagues": len(UK)}


def write_csv(name, header, rows):
    CSV_DIR.mkdir(parents=True, exist_ok=True)
    with open(CSV_DIR / name, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f, lineterminator="\n")
        writer.writerow(header)
        writer.writerows(rows)


def cite(name, url):
    return f"{name}, {url}. Consulta: {CONSULTED}"


def first_season_source(row):
    """A página da primeira época do modelo atual; se for a de 2026/27, a fonte dessa época."""
    x = row["league"]
    return cite("RSSSF", rsssf_url(x, row["since"])) if row["since"] < LAST else cite(x["new"]["source"], x["new"]["url"])


def write_outputs(rows, counts):
    seasons = []
    for r in rows:
        x = r["league"]
        for key, year in (("old", FIRST), ("new", LAST)):
            s = x[key]
            low, high, total = matches(s)
            name = x.get("oldLeague", x["league"]) if key == "old" else x["league"]
            source, url = (s["source"], s["url"]) if key == "new" else ("RSSSF", rsssf_url(x, FIRST))
            seasons.append([x["code"], x["name"], name, label(year, x), "ano civil" if r["civil"] else "verão a primavera", s["clubs"], CATEGORIES[category(s)], describe(s), s["rounds"],
                            len(s["groups"]) or "", "; ".join(f"{size}" for size, _ in s["groups"]), "; ".join(f"{n}" for _, n in s["groups"]), s["points"], low, high, total, s["final"], s["apart"], s["played"], s["trust"], cite(source, url)])
    write_csv("ligas-por-epoca.csv", ["codigo", "pais", "liga", "epoca", "calendario", "clubes", "formato", "descricao", "voltas_fase_regular", "grupos_segunda_fase", "clubes_por_grupo", "voltas_por_grupo",
              "pontos_transitam", "jogos_por_clube_min", "jogos_por_clube_max", "jogos_total", "nota_segunda_fase", "playoffs_que_nao_decidem_o_campeao", "previsto_e_jogado", "confianca", "fonte"], seasons)
    write_csv("mudancas.csv", ["codigo", "pais", "epoca_inicial", "epoca_final", "clubes_inicio", "clubes_fim", "diferenca", "formato_inicio", "formato_fim", "o_que_mudou", "primeira_epoca_do_modelo_atual",
              "mudancas_pelo_meio", "mudanca_ja_aprovada", "fonte"],
              [[r["league"]["code"], r["league"]["name"], label(FIRST, r["league"]), label(LAST, r["league"]), r["league"]["old"]["clubs"], r["league"]["new"]["clubs"],
                r["league"]["new"]["clubs"] - r["league"]["old"]["clubs"], CATEGORIES[category(r["league"]["old"])], CATEGORIES[category(r["league"]["new"])], r["change"],
                label(r["since"], r["league"]) if r["since"] > FIRST else f"igual desde {label(FIRST, r['league'])} ou antes",
                "; ".join(f"desde {label(p['from'], r['league'])}: {p['clubs']} clubes, {p['note']}" for p in r["middle"]),
                r["league"].get("next", ""), first_season_source(r) + (f"; {r['league']['nextUrl']}" if r["league"].get("next") else "")] for r in rows])
    write_csv("historico.csv", ["codigo", "pais", "desde", "ate", "clubes", "formato", "descricao", "fonte"],
              [[r["league"]["code"], r["league"]["name"], label(p["from"], r["league"]),
                label((r["league"]["history"][i + 1]["from"] - 1) if i + 1 < len(r["league"]["history"]) else LAST, r["league"]), p["clubs"], CATEGORIES[p["category"]], p["note"],
                cite("RSSSF", rsssf_url(r["league"], p["from"])) if p["from"] < LAST else cite(r["league"]["new"]["source"], r["league"]["new"]["url"])]
               for r in rows for i, p in enumerate(r["league"]["history"])])
    write_csv("populacao.csv", ["codigo", "pais", "populacao", "data_de_referencia", "estado", "clubes_2026_27", "habitantes_por_clube", "posicao_do_menor_para_o_maior", "nota", "fonte"],
              [[r["league"]["code"], r["league"]["name"], r["population"]["value"], r["population"]["date"], r["population"]["status"], r["league"]["new"]["clubs"], round(r["perClub"]), r["rank"],
                r["population"]["note"], cite(r["population"]["source"], r["population"]["url"])] for r in sorted(rows, key=lambda r: r["rank"])])
    write_csv("grupos.csv", ["codigo", "pais", "populacao", "clubes_2026_27", "formato_2026_27", "grupo", "de_fronteira", "clubes_pela_regressao", "fonte"],
              [[r["league"]["code"], r["league"]["name"], r["population"]["value"], r["league"]["new"]["clubs"], CATEGORIES[category(r["league"]["new"])], GROUPS[r["group"]],
                "sim" if r["edge"] else "não", f"{r['expected']:.1f}", f"Agrupamento e regressão de scripts/build-{SLUG}.py sobre populacao.csv. Consulta: {CONSULTED}"]
               for r in sorted(rows, key=lambda r: (r["group"], r["population"]["value"]))])
    own = f"Contagem de scripts/build-{SLUG}.py sobre ligas-por-epoca.csv. Consulta: {CONSULTED}"
    write_csv("contagens.csv", ["formato", "ligas_2016_17", "ligas_2026_27", "diferenca", "fonte"],
              [[CATEGORIES[c], counts["old"][c], counts["new"][c], counts["new"][c] - counts["old"][c], own] for c in CATEGORIES])

    def ts(value):
        return json.dumps(value, ensure_ascii=False)

    def ts_season(s, year, league):
        low, high, _ = matches(s)
        return {"season": label(year, league), "clubs": s["clubs"], "format": category(s), "rounds": s["rounds"], "groups": [{"clubs": size, "rounds": n} for size, n in s["groups"]],
                "points": {FULL: "full", HALF: "half", "": None}[s["points"]], "minGames": low, "maxGames": high, "description": describe(s), "note": s["final"] or None, "playoffsApart": s["apart"] or None,
                "playedNote": s["played"] or None}

    lines = []
    for r in rows:
        x = r["league"]
        lines.append("  " + ts({
            "code": x["code"], "country": x["name"], "league": x["league"], "calendarYear": r["civil"], "before": ts_season(x["old"], FIRST, x), "now": ts_season(x["new"], LAST, x),
            "change": r["change"], "since": label(r["since"], r["league"]) if r["since"] > FIRST else None, "sameEndsButChanged": r["sameEnds"], "group": r["group"], "groupEdge": r["edge"],
            "history": [{"from": label(p["from"], r["league"]), "clubs": p["clubs"], "format": p["category"], "description": p["note"]} for p in x["history"]],
            "next": x.get("next"), "population": r["population"]["value"], "populationDate": r["population"]["date"], "populationStatus": r["population"]["status"], "populationNote": r["population"]["note"] or None,
            "peoplePerClub": round(r["perClub"]), "peoplePerClubRank": r["rank"],
            "source": {"before": rsssf_url(x, FIRST), "now": x["new"]["url"], "nowName": x["new"]["source"], "confidence": x["new"]["trust"]}}) + ",")
    TS_OUT.parent.mkdir(parents=True, exist_ok=True)
    TS_OUT.write_text(f"""// Do not edit by hand. Gerado por scripts/build-{SLUG}.py a partir da RSSSF, de regulamentos e sites das ligas, do football-data.co.uk e do Eurostat.
// Consulta: {CONSULTED}.

/** Como se decide o campeão. `duas-voltas`: todos contra todos, em casa e fora. `mais-voltas`: três ou quatro voltas, sem
 * divisão. `fase-final`: depois da fase regular, os primeiros jogam entre si uma segunda fase que decide o título. */
export type LeagueFormat = 'duas-voltas' | 'mais-voltas' | 'fase-final'
export type LeagueChange = 'nada' | 'clubes' | 'formato' | 'ambos'

/**
 * `groups`: grupos da segunda fase, o do título primeiro. `points`: se os pontos da fase regular passam por inteiro (`full`) ou
 * a metade (`half`) para o grupo do título. `minGames`/`maxGames`: jogos previstos por clube, sem os play-offs de `playoffsApart`.
 */
export type LeagueSeason = {{
  season: string
  clubs: number
  format: LeagueFormat
  rounds: number
  groups: ReadonlyArray<{{ clubs: number; rounds: number }}>
  points: 'full' | 'half' | null
  minGames: number
  maxGames: number
  description: string
  note: string | null
  playoffsApart: string | null
  playedNote: string | null
}}

/**
 * `code`: ISO 3166-1 alfa-3; nos países do Reino Unido, o código do Natural Earth (ENG, SCT, WLS, NIR); no Kosovo, KOS.
 * `since`: primeira época do modelo atual, se mudou desde 2016/17. `sameEndsButChanged`: igual em 2016/17 e 2026/27, mas com
 * mudanças pelo meio (ver `history`). `group`: posição em `groupNames`. `groupEdge`: muda de grupo com outra forma de fazer a
 * conta. `peoplePerClubRank`: 1 é o país com menos habitantes por clube.
 */
export type League = {{
  code: string
  country: string
  league: string
  calendarYear: boolean
  before: LeagueSeason
  now: LeagueSeason
  change: LeagueChange
  since: string | null
  sameEndsButChanged: boolean
  group: number
  groupEdge: boolean
  history: ReadonlyArray<{{ from: string; clubs: number; format: LeagueFormat; description: string }}>
  next: string | null
  population: number
  populationDate: string
  populationStatus: string
  populationNote: string | null
  peoplePerClub: number
  peoplePerClubRank: number
  source: {{ before: string; now: string; nowName: string; confidence: 'alta' | 'média' | 'baixa' }}
}}

export const consulted = '{CONSULTED}'

/** Ligas com os clubes de 2026/27 contados também nos resultados do football-data.co.uk. */
export const leaguesCheckedInResults = {len(FD_LEAGUES)}

export const formatLabels: Readonly<Record<LeagueFormat, string>> = {ts(CATEGORIES)}

/** Grupos de países pela população e pelo número de clubes de 2026/27, do menos ao mais populoso. */
export const groupNames: readonly string[] = {ts(GROUPS)}

/** Países que mudam de grupo em cada outra forma de fazer a conta: o mínimo e o máximo. */
export const groupMoves = {ts(GROUP_MOVES)} as const

/** Regressão linear: clubes = intercept + perDoubling × log2(milhões de habitantes). `low` e `high`: intervalo de confiança do declive. */
export const clubsTrend = {ts(TREND)} as const

export const formatCounts: Readonly<Record<'before' | 'now', Readonly<Record<LeagueFormat, number>>>> = {ts({"before": {c: counts["old"][c] for c in CATEGORIES}, "now": {c: counts["new"][c] for c in CATEGORIES}})}

export const changeCounts: Readonly<Record<LeagueChange, number>> = {ts({c: counts["change"][c] for c in ("nada", "clubes", "formato", "ambos")})}

export const leagues: readonly League[] = [
{chr(10).join(lines)}
]
""", encoding="utf-8")


def report(rows, counts):
    names = lambda items: ", ".join(items) or "nenhum"
    print("== Formatos (2016/17 -> 2026/27)")
    for c in CATEGORIES:
        print(f"   {CATEGORIES[c]}: {counts['old'][c]} -> {counts['new'][c]}")
        for key in ("old", "new"):
            print(f"      {'2016/17' if key == 'old' else '2026/27'}:", names(f"{r['league']['name']} {r['league'][key]['clubs']}" for r in rows if category(r["league"][key]) == c))
    print("== O que mudou", dict(counts["change"]))
    for c in ("clubes", "formato", "ambos", "nada"):
        print(f"   {c}:", names(r["league"]["name"] for r in rows if r["change"] == c))
    print("   iguais nas pontas, com mudanças pelo meio:", names(r["league"]["name"] for r in rows if r["sameEnds"]))
    print("   sem qualquer mudança registada:", names(r["league"]["name"] for r in rows if len(r["league"]["history"]) == 1), sum(len(r["league"]["history"]) == 1 for r in rows))
    moves = Counter((category(r["league"]["old"]), category(r["league"]["new"])) for r in rows if category(r["league"]["old"]) != category(r["league"]["new"]))
    print("   trocas de formato:", {f"{a} -> {b}": n for (a, b), n in moves.items()})
    print("== Clubes")
    diff = [(r["league"]["new"]["clubs"] - r["league"]["old"]["clubs"], r["league"]["name"]) for r in rows]
    print("   mais:", sorted(d for d in diff if d[0] > 0), sum(d[0] > 0 for d in diff), "| menos:", sorted(d for d in diff if d[0] < 0), sum(d[0] < 0 for d in diff))
    for key in ("old", "new"):
        sizes = [r["league"][key]["clubs"] for r in rows]
        print("  ", key, "total", sum(sizes), "média", round(sum(sizes) / 38, 2), "mediana", sorted(sizes)[18:20], "distribuição", sorted(Counter(sizes).items()))
        table = {}
        for r in rows:
            table.setdefault(r["league"][key]["clubs"], Counter())[category(r["league"][key])] += 1
        print("      por tamanho:", {n: dict(table[n]) for n in sorted(table)})
        print("      jogos por clube:", min(champion_games(r["league"][key]) for r in rows), "a", max(champion_games(r["league"][key]) for r in rows), "(o campeão);",
              "mais de 34:", sum(champion_games(r["league"][key]) > 34 for r in rows), "menos de 34:", sum(champion_games(r["league"][key]) < 34 for r in rows))
        print("      18 clubes e duas voltas:", names(r["league"]["name"] for r in rows if r["league"][key]["clubs"] == 18 and category(r["league"][key]) == TWO))
        print("      pontos a metade:", names(r["league"]["name"] for r in rows if r["league"][key]["points"] == HALF))
    print("== Primeira época do modelo atual:", sorted((r["since"], r["league"]["name"]) for r in rows if r["since"] > FIRST))
    print("== Épocas com cada formato, por ano")
    for year in range(FIRST, LAST + 1):
        c = Counter([p for p in r["league"]["history"] if p["from"] <= year][-1]["category"] for r in rows)
        print("  ", label(year), dict(c), "18 clubes:", sum([p for p in r["league"]["history"] if p["from"] <= year][-1]["clubs"] == 18 for r in rows))
    print("== Habitantes por clube")
    for r in sorted(rows, key=lambda r: r["rank"]):
        print(f"   {r['rank']:2d}. {r['league']['name']}: {r['perClub']:,.0f} ({r['population']['value']:,} / {r['league']['new']['clubs']})")
    big = sorted((r["population"]["value"], r["league"]["name"]) for r in rows if r["league"]["new"]["clubs"] >= 18)
    print("   ligas com 18 ou mais clubes, por população:", big)
    print("   população de Portugal, do mais para o menos populoso:", sorted((-r["population"]["value"] for r in rows)).index(-POPULATION["PRT"][1]) + 1)
    print("   entre 9 e 12 milhões:", names(f"{r['league']['name']} {r['league']['new']['clubs']} {category(r['league']['new'])} {r['perClub']:,.0f}" for r in rows if 9e6 <= r["population"]["value"] <= 12e6))
    values = [r["perClub"] for r in rows]
    print("   mediana:", round((sorted(values)[18] + sorted(values)[19]) / 2), "| Ucrânia com a população de 2022:", round(UKRAINE_2022 / 16), "posição",
          1 + sum(r["perClub"] < UKRAINE_2022 / 16 for r in rows if r["league"]["code"] != "UKR"))
    print("   menos populosos:", sorted((r["population"]["value"], r["league"]["name"]) for r in rows)[:5])


def fetch(name, url, cache):
    path = Path(cache) / name if cache else None
    if path and path.exists():
        return path.read_bytes()
    time.sleep(PAUSE)
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; research-client)"})
    try:
        with urllib.request.urlopen(request, timeout=60, context=ssl.create_default_context()) as response:
            body = response.read()
    except urllib.error.HTTPError as error:
        if error.code != 404:
            raise
        body = b""  # sem página: guarda-se vazia para não repetir o pedido
    if path:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(body)
    return body


ROW = re.compile(r"^\s*(\d+)\.?\s*(.+?)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s*[-:]\s*(\d+)\s+(\d+)")


def first_tables(body, limit=6):
    """As primeiras tabelas de classificação de uma página da RSSSF: (clubes, jogos do primeiro)."""
    page = body.decode("utf-16") if body[:2] == b"\xff\xfe" else body.decode("cp1252", "replace")
    found, current, gap = [], [], 0
    for line in html.unescape(re.sub(r"<[^>]*>", "", page)).split("\n"):
        m = ROW.match(line)
        if m and int(m[3]) == int(m[4]) + int(m[5]) + int(m[6]):
            if current and int(m[1]) == 1:
                found.append(current)
                current = []
            current.append(int(m[3]))
            gap = 0
        elif current:
            gap += 1
            if gap > 4:
                found.append(current)
                current = []
    if current:
        found.append(current)
    return [(len(t), max(t)) for t in found[:limit]]


def verify(rows, cache):
    problems, compared, missing = [], 0, []
    for r in rows:
        x = r["league"]
        for year in range(FIRST, LAST + 1):
            url = rsssf_url(x, year)
            tables = first_tables(fetch(url.rsplit("/", 1)[1], url, cache))
            if not tables:
                missing.append(f"{x['name']} {label(year, x)}")
                continue
            compared += 1
            planned = [p for p in x["history"] if p["from"] <= year][-1]
            has_final = any(n < planned["clubs"] for n, _ in tables[1:])
            if tables[0][0] != planned["clubs"]:
                known = RSSSF_EXCEPTIONS.get((x["code"], year))
                problems.append(f"{'conhecido' if known else 'DIFERENÇA'}: {x['name']} {label(year, x)}: {tables[0][0]} clubes na tabela, {planned['clubs']} na história{' (' + known + ')' if known else ''}")
            if year == FIRST and x["code"] != "SVK":
                regular = (x["old"]["clubs"] - 1) * x["old"]["rounds"]
                check(tables[0][1] == regular, f"{x['name']} {year}: {tables[0][1]} jogos na fase regular da RSSSF, {regular} na conta")
            if planned["category"] == SPLIT and not has_final and year < LAST:
                problems.append(f"fase final prevista, sem tabela na página (pandemia ou eliminatórias): {x['name']} {label(year, x)}")
    print(f"== RSSSF: {compared} épocas comparadas; sem página ou sem tabela: {', '.join(missing) or 'nenhuma'}")
    print("   " + "\n   ".join(problems))
    check(not any(p.startswith("DIFERENÇA") for p in problems), "há diferenças por explicar entre a RSSSF e a história")
    for code, name in FD_LEAGUES.items():
        old_style = len(name) == 2 or name == "SP1" or name == "SC0"
        body = fetch(f"fd-{name}.csv", FOOTBALL_DATA + (f"mmz4281/2627/{name}.csv" if old_style else f"new/{name}.csv"), cache)
        games = Counter()
        for g in csv.DictReader(io.StringIO(body.decode("utf-8-sig", "replace"))):
            if old_style or g["Season"] in ("2026/2027", "2026"):
                games.update(t for t in (g.get("HomeTeam") or g.get("Home"), g.get("AwayTeam") or g.get("Away")) if t)
        clubs = sum(n > 2 for n in games.values())  # os clubes do play-off de permanência só têm um ou dois jogos
        expected = next(r["league"]["new"]["clubs"] for r in rows if r["league"]["code"] == code)
        check(clubs == expected, f"football-data.co.uk: {clubs} clubes em {code}, {expected} na tabela")
    print(f"== football-data.co.uk: o número de clubes de 2026/27 bate certo em {len(FD_LEAGUES)} ligas")
    data = json.loads(fetch("tps00001.json", EUROSTAT_API, cache))
    geo, times = data["dimension"]["geo"]["category"]["index"], data["dimension"]["time"]["category"]["index"]
    value = lambda country, year: data["value"].get(str(geo[country] * len(times) + times[year]))
    for code, (country, transcribed, _) in POPULATION.items():
        if value(country, "2026") != transcribed:
            print(f"   ATENÇÃO: o Eurostat reviu {code}: {transcribed} -> {value(country, '2026')}")
    check(value("TR", "2025") == OTHER_POPULATION["TUR"][0] and value("UA", "2022") == UKRAINE_2022, "Eurostat: Turquia ou Ucrânia")
    small = [c for c in ("LU", "IS", "ME") if value(c, "2026") < 1_000_000]
    check(len(small) == 3, "Luxemburgo, Islândia e Montenegro têm menos de um milhão")
    print("== Eurostat: comparado;", {c: value(c, "2026") for c in small}, "ficam de fora por terem menos de um milhão")


def main():
    cache = sys.argv[sys.argv.index("--cache") + 1] if "--cache" in sys.argv else None
    validate()
    rows = build()
    add_groups(rows)
    TREND.update(trend(rows))
    counts = {"old": Counter(category(r["league"]["old"]) for r in rows), "new": Counter(category(r["league"]["new"]) for r in rows), "change": Counter(r["change"] for r in rows)}
    if "--verificar" in sys.argv:
        verify(rows, cache)
    write_outputs(rows, counts)
    report(rows, counts)


if __name__ == "__main__":
    main()
