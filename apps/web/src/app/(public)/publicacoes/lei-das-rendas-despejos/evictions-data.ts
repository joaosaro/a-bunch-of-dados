// Gerado por scripts/build-lei-das-rendas-despejos.py a partir da DGPJ (dados abertos), da PORDATA, do INE (0014622),
// do relatório da DGAJ sobre o BNA (2018) e de valores do Ministério da Justiça/IGFEJ publicados na imprensa.
// Consulta: 2026-11-23. Não editar à mão.

export type CourtEvictionYear = {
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
}
export type CourtDurationYear = { year: number; months: number; revised: boolean; source: 'pordata' | 'mj' }
export type PedCourtYear = {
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
}
export type DurationPercentiles = {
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
}
export type CounterIndicator = { year: number; indicator: string; value: number; unit: string; definition: string; source: string; status: string }
export type CounterReason = { year: number; reason: string; share: number; n: number | null; source: string }
export type CounterDuration = { period: string; measure: string; months: number; from: string; to: string; source: string }
export type CourtMjFigure = { year: number; indicator: string; value: number; source: string }
export type LawChange = { date: string; diploma: string; summary: string; source: string }

export const consulted = '2026-11-23'
export const lastFullYear = 2025

/** Ações de despejo findas nos tribunais judiciais de 1.ª instância (DGPJ, dados abertos), por motivo. Quebra de série em 2007 (Citius). */
export const courtEvictions: readonly CourtEvictionYear[] = [
  {
    "year": 1994,
    "habitacao_rendas": 0,
    "habitacao_outro": 0,
    "nao_habitacional": 0,
    "urbano_ne": 7488,
    "rustico": 358,
    "total": 7846,
    "hiddenCells": 0,
    "totalMax": 7846,
    "housing": 0
  },
  {
    "year": 1995,
    "habitacao_rendas": 0,
    "habitacao_outro": 0,
    "nao_habitacional": 0,
    "urbano_ne": 7380,
    "rustico": 338,
    "total": 7718,
    "hiddenCells": 0,
    "totalMax": 7718,
    "housing": 0
  },
  {
    "year": 1996,
    "habitacao_rendas": 0,
    "habitacao_outro": 0,
    "nao_habitacional": 0,
    "urbano_ne": 7224,
    "rustico": 380,
    "total": 7604,
    "hiddenCells": 0,
    "totalMax": 7604,
    "housing": 0
  },
  {
    "year": 1997,
    "habitacao_rendas": 0,
    "habitacao_outro": 0,
    "nao_habitacional": 0,
    "urbano_ne": 7188,
    "rustico": 306,
    "total": 7494,
    "hiddenCells": 0,
    "totalMax": 7494,
    "housing": 0
  },
  {
    "year": 1998,
    "habitacao_rendas": 0,
    "habitacao_outro": 0,
    "nao_habitacional": 0,
    "urbano_ne": 7093,
    "rustico": 331,
    "total": 7424,
    "hiddenCells": 0,
    "totalMax": 7424,
    "housing": 0
  },
  {
    "year": 1999,
    "habitacao_rendas": 0,
    "habitacao_outro": 0,
    "nao_habitacional": 0,
    "urbano_ne": 7083,
    "rustico": 301,
    "total": 7384,
    "hiddenCells": 0,
    "totalMax": 7384,
    "housing": 0
  },
  {
    "year": 2000,
    "habitacao_rendas": 0,
    "habitacao_outro": 0,
    "nao_habitacional": 0,
    "urbano_ne": 7842,
    "rustico": 273,
    "total": 8115,
    "hiddenCells": 0,
    "totalMax": 8115,
    "housing": 0
  },
  {
    "year": 2001,
    "habitacao_rendas": 0,
    "habitacao_outro": 0,
    "nao_habitacional": 0,
    "urbano_ne": 8020,
    "rustico": 306,
    "total": 8326,
    "hiddenCells": 0,
    "totalMax": 8326,
    "housing": 0
  },
  {
    "year": 2002,
    "habitacao_rendas": 0,
    "habitacao_outro": 0,
    "nao_habitacional": 0,
    "urbano_ne": 8629,
    "rustico": 283,
    "total": 8912,
    "hiddenCells": 0,
    "totalMax": 8912,
    "housing": 0
  },
  {
    "year": 2003,
    "habitacao_rendas": 6873,
    "habitacao_outro": 463,
    "nao_habitacional": 884,
    "urbano_ne": 38,
    "rustico": 271,
    "total": 8529,
    "hiddenCells": 1,
    "totalMax": 8531,
    "housing": 7336
  },
  {
    "year": 2004,
    "habitacao_rendas": 6707,
    "habitacao_outro": 368,
    "nao_habitacional": 969,
    "urbano_ne": 181,
    "rustico": 246,
    "total": 8471,
    "hiddenCells": 1,
    "totalMax": 8473,
    "housing": 7075
  },
  {
    "year": 2005,
    "habitacao_rendas": 6196,
    "habitacao_outro": 277,
    "nao_habitacional": 879,
    "urbano_ne": 553,
    "rustico": 172,
    "total": 8077,
    "hiddenCells": 1,
    "totalMax": 8079,
    "housing": 6473
  },
  {
    "year": 2006,
    "habitacao_rendas": 5827,
    "habitacao_outro": 274,
    "nao_habitacional": 785,
    "urbano_ne": 1165,
    "rustico": 146,
    "total": 8197,
    "hiddenCells": 1,
    "totalMax": 8199,
    "housing": 6101
  },
  {
    "year": 2007,
    "habitacao_rendas": 1781,
    "habitacao_outro": 366,
    "nao_habitacional": 840,
    "urbano_ne": 1948,
    "rustico": 199,
    "total": 5134,
    "hiddenCells": 10,
    "totalMax": 5154,
    "housing": 2147
  },
  {
    "year": 2008,
    "habitacao_rendas": 1381,
    "habitacao_outro": 332,
    "nao_habitacional": 627,
    "urbano_ne": 1502,
    "rustico": 160,
    "total": 4002,
    "hiddenCells": 15,
    "totalMax": 4032,
    "housing": 1713
  },
  {
    "year": 2009,
    "habitacao_rendas": 1305,
    "habitacao_outro": 359,
    "nao_habitacional": 829,
    "urbano_ne": 1051,
    "rustico": 92,
    "total": 3636,
    "hiddenCells": 7,
    "totalMax": 3650,
    "housing": 1664
  },
  {
    "year": 2010,
    "habitacao_rendas": 1337,
    "habitacao_outro": 368,
    "nao_habitacional": 838,
    "urbano_ne": 661,
    "rustico": 83,
    "total": 3287,
    "hiddenCells": 4,
    "totalMax": 3295,
    "housing": 1705
  },
  {
    "year": 2011,
    "habitacao_rendas": 1409,
    "habitacao_outro": 414,
    "nao_habitacional": 815,
    "urbano_ne": 509,
    "rustico": 69,
    "total": 3216,
    "hiddenCells": 6,
    "totalMax": 3228,
    "housing": 1823
  },
  {
    "year": 2012,
    "habitacao_rendas": 1253,
    "habitacao_outro": 390,
    "nao_habitacional": 794,
    "urbano_ne": 384,
    "rustico": 55,
    "total": 2876,
    "hiddenCells": 14,
    "totalMax": 2904,
    "housing": 1643
  },
  {
    "year": 2013,
    "habitacao_rendas": 875,
    "habitacao_outro": 306,
    "nao_habitacional": 629,
    "urbano_ne": 266,
    "rustico": 46,
    "total": 2122,
    "hiddenCells": 13,
    "totalMax": 2148,
    "housing": 1181
  },
  {
    "year": 2014,
    "habitacao_rendas": 661,
    "habitacao_outro": 207,
    "nao_habitacional": 421,
    "urbano_ne": 172,
    "rustico": 33,
    "total": 1494,
    "hiddenCells": 17,
    "totalMax": 1528,
    "housing": 868
  },
  {
    "year": 2015,
    "habitacao_rendas": 911,
    "habitacao_outro": 267,
    "nao_habitacional": 564,
    "urbano_ne": 184,
    "rustico": 61,
    "total": 1987,
    "hiddenCells": 12,
    "totalMax": 2011,
    "housing": 1178
  },
  {
    "year": 2016,
    "habitacao_rendas": 879,
    "habitacao_outro": 231,
    "nao_habitacional": 475,
    "urbano_ne": 152,
    "rustico": 43,
    "total": 1780,
    "hiddenCells": 12,
    "totalMax": 1804,
    "housing": 1110
  },
  {
    "year": 2017,
    "habitacao_rendas": 969,
    "habitacao_outro": 181,
    "nao_habitacional": 427,
    "urbano_ne": 163,
    "rustico": 46,
    "total": 1786,
    "hiddenCells": 16,
    "totalMax": 1818,
    "housing": 1150
  },
  {
    "year": 2018,
    "habitacao_rendas": 1104,
    "habitacao_outro": 251,
    "nao_habitacional": 472,
    "urbano_ne": 190,
    "rustico": 32,
    "total": 2049,
    "hiddenCells": 8,
    "totalMax": 2065,
    "housing": 1355
  },
  {
    "year": 2019,
    "habitacao_rendas": 1306,
    "habitacao_outro": 296,
    "nao_habitacional": 495,
    "urbano_ne": 217,
    "rustico": 43,
    "total": 2357,
    "hiddenCells": 4,
    "totalMax": 2365,
    "housing": 1602
  },
  {
    "year": 2020,
    "habitacao_rendas": 965,
    "habitacao_outro": 264,
    "nao_habitacional": 383,
    "urbano_ne": 172,
    "rustico": 21,
    "total": 1805,
    "hiddenCells": 5,
    "totalMax": 1815,
    "housing": 1229
  },
  {
    "year": 2021,
    "habitacao_rendas": 1202,
    "habitacao_outro": 277,
    "nao_habitacional": 473,
    "urbano_ne": 209,
    "rustico": 26,
    "total": 2187,
    "hiddenCells": 9,
    "totalMax": 2205,
    "housing": 1479
  },
  {
    "year": 2022,
    "habitacao_rendas": 1442,
    "habitacao_outro": 368,
    "nao_habitacional": 550,
    "urbano_ne": 269,
    "rustico": 20,
    "total": 2649,
    "hiddenCells": 4,
    "totalMax": 2657,
    "housing": 1810
  },
  {
    "year": 2023,
    "habitacao_rendas": 1300,
    "habitacao_outro": 400,
    "nao_habitacional": 520,
    "urbano_ne": 271,
    "rustico": 28,
    "total": 2519,
    "hiddenCells": 5,
    "totalMax": 2529,
    "housing": 1700
  },
  {
    "year": 2024,
    "habitacao_rendas": 1185,
    "habitacao_outro": 489,
    "nao_habitacional": 512,
    "urbano_ne": 286,
    "rustico": 30,
    "total": 2502,
    "hiddenCells": 4,
    "totalMax": 2510,
    "housing": 1674
  },
  {
    "year": 2025,
    "habitacao_rendas": 1024,
    "habitacao_outro": 514,
    "nao_habitacional": 513,
    "urbano_ne": 260,
    "rustico": 31,
    "total": 2342,
    "hiddenCells": 6,
    "totalMax": 2354,
    "housing": 1538
  }
]

