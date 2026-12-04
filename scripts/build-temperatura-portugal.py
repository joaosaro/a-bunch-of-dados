"""Build the data for the article on air temperature in mainland Portugal over the year (temperatura-portugal).

Usage: python3 -I scripts/build-temperatura-portugal.py [--cache DIR]

Standard library only. With --cache, downloads are read from (and written to) DIR.

Inputs:
- IPMA, "Séries longas", aggregated series "Portugal Continental" (station number PT100): monthly mean of the daily
  maximum (tmax), minimum (tmin) and mean (tmed) air temperature, 01/1931–10/2020, embedded as JSON in the page
  (last_update 2021-09-16). About 50 stations, treated, validated and homogenised (IPMA's description).
- IPMA, "Normais climatológicas 1991-2020": monthly normals per station (MTX, MTN, MTT), embedded as JSON in the page.
- IPMA, monthly climate bulletins for mainland Portugal (PDF), 11/2020–10/2026, TRANSCRIBED below (BULLETINS):
  mainland mean of tmax, tmed and tmin and the anomalies as published, with the link to each bulletin. The text
  was extracted with PDFKit and every value checked here: tmed = (tmax + tmin) / 2 to 0.01 °C, and value − published
  anomaly = normal of the bulletin's reference period computed from this same series, to 0.016 °C.
  Bulletins of 01–10/2020 (BULLETINS_2020_OVERLAP) are used only to check that bulletins and series agree.
- IPMA, annual climate bulletins (PDF), 2020–2025, TRANSCRIBED below (ANNUAL_BULLETINS), only for comparison.
- Values quoted in the bulletins as earlier records (REFERENCES_IN_BULLETINS), checked against the series.

Reference periods of the published anomalies (as found in the bulletins and confirmed by the check above):
1971-2000 until 09/2023, 1981-2010 from 10/2023 to 12/2024, 1991-2020 from 01/2025.

Method:
- Monthly value of the mainland: IPMA's figure (series to 10/2020, monthly bulletin from 11/2020). Monthly tmed is
  the half-sum of tmax and tmin (it is so in all 1078 months of the series, within 0.005 °C).
- Normal 1991-2020: mean of the 30 monthly values per calendar month (Nov and Dec 2020 from the bulletins).
- Annual value: mean of the 12 monthly values (IPMA's published annual values are not always equal to it; see
  annual comparison output). 2026 has 10 months (Jan–Oct) and is compared only on the same months.
- Status: series values "definitivo" (homogenised series); bulletin values "provisório" (first publication, IPMA
  may revise; the 2025 annual bulletin was reissued on 2026-11-09 with values 0.01–0.02 °C higher).

Outputs:
- apps/web/public/data/temperatura-portugal/*.csv
- apps/web/src/app/(public)/publicacoes/temperatura-portugal/temperatura-portugal-data.ts
"""

import csv
import json
import re
import ssl
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SLUG = "temperatura-portugal"
CSV_DIR = ROOT / "apps" / "web" / "public" / "data" / SLUG
TS_OUT = ROOT / "apps" / "web" / "src" / "app" / "(public)" / "publicacoes" / SLUG / f"{SLUG}-data.ts"

CONSULTED = "2026-12-04"
SERIES_URL = "https://www.ipma.pt/pt/oclima/series.longas/"
NORMALS_URL = "https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/"
BULLETINS_PAGE = "https://www.ipma.pt/pt/publicacoes/boletins.jsp?cmbDep=cli&cmbTema=pcl&idDep=cli&idTema=pcl"
MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"]
MONTH_NAMES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro",
               "novembro", "dezembro"]
KEYS = ("tmax", "tmed", "tmin")
# Períodos de comparação: os primeiros 30 anos da série, a normal anterior, a normal atual e os últimos 10 anos completos.
PERIODS = [(1931, 1960), (1961, 1990), (1991, 2020), (2016, 2025)]
NORMAL = (1991, 2020)
# Janelas dos declives lineares (verificação de robustez; em 1971–2000 e 1976–2000 as mínimas sobem mais depressa).
TREND_WINDOWS = [(1931, 2025), (1961, 2025), (1976, 2025), (1961, 1990), (1971, 2000), (1976, 2000)]
# As duas vistas de V2: (de, para). Diferenças calculadas sem arredondamento intermédio.
CHANGE_VIEWS = [((1931, 1960), (2016, 2025)), ((1961, 1990), (1991, 2020))]
# Estações das normais 1991-2020 usadas como exemplo à escala humana (números do IPMA).
EXAMPLE_STATIONS = ["575", "545", "535", "558", "554", "683"]  # Bragança, Porto, Lisboa, Évora, Faro, Guarda
ISLAND_STATIONS = {"513", "522", "511", "501", "524"}  # Açores e Madeira: fora do continente

B = "https://www.ipma.pt/resources.www/docs/im.publicacoes/edicoes.online/"

