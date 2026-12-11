"""Build the data for the article on rain in mainland Portugal since 2000 (chuva-portugal).

Usage: python3 -I scripts/build-chuva-portugal.py [--cache DIR]

Standard library only. With --cache, downloads are read from (and written to) DIR. The ECA&D archive is a 1.9 GB zip:
only the station files used here are read from it, with HTTP range requests.

Inputs:
- IPMA, "Séries longas", aggregated series "Portugal Continental": monthly precipitation (mm), 1931–2020, embedded
  as JSON in the page (last_update 2021-09-16). About 50 stations, treated, validated and homogenised (IPMA).
- IPMA, monthly climate bulletins for mainland Portugal (PDF), 01/2021–12/2025, TRANSCRIBED below
  (MAINLAND_BULLETINS): mainland mean precipitation of the month as first published, with the link to each bulletin.
  The only overlap check kept here is the 2020 annual total (annual bulletin = series, 746.8 mm; asserted below).
  A monthly comparison for 2011–2020 made while transcribing was exploratory and is not reproduced here.
- IPMA, annual climate bulletins (PDF), 2020–2025, TRANSCRIBED below (ANNUAL_BULLETINS): mainland annual total.
- IPMA, monthly bulletins 01/2020–12/2025, district-capital table, TRANSCRIBED below (LISBOA_BULLETINS): monthly
  total at the Lisbon station shown in the table (Gago Coutinho until 05/2025, Geofísico from 06/2025; Relógio in
  04/2021 by IPMA's note). 12/2022: 368.4 mm from this table (00–24 UTC days); the same bulletin's
  monthly-records table gives 379.5 mm on 09–09 UTC climatological days. Used only for the 2020–2025 comparison with European capitals, flagged as such.
- IPMA, "Séries longas", monthly station series (xlsx, "Originais - Mensais") for Lisboa/Geofísico (535), Porto/Serra
  do Pilar (546), Coimbra/Geofísico (549), Beja (562), Bragança (575) and Faro (554): monthly precipitation (mm).
- IPMA, "Normais climatológicas 1991-2020": monthly normals per station (MRR: mm; MNDRR1 and MNDRR10: mean number of
  days with precipitation ≥ 1 mm and ≥ 10 mm), embedded as JSON in the page.
- ECA&D (European Climate Assessment & Dataset, KNMI), blended daily precipitation series (ECA_blend_rr.zip, file
  created 11-11-2026): Portuguese stations contributed by IPMA (Lisboa/Geofísico 1863–03/2020, Porto/Pedras Rubras,
  Coimbra/Geofísico, Beja and Bragança 1940–2010) and the European capitals (CAPITALS), from their national services.
- ERA5 reanalysis (ECMWF/Copernicus) daily precipitation through the Open-Meteo archive API, nearest 0.25° cell to each
  station: used ONLY to test whether a reanalysis could replace missing observations (it can't; see validation CSV).

Definitions:
- Rain day: daily precipitation ≥ 1.0 mm (WMO convention, the same threshold IPMA uses in its normals, MNDRR1).
- Daily series: a year counts only if it has at least 360 valid days (ECA&D quality flag 0) and every month at least
  27; "suspect" days (flag 1) count as missing. Shares of rain days are rain days / valid days.
- Monthly station series: a year counts only with 12 months.
- Mainland annual total: 1931–2020 from the series ("Annual" = sum of the months, checked); 2021–2025 the annual
  bulletin value (the sum of the first-published monthly values differs by 0.0–2.3 mm; both are written).
- Normal 1991-2020 of the mainland: mean of the 30 annual (or monthly) values of the series.

Outputs:
- apps/web/public/data/chuva-portugal/*.csv
- apps/web/src/app/(public)/publicacoes/chuva-portugal/chuva-portugal-data.ts
"""

import csv
import json
import math
import re
import ssl
import struct
import sys
import time
import urllib.error
import urllib.request
import zlib
from pathlib import Path
from xml.etree import ElementTree as ET
import zipfile
import io

ROOT = Path(__file__).resolve().parent.parent
SLUG = "chuva-portugal"
CSV_DIR = ROOT / "apps" / "web" / "public" / "data" / SLUG
TS_OUT = ROOT / "apps" / "web" / "src" / "app" / "(public)" / "publicacoes" / SLUG / f"{SLUG}-data.ts"

CONSULTED = "2026-12-08"
SERIES_URL = "https://www.ipma.pt/pt/oclima/series.longas/"
STATION_XLSX = "https://api.ipma.pt/open-data/observation/climate/monthly-long-series/{}-tx-tn-prec.xlsx"
NORMALS_URL = "https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/"
ECAD_ZIP = "https://knmi-ecad-assets-prd.s3.amazonaws.com/download/ECA_blend_rr.zip"
ECAD_PAGE = "https://www.ecad.eu/dailydata/predefinedseries.php"
ERA5_URL = ("https://archive-api.open-meteo.com/v1/archive?latitude={lat}&longitude={lon}&start_date=2000-01-01"
            "&end_date=2025-12-31&daily=precipitation_sum&models=era5&timezone=GMT")
MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"]
MONTH_KEYS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
NORMAL = (1991, 2020)
FIRST, LAST = 2000, 2025
RAIN_MM = 1.0

# Cidades portuguesas: estação das séries mensais do IPMA (xlsx), estação das normais 1991-2020, série diária ECA&D,
# e coordenadas da estação (para a célula ERA5).
CITIES = [
    # chave, nome, xlsx, nome da estação xlsx, normais, nome normais, ECA&D STAID, nome ECA&D, lat, lon
    ("lisboa", "Lisboa", "535", "Lisboa/Geofísico", "535", "Lisboa/Geofísico", 214, "Lisboa/Geofísico", 38.7189, -9.1497),
    ("porto", "Porto", "546", "Porto/Serra do Pilar", "545", "Porto/Pedras Rubras", 215, "Porto/Pedras Rubras", 41.2333, -8.6806),
    ("coimbra", "Coimbra", "549", "Coimbra/Geofísico", "707", "Coimbra/Bencanta", 213, "Coimbra/Geofísico", 40.2131, -8.4550),
    ("braganca", "Bragança", "575", "Bragança", "575", "Bragança", 212, "Bragança", 41.8036, -6.7428),
    ("beja", "Beja", "562", "Beja", "562", "Beja", 211, "Beja", 38.0256, -7.8669),
    ("faro", "Faro", "554", "Faro", "554", "Faro", None, None, 37.0144, -7.9658),
]

# Capitais europeias com série diária completa em 2000–2025 no ECA&D, de fontes dos serviços nacionais.
# Fora: Roma (sem 2024 em todas as estações de Roma no ECA&D), Bruxelas e Atenas (sem série recente no ECA&D).
CAPITALS = [
    ("madrid", "Madrid", 230, "Madrid/Retiro", 40.4117, -3.6781),
    ("paris", "Paris", 11249, "Paris/Orly", 48.7167, 2.3842),
    ("londres", "Londres", 1860, "Londres/Heathrow", 51.4789, -0.4489),
    ("berlim", "Berlim", 41, "Berlim/Dahlem", 52.4639, 13.3017),
    ("amesterdao", "Amesterdão", 593, "Amesterdão/Schiphol", 52.3156, 4.7903),
    ("dublin", "Dublin", 121, "Dublin/Phoenix Park", 53.3639, -6.3192),
    ("viena", "Viena", 16, "Viena/Hohe Warte", 48.2483, 16.3564),
    ("copenhaga", "Copenhaga", 25254, "Copenhaga/aeroporto", 55.6139, 12.6456),
    ("estocolmo", "Estocolmo", 10, "Estocolmo", 59.35, 18.05),
    ("varsovia", "Varsóvia", 209, "Varsóvia/Okecie", 52.1628, 20.9608),
    ("budapeste", "Budapeste", 64, "Budapeste", 47.5108, 19.0281),
]

# Só para o conjunto de 1991–2020 (V4 com as capitais de distrito): Roma tem série completa em 1991–2020 no Collegio
# Romano (falha 2024, por isso não entra em CAPITALS). Atenas (Hellinikon, Tatoi) e Bruxelas (nenhuma estação da região
# de Bruxelas no ECA&D) ficam de fora também aqui.
CAPITALS_1991_2020_EXTRA = [("roma", "Roma", 16926, "Roma/Collegio Romano", 41.8981, 12.4806)]

B = "https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/"
FICHA = "https://www.ipma.pt/bin/file.data/climate-normal/cn_91-20_{}.pdf"

# Capitais de distrito e das regiões autónomas: estação das normais 1991-2020 do IPMA (número no JSON da página das
# normais, ou None se a estação só tem ficha em PDF) e nota «Série híbrida» lida em «Observações» de cada ficha
# (transcrito a 2026-12-09). Leiria e Viana do Castelo não têm normal 1991-2020 publicada pelo IPMA.
DISTRICT_CAPITALS = [
    # cidade, região, número no JSON, ficha, série híbrida na ficha
    ("Aveiro", "Continente", "702", "AVEIRO", True),
    ("Beja", "Continente", "562", "BEJA", True),
    ("Braga", "Continente", "622", "BRAGA_MERELIM", True),
    ("Bragança", "Continente", "575", "BRAGANCA", True),
    ("Castelo Branco", "Continente", "570", "CASTELO_BRANCO", True),
    ("Coimbra", "Continente", "707", "COIMBRA_BENCANTA", True),
    ("Évora", "Continente", "558", "EVORA", True),
    ("Faro", "Continente", "554", "FARO", True),
    ("Guarda", "Continente", "683", "GUARDA", True),
    ("Leiria", "Continente", None, None, None),
    ("Lisboa", "Continente", "535", "LISBOA_GEOFISICO", True),
    ("Portalegre", "Continente", "571", "PORTALEGRE", True),
    ("Porto", "Continente", "545", "PORTO_PEDRAS_RUBRAS", True),
    ("Santarém", "Continente", "734", "SANTAREM_FONTE_BOA", True),
    ("Setúbal", "Continente", "770", "SETUBAL", True),
    ("Viana do Castelo", "Continente", None, None, None),
    ("Vila Real", "Continente", "567", "VILA_REAL", True),
    ("Viseu", "Continente", "560", "VISEU", True),
    ("Funchal", "Madeira", "522", "FUNCHAL", False),
    ("Ponta Delgada", "Açores", "513", "PONTA_DELGADA_OBSERVATORIO", True),
    ("Angra do Heroísmo", "Açores", "511", "ANGRA_DO_HEROISMO_OBSERVATORIO", True),
    ("Horta", "Açores", None, "HORTA_OBSERVATORIO", True),
]
# Horta não está no JSON da página das normais: valores anuais transcritos da ficha (Prec [mm] e P ≥ 1 mm, coluna «Ano»).
HORTA_FICHA = {"station": "Horta / Observatório Príncipe Alberto do Mónaco", "mm": 1087.2, "rainDays": 129.1,
               "lat": 38.53, "lon": -28.63}