/** Duração média (meses) das ações de despejo findas, da entrada à decisão final na 1.ª instância. PORDATA ← DGPJ; 2025: MJ. */
export const courtEvictionDuration: readonly CourtDurationYear[] = [
  {
    "year": 1993,
    "months": 18,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 1994,
    "months": 17,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 1995,
    "months": 16,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 1996,
    "months": 17,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 1997,
    "months": 16,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 1998,
    "months": 17,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 1999,
    "months": 19,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2000,
    "months": 20,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2001,
    "months": 19,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2002,
    "months": 17,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2003,
    "months": 16,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2004,
    "months": 16,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2005,
    "months": 15,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2006,
    "months": 16,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2007,
    "months": 20,
    "revised": true,
    "source": "pordata"
  },
  {
    "year": 2008,
    "months": 21,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2009,
    "months": 20,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2010,
    "months": 18,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2011,
    "months": 17,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2012,
    "months": 17,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2013,
    "months": 19,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2014,
    "months": 18,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2015,
    "months": 15,
    "revised": true,
    "source": "pordata"
  },
  {
    "year": 2016,
    "months": 12,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2017,
    "months": 10,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2018,
    "months": 9,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2019,
    "months": 8,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2020,
    "months": 10,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2021,
    "months": 11,
    "revised": true,
    "source": "pordata"
  },
  {
    "year": 2022,
    "months": 11,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2023,
    "months": 11,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2024,
    "months": 11,
    "revised": false,
    "source": "pordata"
  },
  {
    "year": 2025,
    "months": 12,
    "revised": false,
    "source": "mj"
  }
]

/** Extração da DGAJ (Citius via IGFEJ; não consolidada): [ano, findas, duração média em meses]. Outra definição. */
export const courtEvictionDurationDgaj = [
  [
    2011,
    1500,
    9.98
  ],
  [
    2012,
    1222,
    8.37
  ],
  [
    2016,
    1623,
    7.23
  ],
  [
    2017,
    1959,
    8.36
  ]
] as const

/** Valores do Ministério da Justiça à imprensa (entradas, findas, pendentes, duração, títulos). */
export const courtMinistryFigures: readonly CourtMjFigure[] = [
  {
    "year": 2021,
    "indicator": "duracao_media_meses",
    "value": 11,
    "source": "Ministério da Justiça, dados cedidos à CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (W. Ledo, 12/05/2026), https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec"
  },
  {
    "year": 2021,
    "indicator": "pendentes",
    "value": 2367,
    "source": "Ministério da Justiça, dados cedidos à CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (W. Ledo, 12/05/2026), https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec"
  },
  {
    "year": 2022,
    "indicator": "duracao_media_meses",
    "value": 11,
    "source": "Ministério da Justiça, dados cedidos à CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (W. Ledo, 12/05/2026), https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec"
  },
  {
    "year": 2022,
    "indicator": "pendentes",
    "value": 2306,
    "source": "Ministério da Justiça, dados cedidos à CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (W. Ledo, 12/05/2026), https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec"
  },
  {
    "year": 2023,
    "indicator": "duracao_media_meses",
    "value": 11,
    "source": "Ministério da Justiça, dados cedidos à CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (W. Ledo, 12/05/2026), https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec"
  },
  {
    "year": 2023,
    "indicator": "entradas",
    "value": 2776,
    "source": "DN, «Há 1950 pedidos de despejo num universo de 900 mil contratos» (S. Santos Pereira, 13/11/2024; DGAJ para os valores de 2024), https://www.dn.pt/5690571949/ha-1950-pedidos-de-despejo-num-universo-de-900-mil-contratos (DGAJ)"
  },
  {
    "year": 2023,
    "indicator": "pendentes",
    "value": 2452,
    "source": "Ministério da Justiça, dados cedidos à CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (W. Ledo, 12/05/2026), https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec"
  },
  {
    "year": 2024,
    "indicator": "duracao_media_meses",
    "value": 11,
    "source": "Ministério da Justiça, dados cedidos à CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (W. Ledo, 12/05/2026), https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec"
  },
  {
    "year": 2024,
    "indicator": "entradas",
    "value": 2724,
    "source": "DGAJ via Público, reproduzido pela Ordem dos Advogados, «Despejos sobem 14% e há milhares de processos em tribunal» (05/08/2025), https://portal.oa.pt/comunicacao/imprensa/2025/8/5/despejos-sobem-14-e-ha-milhares-de-processos-em-tribunal/"
  },
  {
    "year": 2024,
    "indicator": "pendentes",
    "value": 2561,
    "source": "Ministério da Justiça, dados cedidos à CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (W. Ledo, 12/05/2026), https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec"
  },
  {
    "year": 2024,
    "indicator": "titulos_executivos_desocupacao",
    "value": 284,
    "source": "Ministério da Justiça, dados cedidos à CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (W. Ledo, 12/05/2026), https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec"
  },
  {
    "year": 2025,
    "indicator": "duracao_media_meses",
    "value": 12,
    "source": "Ministério da Justiça, dados cedidos à CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (W. Ledo, 12/05/2026), https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec"
  },
  {
    "year": 2025,
    "indicator": "entradas",
    "value": 2548,
    "source": "Ministério da Justiça, dados cedidos à CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (W. Ledo, 12/05/2026), https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec"
  },
  {
    "year": 2025,
    "indicator": "findas",
    "value": 2439,
    "source": "Ministério da Justiça, dados cedidos à CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (W. Ledo, 12/05/2026), https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec"
  },
  {
    "year": 2025,
    "indicator": "pendentes",
    "value": 2670,
    "source": "Ministério da Justiça, dados cedidos à CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (W. Ledo, 12/05/2026), https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec"
  },
  {
    "year": 2025,
    "indicator": "titulos_executivos_desocupacao",
    "value": 227,
    "source": "Ministério da Justiça, dados cedidos à CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (W. Ledo, 12/05/2026), https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec"
  }
]