# IPMA, boletins climatológicos mensais de Portugal continental (PDF), transcritos a 2026-12-04.
# (ano, mês): (tmax, tmed, tmin, anomalia tmax, anomalia tmed, anomalia tmin, ligação). °C. Anomalias como
# publicadas, em relação à normal do período de referência do boletim (ver docstring).
BULLETINS = {
    (2020, 11): (17.88, 13.68, 9.47, +1.06, +1.31, +1.56, B + "20201207/DsfTVWwbcqCqLwluIAAv/cli_20201101_20201130_pcl_mm_co_pt.pdf"),
    (2020, 12): (13.66, 9.75, 5.85, -0.23, -0.21, -0.20, B + "20210111/UwuDMONSgntiZjWYKOcP/cli_20201201_20201231_pcl_mm_co_pt.pdf"),
    (2021,  1): (12.31, 8.02, 3.73, -0.78, -0.79, -0.81, B + "20210211/aPfaiebjulFVnnmyDJPz/cli_20210101_20210131_pcl_mm_co_pt.pdf"),
    (2021,  2): (15.40, 11.66, 7.93, +1.02, +1.68, +2.35, B + "20210305/xylwaQfUBlDztnuOIbSi/cli_20210201_20210228_pcl_mm_co_pt.pdf"),
    (2021,  3): (18.65, 12.57, 6.49, +1.65, +0.66, -0.34, B + "20210409/rnppiqrUQoYFEKmGCyBZ/cli_20210301_20210331_pcl_mm_co_pt.pdf"),
    (2021,  4): (20.25, 15.01, 9.76, +2.07, +1.85, +1.63, B + "20210507/URlRamBfRUsvkSWMGywb/cli_20210401_20210430_pcl_mm_co_pt.pdf"),
    (2021,  5): (22.64, 16.20, 9.75, +1.68, +0.47, -0.74, B + "20210608/WpYeuJvGSnPknfRCbKQK/cli_20210501_20210531_pcl_mm_co_pt.pdf"),
    (2021,  6): (25.91, 19.43, 12.94, +0.55, +0.00, -0.55, B + "20210708/yZweLHhxCJVkUlbDRXXV/cli_20210601_20210630_pcl_mm_co_pt.pdf"),
    (2021,  7): (28.49, 21.54, 14.59, -0.23, -0.63, -1.03, B + "20210805/yudZqyGxYwQzlGLXQcEr/cli_20210701_20210731_pcl_mm_co_pt.pdf"),
    (2021,  8): (29.99, 22.61, 15.23, +1.19, +0.46, -0.27, B + "20210909/HTjBPEfkSiKofzagtkPf/cli_20210801_20210831_pcl_mm_co_pt.pdf"),
    (2021,  9): (26.13, 20.36, 14.60, -0.16, +0.14, +0.44, B + "20211008/neVVvRXzOqCzXRZouPRB/cli_20210901_20210930_pcl_mm_co_pt.pdf"),
    (2021, 10): (23.69, 17.73, 11.77, +2.46, +1.52, +0.58, B + "20211105/nnUCVwguhliiqKOJlzXk/cli_20211001_20211031_pcl_mm_co_pt.pdf"),
    (2021, 11): (16.56, 11.17, 5.78, -0.27, -1.20, -2.13, B + "20211207/EflJizZEllJqeKWDmYro/cli_20211101_20211130_pcl_mm_co_pt.pdf"),
    (2021, 12): (15.72, 11.69, 7.66, +1.84, +1.73, +1.62, B + "20220111/GlXmpSVunjRTuUjEfgMI/cli_20211201_20211231_pcl_mm_co_pt.pdf"),
    (2022,  1): (15.29, 9.65, 4.02, +2.20, +0.84, -0.52, B + "20220204/FGdTvyAzNYKcsCOxBZMy/cli_20220101_20220131_pcl_mm_co_pt.pdf"),
    (2022,  2): (17.38, 11.31, 5.25, +3.00, +1.33, -0.33, B + "20220310/SwIlXADgyXIcWQnvaLam/cli_20220201_20220228_pcl_mm_co_pt.pdf"),
    (2022,  3): (16.32, 11.88, 7.43, -0.68, -0.04, +0.60, B + "20220407/IXJMGPpwzbjpiLtSWkEA/cli_20220301_20220331_pcl_mm_co_pt.pdf"),
    (2022,  4): (18.96, 13.38, 7.81, +0.78, +0.23, -0.33, B + "20230111/rfvdImWuaOfCTUdYTfYh/cli_20220401_20220430_pcl_mm_co_pt.pdf"),
    (2022,  5): (25.87, 19.19, 12.52, +4.91, +3.47, +2.02, B + "20220608/doEOrQOHPDDWhISEKCGO/cli_20220501_20220531_pcl_mm_co_pt.pdf"),
    (2022,  6): (26.59, 20.40, 14.21, +1.23, +0.98, +0.72, B + "20221215/HExtYhcLxAMVFuAniUOz/cli_20220601_20220630_pcl_mm_co_pt.pdf"),
    (2022,  7): (33.16, 25.14, 17.13, +4.44, +2.97, +1.51, B + "20230111/WJZHMhaokqkoozKEywXg/cli_20220701_20220731_pcl_mm_co_pt.pdf"),
    (2022,  8): (30.50, 23.30, 16.10, +1.70, +1.15, +0.60, B + "20221215/XkimekZiRjnNpHtOyLEK/cli_20220801_20220831_pcl_mm_co_pt.pdf"),
    (2022,  9): (26.35, 20.64, 14.94, +0.05, +0.42, +0.78, B + "20221215/ZLkbnudYyDLhcPWcoMIR/cli_20220901_20220930_pcl_mm_co_pt.pdf"),
    (2022, 10): (23.91, 18.73, 13.56, +2.68, +2.53, +2.37, B + "20230102/WSbIqqvsKzjxSzwXiHlF/cli_20221001_20221031_pcl_mm_co_pt.pdf"),
    (2022, 11): (17.61, 13.30, 8.99, +0.78, +0.93, +1.08, B + "20230111/frNnZPSJyLMdYqXfiEEn/cli_20221101_20221130_pcl_mm_co_pt.pdf"),
    (2022, 12): (15.87, 12.72, 9.58, +1.99, +2.76, +3.53, B + "20230125/bzjZPwxraQOvFwEExFwF/cli_20221201_20221231_pcl_mm_co_pt.pdf"),
    (2023,  1): (13.84, 9.14, 4.46, +0.75, +0.33, -0.09, B + "20230210/WovMDCpnrijMOrTOSoXM/cli_20230101_20230131_pcl_mm_co_pt.pdf"),
    (2023,  2): (15.78, 9.94, 4.11, +1.40, -0.04, -1.47, B + "20230307/NuFJcyledGEfrNzWqjOV/cli_20230201_20230228_pcl_mm_co_pt.pdf"),
    (2023,  3): (18.84, 13.12, 7.40, +1.84, +1.21, +0.57, B + "20230411/GJKPewvBJsCZnOHtiQlh/cli_20230301_20230331_pcl_mm_co_pt.pdf"),
    (2023,  4): (23.77, 16.59, 9.41, +5.59, +3.43, +1.28, B + "20230509/mWDFUZwEUUvQeBnjiPcO/cli_20230401_20230430_pcl_mm_co_pt.pdf"),
    (2023,  5): (24.55, 18.19, 11.84, +3.60, +2.47, +1.34, B + "20230608/HIeulsozSGsoOCwaCRNy/cli_20230501_20230531_pcl_mm_co_pt.pdf"),
    (2023,  6): (28.03, 21.92, 15.80, +2.68, +2.49, +2.31, B + "20230717/ZQkjnhfUWhuApWrfqBDi/cli_20230601_20230630_pcl_mm_co_pt.pdf"),
    (2023,  7): (29.63, 22.51, 15.39, +0.90, +0.34, -0.23, B + "20230818/ZQRgvNqxmCrIhftWtqiF/cli_20230701_20230731_pcl_mm_co_pt.pdf"),
    (2023,  8): (31.74, 24.27, 16.80, +2.94, +2.12, +1.31, B + "20230908/FFXYNHtFtktOuzKSGRjD/cli_20230801_20230831_pcl_mm_co_pt.pdf"),
    (2023,  9): (26.50, 20.65, 14.80, +0.21, +0.43, +0.65, B + "20240625/QcpAHczqVFIBHHwEmQyZ/cli_20230901_20230930_pcl_mm_co_pt.pdf"),
    (2023, 10): (24.06, 18.96, 13.86, +2.55, +2.42, +2.29, B + "20231220/SSdDIPOdEJrinqQNcefS/cli_20231001_20231031_pcl_mm_co_pt.pdf"),
    (2023, 11): (17.86, 13.78, 9.70, +1.07, +1.33, +1.60, B + "20240112/fqmKTZvFYWzSIRQgQozH/cli_20231101_20231130_pcl_mm_co_pt.pdf"),
    (2023, 12): (14.25, 9.99, 5.72, +0.51, +0.18, -0.16, B + "20240208/zySgbaSZIUbkrPsuHwOL/cli_20231201_20231231_pcl_mm_co_pt.pdf"),
    (2024,  1): (15.48, 11.25, 7.03, +2.31, +2.37, +2.42, B + "20250218/IgXodWvNlEXBKbQrxBLS/cli_20240101_20240131_pcl_mm_co_pt.pdf"),
    (2024,  2): (17.14, 12.47, 7.79, +2.61, +2.55, +2.48, B + "20241128/tHbCybGpEYVXeYuQlUbD/cli_20240201_20250228_pcl_mm_co_pt.pdf"),
    (2024,  3): (17.23, 12.43, 7.63, -0.34, +0.01, +0.36, B + "20240412/cmzpfbYAMoFvSGMxYtxE/cli_20240301_20240331_pcl_mm_co_pt.pdf"),
    (2024,  4): (21.58, 15.45, 9.33, +2.87, +1.86, +0.86, B + "20251016/wLUkIrsYkuuNhzqoNCxJ/cli_20240401_20240430_pcl_mm_co_pt.pdf"),
    (2024,  5): (22.81, 16.59, 10.36, +1.18, +0.34, -0.51, B + "20251016/kSUwhpKqneRqYLnbTeyJ/cli_20240501_20240531_pcl_mm_co_pt.pdf"),
    (2024,  6): (25.84, 19.98, 14.12, -0.51, -0.26, -0.02, B + "20240705/yYcuLCUjkmpdWaNWQxex/cli_20240601_20240630_pcl_mm_co_pt.pdf"),
    (2024,  7): (30.17, 23.15, 16.12, +1.02, +0.65, +0.28, B + "20240812/WMgGtBdBEwuAdIQAbYjI/cli_20240701_20240731_pcl_mm_co_pt.pdf"),
    (2024,  8): (31.08, 23.85, 16.62, +1.66, +1.17, +0.67, B + "20251016/qxZSUfssKMsiLFirsaEQ/cli_20240801_20240831_pcl_mm_co_pt.pdf"),
    # 09/2024: o resumo diz «anomalia de -1.12 °C»; a p. da temperatura diz «anomalia negativa de +1.12°C» (gralha).
    (2024,  9): (26.14, 19.73, 13.31, -0.50, -0.81, -1.12, B + "20241014/bvQSEXijYHNrXPeZjolz/cli_20240901_20240930_pcl_mm_co_pt.pdf"),
    (2024, 10): (21.72, 17.52, 13.33, +0.21, +0.98, +1.76, B + "20241114/QhhNEkFiNdvgxClYVkfB/cli_20241001_20241031_pcl_mm_co_pt.pdf"),
    (2024, 11): (19.29, 15.14, 10.99, +2.50, +2.69, +2.89, B + "20241216/IOGHDAloSsmLOarOqtKh/cli_20241101_20241130_pcl_mm_co_pt.pdf"),
    (2024, 12): (15.16, 10.26, 5.35, +1.42, +0.45, -0.53, B + "20250110/SyxQDQZZBCLXhPtjyFPs/cli_20241201_20241231_pcl_mm_co_pt.pdf"),
    (2025,  1): (14.91, 10.71, 6.51, +1.55, +1.66, +1.78, B + "20250217/dkCjUJxCQtuRnGfWuqYn/cli_20250101_20250131_pcl_mm_co_pt.pdf"),
    (2025,  2): (15.93, 11.17, 6.40, +1.23, +1.30, +1.37, B + "20250404/TVonbLUfHnASiFUQHROu/cli_20250201_20250228_pcl_mm_co_pt.pdf"),
    (2025,  3): (16.37, 11.81, 7.26, -1.19, -0.56, +0.08, B + "20250416/iSytUIgthfFEAZmhrapA/cli_20250301_20250331_pcl_mm_co_pt.pdf"),
    (2025,  4): (19.98, 14.80, 9.62, +0.68, +0.83, +0.97, B + "20250519/zcEoxNjQqDdwJgRDffpg/cli_20250401_20250430_pcl_mm_co_pt.pdf"),
    (2025,  5): (23.54, 17.32, 11.11, +1.02, +0.47, -0.07, B + "20250616/IvWmkgTamdGgZQUYxJoU/cli_20250501_20250531_pcl_mm_co_pt.pdf"),
    (2025,  6): (29.57, 22.49, 15.41, +2.87, +2.14, +1.40, B + "20250721/bSdLZAZThHLdMJajLbQZ/cli_20250601_20250630_pcl_mm_co_pt.pdf"),
    (2025,  7): (30.94, 23.65, 16.36, +1.44, +1.02, +0.61, B + "20250819/pLcNzNZCHDvzKVTQiiWW/cli_20250701_20250731_pcl_mm_co_pt.pdf"),
    (2025,  8): (31.82, 24.40, 16.97, +1.93, +1.48, +1.03, B + "20250918/ZcafqRKykNSKqDFJmsEK/cli_20250801_20250831_pcl_mm_co_pt.pdf"),
    (2025,  9): (26.99, 20.10, 13.20, +0.18, -0.41, -0.99, B + "20251017/ESfJVueTcEBeobiKCDjy/cli_20250901_20250930_pcl_mm_co_pt.pdf"),
    (2025, 10): (24.57, 19.00, 13.42, +2.61, +2.21, +1.80, B + "20251114/yMMHwmhGxZmLmqIWsIHS/cli_20251001_20251031_pcl_mm_co_pt.pdf"),
    (2025, 11): (16.93, 12.47, 8.01, +0.17, +0.14, +0.11, B + "20251216/nuQFZUDOljWvdSfctvEg/cli_20251101_20251130_pcl_mm_co_pt.pdf"),
    (2025, 12): (13.85, 9.94, 6.04, -0.06, +0.19, +0.45, B + "20260114/QxxYOSqOoUJzqNSJuYqt/cli_20251201_20251231_pcl_mm_co_pt.pdf"),
    (2026,  1): (12.82, 9.30, 5.78, -0.53, +0.26, +1.04, B + "20260313/FvTHXCNlkkXzTHuuxaHk/cli_20260101_20260131_pcl_mm_co_pt.pdf"),
    (2026,  2): (15.61, 11.66, 7.70, +0.91, +1.79, +2.67, B + "20260316/upSTvEDqNFQRtdDSssWr/cli_20260201_20260228_pcl_mm_co_pt.pdf"),
    (2026,  3): (18.42, 12.99, 7.57, +0.85, +0.62, +0.39, B + "20260414/hknlSEagKLHBUvkOsGKP/cli_20260301_20260331_pcl_mm_co_pt.pdf"),
    (2026,  4): (22.59, 16.10, 9.60, +3.29, +2.12, +0.95, B + "20260702/SbVqYqprSUwOEfsjrVsQ/cli_20260401_20260430_pcl_mm_co_pt.pdf"),
    (2026,  5): (24.15, 17.85, 11.54, +1.63, +1.00, +0.36, B + "20260616/wtHfELWJxDMMLRENfWSM/cli_20260501_20260531_pcl_mm_co_pt.pdf"),
    (2026,  6): (29.35, 22.40, 15.46, +2.65, +2.05, +1.45, B + "20260819/CuxoquZnvjCKbIxtHiRs/cli_20260601_20260630_pcl_mm_co_pt.pdf"),
    (2026,  7): (31.46, 24.04, 16.61, +1.96, +1.41, +0.86, B + "20260819/yZSgqQHzVPaBwdRYoATf/cli_20260701_20260731_pcl_mm_co_pt.pdf"),
    (2026,  8): (29.77, 23.07, 16.38, -0.13, +0.16, +0.44, B + "20260918/GWgpkgtRVHaSREdBNMtl/cli_20260801_20260831_pcl_mm_co_pt.pdf"),
    (2026,  9): (31.00, 23.41, 15.81, +4.19, +2.90, +1.61, B + "20261109/OxJVncgVJFPbfTRovZeP/cli_20260901_20270930_pcl_mm_co_pt.pdf"),
    (2026, 10): (24.36, 17.83, 11.30, +2.39, +1.04, -0.32, B + "20261116/yENqanrsEpRbOaTQhmUa/cli_20261001_20261031_pcl_mm_co_pt.pdf"),
}