# IPMA, boletins climatológicos mensais de Portugal continental (PDF), transcritos a 2026-12-08.
# (ano, mês): (precipitação média do continente no mês, mm, como publicada; ligação).
# 10/2025: o resumo da p. 1 diz 86.9 mm e o texto da precipitação diz 86.4 mm com desvio de -22.8 mm; usa-se 86.4
# (86.4 + 22.8 = 109.2 mm = normal 1991-2020 de outubro calculada aqui a partir da série, ver verificação).
MAINLAND_BULLETINS = {
    (2021,  1): (90.8, B + "20210211/aPfaiebjulFVnnmyDJPz/cli_20210101_20210131_pcl_mm_co_pt.pdf"),
    (2021,  2): (158.7, B + "20210305/xylwaQfUBlDztnuOIbSi/cli_20210201_20210228_pcl_mm_co_pt.pdf"),
    (2021,  3): (15.3, B + "20210409/rnppiqrUQoYFEKmGCyBZ/cli_20210301_20210331_pcl_mm_co_pt.pdf"),
    (2021,  4): (82.5, B + "20210507/URlRamBfRUsvkSWMGywb/cli_20210401_20210430_pcl_mm_co_pt.pdf"),
    (2021,  5): (32.8, B + "20210608/WpYeuJvGSnPknfRCbKQK/cli_20210501_20210531_pcl_mm_co_pt.pdf"),
    (2021,  6): (30.8, B + "20210708/yZweLHhxCJVkUlbDRXXV/cli_20210601_20210630_pcl_mm_co_pt.pdf"),
    (2021,  7): (3.7, B + "20210805/yudZqyGxYwQzlGLXQcEr/cli_20210701_20210731_pcl_mm_co_pt.pdf"),
    (2021,  8): (3.8, B + "20210909/HTjBPEfkSiKofzagtkPf/cli_20210801_20210831_pcl_mm_co_pt.pdf"),
    (2021,  9): (66.8, B + "20211008/neVVvRXzOqCzXRZouPRB/cli_20210901_20210930_pcl_mm_co_pt.pdf"),
    (2021, 10): (87.7, B + "20211105/nnUCVwguhliiqKOJlzXk/cli_20211001_20211031_pcl_mm_co_pt.pdf"),
    (2021, 11): (18.9, B + "20211207/EflJizZEllJqeKWDmYro/cli_20211101_20211130_pcl_mm_co_pt.pdf"),
    (2021, 12): (93.4, B + "20220111/GlXmpSVunjRTuUjEfgMI/cli_20211201_20211231_pcl_mm_co_pt.pdf"),
    (2022,  1): (13.9, B + "20220204/FGdTvyAzNYKcsCOxBZMy/cli_20220101_20220131_pcl_mm_co_pt.pdf"),
    (2022,  2): (10.3, B + "20220310/SwIlXADgyXIcWQnvaLam/cli_20220201_20220228_pcl_mm_co_pt.pdf"),
    (2022,  3): (102.5, B + "20220407/IXJMGPpwzbjpiLtSWkEA/cli_20220301_20220331_pcl_mm_co_pt.pdf"),
    (2022,  4): (58.3, B + "20230111/rfvdImWuaOfCTUdYTfYh/cli_20220401_20220430_pcl_mm_co_pt.pdf"),
    (2022,  5): (8.9, B + "20220608/doEOrQOHPDDWhISEKCGO/cli_20220501_20220531_pcl_mm_co_pt.pdf"),
    (2022,  6): (22.1, B + "20221215/HExtYhcLxAMVFuAniUOz/cli_20220601_20220630_pcl_mm_co_pt.pdf"),
    (2022,  7): (3.0, B + "20230111/WJZHMhaokqkoozKEywXg/cli_20220701_20220731_pcl_mm_co_pt.pdf"),
    (2022,  8): (2.7, B + "20221215/XkimekZiRjnNpHtOyLEK/cli_20220801_20220831_pcl_mm_co_pt.pdf"),
    (2022,  9): (66.5, B + "20221215/ZLkbnudYyDLhcPWcoMIR/cli_20220901_20220930_pcl_mm_co_pt.pdf"),
    (2022, 10): (121.2, B + "20230102/WSbIqqvsKzjxSzwXiHlF/cli_20221001_20221031_pcl_mm_co_pt.pdf"),
    (2022, 11): (138.7, B + "20230111/frNnZPSJyLMdYqXfiEEn/cli_20221101_20221130_pcl_mm_co_pt.pdf"),
    (2022, 12): (250.4, B + "20230125/bzjZPwxraQOvFwEExFwF/cli_20221201_20221231_pcl_mm_co_pt.pdf"),
    (2023,  1): (104.1, B + "20230210/WovMDCpnrijMOrTOSoXM/cli_20230101_20230131_pcl_mm_co_pt.pdf"),
    (2023,  2): (10.7, B + "20230307/NuFJcyledGEfrNzWqjOV/cli_20230201_20230228_pcl_mm_co_pt.pdf"),
    (2023,  3): (47.9, B + "20230411/GJKPewvBJsCZnOHtiQlh/cli_20230301_20230331_pcl_mm_co_pt.pdf"),
    (2023,  4): (18.2, B + "20230509/mWDFUZwEUUvQeBnjiPcO/cli_20230401_20230430_pcl_mm_co_pt.pdf"),
    (2023,  5): (34.8, B + "20230608/HIeulsozSGsoOCwaCRNy/cli_20230501_20230531_pcl_mm_co_pt.pdf"),
    (2023,  6): (47.9, B + "20230717/ZQkjnhfUWhuApWrfqBDi/cli_20230601_20230630_pcl_mm_co_pt.pdf"),
    (2023,  7): (3.0, B + "20230818/ZQRgvNqxmCrIhftWtqiF/cli_20230701_20230731_pcl_mm_co_pt.pdf"),
    (2023,  8): (3.7, B + "20230908/FFXYNHtFtktOuzKSGRjD/cli_20230801_20230831_pcl_mm_co_pt.pdf"),
    (2023,  9): (69.1, B + "20240625/QcpAHczqVFIBHHwEmQyZ/cli_20230901_20230930_pcl_mm_co_pt.pdf"),
    (2023, 10): (215.7, B + "20231220/SSdDIPOdEJrinqQNcefS/cli_20231001_20231031_pcl_mm_co_pt.pdf"),
    (2023, 11): (122.2, B + "20240112/fqmKTZvFYWzSIRQgQozH/cli_20231101_20231130_pcl_mm_co_pt.pdf"),
    (2023, 12): (58.5, B + "20240208/zySgbaSZIUbkrPsuHwOL/cli_20231201_20231231_pcl_mm_co_pt.pdf"),
    (2024,  1): (123.4, B + "20250218/IgXodWvNlEXBKbQrxBLS/cli_20240101_20240131_pcl_mm_co_pt.pdf"),
    (2024,  2): (103.9, B + "20241128/tHbCybGpEYVXeYuQlUbD/cli_20240201_20250228_pcl_mm_co_pt.pdf"),
    (2024,  3): (177.8, B + "20240412/cmzpfbYAMoFvSGMxYtxE/cli_20240301_20240331_pcl_mm_co_pt.pdf"),
    (2024,  4): (43.5, B + "20251016/wLUkIrsYkuuNhzqoNCxJ/cli_20240401_20240430_pcl_mm_co_pt.pdf"),
    (2024,  5): (33.5, B + "20251016/kSUwhpKqneRqYLnbTeyJ/cli_20240501_20240531_pcl_mm_co_pt.pdf"),
    (2024,  6): (42.2, B + "20240705/yYcuLCUjkmpdWaNWQxex/cli_20240601_20240630_pcl_mm_co_pt.pdf"),
    (2024,  7): (10.1, B + "20240812/WMgGtBdBEwuAdIQAbYjI/cli_20240701_20240731_pcl_mm_co_pt.pdf"),
    (2024,  8): (0.7, B + "20251016/qxZSUfssKMsiLFirsaEQ/cli_20240801_20240831_pcl_mm_co_pt.pdf"),
    (2024,  9): (32.9, B + "20241014/bvQSEXijYHNrXPeZjolz/cli_20240901_20240930_pcl_mm_co_pt.pdf"),
    (2024, 10): (148.7, B + "20241114/QhhNEkFiNdvgxClYVkfB/cli_20241001_20241031_pcl_mm_co_pt.pdf"),
    (2024, 11): (67.1, B + "20241216/IOGHDAloSsmLOarOqtKh/cli_20241101_20241130_pcl_mm_co_pt.pdf"),
    (2024, 12): (15.9, B + "20250110/SyxQDQZZBCLXhPtjyFPs/cli_20241201_20241231_pcl_mm_co_pt.pdf"),
    (2025,  1): (190.3, B + "20250217/dkCjUJxCQtuRnGfWuqYn/cli_20250101_20250131_pcl_mm_co_pt.pdf"),
    (2025,  2): (64.2, B + "20250404/TVonbLUfHnASiFUQHROu/cli_20250201_20250228_pcl_mm_co_pt.pdf"),
    (2025,  3): (177.5, B + "20250416/iSytUIgthfFEAZmhrapA/cli_20250301_20250331_pcl_mm_co_pt.pdf"),
    (2025,  4): (108.7, B + "20250519/zcEoxNjQqDdwJgRDffpg/cli_20250401_20250430_pcl_mm_co_pt.pdf"),
    (2025,  5): (42.3, B + "20250616/IvWmkgTamdGgZQUYxJoU/cli_20250501_20250531_pcl_mm_co_pt.pdf"),
    (2025,  6): (4.9, B + "20250721/bSdLZAZThHLdMJajLbQZ/cli_20250601_20250630_pcl_mm_co_pt.pdf"),
    (2025,  7): (3.3, B + "20250819/pLcNzNZCHDvzKVTQiiWW/cli_20250701_20250731_pcl_mm_co_pt.pdf"),
    (2025,  8): (3.0, B + "20250918/ZcafqRKykNSKqDFJmsEK/cli_20250801_20250831_pcl_mm_co_pt.pdf"),
    (2025,  9): (25.8, B + "20251017/ESfJVueTcEBeobiKCDjy/cli_20250901_20250930_pcl_mm_co_pt.pdf"),
    (2025, 10): (86.4, B + "20251114/yMMHwmhGxZmLmqIWsIHS/cli_20251001_20251031_pcl_mm_co_pt.pdf"),
    (2025, 11): (202.9, B + "20251216/nuQFZUDOljWvdSfctvEg/cli_20251101_20251130_pcl_mm_co_pt.pdf"),
    (2025, 12): (157.8, B + "20260114/QxxYOSqOoUJzqNSJuYqt/cli_20251201_20251231_pcl_mm_co_pt.pdf"),
}