/** Fase judicial do procedimento especial de despejo (DGPJ): autos que o BNA/BAS manda a tribunal. */
export const pedCourt: readonly PedCourtYear[] = [
  {
    "species": "bna_acao",
    "label": "BNA: ação especial de despejo (oposições e incidentes)",
    "year": 2013,
    "quarters": 3,
    "entered": 289,
    "enteredHidden": 0,
    "ended": 195,
    "endedHidden": 0,
    "pendingEnd": 94,
    "meanMonths": 1.7
  },
  {
    "species": "bna_acao",
    "label": "BNA: ação especial de despejo (oposições e incidentes)",
    "year": 2014,
    "quarters": 4,
    "entered": 601,
    "enteredHidden": 0,
    "ended": 548,
    "endedHidden": 0,
    "pendingEnd": 147,
    "meanMonths": 2.6
  },
  {
    "species": "bna_acao",
    "label": "BNA: ação especial de despejo (oposições e incidentes)",
    "year": 2015,
    "quarters": 4,
    "entered": 542,
    "enteredHidden": 0,
    "ended": 531,
    "endedHidden": 0,
    "pendingEnd": 158,
    "meanMonths": 2.8
  },
  {
    "species": "bna_acao",
    "label": "BNA: ação especial de despejo (oposições e incidentes)",
    "year": 2016,
    "quarters": 4,
    "entered": 380,
    "enteredHidden": 0,
    "ended": 412,
    "endedHidden": 0,
    "pendingEnd": 126,
    "meanMonths": 3.9
  },
  {
    "species": "bna_acao",
    "label": "BNA: ação especial de despejo (oposições e incidentes)",
    "year": 2017,
    "quarters": 4,
    "entered": 386,
    "enteredHidden": 0,
    "ended": 440,
    "endedHidden": 0,
    "pendingEnd": 72,
    "meanMonths": 3.1
  },
  {
    "species": "bna_acao",
    "label": "BNA: ação especial de despejo (oposições e incidentes)",
    "year": 2018,
    "quarters": 4,
    "entered": 288,
    "enteredHidden": 0,
    "ended": 275,
    "endedHidden": 0,
    "pendingEnd": 85,
    "meanMonths": 3.3
  },
  {
    "species": "bna_acao",
    "label": "BNA: ação especial de despejo (oposições e incidentes)",
    "year": 2019,
    "quarters": 4,
    "entered": 289,
    "enteredHidden": 0,
    "ended": 317,
    "endedHidden": 0,
    "pendingEnd": 57,
    "meanMonths": 3.2
  },
  {
    "species": "bna_acao",
    "label": "BNA: ação especial de despejo (oposições e incidentes)",
    "year": 2020,
    "quarters": 4,
    "entered": 130,
    "enteredHidden": 0,
    "ended": 122,
    "endedHidden": 0,
    "pendingEnd": 65,
    "meanMonths": 6.6
  },
  {
    "species": "bna_acao",
    "label": "BNA: ação especial de despejo (oposições e incidentes)",
    "year": 2021,
    "quarters": 4,
    "entered": 178,
    "enteredHidden": 0,
    "ended": 156,
    "endedHidden": 0,
    "pendingEnd": 87,
    "meanMonths": 7.1
  },
  {
    "species": "bna_acao",
    "label": "BNA: ação especial de despejo (oposições e incidentes)",
    "year": 2022,
    "quarters": 4,
    "entered": 353,
    "enteredHidden": 0,
    "ended": 304,
    "endedHidden": 0,
    "pendingEnd": 136,
    "meanMonths": 4.0
  },
  {
    "species": "bna_acao",
    "label": "BNA: ação especial de despejo (oposições e incidentes)",
    "year": 2023,
    "quarters": 4,
    "entered": 377,
    "enteredHidden": 0,
    "ended": 346,
    "endedHidden": 0,
    "pendingEnd": 167,
    "meanMonths": 4.2
  },
  {
    "species": "bna_acao",
    "label": "BNA: ação especial de despejo (oposições e incidentes)",
    "year": 2024,
    "quarters": 4,
    "entered": 432,
    "enteredHidden": 0,
    "ended": 472,
    "endedHidden": 0,
    "pendingEnd": 127,
    "meanMonths": 3.9
  },
  {
    "species": "bna_acao",
    "label": "BNA: ação especial de despejo (oposições e incidentes)",
    "year": 2025,
    "quarters": 4,
    "entered": 206,
    "enteredHidden": 1,
    "ended": 297,
    "endedHidden": 0,
    "pendingEnd": 37,
    "meanMonths": 4.9
  },
  {
    "species": "bna_outros",
    "label": "BNA: outros procedimentos (autorização de entrada, diferimento, ...)",
    "year": 2013,
    "quarters": 4,
    "entered": 119,
    "enteredHidden": 1,
    "ended": 64,
    "endedHidden": 1,
    "pendingEnd": 55,
    "meanMonths": 0.9
  },
  {
    "species": "bna_outros",
    "label": "BNA: outros procedimentos (autorização de entrada, diferimento, ...)",
    "year": 2014,
    "quarters": 4,
    "entered": 657,
    "enteredHidden": 0,
    "ended": 581,
    "endedHidden": 0,
    "pendingEnd": 131,
    "meanMonths": 1.8
  },
  {
    "species": "bna_outros",
    "label": "BNA: outros procedimentos (autorização de entrada, diferimento, ...)",
    "year": 2015,
    "quarters": 4,
    "entered": 762,
    "enteredHidden": 0,
    "ended": 771,
    "endedHidden": 0,
    "pendingEnd": 122,
    "meanMonths": 1.8
  },
  {
    "species": "bna_outros",
    "label": "BNA: outros procedimentos (autorização de entrada, diferimento, ...)",
    "year": 2016,
    "quarters": 4,
    "entered": 943,
    "enteredHidden": 0,
    "ended": 969,
    "endedHidden": 0,
    "pendingEnd": 96,
    "meanMonths": 1.7
  },
  {
    "species": "bna_outros",
    "label": "BNA: outros procedimentos (autorização de entrada, diferimento, ...)",
    "year": 2017,
    "quarters": 4,
    "entered": 711,
    "enteredHidden": 0,
    "ended": 741,
    "endedHidden": 0,
    "pendingEnd": 66,
    "meanMonths": 1.2
  },
  {
    "species": "bna_outros",
    "label": "BNA: outros procedimentos (autorização de entrada, diferimento, ...)",
    "year": 2018,
    "quarters": 4,
    "entered": 532,
    "enteredHidden": 0,
    "ended": 533,
    "endedHidden": 0,
    "pendingEnd": 65,
    "meanMonths": 1.2
  },
  {
    "species": "bna_outros",
    "label": "BNA: outros procedimentos (autorização de entrada, diferimento, ...)",
    "year": 2019,
    "quarters": 4,
    "entered": 699,
    "enteredHidden": 0,
    "ended": 678,
    "endedHidden": 0,
    "pendingEnd": 86,
    "meanMonths": 1.3
  },
  {
    "species": "bna_outros",
    "label": "BNA: outros procedimentos (autorização de entrada, diferimento, ...)",
    "year": 2020,
    "quarters": 4,
    "entered": 229,
    "enteredHidden": 0,
    "ended": 248,
    "endedHidden": 0,
    "pendingEnd": 67,
    "meanMonths": 2.5
  },
  {
    "species": "bna_outros",
    "label": "BNA: outros procedimentos (autorização de entrada, diferimento, ...)",
    "year": 2021,
    "quarters": 4,
    "entered": 380,
    "enteredHidden": 0,
    "ended": 368,
    "endedHidden": 0,
    "pendingEnd": 79,
    "meanMonths": 2.3
  },
  {
    "species": "bna_outros",
    "label": "BNA: outros procedimentos (autorização de entrada, diferimento, ...)",
    "year": 2022,
    "quarters": 4,
    "entered": 548,
    "enteredHidden": 0,
    "ended": 513,
    "endedHidden": 0,
    "pendingEnd": 114,
    "meanMonths": 2.5
  },
  {
    "species": "bna_outros",
    "label": "BNA: outros procedimentos (autorização de entrada, diferimento, ...)",
    "year": 2023,
    "quarters": 4,
    "entered": 540,
    "enteredHidden": 0,
    "ended": 544,
    "endedHidden": 0,
    "pendingEnd": 110,
    "meanMonths": 2.0
  },
  {
    "species": "bna_outros",
    "label": "BNA: outros procedimentos (autorização de entrada, diferimento, ...)",
    "year": 2024,
    "quarters": 4,
    "entered": 899,
    "enteredHidden": 0,
    "ended": 863,
    "endedHidden": 0,
    "pendingEnd": 146,
    "meanMonths": 1.4
  },
  {
    "species": "bna_outros",
    "label": "BNA: outros procedimentos (autorização de entrada, diferimento, ...)",
    "year": 2025,
    "quarters": 4,
    "entered": 134,
    "enteredHidden": 2,
    "ended": 249,
    "endedHidden": 0,
    "pendingEnd": 34,
    "meanMonths": 3.5
  },
  {
    "species": "bas_acao",
    "label": "BAS: ação especial de despejo (oposições e incidentes)",
    "year": 2025,
    "quarters": 4,
    "entered": 482,
    "enteredHidden": 0,
    "ended": 340,
    "endedHidden": 0,
    "pendingEnd": 146,
    "meanMonths": 1.7
  },
  {
    "species": "bas_autorizacao",
    "label": "BAS: autorização judicial para entrada no domicílio",
    "year": 2025,
    "quarters": 4,
    "entered": 769,
    "enteredHidden": 0,
    "ended": 722,
    "endedHidden": 0,
    "pendingEnd": 47,
    "meanMonths": 0.9
  },
  {
    "species": "bas_outros",
    "label": "BAS: outros procedimentos (diferimento, suspensão)",
    "year": 2025,
    "quarters": 4,
    "entered": 211,
    "enteredHidden": 0,
    "ended": 173,
    "endedHidden": 0,
    "pendingEnd": 39,
    "meanMonths": 1.7
  }
]