# Boletins de 01–10/2020, só para confirmar que os boletins usam a mesma série: (tmax, tmed, tmin, ligação).
BULLETINS_2020_OVERLAP = {
    (2020,  1): (13.91, 9.58, 5.26, B + "20200214/BEGzqweyksCjzjUAIArQ/cli_20200101_20200131_pcl_mm_co_pt.pdf"),
    (2020,  2): (17.89, 12.43, 6.96, B + "20200317/YDtMPXJqwCRMxZXdHKhI/cli_20200201_20200229_pcl_mm_co_pt.pdf"),
    (2020,  3): (17.71, 12.33, 6.94, B + "20200414/TpvHRgQAbBhQFDygCNSr/cli_20200301_20200331_pcl_mm_co_pt.pdf"),
    (2020,  4): (18.56, 13.91, 9.26, B + "20200507/oCTuTXeIUTsZKCvKOJOP/cli_20200401_20200430_pcl_mm_co_pt.pdf"),
    (2020,  5): (25.40, 19.00, 12.60, B + "20200617/ikazmLBHcRAEJjYONHBw/cli_20200501_20200531_pcl_mm_co_pt.pdf"),
    (2020,  6): (25.94, 19.41, 12.88, B + "20200703/acIselpUySbAEBeLxMQr/cli_20200601_20200731_pcl_mm_co_pt.pdf"),
    (2020,  7): (33.34, 25.08, 16.83, B + "20200806/QjVTABosEPrZtOOiteHA/cli_20200701_20200731_pcl_mm_co_pt.pdf"),
    (2020,  8): (30.00, 22.76, 15.53, B + "20201002/ZlyHWzqHwKfAzdgVnEqX/cli_20200801_20200831_pcl_mm_co_pt.pdf"),
    (2020,  9): (28.23, 21.33, 14.44, B + "20201007/HMKBOLtTSGDcATYMcrNg/cli_20200901_20200930_pcl_mm_co_pt.pdf"),
    (2020, 10): (20.84, 15.36, 9.88, B + "20201106/fpOqZBjxLFYFeIifIbjJ/cli_20201001_20201031_pcl_mm_co_pt.pdf"),
}