# IPMA, boletins climatológicos anuais (PDF), transcritos: ano: (precipitação total anual do continente, mm; ligação).
ANNUAL_BULLETINS = {
    2020: (746.8, B + "20210819/LFIMMoMGFYtEbLbCHRTw/cli_20200101_20201231_pcl_aa_po_pt.pdf"),
    2021: (684.6, B + "20220114/OsDbAwhZGBQbebLJSLoA/cli_20211201_20211231_pcl_aa_co_pt.pdf"),
    2022: (797.6, B + "20230328/RLuazVlyZulVPByQUNey/cli_20220101_20221231_pcl_aa_co_pt.pdf"),
    2023: (735.8, B + "20240325/NJwiNVXlahTAVKioLFka/cli_20231201_20231231_pcl_aa_co_pt.pdf"),
    2024: (799.2, B + "20251127/doppsRVLJJpnqeqUkuzF/cli_20241201_20251231_pcl_aa_co_pt.pdf"),
    # Reeditado a 2026-11-09 com o mesmo valor (1064.8 mm; 1.ª edição: 20260107/bYIapfotvfBekUtpAuud).
    2025: (1064.8, B + "20261109/gUGpDBOpwsfOzIULcCAJ/cli_20251229_20261231_pcl_aa_co_pt.pdf"),
}
# Anomalia anual publicada no boletim de 2025 (em relação a 1991-2020), para conferir a normal calculada aqui.
ANNUAL_2025_ANOMALY = 245.1

# IPMA, boletins mensais, «Resumo mensal relativo às capitais de distrito», coluna RR (mm), linha de Lisboa,
# transcritos a 2026-12-08: (ano, mês): (mm, estação indicada no boletim, ligação).
# 04/2021: nota do boletim «Falha no valor de precipitação, valor apresentado corresponde à estação de Lisboa/Relógio».
LISBOA_BULLETINS = {
    (2020,  1): (52.8, "Lisboa/G. Coutinho", B + "20200214/BEGzqweyksCjzjUAIArQ/cli_20200101_20200131_pcl_mm_co_pt.pdf"),
    (2020,  2): (8.4, "Lisboa/G. Coutinho", B + "20200317/YDtMPXJqwCRMxZXdHKhI/cli_20200201_20200229_pcl_mm_co_pt.pdf"),
    (2020,  3): (15.6, "Lisboa/G. Coutinho", B + "20200414/TpvHRgQAbBhQFDygCNSr/cli_20200301_20200331_pcl_mm_co_pt.pdf"),
    (2020,  4): (139.4, "Lisboa/G. Coutinho", B + "20200507/oCTuTXeIUTsZKCvKOJOP/cli_20200401_20200430_pcl_mm_co_pt.pdf"),
    (2020,  5): (53.9, "Lisboa/G. Coutinho", B + "20200617/ikazmLBHcRAEJjYONHBw/cli_20200501_20200531_pcl_mm_co_pt.pdf"),
    (2020,  6): (1.6, "Lisboa/G. Coutinho", B + "20200703/acIselpUySbAEBeLxMQr/cli_20200601_20200731_pcl_mm_co_pt.pdf"),
    (2020,  7): (1.1, "Lisboa/G. Coutinho", B + "20200806/QjVTABosEPrZtOOiteHA/cli_20200701_20200731_pcl_mm_co_pt.pdf"),
    (2020,  8): (1.4, "Lisboa/G. Coutinho", B + "20201002/ZlyHWzqHwKfAzdgVnEqX/cli_20200801_20200831_pcl_mm_co_pt.pdf"),
    (2020,  9): (20.3, "Lisboa/G. Coutinho", B + "20201007/HMKBOLtTSGDcATYMcrNg/cli_20200901_20200930_pcl_mm_co_pt.pdf"),
    (2020, 10): (92.9, "Lisboa/G. Coutinho", B + "20201106/fpOqZBjxLFYFeIifIbjJ/cli_20201001_20201031_pcl_mm_co_pt.pdf"),
    (2020, 11): (80.6, "Lisboa/G. Coutinho", B + "20201207/DsfTVWwbcqCqLwluIAAv/cli_20201101_20201130_pcl_mm_co_pt.pdf"),
    (2020, 12): (95.9, "Lisboa/G. Coutinho", B + "20210111/UwuDMONSgntiZjWYKOcP/cli_20201201_20201231_pcl_mm_co_pt.pdf"),
    (2021,  1): (58.0, "Lisboa/G. Coutinho", B + "20210211/aPfaiebjulFVnnmyDJPz/cli_20210101_20210131_pcl_mm_co_pt.pdf"),
    (2021,  2): (106.7, "Lisboa/G. Coutinho", B + "20210305/xylwaQfUBlDztnuOIbSi/cli_20210201_20210228_pcl_mm_co_pt.pdf"),
    (2021,  3): (15.7, "Lisboa/G. Coutinho", B + "20210409/rnppiqrUQoYFEKmGCyBZ/cli_20210301_20210331_pcl_mm_co_pt.pdf"),
    (2021,  4): (69.3, "Lisboa/Relógio", B + "20210507/URlRamBfRUsvkSWMGywb/cli_20210401_20210430_pcl_mm_co_pt.pdf"),
    (2021,  5): (17.6, "Lisboa/G. Coutinho", B + "20210608/WpYeuJvGSnPknfRCbKQK/cli_20210501_20210531_pcl_mm_co_pt.pdf"),
    (2021,  6): (6.4, "Lisboa/G. Coutinho", B + "20210708/yZweLHhxCJVkUlbDRXXV/cli_20210601_20210630_pcl_mm_co_pt.pdf"),
    (2021,  7): (0.3, "Lisboa/G. Coutinho", B + "20210805/yudZqyGxYwQzlGLXQcEr/cli_20210701_20210731_pcl_mm_co_pt.pdf"),
    (2021,  8): (0.0, "Lisboa/G. Coutinho", B + "20210909/HTjBPEfkSiKofzagtkPf/cli_20210801_20210831_pcl_mm_co_pt.pdf"),
    (2021,  9): (26.6, "Lisboa/G. Coutinho", B + "20211008/neVVvRXzOqCzXRZouPRB/cli_20210901_20210930_pcl_mm_co_pt.pdf"),
    (2021, 10): (52.5, "Lisboa/G. Coutinho", B + "20211105/nnUCVwguhliiqKOJlzXk/cli_20211001_20211031_pcl_mm_co_pt.pdf"),
    (2021, 11): (16.3, "Lisboa/G. Coutinho", B + "20211207/EflJizZEllJqeKWDmYro/cli_20211101_20211130_pcl_mm_co_pt.pdf"),
    (2021, 12): (100.0, "Lisboa/G. Coutinho", B + "20220111/GlXmpSVunjRTuUjEfgMI/cli_20211201_20211231_pcl_mm_co_pt.pdf"),
    (2022,  1): (5.1, "Lisboa/G. Coutinho", B + "20220204/FGdTvyAzNYKcsCOxBZMy/cli_20220101_20220131_pcl_mm_co_pt.pdf"),
    (2022,  2): (0.6, "Lisboa/G. Coutinho", B + "20220310/SwIlXADgyXIcWQnvaLam/cli_20220201_20220228_pcl_mm_co_pt.pdf"),
    (2022,  3): (81.5, "Lisboa/G. Coutinho", B + "20220407/IXJMGPpwzbjpiLtSWkEA/cli_20220301_20220331_pcl_mm_co_pt.pdf"),
    (2022,  4): (34.9, "Lisboa/G. Coutinho", B + "20230111/rfvdImWuaOfCTUdYTfYh/cli_20220401_20220430_pcl_mm_co_pt.pdf"),
    (2022,  5): (5.3, "Lisboa/G. Coutinho", B + "20220608/doEOrQOHPDDWhISEKCGO/cli_20220501_20220531_pcl_mm_co_pt.pdf"),
    (2022,  6): (5.8, "Lisboa/G. Coutinho", B + "20221215/HExtYhcLxAMVFuAniUOz/cli_20220601_20220630_pcl_mm_co_pt.pdf"),
    (2022,  7): (0.0, "Lisboa/G. Coutinho", B + "20230111/WJZHMhaokqkoozKEywXg/cli_20220701_20220731_pcl_mm_co_pt.pdf"),
    (2022,  8): (0.0, "Lisboa/G. Coutinho", B + "20221215/XkimekZiRjnNpHtOyLEK/cli_20220801_20220831_pcl_mm_co_pt.pdf"),
    (2022,  9): (79.3, "Lisboa/G. Coutinho", B + "20221215/ZLkbnudYyDLhcPWcoMIR/cli_20220901_20220930_pcl_mm_co_pt.pdf"),
    (2022, 10): (102.6, "Lisboa/G. Coutinho", B + "20230102/WSbIqqvsKzjxSzwXiHlF/cli_20221001_20221031_pcl_mm_co_pt.pdf"),
    (2022, 11): (89.0, "Lisboa/G. Coutinho", B + "20230111/frNnZPSJyLMdYqXfiEEn/cli_20221101_20221130_pcl_mm_co_pt.pdf"),
    (2022, 12): (368.4, "Lisboa/G. Coutinho", B + "20230125/bzjZPwxraQOvFwEExFwF/cli_20221201_20221231_pcl_mm_co_pt.pdf"),
    (2023,  1): (61.1, "Lisboa/G. Coutinho", B + "20230210/WovMDCpnrijMOrTOSoXM/cli_20230101_20230131_pcl_mm_co_pt.pdf"),
    (2023,  2): (2.2, "Lisboa/G. Coutinho", B + "20230307/NuFJcyledGEfrNzWqjOV/cli_20230201_20230228_pcl_mm_co_pt.pdf"),
    (2023,  3): (25.4, "Lisboa/G. Coutinho", B + "20230411/GJKPewvBJsCZnOHtiQlh/cli_20230301_20230331_pcl_mm_co_pt.pdf"),
    (2023,  4): (9.8, "Lisboa/G. Coutinho", B + "20230509/mWDFUZwEUUvQeBnjiPcO/cli_20230401_20230430_pcl_mm_co_pt.pdf"),
    (2023,  5): (16.6, "Lisboa/G. Coutinho", B + "20230608/HIeulsozSGsoOCwaCRNy/cli_20230501_20230531_pcl_mm_co_pt.pdf"),
    (2023,  6): (28.4, "Lisboa/G. Coutinho", B + "20230717/ZQkjnhfUWhuApWrfqBDi/cli_20230601_20230630_pcl_mm_co_pt.pdf"),
    (2023,  7): (0.0, "Lisboa/G. Coutinho", B + "20230818/ZQRgvNqxmCrIhftWtqiF/cli_20230701_20230731_pcl_mm_co_pt.pdf"),
    (2023,  8): (0.1, "Lisboa/G. Coutinho", B + "20230908/FFXYNHtFtktOuzKSGRjD/cli_20230801_20230831_pcl_mm_co_pt.pdf"),
    (2023,  9): (68.6, "Lisboa/G. Coutinho", B + "20240625/QcpAHczqVFIBHHwEmQyZ/cli_20230901_20230930_pcl_mm_co_pt.pdf"),
    (2023, 10): (131.6, "Lisboa/G. Coutinho", B + "20231220/SSdDIPOdEJrinqQNcefS/cli_20231001_20231031_pcl_mm_co_pt.pdf"),
    (2023, 11): (102.4, "Lisboa/G. Coutinho", B + "20240112/fqmKTZvFYWzSIRQgQozH/cli_20231101_20231130_pcl_mm_co_pt.pdf"),
    (2023, 12): (36.6, "Lisboa/G. Coutinho", B + "20240208/zySgbaSZIUbkrPsuHwOL/cli_20231201_20231231_pcl_mm_co_pt.pdf"),
    (2024,  1): (119.9, "Lisboa/G. Coutinho", B + "20250218/IgXodWvNlEXBKbQrxBLS/cli_20240101_20240131_pcl_mm_co_pt.pdf"),
    (2024,  2): (81.2, "Lisboa/G. Coutinho", B + "20241128/tHbCybGpEYVXeYuQlUbD/cli_20240201_20250228_pcl_mm_co_pt.pdf"),
    (2024,  3): (177.4, "Lisboa/G. Coutinho", B + "20240412/cmzpfbYAMoFvSGMxYtxE/cli_20240301_20240331_pcl_mm_co_pt.pdf"),
    (2024,  4): (18.7, "Lisboa/G. Coutinho", B + "20251016/wLUkIrsYkuuNhzqoNCxJ/cli_20240401_20240430_pcl_mm_co_pt.pdf"),
    (2024,  5): (2.4, "Lisboa/G. Coutinho", B + "20251016/kSUwhpKqneRqYLnbTeyJ/cli_20240501_20240531_pcl_mm_co_pt.pdf"),
    (2024,  6): (26.7, "Lisboa/G. Coutinho", B + "20240705/yYcuLCUjkmpdWaNWQxex/cli_20240601_20240630_pcl_mm_co_pt.pdf"),
    (2024,  7): (2.2, "Lisboa/G. Coutinho", B + "20240812/WMgGtBdBEwuAdIQAbYjI/cli_20240701_20240731_pcl_mm_co_pt.pdf"),
    (2024,  8): (0.1, "Lisboa/G. Coutinho", B + "20251016/qxZSUfssKMsiLFirsaEQ/cli_20240801_20240831_pcl_mm_co_pt.pdf"),
    (2024,  9): (10.8, "Lisboa/G. Coutinho", B + "20241014/bvQSEXijYHNrXPeZjolz/cli_20240901_20240930_pcl_mm_co_pt.pdf"),
    (2024, 10): (79.0, "Lisboa/G. Coutinho", B + "20241114/QhhNEkFiNdvgxClYVkfB/cli_20241001_20241031_pcl_mm_co_pt.pdf"),
    (2024, 11): (50.1, "Lisboa/G. Coutinho", B + "20241216/IOGHDAloSsmLOarOqtKh/cli_20241101_20241130_pcl_mm_co_pt.pdf"),
    (2024, 12): (13.6, "Lisboa/G. Coutinho", B + "20250110/SyxQDQZZBCLXhPtjyFPs/cli_20241201_20241231_pcl_mm_co_pt.pdf"),
    (2025,  1): (153.1, "Lisboa/G. Coutinho", B + "20250217/dkCjUJxCQtuRnGfWuqYn/cli_20250101_20250131_pcl_mm_co_pt.pdf"),
    (2025,  2): (134.7, "Lisboa/G. Coutinho", B + "20250404/TVonbLUfHnASiFUQHROu/cli_20250201_20250228_pcl_mm_co_pt.pdf"),
    (2025,  3): (192.0, "Lisboa/G. Coutinho", B + "20250416/iSytUIgthfFEAZmhrapA/cli_20250301_20250331_pcl_mm_co_pt.pdf"),
    (2025,  4): (125.4, "Lisboa/G. Coutinho", B + "20250519/zcEoxNjQqDdwJgRDffpg/cli_20250401_20250430_pcl_mm_co_pt.pdf"),
    (2025,  5): (18.8, "Lisboa/G. Coutinho", B + "20250616/IvWmkgTamdGgZQUYxJoU/cli_20250501_20250531_pcl_mm_co_pt.pdf"),
    (2025,  6): (0.3, "Lisboa/I. Geofísico", B + "20250721/bSdLZAZThHLdMJajLbQZ/cli_20250601_20250630_pcl_mm_co_pt.pdf"),
    (2025,  7): (2.5, "Lisboa/I. Geofísico", B + "20250819/pLcNzNZCHDvzKVTQiiWW/cli_20250701_20250731_pcl_mm_co_pt.pdf"),
    (2025,  8): (0.1, "Lisboa/I. Geofísico", B + "20250918/ZcafqRKykNSKqDFJmsEK/cli_20250801_20250831_pcl_mm_co_pt.pdf"),
    (2025,  9): (24.8, "Lisboa/I. Geofísico", B + "20251017/ESfJVueTcEBeobiKCDjy/cli_20250901_20250930_pcl_mm_co_pt.pdf"),
    (2025, 10): (93.2, "Lisboa/I. Geofísico", B + "20251114/yMMHwmhGxZmLmqIWsIHS/cli_20251001_20251031_pcl_mm_co_pt.pdf"),
    (2025, 11): (176.0, "Lisboa/I. Geofísico", B + "20251216/nuQFZUDOljWvdSfctvEg/cli_20251101_20251130_pcl_mm_co_pt.pdf"),
    (2025, 12): (161.2, "Lisboa/I. Geofísico", B + "20260114/QxxYOSqOoUJzqNSJuYqt/cli_20251201_20251231_pcl_mm_co_pt.pdf"),
}