/** Percentis da duração (meses), por interpolação linear dentro dos escalões da DGPJ: aproximados e, quando caem num escalão largo, só fiáveis como «entre» (`p50Band`, `p90Band`). Preferir as percentagens por escalão (`shareUpTo3Months`, `shareOver1Year`), que não dependem da interpolação. `acoes_declarativas_comuns` é só referência: não são despejos. */
export const durationPercentiles: readonly DurationPercentiles[] = [
  {
    "species": "bna_acao",
    "year": 2014,
    "n": 394,
    "hiddenCells": 1,
    "endedMovement": 548,
    "shareOfEndedWithBand": 72.0,
    "bands": [
      277.0,
      80.0,
      33.0,
      4.5,
      0.0,
      0.0,
      0.0
    ],
    "p10": 0.4,
    "p25": 1.1,
    "p50": 2.1,
    "p75": 3.7,
    "p90": 5.9,
    "p50Min": 2.1,
    "p50Max": 2.1,
    "p50Band": [
      0,
      3
    ],
    "p90Band": [
      3,
      6
    ],
    "meanFromBands": 2.9,
    "meanOfficial": 2.6,
    "shareUpTo3Months": 70.2,
    "shareUpTo6Months": 90.5,
    "shareOver1Year": 1.1,
    "shareOver2Years": 0.0
  },
  {
    "species": "bna_acao",
    "year": 2015,
    "n": 477,
    "hiddenCells": 2,
    "endedMovement": 531,
    "shareOfEndedWithBand": 89.8,
    "bands": [
      322.0,
      102.0,
      42.5,
      10.5,
      0.0,
      0.0,
      0.0
    ],
    "p10": 0.4,
    "p25": 1.1,
    "p50": 2.2,
    "p75": 4.1,
    "p90": 6.7,
    "p50Min": 2.2,
    "p50Max": 2.2,
    "p50Band": [
      0,
      3
    ],
    "p90Band": [
      6,
      12
    ],
    "meanFromBands": 3.2,
    "meanOfficial": 2.8,
    "shareUpTo3Months": 67.5,
    "shareUpTo6Months": 88.9,
    "shareOver1Year": 2.2,
    "shareOver2Years": 0.0
  },
  {
    "species": "bna_acao",
    "year": 2016,
    "n": 380,
    "hiddenCells": 4,
    "endedMovement": 412,
    "shareOfEndedWithBand": 92.2,
    "bands": [
      247.0,
      77.0,
      35.0,
      9.5,
      11.5,
      0.0,
      0.0
    ],
    "p10": 0.5,
    "p25": 1.2,
    "p50": 2.3,
    "p75": 4.5,
    "p90": 9.1,
    "p50Min": 2.3,
    "p50Max": 2.3,
    "p50Band": [
      0,
      3
    ],
    "p90Band": [
      6,
      12
    ],
    "meanFromBands": 4.4,
    "meanOfficial": 3.9,
    "shareUpTo3Months": 65.0,
    "shareUpTo6Months": 85.3,
    "shareOver1Year": 5.5,
    "shareOver2Years": 3.0
  },
  {
    "species": "bna_acao",
    "year": 2017,
    "n": 394,
    "hiddenCells": 3,
    "endedMovement": 440,
    "shareOfEndedWithBand": 89.4,
    "bands": [
      267.0,
      69.0,
      38.0,
      16.5,
      3.0,
      0.0,
      0.0
    ],
    "p10": 0.4,
    "p25": 1.1,
    "p50": 2.2,
    "p75": 4.2,
    "p90": 8.9,
    "p50Min": 2.2,
    "p50Max": 2.2,
    "p50Band": [
      0,
      3
    ],
    "p90Band": [
      6,
      12
    ],
    "meanFromBands": 3.8,
    "meanOfficial": 3.1,
    "shareUpTo3Months": 67.9,
    "shareUpTo6Months": 85.4,
    "shareOver1Year": 5.0,
    "shareOver2Years": 0.8
  },
  {
    "species": "bna_acao",
    "year": 2018,
    "n": 251,
    "hiddenCells": 4,
    "endedMovement": 275,
    "shareOfEndedWithBand": 91.3,
    "bands": [
      172.0,
      43.0,
      22.5,
      7.5,
      6.0,
      0.0,
      0.0
    ],
    "p10": 0.4,
    "p25": 1.1,
    "p50": 2.2,
    "p75": 4.1,
    "p90": 8.9,
    "p50Min": 2.2,
    "p50Max": 2.2,
    "p50Band": [
      0,
      3
    ],
    "p90Band": [
      6,
      12
    ],
    "meanFromBands": 4.1,
    "meanOfficial": 3.3,
    "shareUpTo3Months": 68.5,
    "shareUpTo6Months": 85.7,
    "shareOver1Year": 5.4,
    "shareOver2Years": 2.4
  },
  {
    "species": "bna_acao",
    "year": 2019,
    "n": 290,
    "hiddenCells": 4,
    "endedMovement": 317,
    "shareOfEndedWithBand": 91.5,
    "bands": [
      208.0,
      49.0,
      22.0,
      6.5,
      4.5,
      0.0,
      0.0
    ],
    "p10": 0.4,
    "p25": 1.0,
    "p50": 2.1,
    "p75": 3.6,
    "p90": 7.1,
    "p50Min": 2.1,
    "p50Max": 2.1,
    "p50Band": [
      0,
      3
    ],
    "p90Band": [
      6,
      12
    ],
    "meanFromBands": 3.6,
    "meanOfficial": 3.2,
    "shareUpTo3Months": 71.7,
    "shareUpTo6Months": 88.6,
    "shareOver1Year": 3.8,
    "shareOver2Years": 1.6
  },
  {
    "species": "bna_acao",
    "year": 2020,
    "n": 106,
    "hiddenCells": 8,
    "endedMovement": 122,
    "shareOfEndedWithBand": 86.9,
    "bands": [
      43.0,
      27.5,
      23.5,
      6.0,
      3.0,
      3.0,
      0.0
    ],
    "p10": 0.7,
    "p25": 1.8,
    "p50": 4.1,
    "p75": 8.3,
    "p90": 14.8,
    "p50Min": 3.9,
    "p50Max": 4.3,
    "p50Band": [
      3,
      6
    ],
    "p90Band": [
      12,
      24
    ],
    "meanFromBands": 8.2,
    "meanOfficial": 6.6,
    "shareUpTo3Months": 40.6,
    "shareUpTo6Months": 66.5,
    "shareOver1Year": 11.3,
    "shareOver2Years": 5.7
  },
  {
    "species": "bna_acao",
    "year": 2021,
    "n": 144,
    "hiddenCells": 5,
    "endedMovement": 156,
    "shareOfEndedWithBand": 92.0,
    "bands": [
      71.0,
      26.5,
      16.5,
      22.0,
      6.0,
      0.0,
      1.5
    ],
    "p10": 0.6,
    "p25": 1.5,
    "p50": 3.1,
    "p75": 9.7,
    "p90": 20.3,
    "p50Min": 3.0,
    "p50Max": 3.2,
    "p50Band": [
      3,
      6
    ],
    "p90Band": [
      12,
      24
    ],
    "meanFromBands": 8.1,
    "meanOfficial": 7.1,
    "shareUpTo3Months": 49.5,
    "shareUpTo6Months": 67.9,
    "shareOver1Year": 20.6,
    "shareOver2Years": 5.2
  },
  {
    "species": "bna_acao",
    "year": 2022,
    "n": 276,
    "hiddenCells": 2,
    "endedMovement": 304,
    "shareOfEndedWithBand": 90.8,
    "bands": [
      177.0,
      51.0,
      30.0,
      12.0,
      6.0,
      0.0,
      0.0
    ],
    "p10": 0.5,
    "p25": 1.2,
    "p50": 2.3,
    "p75": 4.8,
    "p90": 10.1,
    "p50Min": 2.3,
    "p50Max": 2.3,
    "p50Band": [
      0,
      3
    ],
    "p90Band": [
      6,
      12
    ],
    "meanFromBands": 4.5,
    "meanOfficial": 4.0,
    "shareUpTo3Months": 64.1,
    "shareUpTo6Months": 82.6,
    "shareOver1Year": 6.5,
    "shareOver2Years": 2.2
  },
  {
    "species": "bna_acao",
    "year": 2023,
    "n": 329,
    "hiddenCells": 4,
    "endedMovement": 346,
    "shareOfEndedWithBand": 95.1,
    "bands": [
      173.0,
      82.0,
      57.0,
      14.0,
      3.0,
      0.0,
      0.0
    ],
    "p10": 0.6,
    "p25": 1.4,
    "p50": 2.9,
    "p75": 5.7,
    "p90": 10.3,
    "p50Min": 2.8,
    "p50Max": 2.9,
    "p50Band": [
      0,
      3
    ],
    "p90Band": [
      6,
      12
    ],
    "meanFromBands": 4.6,
    "meanOfficial": 4.2,
    "shareUpTo3Months": 52.6,
    "shareUpTo6Months": 77.5,
    "shareOver1Year": 5.2,
    "shareOver2Years": 0.9
  },
  {
    "species": "bna_acao",
    "year": 2024,
    "n": 451,
    "hiddenCells": 2,
    "endedMovement": 472,
    "shareOfEndedWithBand": 95.6,
    "bands": [
      249.0,
      128.0,
      56.0,
      15.0,
      3.0,
      0.0,
      0.0
    ],
    "p10": 0.5,
    "p25": 1.4,
    "p50": 2.7,
    "p75": 5.1,
    "p90": 9.1,
    "p50Min": 2.7,
    "p50Max": 2.7,
    "p50Band": [
      0,
      3
    ],
    "p90Band": [
      6,
      12
    ],
    "meanFromBands": 4.1,
    "meanOfficial": 3.9,
    "shareUpTo3Months": 55.2,
    "shareUpTo6Months": 83.6,
    "shareOver1Year": 4.0,
    "shareOver2Years": 0.7
  },
  {
    "species": "bna_acao",
    "year": 2025,
    "n": 278,
    "hiddenCells": 6,
    "endedMovement": 297,
    "shareOfEndedWithBand": 93.6,
    "bands": [
      160.5,
      47.5,
      38.0,
      26.0,
      4.5,
      1.5,
      0.0
    ],
    "p10": 0.5,
    "p25": 1.3,
    "p50": 2.6,
    "p75": 6.1,
    "p90": 13.9,
    "p50Min": 2.6,
    "p50Max": 2.6,
    "p50Band": [
      0,
      3
    ],
    "p90Band": [
      12,
      24
    ],
    "meanFromBands": 5.6,
    "meanOfficial": 4.9,
    "shareUpTo3Months": 57.7,
    "shareUpTo6Months": 74.8,
    "shareOver1Year": 11.5,
    "shareOver2Years": 2.2
  },
  {
    "species": "bas_acao",
    "year": 2025,
    "n": 329,
    "hiddenCells": 2,
    "endedMovement": 340,
    "shareOfEndedWithBand": 96.8,
    "bands": [
      252.0,
      66.5,
      10.5,
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "p10": 0.4,
    "p25": 1.0,
    "p50": 2.0,
    "p75": 2.9,
    "p90": 5.0,
    "p50Min": 2.0,
    "p50Max": 2.0,
    "p50Band": [
      0,
      3
    ],
    "p90Band": [
      3,
      6
    ],
    "meanFromBands": 2.3,
    "meanOfficial": 1.7,
    "shareUpTo3Months": 76.6,
    "shareUpTo6Months": 96.8,
    "shareOver1Year": 0.0,
    "shareOver2Years": 0.0
  },
  {
    "species": "bas_autorizacao",
    "year": 2025,
    "n": 679,
    "hiddenCells": 2,
    "endedMovement": 722,
    "shareOfEndedWithBand": 94.0,
    "bands": [
      650.0,
      26.0,
      3.0,
      0.0,
      0.0,
      0.0,
      0.0
    ],
    "p10": 0.3,
    "p25": 0.8,
    "p50": 1.6,
    "p75": 2.4,
    "p90": 2.8,
    "p50Min": 1.6,
    "p50Max": 1.6,
    "p50Band": [
      0,
      3
    ],
    "p90Band": [
      0,
      3
    ],
    "meanFromBands": 1.6,
    "meanOfficial": 0.9,
    "shareUpTo3Months": 95.7,
    "shareUpTo6Months": 99.6,
    "shareOver1Year": 0.0,
    "shareOver2Years": 0.0
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2007,
    "n": 116853,
    "hiddenCells": 0,
    "endedMovement": 133596,
    "shareOfEndedWithBand": 87.5,
    "bands": [
      15006.0,
      13604.0,
      16711.0,
      21022.0,
      26807.0,
      7027.0,
      16676.0
    ],
    "p10": 2.3,
    "p25": 6.2,
    "p50": 19.5,
    "p75": 52.6,
    "p90": null,
    "p50Min": 19.5,
    "p50Max": 19.5,
    "p50Band": [
      12,
      24
    ],
    "p90Band": [
      96,
      null
    ],
    "meanFromBands": 33.3,
    "meanOfficial": 35.2,
    "shareUpTo3Months": 12.8,
    "shareUpTo6Months": 24.5,
    "shareOver1Year": 61.2,
    "shareOver2Years": 43.2
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2008,
    "n": 99874,
    "hiddenCells": 0,
    "endedMovement": 105705,
    "shareOfEndedWithBand": 94.5,
    "bands": [
      18209.0,
      13878.0,
      15789.0,
      18344.0,
      22936.0,
      4300.0,
      6418.0
    ],
    "p10": 1.6,
    "p25": 4.5,
    "p50": 13.3,
    "p75": 37.6,
    "p90": 66.1,
    "p50Min": 13.3,
    "p50Max": 13.3,
    "p50Band": [
      12,
      24
    ],
    "p90Band": [
      60,
      96
    ],
    "meanFromBands": 24.8,
    "meanOfficial": 25.0,
    "shareUpTo3Months": 18.2,
    "shareUpTo6Months": 32.1,
    "shareOver1Year": 52.1,
    "shareOver2Years": 33.7
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2009,
    "n": 100437,
    "hiddenCells": 0,
    "endedMovement": 120919,
    "shareOfEndedWithBand": 83.1,
    "bands": [
      19536.0,
      18101.0,
      19496.0,
      17033.0,
      19015.0,
      4366.0,
      2890.0
    ],
    "p10": 1.5,
    "p25": 3.9,
    "p50": 9.9,
    "p75": 26.2,
    "p90": 54.7,
    "p50Min": 9.9,
    "p50Max": 9.9,
    "p50Band": [
      6,
      12
    ],
    "p90Band": [
      24,
      60
    ],
    "meanFromBands": 20.0,
    "meanOfficial": 20.1,
    "shareUpTo3Months": 19.5,
    "shareUpTo6Months": 37.5,
    "shareOver1Year": 43.1,
    "shareOver2Years": 26.2
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2010,
    "n": 89816,
    "hiddenCells": 0,
    "endedMovement": 94407,
    "shareOfEndedWithBand": 95.1,
    "bands": [
      14514.0,
      13008.0,
      17071.0,
      21656.0,
      17953.0,
      4231.0,
      1383.0
    ],
    "p10": 1.9,
    "p25": 4.8,
    "p50": 12.2,
    "p75": 26.2,
    "p90": 53.2,
    "p50Min": 12.2,
    "p50Max": 12.2,
    "p50Band": [
      12,
      24
    ],
    "p90Band": [
      24,
      60
    ],
    "meanFromBands": 20.5,
    "meanOfficial": 19.9,
    "shareUpTo3Months": 16.2,
    "shareUpTo6Months": 30.6,
    "shareOver1Year": 50.4,
    "shareOver2Years": 26.2
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2011,
    "n": 82887,
    "hiddenCells": 0,
    "endedMovement": 91282,
    "shareOfEndedWithBand": 90.8,
    "bands": [
      14894.0,
      12125.0,
      15383.0,
      16913.0,
      18265.0,
      3882.0,
      1425.0
    ],
    "p10": 1.7,
    "p25": 4.4,
    "p50": 11.6,
    "p75": 29.6,
    "p90": 54.1,
    "p50Min": 11.6,
    "p50Max": 11.6,
    "p50Band": [
      6,
      12
    ],
    "p90Band": [
      24,
      60
    ],
    "meanFromBands": 20.8,
    "meanOfficial": 19.7,
    "shareUpTo3Months": 18.0,
    "shareUpTo6Months": 32.6,
    "shareOver1Year": 48.8,
    "shareOver2Years": 28.4
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2012,
    "n": 75277,
    "hiddenCells": 0,
    "endedMovement": 90749,
    "shareOfEndedWithBand": 83.0,
    "bands": [
      13513.0,
      11059.0,
      14109.0,
      15950.0,
      15673.0,
      3262.0,
      1711.0
    ],
    "p10": 1.7,
    "p25": 4.4,
    "p50": 11.6,
    "p75": 28.2,
    "p90": 54.1,
    "p50Min": 11.6,
    "p50Max": 11.6,
    "p50Band": [
      6,
      12
    ],
    "p90Band": [
      24,
      60
    ],
    "meanFromBands": 20.7,
    "meanOfficial": 20.3,
    "shareUpTo3Months": 18.0,
    "shareUpTo6Months": 32.6,
    "shareOver1Year": 48.6,
    "shareOver2Years": 27.4
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2013,
    "n": 69939,
    "hiddenCells": 0,
    "endedMovement": 73494,
    "shareOfEndedWithBand": 95.2,
    "bands": [
      10843.0,
      10311.0,
      13977.0,
      15754.0,
      14846.0,
      2886.0,
      1322.0
    ],
    "p10": 1.9,
    "p25": 4.9,
    "p50": 11.9,
    "p75": 27.8,
    "p90": 53.2,
    "p50Min": 11.9,
    "p50Max": 11.9,
    "p50Band": [
      6,
      12
    ],
    "p90Band": [
      24,
      60
    ],
    "meanFromBands": 20.7,
    "meanOfficial": 20.1,
    "shareUpTo3Months": 15.5,
    "shareUpTo6Months": 30.2,
    "shareOver1Year": 49.8,
    "shareOver2Years": 27.2
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2014,
    "n": 59742,
    "hiddenCells": 0,
    "endedMovement": 146000,
    "shareOfEndedWithBand": 40.9,
    "bands": [
      10215.0,
      8557.0,
      11790.0,
      13108.0,
      12464.0,
      2481.0,
      1127.0
    ],
    "p10": 1.8,
    "p25": 4.7,
    "p50": 11.6,
    "p75": 27.3,
    "p90": 53.2,
    "p50Min": 11.6,
    "p50Max": 11.6,
    "p50Band": [
      6,
      12
    ],
    "p90Band": [
      24,
      60
    ],
    "meanFromBands": 20.4,
    "meanOfficial": 22.6,
    "shareUpTo3Months": 17.1,
    "shareUpTo6Months": 31.4,
    "shareOver1Year": 48.8,
    "shareOver2Years": 26.9
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2015,
    "n": 73914,
    "hiddenCells": 0,
    "endedMovement": 80767,
    "shareOfEndedWithBand": 91.5,
    "bands": [
      11047.0,
      12426.0,
      18216.0,
      16608.0,
      12243.0,
      2383.0,
      991.0
    ],
    "p10": 2.0,
    "p25": 4.8,
    "p50": 10.4,
    "p75": 21.9,
    "p90": 48.2,
    "p50Min": 10.4,
    "p50Max": 10.4,
    "p50Band": [
      6,
      12
    ],
    "p90Band": [
      24,
      60
    ],
    "meanFromBands": 18.0,
    "meanOfficial": 16.9,
    "shareUpTo3Months": 14.9,
    "shareUpTo6Months": 31.8,
    "shareOver1Year": 43.6,
    "shareOver2Years": 21.1
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2016,
    "n": 60526,
    "hiddenCells": 0,
    "endedMovement": 65821,
    "shareOfEndedWithBand": 92.0,
    "bands": [
      9984.0,
      9995.0,
      13633.0,
      14534.0,
      9889.0,
      1779.0,
      712.0
    ],
    "p10": 1.8,
    "p25": 4.5,
    "p50": 10.5,
    "p75": 21.7,
    "p90": 47.0,
    "p50Min": 10.5,
    "p50Max": 10.5,
    "p50Band": [
      6,
      12
    ],
    "p90Band": [
      24,
      60
    ],
    "meanFromBands": 17.6,
    "meanOfficial": 16.6,
    "shareUpTo3Months": 16.5,
    "shareUpTo6Months": 33.0,
    "shareOver1Year": 44.5,
    "shareOver2Years": 20.5
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2017,
    "n": 52340,
    "hiddenCells": 0,
    "endedMovement": 57929,
    "shareOfEndedWithBand": 90.4,
    "bands": [
      9903.0,
      9542.0,
      12767.0,
      10749.0,
      7761.0,
      1147.0,
      471.0
    ],
    "p10": 1.6,
    "p25": 4.0,
    "p50": 9.2,
    "p75": 19.9,
    "p90": 43.2,
    "p50Min": 9.2,
    "p50Max": 9.2,
    "p50Band": [
      6,
      12
    ],
    "p90Band": [
      24,
      60
    ],
    "meanFromBands": 15.8,
    "meanOfficial": 14.6,
    "shareUpTo3Months": 18.9,
    "shareUpTo6Months": 37.2,
    "shareOver1Year": 38.5,
    "shareOver2Years": 17.9
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2018,
    "n": 51020,
    "hiddenCells": 0,
    "endedMovement": 55899,
    "shareOfEndedWithBand": 91.3,
    "bands": [
      11481.0,
      10924.0,
      11905.0,
      9533.0,
      5945.0,
      846.0,
      386.0
    ],
    "p10": 1.3,
    "p25": 3.3,
    "p50": 7.6,
    "p75": 17.0,
    "p90": 36.6,
    "p50Min": 7.6,
    "p50Max": 7.6,
    "p50Band": [
      6,
      12
    ],
    "p90Band": [
      24,
      60
    ],
    "meanFromBands": 13.7,
    "meanOfficial": 12.9,
    "shareUpTo3Months": 22.5,
    "shareUpTo6Months": 43.9,
    "shareOver1Year": 32.8,
    "shareOver2Years": 14.1
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2019,
    "n": 53180,
    "hiddenCells": 0,
    "endedMovement": 61690,
    "shareOfEndedWithBand": 86.2,
    "bands": [
      13661.0,
      12055.0,
      12634.0,
      8868.0,
      4976.0,
      722.0,
      264.0
    ],
    "p10": 1.2,
    "p25": 2.9,
    "p50": 6.4,
    "p75": 14.1,
    "p90": 28.7,
    "p50Min": 6.4,
    "p50Max": 6.4,
    "p50Band": [
      6,
      12
    ],
    "p90Band": [
      24,
      60
    ],
    "meanFromBands": 12.0,
    "meanOfficial": 11.4,
    "shareUpTo3Months": 25.7,
    "shareUpTo6Months": 48.4,
    "shareOver1Year": 27.9,
    "shareOver2Years": 11.2
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2020,
    "n": 50327,
    "hiddenCells": 0,
    "endedMovement": 55557,
    "shareOfEndedWithBand": 90.6,
    "bands": [
      10946.0,
      10665.0,
      14281.0,
      9671.0,
      4046.0,
      530.0,
      188.0
    ],
    "p10": 1.4,
    "p25": 3.5,
    "p50": 7.5,
    "p75": 14.3,
    "p90": 23.7,
    "p50Min": 7.5,
    "p50Max": 7.5,
    "p50Band": [
      6,
      12
    ],
    "p90Band": [
      12,
      24
    ],
    "meanFromBands": 11.8,
    "meanOfficial": 11.2,
    "shareUpTo3Months": 21.7,
    "shareUpTo6Months": 42.9,
    "shareOver1Year": 28.7,
    "shareOver2Years": 9.5
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2021,
    "n": 54959,
    "hiddenCells": 0,
    "endedMovement": 60774,
    "shareOfEndedWithBand": 90.4,
    "bands": [
      9536.0,
      9807.0,
      13994.0,
      14547.0,
      6332.0,
      548.0,
      195.0
    ],
    "p10": 1.7,
    "p25": 4.3,
    "p50": 9.5,
    "p75": 18.5,
    "p90": 33.0,
    "p50Min": 9.5,
    "p50Max": 9.5,
    "p50Band": [
      6,
      12
    ],
    "p90Band": [
      24,
      60
    ],
    "meanFromBands": 14.1,
    "meanOfficial": 13.0,
    "shareUpTo3Months": 17.4,
    "shareUpTo6Months": 35.2,
    "shareOver1Year": 39.3,
    "shareOver2Years": 12.9
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2022,
    "n": 58713,
    "hiddenCells": 0,
    "endedMovement": 64409,
    "shareOfEndedWithBand": 91.2,
    "bands": [
      10946.0,
      10794.0,
      13574.0,
      13738.0,
      8801.0,
      661.0,
      199.0
    ],
    "p10": 1.6,
    "p25": 4.0,
    "p50": 9.4,
    "p75": 19.6,
    "p90": 39.5,
    "p50Min": 9.4,
    "p50Max": 9.4,
    "p50Band": [
      6,
      12
    ],
    "p90Band": [
      24,
      60
    ],
    "meanFromBands": 14.9,
    "meanOfficial": 13.2,
    "shareUpTo3Months": 18.6,
    "shareUpTo6Months": 37.0,
    "shareOver1Year": 39.9,
    "shareOver2Years": 16.5
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2023,
    "n": 54858,
    "hiddenCells": 0,
    "endedMovement": 60764,
    "shareOfEndedWithBand": 90.3,
    "bands": [
      12210.0,
      10247.0,
      12644.0,
      11702.0,
      7391.0,
      514.0,
      150.0
    ],
    "p10": 1.3,
    "p25": 3.4,
    "p50": 8.4,
    "p75": 18.2,
    "p90": 36.5,
    "p50Min": 8.4,
    "p50Max": 8.4,
    "p50Band": [
      6,
      12
    ],
    "p90Band": [
      24,
      60
    ],
    "meanFromBands": 13.7,
    "meanOfficial": 12.7,
    "shareUpTo3Months": 22.3,
    "shareUpTo6Months": 40.9,
    "shareOver1Year": 36.0,
    "shareOver2Years": 14.7
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2024,
    "n": 62176,
    "hiddenCells": 0,
    "endedMovement": 69086,
    "shareOfEndedWithBand": 90.0,
    "bands": [
      16660.0,
      10690.0,
      13571.0,
      12408.0,
      7890.0,
      787.0,
      170.0
    ],
    "p10": 1.1,
    "p25": 2.8,
    "p50": 7.7,
    "p75": 17.5,
    "p90": 36.0,
    "p50Min": 7.7,
    "p50Max": 7.7,
    "p50Band": [
      6,
      12
    ],
    "p90Band": [
      24,
      60
    ],
    "meanFromBands": 13.3,
    "meanOfficial": 12.3,
    "shareUpTo3Months": 26.8,
    "shareUpTo6Months": 44.0,
    "shareOver1Year": 34.2,
    "shareOver2Years": 14.2
  },
  {
    "species": "acoes_declarativas_comuns",
    "year": 2025,
    "n": 57238,
    "hiddenCells": 0,
    "endedMovement": 64644,
    "shareOfEndedWithBand": 88.5,
    "bands": [
      14090.0,
      9483.0,
      12466.0,
      12278.0,
      7880.0,
      888.0,
      153.0
    ],
    "p10": 1.2,
    "p25": 3.1,
    "p50": 8.4,
    "p75": 18.7,
    "p90": 38.6,
    "p50Min": 8.4,
    "p50Max": 8.4,
    "p50Band": [
      6,
      12
    ],
    "p90Band": [
      24,
      60
    ],
    "meanFromBands": 14.2,
    "meanOfficial": 13.1,
    "shareUpTo3Months": 24.6,
    "shareUpTo6Months": 41.2,
    "shareOver1Year": 37.0,
    "shareOver2Years": 15.6
  }
]

export const durationBands = [
  "Até 3 meses",
  "Mais de 3 a 6 meses",
  "Mais de 6 a 12 meses",
  "Mais de 1 a 2 anos",
  "Mais de 2 a 5 anos",
  "Mais de 5 a 8 anos",
  "Mais de 8 anos"
] as const

/** Balcão (BNA até 15/02/2024, BAS depois): pedidos e desfechos. Fontes misturadas: ver `source` e `status`. */
export const counterIndicators: readonly CounterIndicator[] = [
  {
    "year": 2014,
    "indicator": "oposicoes",
    "value": 306,
    "unit": "oposições",
    "definition": "Oposições deduzidas pelo inquilino (os autos seguem para tribunal)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 8",
    "status": "definitivo (dados não consolidados)"
  },
  {
    "year": 2014,
    "indicator": "pedidos",
    "value": 4166,
    "unit": "requerimentos",
    "definition": "Requerimentos de despejo entrados no BNA",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, pp. 4, 6",
    "status": "definitivo (dados não consolidados)"
  },
  {
    "year": 2014,
    "indicator": "recusados",
    "value": 1407,
    "unit": "requerimentos",
    "definition": "Requerimentos recusados definitivamente pelo BNA (quadro «Recusados Definitivamente»; o texto do relatório diz «primeira e segunda recusa» e não diz se um pedido corrigido e reapresentado conta de novo nos entrados)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 6",
    "status": "definitivo (dados não consolidados)"
  },
  {
    "year": 2014,
    "indicator": "titulos",
    "value": 1868,
    "unit": "títulos",
    "definition": "Títulos de desocupação do locado emitidos pelo BNA",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 9",
    "status": "definitivo (dados não consolidados)"
  },
  {
    "year": 2015,
    "indicator": "oposicoes",
    "value": 323,
    "unit": "oposições",
    "definition": "Oposições deduzidas pelo inquilino (os autos seguem para tribunal)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 8",
    "status": "definitivo (dados não consolidados)"
  },
  {
    "year": 2015,
    "indicator": "pedidos",
    "value": 4589,
    "unit": "requerimentos",
    "definition": "Requerimentos de despejo entrados no BNA",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, pp. 4, 6",
    "status": "definitivo (dados não consolidados)"
  },
  {
    "year": 2015,
    "indicator": "recusados",
    "value": 2082,
    "unit": "requerimentos",
    "definition": "Requerimentos recusados definitivamente pelo BNA (quadro «Recusados Definitivamente»; o texto do relatório diz «primeira e segunda recusa» e não diz se um pedido corrigido e reapresentado conta de novo nos entrados)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 6",
    "status": "definitivo (dados não consolidados)"
  },
  {
    "year": 2015,
    "indicator": "titulos",
    "value": 1860,
    "unit": "títulos",
    "definition": "Títulos de desocupação do locado emitidos pelo BNA",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 9",
    "status": "definitivo (dados não consolidados)"
  },
  {
    "year": 2016,
    "indicator": "oposicoes",
    "value": 323,
    "unit": "oposições",
    "definition": "Oposições deduzidas pelo inquilino (os autos seguem para tribunal)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 8",
    "status": "definitivo (dados não consolidados)"
  },
  {
    "year": 2016,
    "indicator": "pedidos",
    "value": 4361,
    "unit": "requerimentos",
    "definition": "Requerimentos de despejo entrados no BNA",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, pp. 4, 6",
    "status": "definitivo (dados não consolidados)"
  },
  {
    "year": 2016,
    "indicator": "recusados",
    "value": 1697,
    "unit": "requerimentos",
    "definition": "Requerimentos recusados definitivamente pelo BNA (quadro «Recusados Definitivamente»; o texto do relatório diz «primeira e segunda recusa» e não diz se um pedido corrigido e reapresentado conta de novo nos entrados)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 6",
    "status": "definitivo (dados não consolidados)"
  },
  {
    "year": 2016,
    "indicator": "titulos",
    "value": 1931,
    "unit": "títulos",
    "definition": "Títulos de desocupação do locado emitidos pelo BNA",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 9",
    "status": "definitivo (dados não consolidados)"
  },
  {
    "year": 2017,
    "indicator": "oposicoes",
    "value": 317,
    "unit": "oposições",
    "definition": "Oposições deduzidas pelo inquilino (os autos seguem para tribunal)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 8",
    "status": "definitivo (dados não consolidados)"
  },
  {
    "year": 2017,
    "indicator": "pedidos",
    "value": 4051,
    "unit": "requerimentos",
    "definition": "Requerimentos de despejo entrados no BNA",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, pp. 4, 6",
    "status": "definitivo (dados não consolidados)"
  },
  {
    "year": 2017,
    "indicator": "recusados",
    "value": 1482,
    "unit": "requerimentos",
    "definition": "Requerimentos recusados definitivamente pelo BNA (quadro «Recusados Definitivamente»; o texto do relatório diz «primeira e segunda recusa» e não diz se um pedido corrigido e reapresentado conta de novo nos entrados)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 6",
    "status": "definitivo (dados não consolidados)"
  },
  {
    "year": 2017,
    "indicator": "titulos",
    "value": 1677,
    "unit": "títulos",
    "definition": "Títulos de desocupação do locado emitidos pelo BNA",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 9",
    "status": "definitivo (dados não consolidados)"
  },
  {
    "year": 2019,
    "indicator": "pedidos",
    "value": 3229,
    "unit": "pedidos",
    "definition": "Pedidos de procedimento especial de despejo no BNA",
    "source": "Ministério da Justiça via Público, citado pelo Jornal de Negócios, «Depois do travão da pandemia, despejos aumentam em 2022» (03/03/2023), https://www.jornaldenegocios.pt/economia/habitacao/rendas/detalhe/depois-do-travao-da-pandemia-despejos-aumentam-em-2022",
    "status": "provisório (imprensa; outra fonte dá 3 090)"
  },
  {
    "year": 2019,
    "indicator": "pedidos_alternativo",
    "value": 3090,
    "unit": "pedidos",
    "definition": "Pedidos de procedimento especial de despejo no BNA (outra extração)",
    "source": "Ministério da Justiça citado pelo Jornal de Negócios, «Despejos ainda estão em linha com números do pré-pandemia» (F. Lança, 02/12/2022), https://www.jornaldenegocios.pt/economia/detalhe/despejos-estao-em-linha-com-numeros-do-pre-pandemia",
    "status": "provisório (imprensa)"
  },
  {
    "year": 2019,
    "indicator": "titulos",
    "value": 1244,
    "unit": "títulos",
    "definition": "Títulos de desocupação emitidos",
    "source": "Ministério da Justiça via Público, citado pelo Jornal de Negócios, «Depois do travão da pandemia, despejos aumentam em 2022» (03/03/2023), https://www.jornaldenegocios.pt/economia/habitacao/rendas/detalhe/depois-do-travao-da-pandemia-despejos-aumentam-em-2022",
    "status": "provisório (imprensa; outra fonte dá 1 228)"
  },
  {
    "year": 2019,
    "indicator": "titulos_alternativo",
    "value": 1228,
    "unit": "títulos",
    "definition": "Títulos de desocupação emitidos (outra extração)",
    "source": "Ministério da Justiça citado pelo Jornal de Negócios, «Despejos ainda estão em linha com números do pré-pandemia» (F. Lança, 02/12/2022), https://www.jornaldenegocios.pt/economia/detalhe/despejos-estao-em-linha-com-numeros-do-pre-pandemia",
    "status": "provisório (imprensa)"
  },
  {
    "year": 2022,
    "indicator": "pedidos",
    "value": 2329,
    "unit": "pedidos",
    "definition": "Pedidos de procedimento especial de despejo no BNA (+24% face a 2021)",
    "source": "Ministério da Justiça via Público, citado pelo Jornal de Negócios, «Depois do travão da pandemia, despejos aumentam em 2022» (03/03/2023), https://www.jornaldenegocios.pt/economia/habitacao/rendas/detalhe/depois-do-travao-da-pandemia-despejos-aumentam-em-2022",
    "status": "provisório (imprensa)"
  },
  {
    "year": 2022,
    "indicator": "titulos",
    "value": 1170,
    "unit": "títulos",
    "definition": "Títulos de desocupação emitidos (+33,5% face a 2021)",
    "source": "Ministério da Justiça via Público, citado pelo Jornal de Negócios, «Depois do travão da pandemia, despejos aumentam em 2022» (03/03/2023), https://www.jornaldenegocios.pt/economia/habitacao/rendas/detalhe/depois-do-travao-da-pandemia-despejos-aumentam-em-2022",
    "status": "provisório (imprensa)"
  },
  {
    "year": 2023,
    "indicator": "pedidos",
    "value": 2672,
    "unit": "pedidos",
    "definition": "Pedidos especiais de despejo no BNA (+17% face a 2022)",
    "source": "Ministério da Justiça citado pelo DN/Dinheiro Vivo, «Pedidos de despejo aumentam 17%, a maioria por incumprimento» (S. Santos Pereira, 26/02/2024), https://www.dn.pt/1011466542/pedidos-de-despejo-aumentam-17-a-maioria-por-incumprimento",
    "status": "provisório (imprensa)"
  },
  {
    "year": 2023,
    "indicator": "titulos",
    "value": 1072,
    "unit": "títulos",
    "definition": "Títulos de desocupação do locado emitidos",
    "source": "Ministério da Justiça citado pelo DN/Dinheiro Vivo, «Pedidos de despejo aumentam 17%, a maioria por incumprimento» (S. Santos Pereira, 26/02/2024), https://www.dn.pt/1011466542/pedidos-de-despejo-aumentam-17-a-maioria-por-incumprimento",
    "status": "provisório (imprensa)"
  },
  {
    "year": 2024,
    "indicator": "desistencias",
    "value": 152,
    "unit": "pedidos",
    "definition": "Desistências (renúncias) sem emissão de despejo",
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013",
    "status": "provisório (imprensa)"
  },
  {
    "year": 2024,
    "indicator": "desocupacoes",
    "value": 1013,
    "unit": "desocupações",
    "definition": "Desocupações resultantes de processos de despejo",
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013",
    "status": "provisório (imprensa)"
  },
  {
    "year": 2024,
    "indicator": "pedidos",
    "value": 2478,
    "unit": "pedidos",
    "definition": "Pedidos de despejo (BNA até 15/02, BAS depois)",
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013",
    "status": "provisório (imprensa)"
  },
  {
    "year": 2024,
    "indicator": "remetidos_tribunal",
    "value": 854,
    "unit": "encaminhamentos",
    "definition": "Encaminhamentos para os tribunais de 1.ª instância",
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013",
    "status": "provisório (imprensa)"
  },
  {
    "year": 2025,
    "indicator": "desistencias",
    "value": 114,
    "unit": "pedidos",
    "definition": "Desistências sem emissão de despejo",
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013",
    "status": "provisório (imprensa)"
  },
  {
    "year": 2025,
    "indicator": "desocupacoes",
    "value": 1393,
    "unit": "desocupações",
    "definition": "Desocupações resultantes de processos de despejo",
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013",
    "status": "provisório (imprensa)"
  },
  {
    "year": 2025,
    "indicator": "pedidos",
    "value": 2530,
    "unit": "pedidos",
    "definition": "Pedidos de despejo no BAS (+2,1% face a 2024)",
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013",
    "status": "provisório (imprensa; outra fonte dá 2 562)"
  },
  {
    "year": 2025,
    "indicator": "pedidos_alternativo",
    "value": 2562,
    "unit": "pedidos",
    "definition": "Pedidos de procedimento especial de despejo no BAS (outra extração)",
    "source": "IGFEJ/Ministério da Justiça via Público, citado pelo idealista, «Despejos de inquilinos em casas arrendadas disparam mais de 40%» (2026), https://www.idealista.pt/news/node/74532 (página recusa leitura automática, 403; valores do excerto do motor de pesquisa)",
    "status": "provisório (imprensa, não lida na íntegra)"
  },
  {
    "year": 2025,
    "indicator": "remetidos_tribunal",
    "value": 2179,
    "unit": "encaminhamentos",
    "definition": "Encaminhamentos para os tribunais de 1.ª instância (+155%); inclui 972 autorizações judiciais de entrada no domicílio e 507 remessas para distribuição",
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013",
    "status": "provisório (imprensa)"
  },
  {
    "year": 2025,
    "indicator": "titulos_alternativo",
    "value": 1447,
    "unit": "títulos",
    "definition": "Títulos de desocupação emitidos (+44% face a 2024)",
    "source": "IGFEJ/Ministério da Justiça via Público, citado pelo idealista, «Despejos de inquilinos em casas arrendadas disparam mais de 40%» (2026), https://www.idealista.pt/news/node/74532 (página recusa leitura automática, 403; valores do excerto do motor de pesquisa)",
    "status": "provisório (imprensa, não lida na íntegra)"
  }
]

/** Motivos dos pedidos no balcão (% dos pedidos do ano). `falta_pagamento` = CC 1083.º, n.º 3 e n.º 4. */
export const counterReasons: readonly CounterReason[] = [
  {
    "year": 2014,
    "reason": "caducidade",
    "share": 0.6,
    "n": null,
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 13"
  },
  {
    "year": 2014,
    "reason": "denuncia_senhorio",
    "share": 2.8,
    "n": null,
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 13"
  },
  {
    "year": 2014,
    "reason": "falta_pagamento",
    "share": 94.1,
    "n": null,
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 13"
  },
  {
    "year": 2014,
    "reason": "oposicao_renovacao_senhorio",
    "share": 1.7,
    "n": null,
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 13"
  },
  {
    "year": 2015,
    "reason": "caducidade",
    "share": 1.5,
    "n": null,
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 13"
  },
  {
    "year": 2015,
    "reason": "denuncia_senhorio",
    "share": 2.8,
    "n": null,
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 13"
  },
  {
    "year": 2015,
    "reason": "falta_pagamento",
    "share": 93.0,
    "n": null,
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 13"
  },
  {
    "year": 2015,
    "reason": "oposicao_renovacao_senhorio",
    "share": 1.9,
    "n": null,
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 13"
  },
  {
    "year": 2016,
    "reason": "caducidade",
    "share": 0.8,
    "n": null,
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 13"
  },
  {
    "year": 2016,
    "reason": "denuncia_senhorio",
    "share": 2.5,
    "n": null,
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 13"
  },
  {
    "year": 2016,
    "reason": "falta_pagamento",
    "share": 92.9,
    "n": null,
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 13"
  },
  {
    "year": 2016,
    "reason": "oposicao_renovacao_senhorio",
    "share": 3.1,
    "n": null,
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 13"
  },
  {
    "year": 2017,
    "reason": "caducidade",
    "share": 1.3,
    "n": null,
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 13"
  },
  {
    "year": 2017,
    "reason": "denuncia_senhorio",
    "share": 2.3,
    "n": null,
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 13"
  },
  {
    "year": 2017,
    "reason": "falta_pagamento",
    "share": 90.5,
    "n": null,
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 13"
  },
  {
    "year": 2017,
    "reason": "oposicao_renovacao_senhorio",
    "share": 5.4,
    "n": null,
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 13"
  },
  {
    "year": 2023,
    "reason": "caducidade",
    "share": 3.0,
    "n": 79,
    "source": "DN, «Há 1950 pedidos de despejo num universo de 900 mil contratos» (S. Santos Pereira, 13/11/2024; DGAJ para os valores de 2024), https://www.dn.pt/5690571949/ha-1950-pedidos-de-despejo-num-universo-de-900-mil-contratos"
  },
  {
    "year": 2023,
    "reason": "falta_pagamento",
    "share": 67.7,
    "n": 1809,
    "source": "DN, «Há 1950 pedidos de despejo num universo de 900 mil contratos» (S. Santos Pereira, 13/11/2024; DGAJ para os valores de 2024), https://www.dn.pt/5690571949/ha-1950-pedidos-de-despejo-num-universo-de-900-mil-contratos («resolução por incumprimento do contrato», categoria mais larga do que a falta de pagamento de 2024–2025: não comparável; fonte dos motivos não nomeada)"
  },
  {
    "year": 2023,
    "reason": "oposicao_renovacao_senhorio",
    "share": 25.8,
    "n": 689,
    "source": "DN, «Há 1950 pedidos de despejo num universo de 900 mil contratos» (S. Santos Pereira, 13/11/2024; DGAJ para os valores de 2024), https://www.dn.pt/5690571949/ha-1950-pedidos-de-despejo-num-universo-de-900-mil-contratos"
  },
  {
    "year": 2024,
    "reason": "caducidade",
    "share": 5.8,
    "n": 143,
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013"
  },
  {
    "year": 2024,
    "reason": "falta_pagamento",
    "share": 65.4,
    "n": 1621,
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013 (atraso ≥ 3 meses: 1 469; atraso > 8 dias mais de 4 vezes num ano: 152)"
  },
  {
    "year": 2024,
    "reason": "oposicao_renovacao_senhorio",
    "share": 25.2,
    "n": 625,
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013"
  },
  {
    "year": 2024,
    "reason": "revogacao",
    "share": 1.0,
    "n": 25,
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013"
  },
  {
    "year": 2025,
    "reason": "caducidade",
    "share": 5.1,
    "n": 130,
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013"
  },
  {
    "year": 2025,
    "reason": "falta_pagamento",
    "share": 64.2,
    "n": 1625,
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013 (atraso ≥ 3 meses: 1 482; atraso > 8 dias mais de 4 vezes num ano: 143)"
  },
  {
    "year": 2025,
    "reason": "oposicao_renovacao_senhorio",
    "share": 26.3,
    "n": 666,
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013"
  },
  {
    "year": 2025,
    "reason": "revogacao",
    "share": 0.9,
    "n": 24,
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013"
  }
]

/** Duração no balcão: só médias. */
export const counterDuration: readonly CounterDuration[] = [
  {
    "period": "2014",
    "measure": "média, sem oposição",
    "months": 3.57,
    "from": "entrada do requerimento",
    "to": "emissão do título de desocupação (não a entrega da casa)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 11"
  },
  {
    "period": "2014",
    "measure": "média, com oposição",
    "months": 6.85,
    "from": "entrada do requerimento",
    "to": "emissão do título de desocupação (não a entrega da casa)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 11"
  },
  {
    "period": "2014",
    "measure": "média, global",
    "months": 5.21,
    "from": "entrada do requerimento",
    "to": "emissão do título de desocupação (não a entrega da casa)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 11"
  },
  {
    "period": "2015",
    "measure": "média, sem oposição",
    "months": 3.95,
    "from": "entrada do requerimento",
    "to": "emissão do título de desocupação (não a entrega da casa)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 11"
  },
  {
    "period": "2015",
    "measure": "média, com oposição",
    "months": 7.88,
    "from": "entrada do requerimento",
    "to": "emissão do título de desocupação (não a entrega da casa)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 11"
  },
  {
    "period": "2015",
    "measure": "média, global",
    "months": 5.92,
    "from": "entrada do requerimento",
    "to": "emissão do título de desocupação (não a entrega da casa)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 11"
  },
  {
    "period": "2016",
    "measure": "média, sem oposição",
    "months": 3.41,
    "from": "entrada do requerimento",
    "to": "emissão do título de desocupação (não a entrega da casa)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 11"
  },
  {
    "period": "2016",
    "measure": "média, com oposição",
    "months": 10.59,
    "from": "entrada do requerimento",
    "to": "emissão do título de desocupação (não a entrega da casa)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 11"
  },
  {
    "period": "2016",
    "measure": "média, global",
    "months": 7.0,
    "from": "entrada do requerimento",
    "to": "emissão do título de desocupação (não a entrega da casa)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 11"
  },
  {
    "period": "2017",
    "measure": "média, sem oposição",
    "months": 2.7,
    "from": "entrada do requerimento",
    "to": "emissão do título de desocupação (não a entrega da casa)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 11"
  },
  {
    "period": "2017",
    "measure": "média, com oposição",
    "months": 9.8,
    "from": "entrada do requerimento",
    "to": "emissão do título de desocupação (não a entrega da casa)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 11"
  },
  {
    "period": "2017",
    "measure": "média, global",
    "months": 6.25,
    "from": "entrada do requerimento",
    "to": "emissão do título de desocupação (não a entrega da casa)",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 11"
  },
  {
    "period": "não explicitado (o mesmo artigo do DN conta registos de 2013 a 17/07/2026)",
    "measure": "média",
    "months": 9.6,
    "from": "entrada do pedido de despejo no BAS",
    "to": "termo de desocupação do locado ou outro motivo de extinção do procedimento (293 dias)",
    "source": "IGFEJ, levantamento estatístico citado pelo DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (S. Santos Pereira, 29/09/2026), https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013"
  },
  {
    "period": "não explicitado",
    "measure": "média",
    "months": 9.6,
    "from": "pedido de despejo",
    "to": "desocupação da casa (292 dias)",
    "source": "BAS via Expresso (30/10/2026), citado pelo ComparaJá, «Pedidos de despejo em Portugal demoram em média dez meses» (04/11/2026), https://www.comparaja.pt/credito-habitacao/noticias/pedidos-despejo-portugal-media-dez-meses-2026 (Expresso não lido)"
  }
]

export const scale = {
  "rentedDwellings2021": 922810,
  "mainResidences2021": 4142581,
  "rentedShare2021": 22.3,
  "atContracts": 1400000,
  "counterRequestsPer1000Rented2025": 2.7,
  "counterVacatedPer1000Rented2025": 1.5,
  "courtHousingEndedPer1000Rented2025": 1.7
} as const

/** Contas derivadas citadas no dossier (percentagens e rácios). Fluxos do ano, não coortes. */
export const derived = {
  "counterSharesOfRequests2014to2017": {
    "2014": {
      "recusados": 33.8,
      "oposicoes": 7.3,
      "titulos": 44.8
    },
    "2015": {
      "recusados": 45.4,
      "oposicoes": 7.0,
      "titulos": 40.5
    },
    "2016": {
      "recusados": 38.9,
      "oposicoes": 7.4,
      "titulos": 44.3
    },
    "2017": {
      "recusados": 36.6,
      "oposicoes": 7.8,
      "titulos": 41.4
    }
  },
  "counterVacatedShareOfRequests": {
    "2024": 40.9,
    "2025": 55.1
  },
  "requests2025vs2015Pct": -44.9,
  "requests2025vs2019Pct": [
    -21.6,
    -18.1
  ],
  "requests2025vs2024Pct": 2.1,
  "requests2023vs2022Pct": 14.7,
  "vacated2025vs2024Pct": 37.5,
  "vacated2025vsTitles2016Pct": -27.9,
  "courtEnded2025vs2007Pct": -54.4,
  "courtEnded2006vs2025Ratio": 3.5,
  "courtPending2025vs2022Pct": 15.8,
  "courtEndedMj2025vsOpenDataPct": 4.1,
  "housingOtherReasonShare": {
    "2007": 17.0,
    "2014": 23.8,
    "2019": 18.5,
    "2025": 33.4
  },
  "counterNonPaymentShare": {
    "2014": 94.1,
    "2017": 90.5,
    "2023": 67.7,
    "2024": 65.4,
    "2025": 64.2
  },
  "counterNonRenewalShare": {
    "2014": 1.7,
    "2017": 5.4,
    "2023": 25.8,
    "2024": 25.2,
    "2025": 26.3
  },
  "counterMeanDays293InMonths": 9.6,
  "counterHousingShareRange2014to2017": [
    72.5,
    77.5
  ],
  "counterMeanDays": 293,
  "counterMeanDaysExpresso": 292,
  "bandMeanMinusOfficialRange": {
    "bna_acao": [
      0.2,
      1.6
    ],
    "bas_acao": [
      0.6,
      0.6
    ],
    "bas_autorizacao": [
      0.7,
      0.7
    ],
    "acoes_declarativas_comuns": [
      -2.2,
      1.7
    ],
    "all": [
      -2.2,
      1.7
    ]
  },
  "bnaOutside2020to2021": {
    "minShareUpTo3Months": 52.6,
    "maxShareOver1Year": 11.5
  },
  "bnaOutside2020to2021And2025": {
    "minShareUpTo3Months": 52.6,
    "maxShareOver1Year": 6.5
  },
  "dgajCounterVsCourt": {
    "2016": {
      "counter": 7.0,
      "court": 7.23,
      "difference": -0.23
    },
    "2017": {
      "counter": 6.25,
      "court": 8.36,
      "difference": -2.11
    }
  },
  "pedCourtActionEntries2025ShareOfRequests": 27.2,
  "pedCourtActionEntriesShareOfRequests2014to2017": {
    "2014": 14.4,
    "2015": 11.8,
    "2016": 8.7,
    "2017": 9.5
  },
  "bnaOtherProceduresShareOfRequests2014to2017": {
    "2014": 15.8,
    "2015": 16.6,
    "2016": 21.6,
    "2017": 17.6
  },
  "pedCourtAllEntriesShareOfRequests2014to2017": {
    "2014": 30.2,
    "2015": 28.4,
    "2016": 30.3,
    "2017": 27.1
  },
  "pedCourtAllEntries2025ShareOfRequests": 71.2,
  "counterSentToCourt2025ShareOfRequests": 86.1,
  "counterSentToCourt2024ShareOfRequests": 34.5,
  "bnaShareOfEndedWithBandRange": [
    72.0,
    95.6
  ]
} as const

export const lawChanges: readonly LawChange[] = [
  {
    "date": "2012-08-14",
    "diploma": "Lei n.º 31/2012",
    "summary": "Cria o procedimento especial de despejo e o Balcão Nacional do Arrendamento (NRAU, 15.º a 15.º-S): despejo sem ação em tribunal; com oposição, os autos vão a tribunal.",
    "source": "Diário da República, 1.ª série, n.º 157; PGDL (data/lei-das-rendas/artigos.json)"
  },
  {
    "date": "2013-01-08",
    "diploma": "DL n.º 1/2013 e Portarias n.º 7/2013 e 9/2013",
    "summary": "O BNA começa a receber requerimentos (8 de janeiro de 2013).",
    "source": "DGAJ/DSAJ/DPO, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ extraídos da aplicação do BNA, «não constituindo dados consolidados para efeitos estatísticos»), publicado em https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf, p. 2"
  },
  {
    "date": "2014-12-19",
    "diploma": "Lei n.º 79/2014",
    "summary": "Revê o procedimento (requerimento, recusa, diferimento da desocupação: NRAU, 15.º-B, 15.º-C, 15.º-N).",
    "source": "PGDL (artigos.json)"
  },
  {
    "date": "2017-06-14",
    "diploma": "Lei n.º 43/2017",
    "summary": "Mora que permite resolver o contrato volta a 3 meses (dossier da parte 1, diplomas-1948-2026.csv).",
    "source": "PGDL; dossier da parte 1"
  },
  {
    "date": "2019-02-12",
    "diploma": "Lei n.º 13/2019",
    "summary": "Prazo mínimo de 1 ano e renovações de 3 anos; cria a injunção em matéria de arrendamento (NRAU, 15.º-T).",
    "source": "PGDL (artigos.json)"
  },
  {
    "date": "2020-03-19",
    "diploma": "Lei n.º 1-A/2020",
    "summary": "Suspende ações de despejo, procedimentos especiais de despejo e entregas de casa arrendada quando o inquilino possa ficar em situação de fragilidade por falta de habitação (art. 7.º, n.º 10 da redação inicial; n.º 11 depois da Lei 4-A/2020). Não é automático: depende de decisão.",
    "source": "H. Castelo, «O arrendamento urbano nas leis temporárias de 2020», Revista do Ministério Público, n.º especial COVID-19 (2020), pp. 335–338"
  },
  {
    "date": "2020-05-29",
    "diploma": "Lei n.º 16/2020",
    "summary": "A suspensão passa para o art. 6.º-A, n.º 6, al. c), da Lei 1-A/2020 (mesma condição de fragilidade).",
    "source": "Lei 16/2020 (texto da AT, p. 8)"
  },
  {
    "date": "2020-12-30",
    "diploma": "Lei n.º 75-A/2020",
    "summary": "Suspende até 30/06/2021 os efeitos das denúncias, da caducidade e da oposição à renovação pelo senhorio (art. 8.º da Lei 1-A/2020), desde que a renda seja paga.",
    "source": "Lei 1-A/2020, texto consolidado da AT, art. 8.º"
  },
  {
    "date": "2021-02-01",
    "diploma": "Lei n.º 4-B/2021",
    "summary": "Suspende os atos de entrega do locado em despejos quando o inquilino o requeira e o tribunal confirme a fragilidade (art. 6.º-B, n.º 11; efeitos a 22/01/2021).",
    "source": "Lei 4-B/2021 (texto da AT)"
  },
  {
    "date": "2021-04-05",
    "diploma": "Lei n.º 13-B/2021",
    "summary": "Acaba a suspensão geral de prazos; mantém suspensos os atos de execução da entrega do locado quando o inquilino possa ficar em fragilidade (art. 6.º-E, n.º 7, al. c); em vigor a 06/04/2021).",
    "source": "Lei 13-B/2021 (texto da AT)"
  },
  {
    "date": "2023-07-04",
    "diploma": "Lei n.º 31/2023",
    "summary": "Revoga a Lei 1-A/2020; a revogação do art. 6.º-E, n.º 7, als. b) a e) (incluindo a suspensão das entregas) produz efeitos 30 dias depois da publicação.",
    "source": "Lei 31/2023, arts. 2.º e 4.º (texto da AT)"
  },
  {
    "date": "2023-10-06",
    "diploma": "Lei n.º 56/2023 (Mais Habitação)",
    "summary": "O BNA passa a BAS; sem oposição, o processo vai logo ao juiz para decidir a entrada no domicílio (NRAU, 15.º-EA, novo) e a autorização autónoma do 15.º-L é revogada.",
    "source": "PGDL (artigos.json)"
  },
  {
    "date": "2024-02-16",
    "diploma": "Portarias n.º 49/2024 e 50/2024",
    "summary": "O BAS começa a funcionar (portarias publicadas a 15/02/2024).",
    "source": "Ministério da Justiça citado pelo DN/Dinheiro Vivo, «Pedidos de despejo aumentam 17%, a maioria por incumprimento» (S. Santos Pereira, 26/02/2024), https://www.dn.pt/1011466542/pedidos-de-despejo-aumentam-17-a-maioria-por-incumprimento"
  },
  {
    "date": "2026-08-12",
    "diploma": "Proposta de Lei 103/XVII",
    "summary": "Simplifica o procedimento (dossier da parte 1, N88): sem oposição deixa de remeter para a revelia do CPC; o juiz só se pronuncia sobre rendas em atraso quando tiver de autorizar a entrada. Em especialidade; não está em vigor.",
    "source": "AR; dossier da parte 1, N88"
  }
]