# IPMA, boletins climatológicos anuais (PDF), transcritos: ano: lista de edições
# (tmax, tmed, tmin, anomalia tmax, anomalia tmed, anomalia tmin, período de referência, ligação).
# 2020: boletim «Portugal» (pcl_aa_po); a temperatura média anual do continente vem da lista dos anos mais quentes.
ANNUAL_BULLETINS = {
    2020: [(21.95, 16.22, 10.49, +1.45, +0.96, +0.47, "1971-2000",
            B + "20210819/LFIMMoMGFYtEbLbCHRTw/cli_20200101_20201231_pcl_aa_po_pt.pdf")],
    2021: [(21.31, 15.67, 9.97, +0.81, +0.41, -0.05, "1971-2000",
            B + "20220114/OsDbAwhZGBQbebLJSLoA/cli_20211201_20211231_pcl_aa_co_pt.pdf")],
    2022: [(22.32, 16.64, 10.96, +1.82, +1.38, +0.94, "1971-2000",
            B + "20230328/RLuazVlyZulVPByQUNey/cli_20220101_20221231_pcl_aa_co_pt.pdf")],
    2023: [(22.41, 16.59, 10.76, +1.57, +1.04, +0.50, "1981-2010",
            B + "20240325/NJwiNVXlahTAVKioLFka/cli_20231201_20231231_pcl_aa_co_pt.pdf")],
    2024: [(21.97, 16.49, 11.0, +1.13, +0.94, +0.74, "1981-2010",
            B + "20251127/doppsRVLJJpnqeqUkuzF/cli_20241201_20251231_pcl_aa_co_pt.pdf")],
    2025: [(22.11, 16.47, 10.84, +0.97, +0.81, +0.65, "1991-2020",
            B + "20260107/bYIapfotvfBekUtpAuud/cli_20251201_20251231_pcl_aa_co_pt.pdf"),
           (22.12, 16.48, 10.86, +0.98, +0.83, +0.67, "1991-2020",
            B + "20261109/gUGpDBOpwsfOzIULcCAJ/cli_20251229_20261231_pcl_aa_co_pt.pdf")],
}
# Valor anual de 1997 publicado pelo IPMA (boletim anual 2020, lista dos anos mais quentes; e boletim anual 2022,
# «mais alto em 1997, 11.26 °C» para a mínima). Não coincide com a média dos 12 meses da série.
ANNUAL_1997_PUBLISHED = {"tmed": (16.57, ANNUAL_BULLETINS[2020][0][7]),
                         "tmin": (11.26, ANNUAL_BULLETINS[2022][0][7])}

# Recordes citados nos boletins («mais alto em …»), para confirmar que a série publicada é a que o IPMA usa.
REFERENCES_IN_BULLETINS = [
    (1989, 12, "tmin", 9.99), (2015, 12, "tmax", 16.21), (2017, 10, "tmed", 19.57), (1945, 4, "tmin", 11.18),
    (2017, 4, "tmax", 23.27), (2013, 5, "tmin", 8.84), (1997, 3, "tmax", 23.31), (1981, 11, "tmax", 21.18),
    (2004, 6, "tmax", 30.14), (2004, 6, "tmin", 16.36), (2004, 6, "tmed", 23.25), (2003, 8, "tmed", 25.10),
    (2018, 9, "tmax", 30.21), (1987, 9, "tmin", 16.78), (1955, 1, "tmed", 11.28), (2018, 8, "tmax", 32.41),
    (2003, 8, "tmin", 17.96), (2008, 11, "tmed", 9.95), (2018, 9, "tmed", 23.00), (2019, 6, "tmin", 11.66),
]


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