def fetch(url, cache, name, headers=None, retries=4):
    path = Path(cache) / name if cache else None
    if path and path.exists():
        return path.read_bytes()
    for attempt in range(retries):
        try:
            request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (a-bunch-of-dados)", **(headers or {})})
            with urllib.request.urlopen(request, timeout=600, context=ssl.create_default_context()) as response:
                body = response.read()
            break
        except urllib.error.HTTPError as error:  # Open-Meteo limita pedidos seguidos (429)
            if error.code != 429 or attempt == retries - 1:
                raise
            time.sleep(30 * (attempt + 1))
    if path:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(body)
    return body


def remote_zip_members(url, names, cache):
    """Lê ficheiros de um zip remoto com pedidos HTTP Range (diretório central + cada membro)."""
    out, missing = {}, []
    for name in names:
        path = Path(cache) / f"ecad-{name}" if cache else None
        if path and path.exists():
            out[name] = path.read_bytes()
        else:
            missing.append(name)
    if not missing:
        return out

    def get(start, end):
        req = urllib.request.Request(url, headers={"Range": f"bytes={start}-{end}", "User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=600, context=ssl.create_default_context()) as response:
            return response.read()

    head = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(head, timeout=60, context=ssl.create_default_context()) as response:
        size = int(response.headers["Content-Length"])
    tail = get(size - 65558, size - 1)
    i = tail.rfind(b"PK\x05\x06")
    _, _, _, _, _, cd_size, cd_off, _ = struct.unpack("<IHHHHIIH", tail[i:i + 22])
    cd = get(cd_off, cd_off + cd_size - 1)
    entries, p = {}, 0
    while p < len(cd):
        fields = struct.unpack("<IHHHHHHIIIHHHHHII", cd[p:p + 46])
        assert fields[0] == 0x02014B50
        fnl, exl, cml = fields[10], fields[11], fields[12]
        entries[cd[p + 46:p + 46 + fnl].decode("latin-1")] = (fields[4], fields[8], fields[9], fields[16])
        p += 46 + fnl + exl + cml
    for name in missing:
        method, csize, usize, off = entries[name]
        local = get(off, off + 29)
        fnl, exl = struct.unpack("<HH", local[26:30])
        data = get(off + 30 + fnl + exl, off + 30 + fnl + exl + csize - 1)
        raw = zlib.decompress(data, -15) if method == 8 else data
        assert len(raw) == usize, name
        out[name] = raw
        if cache:
            (Path(cache) / f"ecad-{name}").write_bytes(raw)
    return out


def read_xlsx(body):
    ns = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
    z = zipfile.ZipFile(io.BytesIO(body))
    shared = []
    if "xl/sharedStrings.xml" in z.namelist():
        for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall("m:si", ns):
            shared.append("".join(t.text or "" for t in si.iter("{%s}t" % ns["m"])))
    names = [s.get("name") for s in ET.fromstring(z.read("xl/workbook.xml")).find("m:sheets", ns)]
    sheets = {}
    for i, name in enumerate(names, 1):
        rows = []
        for r in ET.fromstring(z.read(f"xl/worksheets/sheet{i}.xml")).iter("{%s}row" % ns["m"]):
            row = {}
            for c in r.findall("m:c", ns):
                col = re.match(r"[A-Z]+", c.get("r")).group()
                v = c.find("m:v", ns)
                row[col] = None if v is None else (shared[int(v.text)] if c.get("t") == "s" else v.text)
            rows.append(row)
        sheets[name] = rows
    return sheets


def parse_ecad(body):
    """Série diária ECA&D: {data 'AAAA-MM-DD': (mm ou None, fonte)}."""
    text = body.decode("latin-1")
    days = {}
    for line in text.splitlines():
        parts = [x.strip() for x in line.split(",")]
        if len(parts) != 5 or not parts[0].isdigit():
            continue
        d, rr, q = parts[2], int(parts[3]), int(parts[4])
        key = f"{d[:4]}-{d[4:6]}-{d[6:]}"
        days[key] = (rr / 10 if q == 0 else None, parts[1])
    header = next((l for l in text.splitlines() if l.startswith("This is the blended series")), "")
    return days, header.strip()


def days_in_month(y, m):
    return [31, 29 if (y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)) else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]


def yearly_from_daily(days, year, months=range(1, 13)):
    """Total, dias ≥ 1 mm e dias válidos de um ano; None se incompleto (regra na docstring)."""
    valid = rain = 0
    total = wet_total = 0.0
    for m in months:
        vm = 0
        for d in range(1, days_in_month(year, m) + 1):
            v = days.get(f"{year}-{m:02d}-{d:02d}", (None, ""))[0]
            if v is None:
                continue
            vm += 1
            total += v
            rain += v >= RAIN_MM
            wet_total += v if v >= RAIN_MM else 0.0
        if vm < 27:
            return None
        valid += vm
    if len(months) == 12 and valid < 360:
        return None
    return {"mm": total, "rainDays": rain, "validDays": valid, "wetDaysMm": wet_total,
            "expectedDays": sum(days_in_month(year, m) for m in months)}


def write_csv(name, header, rows):
    CSV_DIR.mkdir(parents=True, exist_ok=True)
    with open(CSV_DIR / name, "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(header)
        writer.writerows(rows)


def r1(x):
    return None if x is None else round(x + 0.0, 1)


def r2(x):
    return None if x is None else round(x + 0.0, 2)


# --- Estatística (biblioteca padrão)
def mean(xs):
    return sum(xs) / len(xs)


def sd(xs):
    m = mean(xs)
    return math.sqrt(sum((x - m) ** 2 for x in xs) / (len(xs) - 1))


def _betacf(a, b, x):
    qab, qap, qam = a + b, a + 1, a - 1
    c, d = 1.0, 1 - qab * x / qap
    d = 1 / d if abs(d) > 1e-30 else 1e30
    h = d
    for m in range(1, 300):
        m2 = 2 * m
        aa = m * (b - m) * x / ((qam + m2) * (a + m2))
        d = 1 + aa * d
        d = 1 / d if abs(d) > 1e-30 else 1e30
        c = 1 + aa / c if abs(c) > 1e-30 else 1e30
        h *= d * c
        aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2))
        d = 1 + aa * d
        d = 1 / d if abs(d) > 1e-30 else 1e30
        c = 1 + aa / c if abs(c) > 1e-30 else 1e30
        h *= d * c
        if abs(d * c - 1) < 1e-12:
            break
    return h