def write_csv(name, header, rows):
    CSV_DIR.mkdir(parents=True, exist_ok=True)
    with open(CSV_DIR / name, "w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(header)
        writer.writerows(rows)


def r2(x):
    return None if x is None else round(x + 0.0, 2)


def reference_period(year, month):
    if (year, month) <= (2023, 9):
        return (1971, 2000)
    if (year, month) <= (2024, 12):
        return (1981, 2010)
    return (1991, 2020)


def main():
    cache = sys.argv[sys.argv.index("--cache") + 1] if "--cache" in sys.argv else None

    # --- Série longa do continente (PT100)
    html = fetch(SERIES_URL, cache, "ipma-series-longas.html").decode("utf-8")
    start = html.index("var data = {") + len("var data = ")
    data, _ = json.JSONDecoder().raw_decode(html[start:])
    assert data["md"]["Station number"] == "PT100", data["md"]
    series_updated = data["last_update"][:10]
    series_note = data["md"]["Data serie events"].strip()
    monthly = {}  # (y, m) -> dict
    for row in data["temp"]:
        month, year = (int(x) for x in row["date"].split("/"))
        assert abs(row["tmed"] - (row["tmax"] + row["tmin"]) / 2) <= 0.0051, row
        monthly[(year, month)] = {"tmax": row["tmax"], "tmed": row["tmed"], "tmin": row["tmin"], "origin": "série longa",
                                  "status": "definitivo", "source": SERIES_URL}
    series_last = max(monthly)
    assert series_last == (2020, 10) and len(monthly) == 1078, (series_last, len(monthly))

    # --- Boletins de 2020 (sobreposição com a série)
    overlap = []
    for (y, m), (tx, tm, tn, url) in sorted(BULLETINS_2020_OVERLAP.items()):
        s = monthly[(y, m)]
        assert s["tmax"] == tx and s["tmin"] == tn and abs(s["tmed"] - tm) <= 0.0101, ((y, m), s, tx, tm, tn)
        overlap.append((y, m, s["tmed"], tm))

    # --- Boletins mensais desde 11/2020
    for (y, m), (tx, tm, tn, ax, am, an, url) in sorted(BULLETINS.items()):
        assert (y, m) not in monthly
        assert abs(tm - (tx + tn) / 2) <= 0.0101, ((y, m), tx, tm, tn)
        monthly[(y, m)] = {"tmax": tx, "tmed": tm, "tmin": tn, "origin": "boletim mensal", "status": "provisório",
                           "source": url, "published": {"tmax": ax, "tmed": am, "tmin": an}}
    last = max(monthly)
    months_sorted = sorted(monthly)
    expected = [(y, m) for y in range(1931, last[0] + 1) for m in range(1, 13) if (y, m) <= last]
    assert months_sorted == expected, "falta um mês"

    def normal(period, month, key):
        values = [monthly[(y, month)][key] for y in range(period[0], period[1] + 1)]
        return sum(values) / len(values)

    normals = {p: {(m, k): normal(p, m, k) for m in range(1, 13) for k in KEYS} for p in [(1971, 2000), (1981, 2010)] + PERIODS}

    # --- Verificação das anomalias publicadas contra a normal calculada (mesmo período de referência)
    checks = []
    worst = 0.0
    for (y, m), row in sorted(monthly.items()):
        if "published" not in row:
            continue
        period = reference_period(y, m)
        for k in KEYS:
            implied = row[k] - row["published"][k]
            computed = normals[period][(m, k)]
            diff = implied - computed
            worst = max(worst, abs(diff))
            assert abs(diff) <= 0.016, ((y, m), k, implied, computed)
            checks.append((y, m, k, row[k], row["published"][k], f"{period[0]}-{period[1]}", r2(implied), round(computed, 3),
                           round(diff, 3), row["source"]))

    # --- Recordes citados nos boletins
    for y, m, k, v in REFERENCES_IN_BULLETINS:
        # tmed: a série e os boletins arredondam a semissoma de forma diferente (até 0,01 °C).
        assert abs(monthly[(y, m)][k] - v) <= (0.0101 if k == "tmed" else 0.0001), (y, m, k, monthly[(y, m)][k], v)

    # --- Normal 1991-2020 e comparação com a normal implícita nos boletins de 2025 e 2026
    implied_9120 = {}
    for (y, m), row in monthly.items():
        if "published" in row and reference_period(y, m) == NORMAL:
            for k in KEYS:
                implied_9120.setdefault((m, k), []).append(row[k] - row["published"][k])
    normal_rows = []
    normal_ts = []
    for m in range(1, 13):
        n = {k: normals[NORMAL][(m, k)] for k in KEYS}
        imp = {k: implied_9120[(m, k)] for k in KEYS}
        normal_rows.append([m, MONTHS[m - 1], r2(n["tmax"]), r2(n["tmed"]), r2(n["tmin"]), r2(n["tmax"] - n["tmin"]),
                            *[" / ".join(f"{v:.2f}" for v in imp[k]) for k in KEYS],
                            round(max(abs(v - n[k]) for k in KEYS for v in imp[k]), 3),
                            "IPMA, série Portugal Continental (PT100) 1991–10/2020 + boletins mensais 11–12/2020; "
                            "normal implícita = valor − anomalia publicada nos boletins de 2025 e 2026",
                            "definitivo (nov–dez 2020 provisório)", CONSULTED])
        normal_ts.append({"month": m, "label": MONTHS[m - 1], "tmax": r2(n["tmax"]), "tmed": r2(n["tmed"]),
                          "tmin": r2(n["tmin"]), "range": r2(n["tmax"] - n["tmin"])})
    write_csv("normal-1991-2020-continente.csv",
              ["mes", "mes_nome", "tmax_media_c", "tmed_c", "tmin_media_c", "amplitude_c",
               "normal_implicita_boletins_tmax", "normal_implicita_boletins_tmed", "normal_implicita_boletins_tmin",
               "maior_diferenca_c", "fonte", "estado", "consulta"], normal_rows)
    annual_normal = {k: sum(normals[NORMAL][(m, k)] for m in range(1, 13)) / 12 for k in KEYS}

    # --- Série mensal completa (CSV) com anomalia em relação a 1991-2020
    rows = []
    for (y, m) in months_sorted:
        row = monthly[(y, m)]
        rows.append([y, m, row["tmax"], row["tmed"], row["tmin"],
                     *[r2(row[k] - normals[NORMAL][(m, k)]) for k in KEYS],
                     row["origin"], row["status"], row["source"], CONSULTED])
    write_csv("temperatura-continente-mensal.csv",
              ["ano", "mes", "tmax_media_c", "tmed_c", "tmin_media_c", "anomalia_tmax_9120_c", "anomalia_tmed_9120_c",
               "anomalia_tmin_9120_c", "origem", "estado", "fonte", "consulta"], rows)

    write_csv("verificacao-boletins.csv",
              ["ano", "mes", "variavel", "valor_publicado_c", "anomalia_publicada_c", "periodo_referencia",
               "normal_implicita_c", "normal_calculada_serie_c", "diferenca_c", "fonte"], checks)

    # --- Comparação entre períodos
    def annual_mean(year, key, months=range(1, 13)):
        return sum(monthly[(year, m)][key] for m in months) / len(months)

    def period_value(p, m, k):
        if m:
            return normals[p][(m, k)]
        return sum(annual_mean(y, k) for y in range(p[0], p[1] + 1)) / (p[1] - p[0] + 1)

    # Diferenças das duas vistas de V2, sem arredondamento intermédio (exportadas a 3 casas).
    change_rows, change_ts = [], []
    for a, b in CHANGE_VIEWS:
        view = f"{a[0]}-{a[1]} → {b[0]}-{b[1]}"
        for m in list(range(1, 13)) + [0]:
            diff = {k: period_value(b, m, k) - period_value(a, m, k) for k in KEYS}
            change_ts.append({"view": view, "month": m, "label": MONTHS[m - 1] if m else "ano",
                              **{k: round(diff[k], 3) for k in KEYS}})
            change_rows.append([view, m or "ano", *[round(diff[k], 3) for k in ("tmax", "tmin", "tmed")],
                                "IPMA, série PT100 + boletins mensais (valores provisórios desde 11/2020)", CONSULTED])
    write_csv("diferencas-periodos.csv", ["vista", "mes", "dif_tmax_c", "dif_tmin_c", "dif_tmed_c", "fonte", "consulta"],
              change_rows)

    period_rows, period_ts = [], []
    for m in list(range(1, 13)) + [0]:
        entry = {"month": m, "label": MONTHS[m - 1] if m else "ano"}
        csv_row = [m or "ano"]
        for k in ("tmax", "tmin", "tmed"):
            vals = []
            for p in PERIODS:
                if m:
                    v = normals[p][(m, k)]
                else:
                    v = sum(annual_mean(y, k) for y in range(p[0], p[1] + 1)) / (p[1] - p[0] + 1)
                vals.append(v)
            entry[k] = {f"{p[0]}-{p[1]}": r2(v) for p, v in zip(PERIODS, vals)}
            entry[k + "Change"] = r2(vals[-1] - vals[0])
            csv_row += [r2(v) for v in vals] + [r2(vals[-1] - vals[0])]
        period_rows.append(csv_row + ["IPMA, série PT100 + boletins mensais (2016–2025 inclui valores provisórios desde 11/2020)", CONSULTED])
        period_ts.append(entry)
    header = ["mes"]
    for k in ("tmax", "tmin", "tmed"):
        header += [f"{k}_{a}_{b}" for a, b in PERIODS] + [f"{k}_dif_2016_2025_vs_1931_1960"]
    write_csv("comparacao-periodos.csv", header + ["fonte", "consulta"], period_rows)

    # --- Série anual (média dos 12 meses) e janeiro–outubro para comparar 2026
    last_year, last_month = last
    partial = range(1, last_month + 1)
    annual_rows, annual_ts = [], []
    published = {y: eds[-1] for y, eds in ANNUAL_BULLETINS.items()}
    for y in range(1931, last_year + 1):
        complete = (y, 12) in monthly
        vals = {k: annual_mean(y, k) for k in KEYS} if complete else {k: None for k in KEYS}
        ytd = {k: annual_mean(y, k, partial) for k in KEYS}
        provisional = any(monthly[(y, m)]["status"] == "provisório" for m in range(1, 13) if (y, m) in monthly)
        pub = published.get(y)
        annual_rows.append([y, *[r2(vals[k]) for k in KEYS], 12 if complete else last_month,
                            *[r2(ytd[k]) for k in KEYS],
                            *(list(pub[:3]) if pub else ["", "", ""]), pub[7] if pub else "",
                            "provisório" if provisional else "definitivo",
                            "IPMA, média dos valores mensais (série PT100 e boletins mensais)", CONSULTED])
        annual_ts.append({"year": y, "complete": complete, "tmax": r2(vals["tmax"]), "tmed": r2(vals["tmed"]),
                          "tmin": r2(vals["tmin"]), "ytdTmax": r2(ytd["tmax"]), "ytdTmed": r2(ytd["tmed"]),
                          "ytdTmin": r2(ytd["tmin"]), "provisional": provisional})
    write_csv("temperatura-continente-anual.csv",
              ["ano", "tmax_media_c", "tmed_c", "tmin_media_c", "meses", f"tmax_jan_{MONTHS[last_month - 1]}_c",
               f"tmed_jan_{MONTHS[last_month - 1]}_c", f"tmin_jan_{MONTHS[last_month - 1]}_c",
               "boletim_anual_tmax_c", "boletim_anual_tmed_c", "boletim_anual_tmin_c", "boletim_anual_fonte",
               "estado", "fonte", "consulta"], annual_rows)

    # --- Normais das estações (1991-2020)
    nhtml = fetch(NORMALS_URL, cache, "ipma-normais-1991-2020.html").decode("utf-8")
    stations = [json.loads(x) for x in re.findall(r'\{"NUM":"\d+".*?\}(?=\s*[,\]])', nhtml)]
    stations = [s for s in stations if s["NUM"] not in ISLAND_STATIONS]
    assert len(stations) == 19, len(stations)
    station_rows, station_ts = [], []
    for s in stations:
        for i, mon in enumerate(["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"]):
            tx, tn, tt = float(s["MTX" + mon]), float(s["MTN" + mon]), float(s["MTT" + mon])
            # MTT é a semissoma de MTX e MTN; com os valores publicados a uma casa, pode diferir 0,1 (Évora, março).
            assert abs((tx + tn) / 2 - tt) <= 0.1001, (s["NOME"], mon)
            station_rows.append([s["NUM"], s["NOME"], s["ALT"], s["LAT"], s["LON"], i + 1, tx, tt, tn,
                                 s["NOTA"] if s["NOTA"] != "-" else "", "IPMA, Normais climatológicas 1991-2020 (" + NORMALS_URL + ")",
                                 CONSULTED])
            if s["NUM"] in EXAMPLE_STATIONS:
                station_ts.append({"station": s["NOME"], "altitude": float(s["ALT"]), "month": i + 1, "tmax": tx, "tmed": tt,
                                   "tmin": tn})
    write_csv("normais-estacoes-1991-2020.csv",
              ["numero", "estacao", "altitude_m", "lat", "lon", "mes", "tmax_media_c", "tmed_c", "tmin_media_c", "nota",
               "fonte", "consulta"], station_rows)

    # --- Números para o dossier
    def rank(values, target):
        ordered = sorted(values, key=lambda t: -t[0])
        return [y for _, y in ordered].index(target) + 1, ordered[:5]

    def slope(first, last_, key):
        xs = list(range(first, last_ + 1))
        ys = [annual_mean(y, key) for y in xs]
        mx, my = sum(xs) / len(xs), sum(ys) / len(ys)
        return 10 * sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)

    summary = {}
    ytd_rank = {k: rank([(annual_mean(y, k, partial), y) for y in range(1931, last_year + 1)], last_year) for k in KEYS}
    ytd_normal = {k: sum(normals[NORMAL][(m, k)] for m in partial) / len(partial) for k in KEYS}
    full_rank = {k: sorted(((annual_mean(y, k), y) for y in range(1931, last_year)), reverse=True)[:6] for k in KEYS}
    window = [ym for ym in months_sorted][-120:]
    above = sum(1 for (y, m) in window if monthly[(y, m)]["tmed"] > normals[NORMAL][(m, "tmed")])
    above_tmax = sum(1 for (y, m) in window if monthly[(y, m)]["tmax"] > normals[NORMAL][(m, "tmax")])
    above_tmin = sum(1 for (y, m) in window if monthly[(y, m)]["tmin"] > normals[NORMAL][(m, "tmin")])
    aug_later = sum(1 for y in range(1991, 2021) if monthly[(y, 8)]["tmed"] > monthly[(y, 7)]["tmed"])
    aug_later_all = sum(1 for y in range(1931, 2026) if monthly[(y, 8)]["tmed"] > monthly[(y, 7)]["tmed"])
    decade = lambda a, b, m, k: sum(monthly[(y, m)][k] for y in range(a, b + 1)) / (b - a + 1)
    summer = {y: sum(monthly[(y, m)]["tmed"] for m in (6, 7, 8)) / 3 for y in range(1931, last_year + 1)}
    summer_rank = rank([(v, y) for y, v in summer.items()], 2025)
    month_records = []
    for y, m in months_sorted[-22:]:
        for k in KEYS:
            r, top = rank([(monthly[(yy, m)][k], yy) for yy in range(1931, y + 1)], y)
            if r <= 3:
                month_records.append({"year": y, "month": m, "variable": k, "value": monthly[(y, m)][k], "rank": r,
                                      "previous": [t for t in top if t[1] != y][:2]})
    summary.update({
        "lastMonth": f"{last_year}-{last_month:02d}",
        "seriesUpdated": series_updated,
        "annualNormal": {k: r2(v) for k, v in annual_normal.items()},
        "ytdNormal": {k: r2(v) for k, v in ytd_normal.items()},
        "ytd": {k: r2(annual_mean(last_year, k, partial)) for k in KEYS},
        "ytdRank": {k: v[0] for k, v in ytd_rank.items()},
        "ytdTop": {k: [(r2(a), b) for a, b in v[1]] for k, v in ytd_rank.items()},
        "fullYearTop": {k: [(round(a, 3), b) for a, b in v] for k, v in full_rank.items()},
        "monthsAboveNormalLast120": {"tmed": above, "tmax": above_tmax, "tmin": above_tmin,
                                     "from": f"{window[0][0]}-{window[0][1]:02d}", "to": f"{window[-1][0]}-{window[-1][1]:02d}"},
        "augustWarmerThanJuly": {"1991-2020": aug_later, "1931-2025": aug_later_all},
        "augustTmax1951_1960": r2(decade(1951, 1960, 8, "tmax")),
        "augustTmax2016_2025": r2(decade(2016, 2025, 8, "tmax")),
        "augustTmin1951_1960": r2(decade(1951, 1960, 8, "tmin")),
        "augustTmin2016_2025": r2(decade(2016, 2025, 8, "tmin")),
        "summer2025": {"tmed": r2(summer[2025]), "rank": summer_rank[0], "top": [(r2(a), b) for a, b in summer_rank[1]]},
        "recentMonthRecords": month_records,
        "worstAnomalyCheck": round(worst, 4),
        # Agosto − julho na normal 1991-2020, sem arredondamento intermédio (N47).
        "augustMinusJulyTmed": r2(normals[NORMAL][(8, "tmed")] - normals[NORMAL][(7, "tmed")]),
        # Declive linear da média anual (°C por década), só para verificar a robustez da comparação de períodos (N48).
        "trendsPerDecade": [{"from": a, "to": b, **{k: round(slope(a, b, k), 2) for k in ("tmax", "tmin")}}
                            for a, b in TREND_WINDOWS],
    })
    annual_compare = []
    for y, eds in ANNUAL_BULLETINS.items():
        for ed in eds:
            p = tuple(int(x) for x in ed[6].split("-"))
            ours = {k: annual_mean(y, k) for k in KEYS}
            p_annual = {k: sum(normals[p][(m, k)] for m in range(1, 13)) / 12 for k in KEYS}
            annual_compare.append({"year": y, "published": dict(zip(KEYS, ed[:3])), "monthsMean": {k: round(v, 3) for k, v in ours.items()},
                                   "publishedAnomaly": dict(zip(KEYS, ed[3:6])), "period": ed[6],
                                   "impliedAnnualNormal": {k: r2(ed[i] - ed[i + 3]) for i, k in enumerate(KEYS)},
                                   "monthsNormal": {k: round(v, 3) for k, v in p_annual.items()}, "source": ed[7]})
    write_csv("boletins-anuais-comparacao.csv",
              ["ano", "variavel", "boletim_anual_c", "media_12_meses_c", "anomalia_publicada_c", "periodo",
               "normal_anual_implicita_c", "media_normais_mensais_c", "fonte", "consulta"],
              [[a["year"], k, a["published"][k], a["monthsMean"][k], a["publishedAnomaly"][k], a["period"],
                a["impliedAnnualNormal"][k], a["monthsNormal"][k], a["source"], CONSULTED]
               for a in annual_compare for k in KEYS])

    # Valores citados no Método e nas tabelas do site.
    summary.update({
        "seriesLastMonth": f"{series_last[0]}-{series_last[1]:02d}",
        "bulletinsFirstMonth": f"{min(BULLETINS)[0]}-{min(BULLETINS)[1]:02d}",
        "stationCount": len(stations),
        "seriesStationsApprox": int(re.search(r"aproximadamente (\d+) estações", series_note).group(1)),
        # Maior diferença, mês a mês, entre a normal calculada e a implícita nos boletins de 2025 e 2026.
        "normalMaxMonthlyDiff": max(row[9] for row in normal_rows),
        # Normal anual implícita nos boletins anuais de 2025 (todas as edições) menos a nossa, ambas a 2 casas.
        "annualBulletin2025Normal": {
            "minDiff": min(r2(a["impliedAnnualNormal"][k] - r2(annual_normal[k]))
                           for a in annual_compare if a["year"] == 2025 for k in KEYS),
            "maxDiff": max(r2(a["impliedAnnualNormal"][k] - r2(annual_normal[k]))
                           for a in annual_compare if a["year"] == 2025 for k in KEYS),
            # A edição mais recente do boletim anual de 2025.
            "tmed": [a for a in annual_compare if a["year"] == 2025][-1]["impliedAnnualNormal"]["tmed"],
        },
    })

    # Últimos 24 meses com a normal ao lado (para o gráfico «este ano contra o normal»)
    recent = [{"year": y, "month": m, "label": f"{MONTHS[m - 1]} {y}", "tmax": monthly[(y, m)]["tmax"],
               "tmed": monthly[(y, m)]["tmed"], "tmin": monthly[(y, m)]["tmin"],
               "normalTmax": r2(normals[NORMAL][(m, "tmax")]), "normalTmed": r2(normals[NORMAL][(m, "tmed")]),
               "normalTmin": r2(normals[NORMAL][(m, "tmin")]),
               # Diferença para a normal calculada antes de arredondar, como no CSV mensal.
               "anomalyTmax": r2(monthly[(y, m)]["tmax"] - normals[NORMAL][(m, "tmax")]),
               "anomalyTmed": r2(monthly[(y, m)]["tmed"] - normals[NORMAL][(m, "tmed")]),
               "anomalyTmin": r2(monthly[(y, m)]["tmin"] - normals[NORMAL][(m, "tmin")]),
               "provisional": monthly[(y, m)]["status"] == "provisório"}
              for y, m in months_sorted[-24:]]

    # Anomalias face à média 1931–1960 do mesmo mês (V7), sem arredondamento intermédio; no módulo a 4 casas (com 3, Intl arredonda 1,450 para 1,5 quando o valor é 1,4498).
    base = (1931, 1960)
    anomaly_ts, anomaly_rows = [], []
    for y, m in months_sorted:
        row = monthly[(y, m)]
        an = {k: row[k] - normals[base][(m, k)] for k in KEYS}
        anomaly_ts.append({"year": y, "month": m, **{k: round(an[k], 4) for k in KEYS},
                           "provisional": row["status"] == "provisório"})
        anomaly_rows.append([y, m, *[round(an[k], 3) for k in KEYS], row["status"],
                             "IPMA (série PT100 e boletins mensais); anomalia = valor − média 1931–1960 do mesmo mês",
                             CONSULTED])
    write_csv("anomalias-1931-1960-mensal.csv",
              ["ano", "mes", "anomalia_tmax_c", "anomalia_tmed_c", "anomalia_tmin_c", "estado", "fonte", "consulta"],
              anomaly_rows)
    anomaly_extremes = {}
    for k in KEYS:
        vals = [(r[2 + KEYS.index(k)], r[0], r[1]) for r in anomaly_rows]
        lo, hi = min(vals), max(vals)
        anomaly_extremes[k] = {"min": lo[0], "minAt": f"{lo[1]}-{lo[2]:02d}", "max": hi[0], "maxAt": f"{hi[1]}-{hi[2]:02d}"}
    decades = []
    for start in range(1930, last[0] + 1, 10):
        months_d = [(y, m) for y, m in months_sorted if start <= y < start + 10]
        decades.append({"decade": start, "months": len(months_d),
                        **{k: round(sum(monthly[ym][k] - normals[base][(ym[1], k)] for ym in months_d) / len(months_d), 4)
                           for k in KEYS}})
    summary["anomaly1931to1960Extremes"] = anomaly_extremes
    summary["anomaly1931to1960ByDecade"] = decades

    # Série mensal completa (a mesma de temperatura-continente-mensal.csv), para a espiral V3 e a tabela 4.
    monthly_ts = [{"year": y, "month": m, "tmax": monthly[(y, m)]["tmax"], "tmed": monthly[(y, m)]["tmed"],
                   "tmin": monthly[(y, m)]["tmin"], "provisional": monthly[(y, m)]["status"] == "provisório"}
                  for y, m in months_sorted]

    def ts(value):
        return json.dumps(value, ensure_ascii=False)

    TS_OUT.parent.mkdir(parents=True, exist_ok=True)
    TS_OUT.write_text(
        f"""// Gerado por scripts/build-temperatura-portugal.py a partir do IPMA (série Portugal Continental, boletins
// climatológicos mensais transcritos e normais 1991-2020 das estações). Consulta: {CONSULTED}. Não editar à mão.

/** Último mês publicado pelo IPMA à data da consulta. Valores desde 11/2020 são provisórios (boletins mensais). */
export const lastMonth = {ts(summary["lastMonth"])} as const
export const consulted = {ts(CONSULTED)} as const
export const seriesUpdated = {ts(series_updated)} as const
export const seriesNote = {ts(series_note)} as const

/** Normal 1991-2020 do continente, por mês: média das máximas, média, média das mínimas e amplitude (°C). */
export const normal1991to2020: ReadonlyArray<{{ month: number; label: string; tmax: number; tmed: number; tmin: number; range: number }}> = {ts(normal_ts)}

/** Normal anual 1991-2020 (média das 12 normais mensais), °C. */
export const annualNormal = {ts(summary["annualNormal"])} as const

/** Normais mensais por período (°C) e diferença entre 2016–2025 e 1931–1960; month 0 = ano. */
/** Diferenças das duas vistas de V2 (°C), calculadas sem arredondamento intermédio e exportadas a 3 casas; month 0 = ano. */
export const periodChanges: ReadonlyArray<{{ view: string; month: number; label: string; tmax: number; tmed: number; tmin: number }}> = {ts(change_ts)}

export const periods: ReadonlyArray<{{ month: number; label: string; tmax: Record<string, number>; tmin: Record<string, number>; tmed: Record<string, number>; tmaxChange: number; tminChange: number; tmedChange: number }}> = {ts(period_ts)}

/** Série anual 1931–{last_year} (média dos meses); o último ano é incompleto (ytd* = janeiro a {MONTH_NAMES[last_month - 1]}). */
export const annualSeries: ReadonlyArray<{{ year: number; complete: boolean; tmax: number | null; tmed: number | null; tmin: number | null; ytdTmax: number; ytdTmed: number; ytdTmin: number; provisional: boolean }}> = {ts(annual_ts)}

/** Série mensal completa, janeiro de 1931 a {MONTH_NAMES[last_month - 1]} de {last_year} (°C); provisional = boletim mensal (desde 11/2020). */
export const monthlySeries: ReadonlyArray<{{ year: number; month: number; tmax: number; tmed: number; tmin: number; provisional: boolean }}> = {ts(monthly_ts)}

/** Anomalia de cada mês face à média 1931–1960 do mesmo mês (°C), sem arredondamento intermédio (V7). */
export const monthlyAnomalies: ReadonlyArray<{{ year: number; month: number; tmax: number; tmed: number; tmin: number; provisional: boolean }}> = {ts(anomaly_ts)}

/** Últimos 24 meses e a normal 1991-2020 do mesmo mês (°C). */
export const recentMonths: ReadonlyArray<{{ year: number; month: number; label: string; tmax: number; tmed: number; tmin: number; normalTmax: number; normalTmed: number; normalTmin: number; anomalyTmax: number; anomalyTmed: number; anomalyTmin: number; provisional: boolean }}> = {ts(recent)}

/** Normais 1991-2020 de seis estações do IPMA (°C), para comparar com o valor do continente. */
export const stationNormals: ReadonlyArray<{{ station: string; altitude: number; month: number; tmax: number; tmed: number; tmin: number }}> = {ts(station_ts)}

/** Indicadores de resumo calculados a partir da série (ver dossier). */
export const summary = {ts(summary)} as const
""",
        encoding="utf-8",
    )

    print(f"série: {len(data['temp'])} meses até {series_last}, atualizada {series_updated}; último mês {last}")
    print("sobreposição 2020 (tmed série vs boletim):", [(y, m, a, b) for y, m, a, b in overlap if a != b])
    print("pior diferença normal implícita vs calculada:", round(worst, 4))
    print("normal anual 1991-2020:", {k: round(v, 3) for k, v in annual_normal.items()})
    for row in normal_rows:
        print("  normal", row[1], row[2:6], "dif. máx. boletins", row[9])
    for e in period_ts:
        print("  períodos", e["label"], e["tmax"], e["tmaxChange"], e["tmin"], e["tminChange"], e["tmed"], e["tmedChange"])
    for a in annual_compare:
        print("  anual", a["year"], a["period"], a["published"], a["monthsMean"], "normal implícita", a["impliedAnnualNormal"],
              "média normais", a["monthsNormal"])
    print("  1997 publicado:", ANNUAL_1997_PUBLISHED, "média 12 meses:", {k: round(annual_mean(1997, k), 3) for k in KEYS})
    for k, v in summary.items():
        if k != "recentMonthRecords":
            print(" ", k, v)
    for r in month_records:
        print("  recorde recente:", r)


if __name__ == "__main__":
    main()