def t_cdf(t, df):
    x = df / (df + t * t)
    lbeta = math.lgamma(df / 2) + math.lgamma(0.5) - math.lgamma(df / 2 + 0.5)
    front = math.exp(math.log(x) * df / 2 + math.log(1 - x) * 0.5 - lbeta)
    if x < (df / 2 + 1) / (df / 2 + 0.5 + 2):
        ib = front * _betacf(df / 2, 0.5, x) / (df / 2)
    else:
        ib = 1 - front * _betacf(0.5, df / 2, 1 - x) / 0.5
    return 1 - 0.5 * ib if t >= 0 else 0.5 * ib


def t_quantile(p, df):
    lo, hi = 0.0, 50.0
    for _ in range(200):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if t_cdf(mid, df) < p else (lo, mid)
    return (lo + hi) / 2


def trend(points):
    """Declive linear (OLS) com IC 95 %, p bilateral, Mann-Kendall e declive de Sen. Unidades: por década."""
    xs = [p[0] for p in points]
    ys = [p[1] for p in points]
    n = len(xs)
    mx, my = mean(xs), mean(ys)
    sxx = sum((x - mx) ** 2 for x in xs)
    slope = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sxx
    resid = [y - (my + slope * (x - mx)) for x, y in zip(xs, ys)]
    se = math.sqrt(sum(e * e for e in resid) / (n - 2) / sxx)
    tq = t_quantile(0.975, n - 2)
    tstat = slope / se if se else float("inf")
    p_ols = 2 * (1 - t_cdf(abs(tstat), n - 2))
    s = sum((ys[j] > ys[i]) - (ys[j] < ys[i]) for i in range(n) for j in range(i + 1, n))
    var_s = n * (n - 1) * (2 * n + 5) / 18
    z = 0 if s == 0 else (s - (1 if s > 0 else -1)) / math.sqrt(var_s)
    p_mk = math.erfc(abs(z) / math.sqrt(2))
    slopes = sorted((ys[j] - ys[i]) / (xs[j] - xs[i]) for i in range(n) for j in range(i + 1, n))
    k = len(slopes)
    sen = slopes[k // 2] if k % 2 else (slopes[k // 2 - 1] + slopes[k // 2]) / 2
    return {"n": n, "from": xs[0], "to": xs[-1], "slopePerDecade": slope * 10, "ci95Low": (slope - tq * se) * 10,
            "ci95High": (slope + tq * se) * 10, "pOls": p_ols, "mannKendallP": p_mk, "senPerDecade": sen * 10,
            "mean": my, "sd": sd(ys), "fittedChange": slope * (xs[-1] - xs[0])}


def rank_desc(values, target_year):
    ordered = sorted(values.items(), key=lambda kv: -kv[1])
    return [y for y, _ in ordered].index(target_year) + 1


def main():
    cache = sys.argv[sys.argv.index("--cache") + 1] if "--cache" in sys.argv else None
    summary = {}

    # ------------------------------------------------------------------ Continente: série longa + boletins
    html = fetch(SERIES_URL, cache, "ipma-series-longas.html").decode("utf-8")
    start = html.index("var data = {") + len("var data = ")
    data, _ = json.JSONDecoder().raw_decode(html[start:])
    assert data["md"]["Station number"] == "PT100", data["md"]
    series_updated = data["last_update"][:10]
    monthly, annual, annual_months_sum = {}, {}, {}
    for row in data["prec"]:
        y = int(row["year"])
        vals = [row[k] for k in MONTH_KEYS_EN]
        for m, v in enumerate(vals, 1):
            monthly[(y, m)] = {"mm": v, "origin": "série longa", "status": "definitivo", "source": SERIES_URL}
        assert abs(sum(vals) - row["Annual"]) <= 0.15, (y, sum(vals), row["Annual"])
        annual[y] = {"mm": row["Annual"], "origin": "série longa", "status": "definitivo", "source": SERIES_URL}
        annual_months_sum[y] = sum(vals)
    assert min(annual) == 1931 and max(annual) == 2020 and len(monthly) == 90 * 12
    for (y, m), (v, url) in sorted(MAINLAND_BULLETINS.items()):
        assert (y, m) not in monthly
        monthly[(y, m)] = {"mm": v, "origin": "boletim mensal", "status": "provisório", "source": url}
    assert all((y, m) in monthly for y in range(1931, LAST + 1) for m in range(1, 13))
    annual_check = []
    for y, (v, url) in sorted(ANNUAL_BULLETINS.items()):
        msum = sum(monthly[(y, m)]["mm"] for m in range(1, 13))
        annual_check.append((y, v, round(msum, 1), round(msum - v, 1), url))
        if y > 2020:
            annual[y] = {"mm": v, "origin": "boletim anual", "status": "provisório", "source": url}
            annual_months_sum[y] = msum
        else:
            assert abs(annual[y]["mm"] - v) < 0.05, (y, annual[y], v)
    years = list(range(1931, LAST + 1))
    ann = {y: annual[y]["mm"] for y in years}

    normal_annual = mean([ann[y] for y in range(NORMAL[0], NORMAL[1] + 1)])
    normal_month = {m: mean([monthly[(y, m)]["mm"] for y in range(NORMAL[0], NORMAL[1] + 1)]) for m in range(1, 13)}
    implied_2025_normal = ANNUAL_BULLETINS[2025][0] - ANNUAL_2025_ANOMALY
    assert abs(implied_2025_normal - normal_annual) < 1.0, (implied_2025_normal, normal_annual)
    assert abs(normal_month[10] - (86.4 + 22.8)) < 0.15, normal_month[10]

    write_csv("chuva-continente-mensal.csv",
              ["ano", "mes", "precipitacao_mm", "normal_1991_2020_mm", "percentagem_normal", "origem", "estado", "fonte",
               "consulta"],
              [[y, m, monthly[(y, m)]["mm"], r1(normal_month[m]), round(100 * monthly[(y, m)]["mm"] / normal_month[m]),
                monthly[(y, m)]["origin"], monthly[(y, m)]["status"], monthly[(y, m)]["source"], CONSULTED]
               for y in years for m in range(1, 13)])
    annual_rows, annual_ts = [], []
    for y in years:
        a = annual[y]
        rk = rank_desc(ann, y)
        annual_rows.append([y, a["mm"], r1(annual_months_sum[y]), r1(a["mm"] - normal_annual),
                            round(100 * a["mm"] / normal_annual), rk, len(years) + 1 - rk, a["origin"], a["status"],
                            a["source"], CONSULTED])
        annual_ts.append({"year": y, "mm": a["mm"], "anomaly": r1(a["mm"] - normal_annual),
                          "pctNormal": round(100 * a["mm"] / normal_annual), "provisional": a["status"] == "provisório"})
    write_csv("chuva-continente-anual.csv",
              ["ano", "precipitacao_mm", "soma_meses_mm", "anomalia_1991_2020_mm", "percentagem_normal",
               "posicao_mais_chuvoso_desde_1931", "posicao_mais_seco_desde_1931", "origem", "estado", "fonte", "consulta"],
              annual_rows)

    # Tendências e variabilidade do continente
    windows = [(2000, 2025), (2000, 2024), (2001, 2025), (2000, 2022), (2005, 2025), (2000, 2012), (2013, 2025),
               (1931, 2025), (1961, 2025), (1967, 2016), (1961, 1990), (1991, 2020), (2000, 2020)]
    trends = {f"{a}-{b}": trend([(y, ann[y]) for y in range(a, b + 1)]) for a, b in windows}
    write_csv("tendencias-continente.csv",
              ["periodo", "anos", "media_mm", "desvio_padrao_mm", "declive_mm_por_decada", "ic95_inferior", "ic95_superior",
               "p_ols", "p_mann_kendall", "declive_sen_mm_por_decada", "variacao_ajustada_no_periodo_mm", "fonte", "consulta"],
              [[k, t["n"], r1(t["mean"]), r1(t["sd"]), r1(t["slopePerDecade"]), r1(t["ci95Low"]), r1(t["ci95High"]),
                round(t["pOls"], 3), round(t["mannKendallP"], 3), r1(t["senPerDecade"]), r1(t["fittedChange"]),
                "IPMA, série Portugal Continental 1931–2020 + boletins anuais 2021–2025 (provisórios)", CONSULTED]
               for k, t in trends.items()])
    # V1 em % da normal 1991-2020: cada ano e as tendências (declive e IC95 em mm ÷ normal × 100; é a mesma regressão).
    pct_rows, pct_ts = [], []
    for y in range(FIRST, LAST + 1):
        pct = 100 * ann[y] / normal_annual
        prov = annual[y]["status"] == "provisório"
        pct_rows.append([y, ann[y], round(pct, 2), round(pct - 100, 2), "provisório" if prov else "definitivo",
                         annual[y]["source"], CONSULTED])
        pct_ts.append({"year": y, "mm": ann[y], "pctNormal": round(pct, 2), "provisional": prov})
    write_csv("chuva-continente-percentagem-normal.csv",
              ["ano", "precipitacao_mm", "percentagem_normal_1991_2020", "desvio_pontos_percentuais", "estado", "fonte",
               "consulta"], pct_rows)
    pct_trends = {}
    for key in ("2000-2025", "2000-2020", "1931-2025"):
        t = trends[key]
        pct_trends[key] = {k: round(100 * t[k] / normal_annual, 2) for k in
                           ("slopePerDecade", "ci95Low", "ci95High", "senPerDecade", "fittedChange")}
        pct_trends[key]["meanPctNormal"] = round(100 * t["mean"] / normal_annual, 1)
        pct_trends[key]["pOls"] = round(t["pOls"], 3)
    # V2 em % da normal: todos os anos 1931–2025 (separador «anos») e as médias por década (separador «décadas»).
    long_pct_rows, long_pct_ts = [], []
    for y in years:
        prov = annual[y]["status"] == "provisório"
        long_pct_rows.append([y, ann[y], round(100 * ann[y] / normal_annual, 2), "provisório" if prov else "definitivo",
                              annual[y]["source"], CONSULTED])
        long_pct_ts.append({"year": y, "pctNormal": round(100 * ann[y] / normal_annual, 2), "provisional": prov})
    write_csv("chuva-continente-percentagem-normal-1931-2025.csv",
              ["ano", "precipitacao_mm", "percentagem_normal_1991_2020", "estado", "fonte", "consulta"], long_pct_rows)
    period_means = {}
    for a, b in [(1931, 1960), (1961, 1990), (1931, 1990), (1991, 2020), (2000, 2025), (2000, 2012), (2013, 2025),
                 (2016, 2025), (1966, 1975), (1967, 1976), (1991, 1999), (2000, 2020), (2021, 2025), (1974, 1999)]:
        period_means[f"{a}-{b}"] = mean([ann[y] for y in range(a, b + 1)])
    decades = {f"{d}s": mean([ann[y] for y in range(d, d + 10)]) for d in range(1931 // 10 * 10 + 10, 2020, 10)}
    # Médias por década para todas as décadas da série: 1931–1939 (9 anos) e 2020–2025 (6 anos) são incompletas.
    decade_rows, decade_ts = [], []
    for d in range(1930, LAST + 1, 10):
        ys = [y for y in range(max(d, 1931), min(d + 9, LAST) + 1)]
        prov = any(annual[y]["status"] == "provisório" for y in ys)
        decade_rows.append([f"{ys[0]}-{ys[-1]}", len(ys), r1(mean([ann[y] for y in ys])), "sim" if len(ys) < 10 else "não",
                            "provisório (2021–2025)" if prov else "definitivo",
                            "IPMA, série Portugal Continental 1931–2020 + boletins anuais 2021–2025", CONSULTED])
        decade_ts.append({"decade": d, "from": ys[0], "to": ys[-1], "years": len(ys), "mm": r1(mean([ann[y] for y in ys])),
                          "partial": len(ys) < 10, "provisional": prov})
    write_csv("chuva-continente-decadas.csv",
              ["decada", "anos", "media_mm", "decada_incompleta", "estado", "fonte", "consulta"], decade_rows)
    decade_pct_ts = [{**d, "pctNormal": round(100 * mean([ann[y] for y in range(d["from"], d["to"] + 1)]) / normal_annual, 2)}
                     for d in decade_ts]
    write_csv("chuva-continente-decadas-percentagem-normal.csv",
              ["decada", "anos", "media_mm", "percentagem_normal_1991_2020", "decada_incompleta", "estado", "fonte", "consulta"],
              [[f"{d['from']}-{d['to']}", d["years"], d["mm"], d["pctNormal"], "sim" if d["partial"] else "não",
                "provisório (2021–2025)" if d["provisional"] else "definitivo",
                "IPMA, série Portugal Continental 1931–2020 + boletins anuais 2021–2025; média ÷ normal 1991-2020", CONSULTED]
               for d in decade_pct_ts])
    since = {y: ann[y] for y in range(FIRST, LAST + 1)}
    s_vals = list(since.values())
    driest = sorted(since, key=since.get)[:5]
    wettest = sorted(since, key=since.get, reverse=True)[:5]
    below = [y for y in since if since[y] < normal_annual]
    normal_7100 = mean([ann[y] for y in range(1971, 2001)])
    below_7100_2002_2021 = sum(1 for y in range(2002, 2022) if ann[y] < normal_7100)
    yoy = sorted(abs(ann[y] - ann[y - 1]) for y in range(FIRST + 1, LAST + 1))
    # Extremos: quantos dos 10 anos mais secos (e mais chuvosos) desde 1931 caem em 2000–2025, e a probabilidade de
    # isso acontecer por acaso se todos os anos fossem trocáveis (hipergeométrica: 95 anos, 26 recentes, 10 tirados).
    n_years, n_recent = len(years), LAST - FIRST + 1
    driest10 = sorted(ann, key=ann.get)[:10]
    wettest10 = sorted(ann, key=ann.get, reverse=True)[:10]
    k_dry = sum(y >= FIRST for y in driest10)
    p_dry = sum(math.comb(n_recent, k) * math.comb(n_years - n_recent, 10 - k) for k in range(k_dry, 11)) / math.comb(n_years, 10)
    summary["mainland"] = {
        "normal1991to2020": r1(normal_annual), "normal1971to2000": r1(normal_7100),
        "implied2025Normal": r1(implied_2025_normal),
        "mean2000to2025": r1(mean(s_vals)), "sd2000to2025": r1(sd(s_vals)),
        "min2000to2025": {"year": driest[0], "mm": since[driest[0]]},
        "max2000to2025": {"year": wettest[0], "mm": since[wettest[0]]},
        "driest5": [{"year": y, "mm": since[y], "rankDriestSince1931": len(years) + 1 - rank_desc(ann, y)} for y in driest],
        "wettest5": [{"year": y, "mm": since[y], "rankWettestSince1931": rank_desc(ann, y)} for y in wettest],
        "yearsBelowNormal2000to2025": len(below), "yearsBelowNormalList": below,
        "yearsBelow1971to2000Normal2002to2021": below_7100_2002_2021,
        "medianYearToYearChange": r1(yoy[len(yoy) // 2] if len(yoy) % 2 else (yoy[len(yoy) // 2 - 1] + yoy[len(yoy) // 2]) / 2),
        "maxYearToYearChange": r1(yoy[-1]),
        "rangeMm2000to2025": r1(max(s_vals) - min(s_vals)), "rangeRatio2000to2025": r2(max(s_vals) / min(s_vals)),
        "driest10Since1931": driest10, "wettest10Since1931": wettest10,
        "driest10PctNormal": [{"year": y, "mm": ann[y], "pctNormal": round(100 * ann[y] / normal_annual, 2)} for y in driest10],
        "periodMeansPctNormal": {f"{a}-{b}": round(100 * mean([ann[y] for y in range(a, b + 1)]) / normal_annual, 2)
                                 for a, b in [(1991, 1999), (2000, 2020), (2021, 2025), (1974, 1999), (2000, 2025)]},
        "medianYearToYearChangePctNormal": round(100 * (yoy[len(yoy) // 2] if len(yoy) % 2 else (yoy[len(yoy) // 2 - 1] + yoy[len(yoy) // 2]) / 2) / normal_annual, 2),
        "maxYearToYearChangePctNormal": round(100 * yoy[-1] / normal_annual, 2),
        "driest10In2000to2025": k_dry, "wettest10In2000to2025": sum(y >= FIRST for y in wettest10),
        "expectedIn10ByChance": r1(10 * n_recent / n_years), "pDriest10ByChance": round(p_dry, 4),
        "periodMeans": {k: r1(v) for k, v in period_means.items()},
        "decadeMeans": {k: r1(v) for k, v in decades.items()},
        "trends": {k: {kk: (round(vv, 3) if isinstance(vv, float) else vv) for kk, vv in t.items()} for k, t in trends.items()},
        "trendsPctNormal": pct_trends,
    }
    # Calendário do continente: normal, média 2000–2025, mínimo e máximo de cada mês desde 2000
    month_rows, month_ts = [], []
    for m in range(1, 13):
        vals = {y: monthly[(y, m)]["mm"] for y in range(FIRST, LAST + 1)}
        lo, hi = min(vals, key=vals.get), max(vals, key=vals.get)
        month_rows.append([m, MONTHS[m - 1], r1(normal_month[m]), r1(mean(list(vals.values()))), vals[lo], lo, vals[hi], hi,
                           "IPMA, série Portugal Continental + boletins mensais 2021–2025 (provisórios)", CONSULTED])
        month_ts.append({"month": m, "label": MONTHS[m - 1], "normal": r1(normal_month[m]),
                         "mean2000to2025": r1(mean(list(vals.values()))), "min": vals[lo], "minYear": lo, "max": vals[hi],
                         "maxYear": hi})
    write_csv("chuva-continente-calendario.csv",
              ["mes", "mes_nome", "normal_1991_2020_mm", "media_2000_2025_mm", "minimo_desde_2000_mm", "ano_minimo",
               "maximo_desde_2000_mm", "ano_maximo", "fonte", "consulta"], month_rows)
    # Parte da normal anual que cai de outubro a março
    summary["mainlandWetSeason"] = {"octToMarShareOfNormal": r2(sum(normal_month[m] for m in (10, 11, 12, 1, 2, 3)) / normal_annual)}

    # ------------------------------------------------------------------ Normais 1991-2020 das estações
    nhtml = fetch(NORMALS_URL, cache, "ipma-normais-1991-2020.html").decode("utf-8")
    stations = {s["NUM"]: s for s in (json.loads(x) for x in re.findall(r'\{"NUM":"\d+".*?\}(?=\s*[,\]])', nhtml))}
    up = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"]
    normal_rows, normal_ts = [], []
    for key, name, _, _, nnum, nname, *_ in CITIES:
        s = stations[nnum]
        for i, mon in enumerate(up + ["ANO"]):
            mm, d1, d10 = float(s["MRR" + mon]), float(s["MNDRR1" + mon]), float(s["MNDRR10" + mon])
            ndays = 365.25 if mon == "ANO" else [31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][i]
            normal_rows.append([name, nnum, s["NOME"], 0 if mon == "ANO" else i + 1, mm, d1, d10, round(100 * d1 / ndays, 1),
                                r1(mm / d1) if d1 else None, f"IPMA, Normais climatológicas 1991-2020 ({NORMALS_URL})", CONSULTED])
            normal_ts.append({"city": key, "name": name, "station": s["NOME"], "month": 0 if mon == "ANO" else i + 1,
                              "mm": mm, "rainDays": d1, "heavyDays": d10, "pctRainDays": round(100 * d1 / ndays, 1)})
    write_csv("normais-1991-2020-cidades.csv",
              ["cidade", "numero_estacao", "estacao", "mes", "precipitacao_mm", "dias_rr_1mm", "dias_rr_10mm",
               "percentagem_dias_chuva", "mm_por_dia_de_chuva", "fonte", "consulta"], normal_rows)

    # Capitais de distrito e das regiões autónomas (V4, camada portuguesa): normais 1991-2020 do IPMA.
    dc_rows, dc_ts = [], []
    for city, region, num, ficha, hybrid in DISTRICT_CAPITALS:
        if num is None and ficha is None:
            dc_rows.append([city, region, "", "", None, None, None, None, "", "sem normal 1991-2020 publicada pelo IPMA",
                            NORMALS_URL, CONSULTED])
            dc_ts.append({"city": city, "region": region, "station": None, "mm": None, "rainDays": None, "pctRainDays": None,
                          "intensity": None, "hybrid": None, "note": "sem normal 1991-2020 publicada pelo IPMA"})
            continue
        if num:
            st = stations[num]
            name, mm, d1, note = st["NOME"], float(st["MRRANO"]), float(st["MNDRR1ANO"]), (st["NOTA"] if st["NOTA"] != "-" else "")
            src = f"IPMA, Normais climatológicas 1991-2020 ({NORMALS_URL}); ficha {FICHA.format(ficha)}"
        else:
            name, mm, d1, note = HORTA_FICHA["station"], HORTA_FICHA["mm"], HORTA_FICHA["rainDays"], "valores transcritos da ficha"
            src = f"IPMA, ficha climatológica 1991-2020 ({FICHA.format(ficha)})"
        dc_rows.append([city, region, num or "", name, mm, d1, round(100 * d1 / 365.25, 1), r1(mm / d1),
                        "sim" if hybrid else "não", note, src, CONSULTED])
        dc_ts.append({"city": city, "region": region, "station": name, "mm": mm, "rainDays": d1,
                      "pctRainDays": round(100 * d1 / 365.25, 1), "intensity": r1(mm / d1), "hybrid": hybrid, "note": note})
    write_csv("capitais-distrito-normais-1991-2020.csv",
              ["cidade", "regiao", "numero_estacao", "estacao", "precipitacao_mm", "dias_rr_1mm", "percentagem_dias_chuva",
               "mm_por_dia_de_chuva", "serie_hibrida", "nota", "fonte", "consulta"], dc_rows)

    # ------------------------------------------------------------------ Séries das estações (IPMA mensal + ECA&D diário)
    ecad_ids = [c[6] for c in CITIES if c[6]] + [c[2] for c in CAPITALS] + [c[2] for c in CAPITALS_1991_2020_EXTRA]
    ecad = remote_zip_members(ECAD_ZIP, [f"RR_STAID{i:06d}.txt" for i in ecad_ids], cache)
    daily, ecad_header = {}, {}
    for i in ecad_ids:
        daily[i], ecad_header[i] = parse_ecad(ecad[f"RR_STAID{i:06d}.txt"])
    city_rows, city_ts, city_trends = [], [], {}
    for key, name, xnum, xname, _, _, staid, sname, lat, lon in CITIES:
        sheets = read_xlsx(fetch(STATION_XLSX.format(xnum), cache, f"ipma-{xnum}-tx-tn-prec.xlsx"))
        xm = {}
        for row in sheets["prec"]:
            if row.get("A") and str(row["A"]).isdigit():
                vals = [row.get(c) for c in "BCDEFGHIJKLM"]
                if all(v is not None for v in vals):
                    xm[int(row["A"])] = sum(float(v) for v in vals)
        for y in range(FIRST, LAST + 1):
            mm_ipma = xm.get(y)
            yd = yearly_from_daily(daily[staid], y) if staid else None
            if mm_ipma is None and yd is None:
                continue
            city_rows.append([name, y, xname if mm_ipma is not None else "", r1(mm_ipma),
                              sname if yd else "", r1(yd["mm"]) if yd else None, yd["rainDays"] if yd else None,
                              yd["validDays"] if yd else None, r1(100 * yd["rainDays"] / yd["validDays"]) if yd else None,
                              ("IPMA, séries longas, originais mensais (" + STATION_XLSX.format(xnum) + ")") if mm_ipma is not None else "",
                              (f"ECA&D, série diária combinada STAID {staid} ({ECAD_PAGE})") if yd else "", CONSULTED])
            city_ts.append({"city": key, "name": name, "year": y, "mm": r1(mm_ipma), "mmStation": xname if mm_ipma is not None else None,
                            "dailyMm": r1(yd["mm"]) if yd else None, "rainDays": yd["rainDays"] if yd else None,
                            "pctRainDays": r1(100 * yd["rainDays"] / yd["validDays"]) if yd else None,
                            "dailyStation": sname if yd else None})
        pts = [(y, xm[y]) for y in range(FIRST, LAST + 1) if y in xm]
        if len(pts) >= 15:
            city_trends[key] = {kk: (round(vv, 3) if isinstance(vv, float) else vv) for kk, vv in trend(pts).items()}
            city_trends[key]["station"] = xname
            city_trends[key]["missingYears"] = [y for y in range(pts[0][0], pts[-1][0] + 1) if y not in xm]
    write_csv("chuva-cidades-anual.csv",
              ["cidade", "ano", "estacao_serie_mensal", "precipitacao_mm_serie_mensal", "estacao_serie_diaria",
               "precipitacao_mm_serie_diaria", "dias_rr_1mm", "dias_validos", "percentagem_dias_chuva",
               "fonte_serie_mensal", "fonte_serie_diaria", "consulta"], city_rows)
    summary["cityTrends2000to2018"] = city_trends

    # Lisboa: série mensal do IPMA e série diária do ECA&D são a mesma estação? (anos 2000–2018)
    lis_x = read_xlsx(fetch(STATION_XLSX.format("535"), cache, "ipma-535-tx-tn-prec.xlsx"))
    lis_month = {}
    for row in lis_x["prec"]:
        if row.get("A") and str(row["A"]).isdigit():
            for m, c in enumerate("BCDEFGHIJKLM", 1):
                if row.get(c) is not None:
                    lis_month[(int(row["A"]), m)] = float(row[c])
    lis_diffs = []
    for y in range(1941, 2019):
        yd = yearly_from_daily(daily[214], y)
        if yd and all((y, m) in lis_month for m in range(1, 13)):
            lis_diffs.append(yd["mm"] - sum(lis_month[(y, m)] for m in range(1, 13)))
    summary["lisbonDailyVsMonthly"] = {"years": len(lis_diffs), "maxAbsDiffMm": r1(max(abs(d) for d in lis_diffs)),
                                       "meanDiffMm": r2(mean(lis_diffs))}

    # ------------------------------------------------------------------ Lisboa/Geofísico, série diária longa
    lis_rows, lis_ts = [], []
    lis_years = {}
    for y in range(1864, 2020):
        yd = yearly_from_daily(daily[214], y)
        if yd is None:
            continue
        lis_years[y] = yd
        lis_rows.append([y, r1(yd["mm"]), yd["rainDays"], yd["validDays"], r1(100 * yd["rainDays"] / yd["validDays"]),
                         r1(yd["mm"] / yd["rainDays"]) if yd["rainDays"] else None,
                         "antes de 1941: udómetro na torre (100,9 m); não comparável" if y < 1941 else "",
                         f"ECA&D, série diária combinada STAID 214, Lisboa Geofísico (dados do IPMA) ({ECAD_PAGE})", CONSULTED])
        lis_ts.append({"year": y, "mm": r1(yd["mm"]), "rainDays": yd["rainDays"],
                       "pctRainDays": r1(100 * yd["rainDays"] / yd["validDays"]), "comparable": y >= 1941})
    write_csv("lisboa-geofisico-anual-1864-2019.csv",
              ["ano", "precipitacao_mm", "dias_rr_1mm", "dias_validos", "percentagem_dias_chuva", "mm_por_dia_de_chuva",
               "nota", "fonte", "consulta"], lis_rows)
    lis_summary = {}
    for a, b in [(1941, 2019), (2000, 2019), (1961, 2019)]:
        pts_d = [(y, lis_years[y]["rainDays"]) for y in range(a, b + 1) if y in lis_years]
        pts_m = [(y, lis_years[y]["mm"]) for y in range(a, b + 1) if y in lis_years]
        lis_summary[f"{a}-{b}"] = {"rainDays": {kk: (round(vv, 3) if isinstance(vv, float) else vv) for kk, vv in trend(pts_d).items()},
                                   "mm": {kk: (round(vv, 3) if isinstance(vv, float) else vv) for kk, vv in trend(pts_m).items()},
                                   "years": len(pts_d)}
    for a, b in [(1941, 1970), (1961, 1990), (1971, 2000), (1990, 2019), (2000, 2019), (2010, 2019)]:
        ys = [y for y in range(a, b + 1) if y in lis_years]
        lis_summary[f"mean{a}-{b}"] = {"years": len(ys), "rainDays": r1(mean([lis_years[y]["rainDays"] for y in ys])),
                                       "mm": r1(mean([lis_years[y]["mm"] for y in ys]))}
    ys2000 = [y for y in range(2000, 2020) if y in lis_years]
    lis_summary["range2000to2019"] = {
        "minDays": min((lis_years[y]["rainDays"], y) for y in ys2000), "maxDays": max((lis_years[y]["rainDays"], y) for y in ys2000),
        "minMm": min((r1(lis_years[y]["mm"]), y) for y in ys2000), "maxMm": max((r1(lis_years[y]["mm"]), y) for y in ys2000)}
    summary["lisbonLong"] = lis_summary

    # ------------------------------------------------------------------ Capitais europeias
    def city_period(staid, a, b):
        got = [yearly_from_daily(daily[staid], y) for y in range(a, b + 1)]
        got = [g for g in got if g]
        if len(got) != b - a + 1:
            return None
        return {"mm": mean([g["mm"] for g in got]), "rainDays": mean([g["rainDays"] for g in got]),
                "pct": 100 * sum(g["rainDays"] for g in got) / sum(g["validDays"] for g in got),
                "intensity": sum(g["mm"] for g in got) / sum(g["rainDays"] for g in got),
                "wetDayMean": sum(g["wetDaysMm"] for g in got) / sum(g["rainDays"] for g in got),
                "sources": sorted({daily[staid][k][1] for k in daily[staid] if str(a) <= k[:4] <= str(b) and daily[staid][k][0] is not None})}

    cap_rows, cap_ts = [], []
    for period in [(2000, 2019), (2020, 2025)]:
        entries = [("lisboa", "Lisboa", 214, "Lisboa/Geofísico")] + [(c[0], c[1], c[2], c[3]) for c in CAPITALS]
        for key, name, staid, sname in entries:
            res = city_period(staid, *period)
            if key == "lisboa" and period == (2020, 2025):
                vals = {y: sum(LISBOA_BULLETINS[(y, m)][0] for m in range(1, 13)) for y in range(2020, 2026)}
                mm = mean(list(vals.values()))
                cap_rows.append([f"{period[0]}-{period[1]}", name, "Lisboa/G. Coutinho (06–12/2025: I. Geofísico; 04/2021: Relógio)",
                                 r1(mm), None, None, None, "IPMA, boletins climatológicos mensais (tabela das capitais de distrito)",
                                 "sem série diária observada pública: dias de chuva indisponíveis", CONSULTED, None])
                cap_ts.append({"period": "2020-2025", "city": key, "name": name, "station": "Lisboa/G. Coutinho e I. Geofísico",
                               "mm": r1(mm), "rainDays": None, "pctRainDays": None, "intensity": None, "wetDayMean": None,
                               "yearly": {str(y): r1(v) for y, v in vals.items()}})
                continue
            if res is None:
                continue
            note = "fontes ECA&D " + "/".join(res["sources"])
            cap_rows.append([f"{period[0]}-{period[1]}", name, sname, r1(res["mm"]), r1(res["rainDays"]), r1(res["pct"]),
                             r1(res["intensity"]), f"ECA&D, série diária combinada STAID {staid} ({ECAD_PAGE})", note, CONSULTED,
                             r1(res["wetDayMean"])])
            cap_ts.append({"period": f"{period[0]}-{period[1]}", "city": key, "name": name, "station": sname, "mm": r1(res["mm"]),
                           "rainDays": r1(res["rainDays"]), "pctRainDays": r1(res["pct"]), "intensity": r1(res["intensity"]),
                           "wetDayMean": r1(res["wetDayMean"])})
    write_csv("capitais-europeias.csv",
              ["periodo", "cidade", "estacao", "precipitacao_media_anual_mm", "dias_rr_1mm_media_anual", "percentagem_dias_chuva",
               "mm_por_dia_de_chuva", "fonte", "nota", "consulta", "media_mm_nos_dias_de_chuva"], cap_rows)
    # Capitais europeias em 1991–2020 (mesmo período das normais portuguesas), com os anos completos; anos em falta indicados.
    eu_rows, eu_ts = [], []
    for key, name, staid, sname, *_ in CAPITALS + CAPITALS_1991_2020_EXTRA:
        got = {y: yearly_from_daily(daily[staid], y) for y in range(1991, 2021)}
        ok = [g for g in got.values() if g]
        missing = [y for y, g in got.items() if g is None]
        use = len(missing) <= 1
        mm = mean([g["mm"] for g in ok]); d1 = mean([g["rainDays"] for g in ok])
        intensity = sum(g["mm"] for g in ok) / sum(g["rainDays"] for g in ok)
        eu_rows.append([name, sname, len(ok), " ".join(map(str, missing)), r1(mm), r1(d1), r1(intensity),
                        "sim" if use else "não (mais de um ano incompleto)",
                        f"ECA&D, série diária combinada STAID {staid} ({ECAD_PAGE})", CONSULTED])
        eu_ts.append({"city": key, "name": name, "station": sname, "years": len(ok), "missingYears": missing, "mm": r1(mm),
                      "rainDays": r1(d1), "intensity": r1(intensity), "use": use})
    write_csv("capitais-europeias-1991-2020.csv",
              ["cidade", "estacao", "anos_completos", "anos_em_falta", "precipitacao_media_anual_mm", "dias_rr_1mm_media_anual",
               "mm_por_dia_de_chuva", "usar_no_grafico", "fonte", "consulta"], eu_rows)
    lis_9119 = [g for g in (yearly_from_daily(daily[214], y) for y in range(1991, 2021)) if g]
    summary["lisbonEcad1991to2019"] = {"years": len(lis_9119), "mm": r1(mean([g["mm"] for g in lis_9119])),
                                       "rainDays": r1(mean([g["rainDays"] for g in lis_9119]))}
    write_csv("lisboa-boletins-2020-2025.csv", ["ano", "mes", "precipitacao_mm", "estacao_no_boletim", "fonte", "consulta"],
              [[y, m, v, st, url, CONSULTED] for (y, m), (v, st, url) in sorted(LISBOA_BULLETINS.items())])

    # ------------------------------------------------------------------ ERA5 (só verificação)
    era_rows, era_summary = [], {}
    targets = [(c[0], c[1], c[6], c[8], c[9]) for c in CITIES if c[6]] + [(c[0], c[1], c[2], c[4], c[5]) for c in CAPITALS]
    for key, name, staid, lat, lon in targets:
        if not (cache and (Path(cache) / f"era5-{key}.json").exists()):
            time.sleep(3)  # a API do Open-Meteo limita pedidos seguidos
        body = fetch(ERA5_URL.format(lat=lat, lon=lon), cache, f"era5-{key}.json")
        om = json.loads(body)
        e5 = {t: v for t, v in zip(om["daily"]["time"], om["daily"]["precipitation_sum"]) if v is not None}
        e5days = {k: (v, "era5") for k, v in e5.items()}
        per = {}
        for y in range(FIRST, LAST + 1):
            obs = yearly_from_daily(daily[staid], y)
            mod = yearly_from_daily(e5days, y)
            if not obs or not mod:
                continue
            era_rows.append([name, y, r1(obs["mm"]), obs["rainDays"], r1(mod["mm"]), mod["rainDays"],
                             mod["rainDays"] - obs["rainDays"], r2(mod["mm"] / obs["mm"]) if obs["mm"] else None,
                             f"ECA&D STAID {staid}; ERA5 via Open-Meteo, célula {om['latitude']}, {om['longitude']}", CONSULTED])
            per.setdefault("2000-2019" if y < 2020 else "2020-2025", []).append((mod["rainDays"] - obs["rainDays"], mod["mm"] / obs["mm"], y, mod["rainDays"] - obs["rainDays"]))
        era_summary[key] = {p: {"years": len(v), "meanDaysBias": r1(mean([x[0] for x in v])), "meanMmRatio": r2(mean([x[1] for x in v]))}
                            for p, v in per.items()}
        if key == "lisboa":
            era_summary[key]["daysBiasTrendPerDecade"] = r1(trend([(x[2], x[3]) for x in per["2000-2019"]])["slopePerDecade"])
    write_csv("validacao-era5.csv",
              ["cidade", "ano", "observado_mm", "observado_dias_rr_1mm", "era5_mm", "era5_dias_rr_1mm", "diferenca_dias_era5_menos_obs",
               "razao_mm_era5_obs", "fonte", "consulta"], era_rows)
    summary["era5Validation"] = era_summary

    # ------------------------------------------------------------------ Módulo de dados da página
    def ts(value):
        return json.dumps(value, ensure_ascii=False)

    monthly_ts = [{"year": y, "month": m, "mm": monthly[(y, m)]["mm"], "provisional": monthly[(y, m)]["status"] == "provisório"}
                  for y in range(FIRST, LAST + 1) for m in range(1, 13)]
    TS_OUT.parent.mkdir(parents=True, exist_ok=True)
    TS_OUT.write_text(
        f"""// Gerado por scripts/build-chuva-portugal.py a partir do IPMA (série Portugal Continental, boletins
// climatológicos transcritos, séries e normais das estações), do ECA&D (séries diárias) e do ERA5 (só verificação).
// Consulta: {CONSULTED}. Não editar à mão.

export const consulted = {ts(CONSULTED)} as const
export const seriesUpdated = {ts(series_updated)} as const
/** Limiar de dia de chuva (mm), convenção da OMM usada nas normais do IPMA. */
export const rainDayThresholdMm = {RAIN_MM} as const

/** Precipitação anual do continente, 1931–{LAST} (mm). Desde 2021: boletins anuais do IPMA (provisórios). */
export const mainlandAnnual: ReadonlyArray<{{ year: number; mm: number; anomaly: number; pctNormal: number; provisional: boolean }}> = {ts(annual_ts)}

/** {FIRST}–{LAST} em % da normal 1991-2020 do continente ({r1(normal_annual)} mm), a duas casas (V1). Desde 2021: provisório. */
export const mainlandPctNormal: ReadonlyArray<{{ year: number; mm: number; pctNormal: number; provisional: boolean }}> = {ts(pct_ts)}

/** 1931–{LAST} em % da normal 1991-2020 ({r1(normal_annual)} mm), a duas casas (V2, separador «anos»). Desde 2021: provisório. */
export const mainlandPctNormalLong: ReadonlyArray<{{ year: number; pctNormal: number; provisional: boolean }}> = {ts(long_pct_ts)}

/** Médias por década em % da normal 1991-2020 (V2, separador «décadas»); 1931–1939 e 2020–2025 incompletas. */
export const mainlandDecadesPctNormal: ReadonlyArray<{{ decade: number; from: number; to: number; years: number; mm: number; partial: boolean; provisional: boolean; pctNormal: number }}> = {ts(decade_pct_ts)}

/** Precipitação mensal do continente, {FIRST}–{LAST} (mm). Desde 2021: boletins mensais (provisórios). */
export const mainlandMonthly: ReadonlyArray<{{ year: number; month: number; mm: number; provisional: boolean }}> = {ts(monthly_ts)}

/** Calendário do continente: normal 1991-2020, média {FIRST}–{LAST}, mínimo e máximo de cada mês desde {FIRST} (mm). */
export const mainlandCalendar: ReadonlyArray<{{ month: number; label: string; normal: number; mean2000to2025: number; min: number; minYear: number; max: number; maxYear: number }}> = {ts(month_ts)}

/** Médias anuais por década, continente (mm): 1931–1939 tem 9 anos; 2020–2025 tem 6 anos e inclui valores provisórios. */
export const mainlandDecades: ReadonlyArray<{{ decade: number; from: number; to: number; years: number; mm: number; partial: boolean; provisional: boolean }}> = {ts(decade_ts)}

/** Normais 1991-2020 das seis estações (IPMA): mm e dias com ≥ 1 mm e ≥ 10 mm; month 0 = ano. */
export const cityNormals: ReadonlyArray<{{ city: string; name: string; station: string; month: number; mm: number; rainDays: number; heavyDays: number; pctRainDays: number }}> = {ts(normal_ts)}

/** Cidades, {FIRST}–{LAST}: mm da série mensal do IPMA (mmStation) e dias de chuva da série diária ECA&D (dailyStation), onde existem. */
export const cityAnnual: ReadonlyArray<{{ city: string; name: string; year: number; mm: number | null; mmStation: string | null; dailyMm: number | null; rainDays: number | null; pctRainDays: number | null; dailyStation: string | null }}> = {ts(city_ts)}

/** Lisboa/Geofísico, 1864–2019: total anual e dias com ≥ 1 mm (ECA&D, dados do IPMA). comparable = desde 1941 (udómetro ao nível do solo). */
export const lisbonLong: ReadonlyArray<{{ year: number; mm: number; rainDays: number; pctRainDays: number; comparable: boolean }}> = {ts(lis_ts)}

/** Lisboa e capitais europeias: médias anuais observadas em 2000–2019 e 2020–2025 (Lisboa 2020–2025: só mm, boletins IPMA).
 * intensity = chuva do ano / dias com ≥ 1 mm; wetDayMean = média da chuva só nos dias com ≥ 1 mm. */
export const capitals: ReadonlyArray<{{ period: string; city: string; name: string; station: string; mm: number; rainDays: number | null; pctRainDays: number | null; intensity: number | null; wetDayMean: number | null; yearly?: Record<string, number> }}> = {ts(cap_ts)}

/** Capitais de distrito e das regiões autónomas: normais 1991-2020 do IPMA (mm e dias com ≥ 1 mm por ano); hybrid = ficha diz «Série híbrida» (observações + modelo WRF); Leiria e Viana do Castelo sem normal. */
export const districtCapitalNormals: ReadonlyArray<{{ city: string; region: string; station: string | null; mm: number | null; rainDays: number | null; pctRainDays: number | null; intensity: number | null; hybrid: boolean | null; note: string }}> = {ts(dc_ts)}

/** Capitais europeias, médias anuais de 1991–2020 a partir do ECA&D (anos com ≥ 360 dias válidos); use = no máximo um ano em falta. */
export const capitals1991to2020: ReadonlyArray<{{ city: string; name: string; station: string; years: number; missingYears: number[]; mm: number; rainDays: number; intensity: number; use: boolean }}> = {ts(eu_ts)}

/** Indicadores de resumo (ver dossier). */
export const summary = {ts(summary)} as const
""",
        encoding="utf-8",
    )

    # ------------------------------------------------------------------ Relatório
    print("série atualizada", series_updated, "| normal 1991-2020", r1(normal_annual), "| implícita 2025", r1(implied_2025_normal))
    print("boletins anuais vs soma dos meses:", [(y, v, s, d) for y, v, s, d, _ in annual_check])
    print("normal mensal:", {MONTHS[m - 1]: r1(v) for m, v in normal_month.items()})
    for k, v in summary["mainland"].items():
        if k != "trends":
            print(" ", k, v)
    for k, t in trends.items():
        print("  tendência", k, {kk: (round(vv, 3) if isinstance(vv, float) else vv) for kk, vv in t.items()})
    print("cidades 2000–2018:", json.dumps(city_trends, ensure_ascii=False))
    print("Lisboa diária vs mensal:", summary["lisbonDailyVsMonthly"])
    print("Lisboa longa:", json.dumps(lis_summary, ensure_ascii=False))
    for r in cap_rows:
        print("  capitais", r[:7], r[8])
    print("ERA5:", json.dumps(era_summary, ensure_ascii=False))
    for k, h in ecad_header.items():
        print("  ECA&D", k, h)


if __name__ == "__main__":
    main()
