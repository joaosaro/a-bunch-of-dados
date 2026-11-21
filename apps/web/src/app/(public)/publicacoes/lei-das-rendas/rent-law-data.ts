// Gerado por scripts/build-lei-das-rendas.py a partir do PGDL, do INE (0014641), do Portal da Habitação e da AR.
// Consulta: 2026-11-14. Não editar à mão.

export type RealRentYear = { year: number; cpi: number; rentCpi: number; realRent: number; comparable: boolean }
export type CristasArticle = {
  host: string
  article: string
  heading: string
  status: 'igual' | 'alterado' | 'muito alterado' | 'revogado'
  similarity: number
  firstChangedBy: string | null
  lastChangedBy: string | null
  changes: number
  pgdlHas2012: boolean
}
export type DiplomaVersions = { diploma: string; year: number; total: number; own: number; revocations: number }
export type Mechanism = {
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
}
export type Diploma = { date: string; diploma: string; name: string; summary: string; source: string }
export type Coefficient = { year: number; free: number | null; conditioned: number | null; nonHousing: number | null; diploma: string }
export type Deadline = { date: string; diploma: string; label: string; deadline: string | null; kind: 'prazo' | 'suspenso' | 'nunca' }
export type CristasRevocation = { host: string; article: string; heading: string; stillRevoked: boolean; lastChangedBy: string | null }

/** IPC total e das rendas (2025 = 100, como o INE) e renda real = rendas ÷ total, com 2000 = 100. INE 0014641. */
export const realRentBase = 2000

export const realRent: readonly RealRentYear[] = [
  {
    "year": 1948,
    "cpi": 0.8165,
    "rentCpi": 0.6219,
    "realRent": 88.29,
    "comparable": false
  },
  {
    "year": 1949,
    "cpi": 0.8439,
    "rentCpi": 0.6638,
    "realRent": 91.18,
    "comparable": false
  },
  {
    "year": 1950,
    "cpi": 0.8516,
    "rentCpi": 0.6425,
    "realRent": 87.45,
    "comparable": false
  },
  {
    "year": 1951,
    "cpi": 0.8498,
    "rentCpi": 0.6272,
    "realRent": 85.55,
    "comparable": false
  },
  {
    "year": 1952,
    "cpi": 0.8494,
    "rentCpi": 0.641,
    "realRent": 87.47,
    "comparable": false
  },
  {
    "year": 1953,
    "cpi": 0.8638,
    "rentCpi": 0.6477,
    "realRent": 86.92,
    "comparable": false
  },
  {
    "year": 1954,
    "cpi": 0.8473,
    "rentCpi": 0.6249,
    "realRent": 85.49,
    "comparable": false
  },
  {
    "year": 1955,
    "cpi": 0.8495,
    "rentCpi": 0.6383,
    "realRent": 87.1,
    "comparable": false
  },
  {
    "year": 1956,
    "cpi": 0.8743,
    "rentCpi": 0.6647,
    "realRent": 88.13,
    "comparable": false
  },
  {
    "year": 1957,
    "cpi": 0.8842,
    "rentCpi": 0.6702,
    "realRent": 87.86,
    "comparable": false
  },
  {
    "year": 1958,
    "cpi": 0.9035,
    "rentCpi": 0.6773,
    "realRent": 86.89,
    "comparable": false
  },
  {
    "year": 1959,
    "cpi": 0.9163,
    "rentCpi": 0.6924,
    "realRent": 87.59,
    "comparable": false
  },
  {
    "year": 1960,
    "cpi": 0.9399,
    "rentCpi": 0.7277,
    "realRent": 89.74,
    "comparable": false
  },
  {
    "year": 1961,
    "cpi": 0.9445,
    "rentCpi": 0.7756,
    "realRent": 95.19,
    "comparable": false
  },
  {
    "year": 1962,
    "cpi": 0.9675,
    "rentCpi": 0.7964,
    "realRent": 95.41,
    "comparable": false
  },
  {
    "year": 1963,
    "cpi": 0.9842,
    "rentCpi": 0.7909,
    "realRent": 93.15,
    "comparable": false
  },
  {
    "year": 1964,
    "cpi": 1.0148,
    "rentCpi": 0.833,
    "realRent": 95.15,
    "comparable": false
  },
  {
    "year": 1965,
    "cpi": 1.063,
    "rentCpi": 0.9021,
    "realRent": 98.37,
    "comparable": false
  },
  {
    "year": 1966,
    "cpi": 1.133,
    "rentCpi": 0.9953,
    "realRent": 101.83,
    "comparable": false
  },
  {
    "year": 1967,
    "cpi": 1.1839,
    "rentCpi": 1.1715,
    "realRent": 114.7,
    "comparable": false
  },
  {
    "year": 1968,
    "cpi": 1.2525,
    "rentCpi": 1.3166,
    "realRent": 121.85,
    "comparable": false
  },
  {
    "year": 1969,
    "cpi": 1.3601,
    "rentCpi": 1.5115,
    "realRent": 128.82,
    "comparable": false
  },
  {
    "year": 1970,
    "cpi": 1.4191,
    "rentCpi": 1.5828,
    "realRent": 129.29,
    "comparable": false
  },
  {
    "year": 1971,
    "cpi": 1.5747,
    "rentCpi": 2.0305,
    "realRent": 149.47,
    "comparable": false
  },
  {
    "year": 1972,
    "cpi": 1.7499,
    "rentCpi": 2.4663,
    "realRent": 163.37,
    "comparable": false
  },
  {
    "year": 1973,
    "cpi": 1.9782,
    "rentCpi": 3.0617,
    "realRent": 179.4,
    "comparable": false
  },
  {
    "year": 1974,
    "cpi": 2.4963,
    "rentCpi": 3.693,
    "realRent": 171.48,
    "comparable": false
  },
  {
    "year": 1975,
    "cpi": 2.927,
    "rentCpi": 3.9339,
    "realRent": 155.79,
    "comparable": false
  },
  {
    "year": 1976,
    "cpi": 3.5094,
    "rentCpi": 4.958,
    "realRent": 163.76,
    "comparable": true
  },
  {
    "year": 1977,
    "cpi": 4.448,
    "rentCpi": 5.476,
    "realRent": 142.7,
    "comparable": true
  },
  {
    "year": 1978,
    "cpi": 5.375,
    "rentCpi": 5.87,
    "realRent": 126.59,
    "comparable": true
  },
  {
    "year": 1979,
    "cpi": 6.542,
    "rentCpi": 6.238,
    "realRent": 110.53,
    "comparable": true
  },
  {
    "year": 1980,
    "cpi": 7.593,
    "rentCpi": 6.658,
    "realRent": 101.64,
    "comparable": true
  },
  {
    "year": 1981,
    "cpi": 9.052,
    "rentCpi": 7.106,
    "realRent": 90.99,
    "comparable": true
  },
  {
    "year": 1982,
    "cpi": 10.995,
    "rentCpi": 7.584,
    "realRent": 79.95,
    "comparable": true
  },
  {
    "year": 1983,
    "cpi": 13.634,
    "rentCpi": 8.094,
    "realRent": 68.81,
    "comparable": true
  },
  {
    "year": 1984,
    "cpi": 17.518,
    "rentCpi": 9.632,
    "realRent": 63.73,
    "comparable": true
  },
  {
    "year": 1985,
    "cpi": 20.942,
    "rentCpi": 11.178,
    "realRent": 61.87,
    "comparable": true
  },
  {
    "year": 1986,
    "cpi": 23.573,
    "rentCpi": 13.898,
    "realRent": 68.34,
    "comparable": true
  },
  {
    "year": 1987,
    "cpi": 25.87,
    "rentCpi": 16.019,
    "realRent": 71.78,
    "comparable": true
  },
  {
    "year": 1988,
    "cpi": 28.443,
    "rentCpi": 18.827,
    "realRent": 76.73,
    "comparable": true
  },
  {
    "year": 1989,
    "cpi": 31.995,
    "rentCpi": 21.474,
    "realRent": 77.8,
    "comparable": true
  },
  {
    "year": 1990,
    "cpi": 36.342,
    "rentCpi": 25.279,
    "realRent": 80.63,
    "comparable": true
  },
  {
    "year": 1991,
    "cpi": 40.627,
    "rentCpi": 31.339,
    "realRent": 89.41,
    "comparable": true
  },
  {
    "year": 1992,
    "cpi": 44.51,
    "rentCpi": 36.466,
    "realRent": 94.97,
    "comparable": true
  },
  {
    "year": 1993,
    "cpi": 47.53,
    "rentCpi": 39.919,
    "realRent": 97.35,
    "comparable": true
  },
  {
    "year": 1994,
    "cpi": 50.106,
    "rentCpi": 42.9,
    "realRent": 99.24,
    "comparable": true
  },
  {
    "year": 1995,
    "cpi": 52.222,
    "rentCpi": 45.064,
    "realRent": 100.03,
    "comparable": true
  },
  {
    "year": 1996,
    "cpi": 53.825,
    "rentCpi": 46.394,
    "realRent": 99.91,
    "comparable": true
  },
  {
    "year": 1997,
    "cpi": 55.083,
    "rentCpi": 48.177,
    "realRent": 101.38,
    "comparable": true
  },
  {
    "year": 1998,
    "cpi": 56.5,
    "rentCpi": 49.408,
    "realRent": 101.36,
    "comparable": true
  },
  {
    "year": 1999,
    "cpi": 57.822,
    "rentCpi": 50.101,
    "realRent": 100.44,
    "comparable": true
  },
  {
    "year": 2000,
    "cpi": 59.472,
    "rentCpi": 51.307,
    "realRent": 100.0,
    "comparable": true
  },
  {
    "year": 2001,
    "cpi": 62.071,
    "rentCpi": 52.704,
    "realRent": 98.42,
    "comparable": true
  },
  {
    "year": 2002,
    "cpi": 64.305,
    "rentCpi": 54.449,
    "realRent": 98.15,
    "comparable": true
  },
  {
    "year": 2003,
    "cpi": 66.376,
    "rentCpi": 55.75,
    "realRent": 97.36,
    "comparable": true
  },
  {
    "year": 2004,
    "cpi": 67.946,
    "rentCpi": 57.213,
    "realRent": 97.6,
    "comparable": true
  },
  {
    "year": 2005,
    "cpi": 69.493,
    "rentCpi": 58.583,
    "realRent": 97.72,
    "comparable": true
  },
  {
    "year": 2006,
    "cpi": 71.652,
    "rentCpi": 60.071,
    "realRent": 97.18,
    "comparable": true
  },
  {
    "year": 2007,
    "cpi": 73.411,
    "rentCpi": 61.684,
    "realRent": 97.4,
    "comparable": true
  },
  {
    "year": 2008,
    "cpi": 75.311,
    "rentCpi": 63.553,
    "realRent": 97.82,
    "comparable": true
  },
  {
    "year": 2009,
    "cpi": 74.682,
    "rentCpi": 65.264,
    "realRent": 101.3,
    "comparable": true
  },
  {
    "year": 2010,
    "cpi": 75.729,
    "rentCpi": 66.629,
    "realRent": 101.99,
    "comparable": true
  },
  {
    "year": 2011,
    "cpi": 78.495,
    "rentCpi": 67.253,
    "realRent": 99.31,
    "comparable": true
  },
  {
    "year": 2012,
    "cpi": 80.672,
    "rentCpi": 68.601,
    "realRent": 98.57,
    "comparable": true
  },
  {
    "year": 2013,
    "cpi": 80.894,
    "rentCpi": 69.456,
    "realRent": 99.52,
    "comparable": true
  },
  {
    "year": 2014,
    "cpi": 80.669,
    "rentCpi": 72.53,
    "realRent": 104.22,
    "comparable": true
  },
  {
    "year": 2015,
    "cpi": 81.062,
    "rentCpi": 73.33,
    "realRent": 104.86,
    "comparable": true
  },
  {
    "year": 2016,
    "cpi": 81.555,
    "rentCpi": 74.58,
    "realRent": 106.0,
    "comparable": true
  },
  {
    "year": 2017,
    "cpi": 82.671,
    "rentCpi": 75.322,
    "realRent": 105.61,
    "comparable": true
  },
  {
    "year": 2018,
    "cpi": 83.492,
    "rentCpi": 76.745,
    "realRent": 106.55,
    "comparable": true
  },
  {
    "year": 2019,
    "cpi": 83.775,
    "rentCpi": 79.174,
    "realRent": 109.55,
    "comparable": true
  },
  {
    "year": 2020,
    "cpi": 83.764,
    "rentCpi": 81.221,
    "realRent": 112.39,
    "comparable": true
  },
  {
    "year": 2021,
    "cpi": 84.825,
    "rentCpi": 82.686,
    "realRent": 112.99,
    "comparable": true
  },
  {
    "year": 2022,
    "cpi": 91.469,
    "rentCpi": 84.906,
    "realRent": 107.6,
    "comparable": true
  },
  {
    "year": 2023,
    "cpi": 95.412,
    "rentCpi": 88.768,
    "realRent": 107.84,
    "comparable": true
  },
  {
    "year": 2024,
    "cpi": 97.717,
    "rentCpi": 94.964,
    "realRent": 112.65,
    "comparable": true
  },
  {
    "year": 2025,
    "cpi": 100.0,
    "rentCpi": 100.0,
    "realRent": 115.91,
    "comparable": true
  }
]

/** Primeiro ano da base de 1976: as quedas contam-se daqui. Antes, base de 1948, de cobertura não documentada. */
export const comparableFrom = 1976

/** Anos em que o IPC das rendas sobe exatamente a mesma taxa (sinal de valores estimados pelo INE). `from` é o ano base. */
export const rentFlatRun = {
  "from": 1979,
  "to": 1983,
  "rate": 6.7
} as const

/** Artigos a que a Lei 31/2012 deu texto (sem as revogações): texto oficial de 2012 contra o de hoje. */
export const cristasArticles: readonly CristasArticle[] = [
  {
    "host": "Código Civil",
    "article": "Artigo 1048.º",
    "heading": "Falta de pagamento da renda ou aluguer",
    "status": "igual",
    "similarity": 1.0,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1054.º",
    "heading": "Renovação do contrato",
    "status": "igual",
    "similarity": 1.0,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1055.º",
    "heading": "Oposição à renovação",
    "status": "igual",
    "similarity": 1.0,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1072.º",
    "heading": "Uso efetivo do locado",
    "status": "igual",
    "similarity": 0.992,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 79/2014, de 19/12",
    "changes": 1,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1080.º",
    "heading": "Imperatividade",
    "status": "igual",
    "similarity": 1.0,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1083.º",
    "heading": "Fundamento da resolução",
    "status": "igual",
    "similarity": 0.93,
    "firstChangedBy": "Lei n.º 43/2017, de 14/06",
    "lastChangedBy": "Lei n.º 13/2019, de 12/02",
    "changes": 2,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1084.º",
    "heading": "Modo de operar",
    "status": "igual",
    "similarity": 0.988,
    "firstChangedBy": "Lei n.º 43/2017, de 14/06",
    "lastChangedBy": "Lei n.º 43/2017, de 14/06",
    "changes": 1,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1085.º",
    "heading": "Caducidade do direito de resolução",
    "status": "igual",
    "similarity": 1.0,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1087.º",
    "heading": "Desocupação",
    "status": "igual",
    "similarity": 1.0,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1094.º",
    "heading": "Tipos de contratos",
    "status": "igual",
    "similarity": 0.964,
    "firstChangedBy": "Lei n.º 43/2017, de 14/06",
    "lastChangedBy": "Lei n.º 43/2017, de 14/06",
    "changes": 1,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1098.º",
    "heading": "Oposição à renovação ou denúncia pelo arrendatário",
    "status": "igual",
    "similarity": 0.955,
    "firstChangedBy": "Lei n.º 13/2019, de 12/02",
    "lastChangedBy": "Lei n.º 13/2019, de 12/02",
    "changes": 1,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1100.º",
    "heading": "Denúncia pelo arrendatário",
    "status": "igual",
    "similarity": 1.0,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1102.º",
    "heading": "Denúncia para habitação",
    "status": "igual",
    "similarity": 1.0,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1106.º",
    "heading": "Transmissão por morte",
    "status": "igual",
    "similarity": 0.918,
    "firstChangedBy": "Lei n.º 13/2019, de 12/02",
    "lastChangedBy": "Lei n.º 13/2019, de 12/02",
    "changes": 1,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 9.º",
    "heading": "Forma da comunicação",
    "status": "igual",
    "similarity": 0.991,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 10.º",
    "heading": "Vicissitudes",
    "status": "igual",
    "similarity": 0.938,
    "firstChangedBy": "Lei n.º 43/2017, de 14/06",
    "lastChangedBy": "Lei n.º 13/2019, de 12/02",
    "changes": 2,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 14.º",
    "heading": "Ação de despejo",
    "status": "igual",
    "similarity": 0.936,
    "firstChangedBy": "Lei n.º 56/2023, de 06/10",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 1,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-E",
    "heading": "Constituição de título para desocupação do locado",
    "status": "igual",
    "similarity": 0.986,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-G",
    "heading": "Extinção do procedimento",
    "status": "igual",
    "similarity": 0.988,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-Q",
    "heading": "Recurso da decisão judicial para desocupação do locado",
    "status": "igual",
    "similarity": 1.0,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-R",
    "heading": "Uso indevido ou abusivo do procedimento",
    "status": "igual",
    "similarity": 1.0,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 25.º",
    "heading": "Arredondamento",
    "status": "igual",
    "similarity": 1.0,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 26.º",
    "heading": "Regime",
    "status": "igual",
    "similarity": 0.911,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 79/2014, de 19/12",
    "changes": 1,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 32.º",
    "heading": "Comprovação da alegação",
    "status": "igual",
    "similarity": 1.0,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 33.º",
    "heading": "Oposição pelo arrendatário e denúncia pelo senhorio",
    "status": "igual",
    "similarity": 1.0,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 34.º",
    "heading": "Denúncia pelo arrendatário",
    "status": "igual",
    "similarity": 1.0,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 37.º",
    "heading": "Valor da renda",
    "status": "igual",
    "similarity": 0.933,
    "firstChangedBy": "Lei n.º 56/2023, de 06/10",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 1,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 51.º",
    "heading": "Resposta do arrendatário",
    "status": "igual",
    "similarity": 0.901,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 42/2017, de 14/06",
    "changes": 2,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 52.º",
    "heading": "Oposição pelo arrendatário e denúncia pelo senhorio",
    "status": "igual",
    "similarity": 1.0,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 53.º",
    "heading": "Denúncia pelo arrendatário",
    "status": "igual",
    "similarity": 1.0,
    "firstChangedBy": null,
    "lastChangedBy": null,
    "changes": 0,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 57.º",
    "heading": "Transmissão por morte",
    "status": "igual",
    "similarity": 0.95,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 13/2019, de 12/02",
    "changes": 2,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1096.º",
    "heading": "Renovação automática",
    "status": "alterado",
    "similarity": 0.841,
    "firstChangedBy": "Lei n.º 13/2019, de 12/02",
    "lastChangedBy": "Lei n.º 13/2019, de 12/02",
    "changes": 1,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1097.º",
    "heading": "Oposição à renovação deduzida pelo senhorio",
    "status": "alterado",
    "similarity": 0.782,
    "firstChangedBy": "Lei n.º 13/2019, de 12/02",
    "lastChangedBy": "Lei n.º 13/2019, de 12/02",
    "changes": 1,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1101.º",
    "heading": "Denúncia pelo senhorio",
    "status": "alterado",
    "similarity": 0.847,
    "firstChangedBy": "Lei n.º 13/2019, de 12/02",
    "lastChangedBy": "Lei n.º 13/2019, de 12/02",
    "changes": 1,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1103.º",
    "heading": "Denúncia justificada",
    "status": "alterado",
    "similarity": 0.716,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 13/2019, de 12/02",
    "changes": 3,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1110.º",
    "heading": "Duração, denúncia ou oposição à renovação",
    "status": "alterado",
    "similarity": 0.644,
    "firstChangedBy": "Lei n.º 13/2019, de 12/02",
    "lastChangedBy": "Lei n.º 13/2019, de 12/02",
    "changes": 1,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 14.º-A",
    "heading": "Título para pagamento de rendas, encargos ou despesas",
    "status": "alterado",
    "similarity": 0.55,
    "firstChangedBy": "Lei n.º 13/2019, de 12/02",
    "lastChangedBy": "Lei n.º 13/2019, de 12/02",
    "changes": 1,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º",
    "heading": "Procedimento especial de despejo",
    "status": "alterado",
    "similarity": 0.891,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 2,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-A",
    "heading": "Balcão do Arrendatário e do Senhorio",
    "status": "alterado",
    "similarity": 0.725,
    "firstChangedBy": "Lei n.º 56/2023, de 06/10",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 1,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-B",
    "heading": "Apresentação, forma e conteúdo do requerimento de despejo",
    "status": "alterado",
    "similarity": 0.845,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 2,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-C",
    "heading": "Recusa do requerimento",
    "status": "alterado",
    "similarity": 0.838,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 2,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-D",
    "heading": "Finalidade, conteúdo e efeito da notificação",
    "status": "alterado",
    "similarity": 0.863,
    "firstChangedBy": "Lei n.º 56/2023, de 06/10",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 1,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-F",
    "heading": "Oposição",
    "status": "alterado",
    "similarity": 0.729,
    "firstChangedBy": "Lei n.º 56/2023, de 06/10",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 1,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-H",
    "heading": "Distribuição e termos posteriores",
    "status": "alterado",
    "similarity": 0.792,
    "firstChangedBy": "Lei n.º 56/2023, de 06/10",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 1,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-I",
    "heading": "Audiência de julgamento e sentença",
    "status": "alterado",
    "similarity": 0.772,
    "firstChangedBy": "Lei n.º 56/2023, de 06/10",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 1,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-J",
    "heading": "Desocupação do locado e pagamento das rendas em atraso",
    "status": "alterado",
    "similarity": 0.705,
    "firstChangedBy": "Lei n.º 56/2023, de 06/10",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 1,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-K",
    "heading": "Destino dos bens",
    "status": "alterado",
    "similarity": 0.553,
    "firstChangedBy": "Lei n.º 56/2023, de 06/10",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 1,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-S",
    "heading": "Disposições finais",
    "status": "alterado",
    "similarity": 0.772,
    "firstChangedBy": "Lei n.º 56/2023, de 06/10",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 1,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 29.º",
    "heading": "Benfeitorias",
    "status": "alterado",
    "similarity": 0.64,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 79/2014, de 19/12",
    "changes": 1,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 30.º",
    "heading": "Iniciativa do senhorio",
    "status": "alterado",
    "similarity": 0.573,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 79/2014, de 19/12",
    "changes": 1,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 31.º",
    "heading": "Resposta do arrendatário",
    "status": "alterado",
    "similarity": 0.855,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 79/2014, de 19/12",
    "changes": 1,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 50.º",
    "heading": "Iniciativa do senhorio",
    "status": "alterado",
    "similarity": 0.56,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 79/2014, de 19/12",
    "changes": 1,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 54.º",
    "heading": "Invocação de circunstâncias pelo arrendatário",
    "status": "alterado",
    "similarity": 0.779,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 43/2017, de 14/06",
    "changes": 2,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 58.º",
    "heading": "Transmissão por morte no arrendamento para fins não habitacionais",
    "status": "alterado",
    "similarity": 0.889,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 79/2014, de 19/12",
    "changes": 1,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1069.º",
    "heading": "Forma",
    "status": "muito alterado",
    "similarity": 0.267,
    "firstChangedBy": "Lei n.º 13/2019, de 12/02",
    "lastChangedBy": "Lei n.º 13/2019, de 12/02",
    "changes": 1,
    "pgdlHas2012": true
  },
  {
    "host": "Código Civil",
    "article": "Artigo 1095.º",
    "heading": "Estipulação de prazo certo",
    "status": "muito alterado",
    "similarity": 0.397,
    "firstChangedBy": "Lei n.º 13/2019, de 12/02",
    "lastChangedBy": "Lei n.º 82/2023, de 29/12",
    "changes": 2,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-M",
    "heading": "Suspensão e diferimento da desocupação do locado",
    "status": "muito alterado",
    "similarity": 0.06,
    "firstChangedBy": "Lei n.º 56/2023, de 06/10",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 1,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 28.º",
    "heading": "Regime",
    "status": "muito alterado",
    "similarity": 0.4,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 13/2019, de 12/02",
    "changes": 2,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 35.º",
    "heading": "Arrendatário com RABC inferior a cinco RMNA",
    "status": "muito alterado",
    "similarity": 0.142,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 5,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 36.º",
    "heading": "Arrendatário com idade igual ou superior a 65 anos ou com deficiência com grau de incapacidade igual ou superior a 60 /prct.",
    "status": "muito alterado",
    "similarity": 0.495,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 4,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-L",
    "heading": "Autorização judicial para entrada imediata no domicílio",
    "status": "revogado",
    "similarity": 0.0,
    "firstChangedBy": "Lei n.º 56/2023, de 06/10",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 1,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-N",
    "heading": "Diferimento da desocupação de imóvel arrendado para habitação",
    "status": "revogado",
    "similarity": 0.0,
    "firstChangedBy": "Lei n.º 79/2014, de 19/12",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 2,
    "pgdlHas2012": true
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-O",
    "heading": "Termos do diferimento da desocupação",
    "status": "revogado",
    "similarity": 0.0,
    "firstChangedBy": "Lei n.º 56/2023, de 06/10",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 1,
    "pgdlHas2012": false
  },
  {
    "host": "NRAU",
    "article": "Artigo 15.º-P",
    "heading": "Impugnação do título para desocupação do locado",
    "status": "revogado",
    "similarity": 0.0,
    "firstChangedBy": "Lei n.º 56/2023, de 06/10",
    "lastChangedBy": "Lei n.º 56/2023, de 06/10",
    "changes": 1,
    "pgdlHas2012": false
  }
]

/** Artigos inteiros revogados pela Lei 31/2012 (art. 13.º) e se uma lei posterior os repôs. */
export const cristasRevocations: readonly CristasRevocation[] = [
  {
    "host": "Código Civil",
    "article": "Artigo 1104.º",
    "heading": "Confirmação da denúncia",
    "stillRevoked": false,
    "lastChangedBy": "Lei n.º 13/2019, de 12/02"
  },
  {
    "host": "NRAU",
    "article": "Artigo 38.º",
    "heading": "Atualização faseada do valor da renda",
    "stillRevoked": true,
    "lastChangedBy": "Lei n.º 31/2012, de 14/08"
  },
  {
    "host": "NRAU",
    "article": "Artigo 39.º",
    "heading": "Atualização em dois anos",
    "stillRevoked": true,
    "lastChangedBy": "Lei n.º 31/2012, de 14/08"
  },
  {
    "host": "NRAU",
    "article": "Artigo 40.º",
    "heading": "Atualização em cinco anos",
    "stillRevoked": true,
    "lastChangedBy": "Lei n.º 31/2012, de 14/08"
  },
  {
    "host": "NRAU",
    "article": "Artigo 41.º",
    "heading": "Atualização em 10 anos",
    "stillRevoked": true,
    "lastChangedBy": "Lei n.º 31/2012, de 14/08"
  },
  {
    "host": "NRAU",
    "article": "Artigo 42.º",
    "heading": "Comunicação do senhorio ao serviço de finanças",
    "stillRevoked": true,
    "lastChangedBy": "Lei n.º 31/2012, de 14/08"
  },
  {
    "host": "NRAU",
    "article": "Artigo 43.º",
    "heading": "Aplicação da nova renda",
    "stillRevoked": true,
    "lastChangedBy": "Lei n.º 31/2012, de 14/08"
  },
  {
    "host": "NRAU",
    "article": "Artigo 44.º",
    "heading": "Comprovação da alegação",
    "stillRevoked": true,
    "lastChangedBy": "Lei n.º 31/2012, de 14/08"
  },
  {
    "host": "NRAU",
    "article": "Artigo 45.º",
    "heading": "Regime especial de faseamento",
    "stillRevoked": true,
    "lastChangedBy": "Lei n.º 31/2012, de 14/08"
  },
  {
    "host": "NRAU",
    "article": "Artigo 46.º",
    "heading": "Subsídio de renda",
    "stillRevoked": true,
    "lastChangedBy": "Lei n.º 31/2012, de 14/08"
  },
  {
    "host": "NRAU",
    "article": "Artigo 47.º",
    "heading": "Alteração de circunstâncias",
    "stillRevoked": true,
    "lastChangedBy": "Lei n.º 31/2012, de 14/08"
  },
  {
    "host": "NRAU",
    "article": "Artigo 48.º",
    "heading": "Direito a obras",
    "stillRevoked": true,
    "lastChangedBy": "Lei n.º 31/2012, de 14/08"
  },
  {
    "host": "NRAU",
    "article": "Artigo 49.º",
    "heading": "Comissão arbitral municipal",
    "stillRevoked": true,
    "lastChangedBy": "Lei n.º 31/2012, de 14/08"
  },
  {
    "host": "NRAU",
    "article": "Artigo 55.º",
    "heading": "Resposta do arrendatário",
    "stillRevoked": true,
    "lastChangedBy": "Lei n.º 31/2012, de 14/08"
  },
  {
    "host": "NRAU",
    "article": "Artigo 56.º",
    "heading": "Atualização imediata da renda",
    "stillRevoked": true,
    "lastChangedBy": "Lei n.º 31/2012, de 14/08"
  }
]

/** Números do método: artigos descarregados, limiares da comparação de textos e testes de robustez. */
export const cristasMethod = {
  "articlesDownloaded": 437,
  "similar": 0.9,
  "muchChangedBelow": 0.5,
  "changedBelow": 0.97,
  "officialVsPgdl": {
    "articles": 43,
    "min": 0.935,
    "median": 1.0
  },
  "singleThreshold": {
    "same": 31,
    "firstChangers": [
      {
        "diploma": "Lei n.º 79/2014, de 19/12",
        "count": 15
      },
      {
        "diploma": "Lei n.º 56/2023, de 06/10",
        "count": 14
      },
      {
        "diploma": "Lei n.º 13/2019, de 12/02",
        "count": 12
      },
      {
        "diploma": "Lei n.º 43/2017, de 14/06",
        "count": 2
      }
    ]
  }
} as const

/** Quantas versões de artigos escreveu cada diploma no Código Civil (1022.º–1120.º), RAU, NRAU, Lei 56/2023 e DL 157/2006. */
export const diplomaVersions: readonly DiplomaVersions[] = [
  {
    "diploma": "DL n.º 321-B/90, de 15/10",
    "year": 1990,
    "total": 158,
    "own": 0,
    "revocations": 38
  },
  {
    "diploma": "Declaração de 30/11 de 1990",
    "year": 1990,
    "total": 20,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "DL n.º 278/93, de 10/08",
    "year": 1993,
    "total": 12,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "Lei n.º 13/94, de 11/05",
    "year": 1994,
    "total": 1,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "DL n.º 163/95, de 13/07",
    "year": 1995,
    "total": 1,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "DL n.º 257/95, de 30/09",
    "year": 1995,
    "total": 8,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "Lei n.º 135/99, de 28/08",
    "year": 1999,
    "total": 1,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "DL n.º 329-B/2000, de 22/12",
    "year": 2000,
    "total": 14,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "DL n.º 64-A/2000, de 22/04",
    "year": 2000,
    "total": 5,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "Lei n.º 6/2001, de 11/05",
    "year": 2001,
    "total": 15,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "Lei n.º 6/2006, de 27/02",
    "year": 2006,
    "total": 258,
    "own": 0,
    "revocations": 129
  },
  {
    "diploma": "Rect. n.º 24/2006, de 17/04",
    "year": 2006,
    "total": 3,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "Lei n.º 31/2012, de 14/08",
    "year": 2012,
    "total": 79,
    "own": 0,
    "revocations": 15
  },
  {
    "diploma": "Lei n.º 79/2014, de 19/12",
    "year": 2014,
    "total": 20,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "Lei n.º 42/2017, de 14/06",
    "year": 2017,
    "total": 1,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "Lei n.º 43/2017, de 14/06",
    "year": 2017,
    "total": 10,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "Lei n.º 64/2018, de 29/10",
    "year": 2018,
    "total": 1,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "Lei n.º 12/2019, de 12/02",
    "year": 2019,
    "total": 1,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "Lei n.º 13/2019, de 12/02",
    "year": 2019,
    "total": 21,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "Retificação n.º 11/2019, de 04/04",
    "year": 2019,
    "total": 1,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "Retificação n.º 7/2019, de 07/03",
    "year": 2019,
    "total": 1,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "Lei n.º 2/2020, de 31/03",
    "year": 2020,
    "total": 1,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "Lei n.º 24-D/2022, de 30/12",
    "year": 2022,
    "total": 1,
    "own": 0,
    "revocations": 0
  },
  {
    "diploma": "Lei n.º 56/2023, de 06/10",
    "year": 2023,
    "total": 23,
    "own": 0,
    "revocations": 5
  },
  {
    "diploma": "Lei n.º 82/2023, de 29/12",
    "year": 2023,
    "total": 1,
    "own": 0,
    "revocations": 0
  }
]

export const mechanisms: readonly Mechanism[] = [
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
    "pl103Status": "não mexe"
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
    "pl103Status": "não mexe"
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
    "pl103Status": "repõe 2012"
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
    "pl103Status": "repõe 2012"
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
    "pl103Status": "repõe em parte"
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
    "pl103Status": "repõe 2012"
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
    "pl103Status": "não mexe"
  },
  {
    "id": "atrasos",
    "name": "Atrasos repetidos",
    "article": "Código Civil, art. 1083.º, n.º 4",
    "before": "Não previsto",
    "cristas": "Mais de 8 dias, mais de 4 vezes em 12 meses",
    "after": "Igual, com aviso obrigatório depois do 3.º atraso (Lei 13/2019)",
    "today": "4 vezes em 12 meses, com aviso",
    "status": "em vigor",
    "pl103": "Mais de 3 vezes em 12 meses ou de 4 em 18, aviso depois do 2.º",
    "pl103Status": "vai além"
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
    "pl103Status": "vai além"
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
    "pl103Status": "não mexe"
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
    "pl103Status": "repõe em parte"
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
    "pl103Status": "vai além"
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
    "pl103Status": "repõe em parte"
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
    "pl103Status": "repõe em parte"
  }
]

export const diplomas: readonly Diploma[] = [
  {
    "date": "1948-06-22",
    "diploma": "Lei n.º 2030",
    "name": "Lei 2030",
    "summary": "Descongela as rendas, exceto em Lisboa e no Porto, onde o senhorio continua sem poder pedir a avaliação fiscal para as atualizar (art. 47.º, n.º 2).",
    "source": "C. Nunes Silva, Análise Social 127 (1994), p. 671; F. Pereira Coelho, Arrendamento. Direito substantivo e processual (reed. RED, 2016), p. 48, nota 68"
  },
  {
    "date": "1966-11-25",
    "diploma": "DL n.º 47344/66",
    "name": "Código Civil",
    "summary": "Renovação obrigatória: o senhorio não pode denunciar o contrato no fim do prazo (art. 1095.º); mantém o regime de Lisboa e Porto.",
    "source": "PGDL, versões dos artigos (Código Civil, art. 1095.º, versão original); F. Pereira Coelho, Arrendamento. Direito substantivo e processual (reed. RED, 2016), p. 48, nota 68 (art. 10.º da lei preambular)"
  },
  {
    "date": "1974-09-12",
    "diploma": "DL n.º 445/74",
    "name": "Lei do Arrendamento de 1974",
    "summary": "Estende a todo o país a proibição de atualizar rendas por avaliação fiscal; obriga a arrendar casas devolutas em 120 dias (art. 5.º).",
    "source": "F. Pereira Coelho, Arrendamento. Direito substantivo e processual (reed. RED, 2016), p. 48, nota 68, e p. 62; Provedor de Justiça, O arrendamento urbano e as situações de degradação do património habitacional edificado, §171"
  },
  {
    "date": "1985-09-20",
    "diploma": "Lei n.º 46/85",
    "name": "Lei das Rendas de 1985",
    "summary": "Atualização anual de todas as rendas de habitação por coeficiente; correção extraordinária das rendas anteriores a 1980.",
    "source": "F. Pereira Coelho, Arrendamento. Direito substantivo e processual (reed. RED, 2016), pp. 48, 54 e 100 (Lei n.º 46/85, arts. 6.º e 11.º: última renda fixada até 31/12/1979)"
  },
  {
    "date": "1990-10-15",
    "diploma": "DL n.º 321-B/90",
    "name": "RAU",
    "summary": "Contratos de duração efetiva (mínimo 5 anos) para os novos contratos; os antigos mantêm a renovação obrigatória.",
    "source": "PGDL, versões dos artigos (RAU, versão original, art. 98.º)"
  },
  {
    "date": "2006-02-27",
    "diploma": "Lei n.º 6/2006",
    "name": "NRAU",
    "summary": "Prazo mínimo de 5 anos, renovações de 3 anos; atualização faseada das rendas antigas, até 4% do valor patrimonial.",
    "source": "PGDL, versões dos artigos (Código Civil, arts. 1095.º e 1096.º; NRAU, arts. 30.º a 49.º, versão original)"
  },
  {
    "date": "2012-08-14",
    "diploma": "Lei n.º 31/2012",
    "name": "Lei Cristas",
    "summary": "Fim do prazo mínimo; despejo extrajudicial no Balcão Nacional do Arrendamento; transição das rendas antigas para o NRAU.",
    "source": "Lei n.º 31/2012, Diário da República, 1.ª série, n.º 157, de 14 de agosto de 2012; PGDL, versões dos artigos"
  },
  {
    "date": "2014-12-19",
    "diploma": "Lei n.º 79/2014",
    "name": "1.ª revisão",
    "summary": "Revê o procedimento de despejo e a transição dos contratos antigos (proposta do mesmo Governo PSD/CDS).",
    "source": "PGDL, versões dos artigos; Observador, «O que muda na lei das rendas» (2 de outubro de 2014): proposta aprovada em Conselho de Ministros"
  },
  {
    "date": "2017-06-14",
    "diploma": "Lei n.º 43/2017",
    "name": "Lei 43/2017",
    "summary": "Mora para despejo volta a 3 meses; período de transição dos contratos antigos passa de 5 para 8 anos (10 para quem tem 65 ou mais).",
    "source": "PGDL, versões dos artigos; normas transcritas no Acórdão do TC n.º 499/2026, §14"
  },
  {
    "date": "2019-02-12",
    "diploma": "Lei n.º 13/2019",
    "name": "Lei 13/2019",
    "summary": "Prazo mínimo de 1 ano, renovações de 3 anos; a primeira oposição do senhorio só produz efeitos ao fim de 3 anos.",
    "source": "PGDL, versões dos artigos (Código Civil, arts. 1095.º a 1097.º)"
  },
  {
    "date": "2020-03-31",
    "diploma": "Lei n.º 2/2020",
    "name": "OE 2020",
    "summary": "Período de transição dos contratos antigos de inquilinos com baixos rendimentos passa para 10 anos.",
    "source": "PGDL, versões dos artigos; normas transcritas no Acórdão do TC n.º 499/2026, §14"
  },
  {
    "date": "2022-06-27",
    "diploma": "Lei n.º 12/2022",
    "name": "OE 2022",
    "summary": "Suspende em 2022 os prazos de transição dos contratos antigos (art. 228.º).",
    "source": "normas transcritas no Acórdão do TC n.º 499/2026, §14"
  },
  {
    "date": "2022-12-30",
    "diploma": "Lei n.º 24-D/2022",
    "name": "OE 2023",
    "summary": "Rendas antecipadas até 2 meses e caução até 2 rendas (art. 1076.º do Código Civil).",
    "source": "PGDL, versões dos artigos (Código Civil, art. 1076.º)"
  },
  {
    "date": "2023-10-06",
    "diploma": "Lei n.º 56/2023",
    "name": "Mais Habitação",
    "summary": "Contratos antigos protegidos deixam de transitar; renda inicial limitada a +2% nas casas com contratos de outubro de 2018 a outubro de 2023; arrendamento forçado de devolutos.",
    "source": "PGDL, versões dos artigos (Lei n.º 56/2023, arts. 24.º, 34.º e 35.º)"
  },
  {
    "date": "2024-07-02",
    "diploma": "DL n.º 43/2024",
    "name": "Revogação do arrendamento forçado",
    "summary": "Revoga o art. 108.º-C do RJUE (arrendamento forçado de casas devolutas).",
    "source": "Decreto-Lei n.º 43/2024, de 2 de julho"
  },
  {
    "date": "2026-08-12",
    "diploma": "Proposta de Lei n.º 103/XVII",
    "name": "Proposta do Governo (em comissão)",
    "summary": "Propõe acabar com o limite de 2%, com os mínimos das renovações e com a regra dos 3 anos; contratos antigos transitam, com exceções.",
    "source": "Assembleia da República, Proposta de Lei n.º 103/XVII e anteprojeto de decreto-lei"
  }
]

export const regimes = [
  {
    "id": "2006",
    "label": "Em 2006 (NRAU)",
    "inForce": "2006-06-28"
  },
  {
    "id": "2012",
    "label": "Em 2013 (Lei Cristas)",
    "inForce": "2012-11-12"
  },
  {
    "id": "2019",
    "label": "Em 2019 (Lei 13/2019)",
    "inForce": "2019-02-13"
  },
  {
    "id": "hoje",
    "label": "Hoje (novembro de 2026)",
    "inForce": "2026-11-14"
  },
  {
    "id": "pl103",
    "label": "Com a proposta do Governo",
    "inForce": null
  }
] as const

export const newContractRules: ReadonlyArray<{ rule: string; values: readonly string[] }> = [
  {
    "rule": "Prazo mínimo",
    "values": [
      "5 anos",
      "Nenhum",
      "1 ano",
      "1 ano",
      "1 ano"
    ]
  },
  {
    "rule": "Renovação automática, salvo acordo em contrário",
    "values": [
      "Por 3 anos",
      "Pelo mesmo prazo do contrato",
      "Pelo mesmo prazo, ou 3 anos se for mais curto",
      "Pelo mesmo prazo, ou 3 anos se for mais curto",
      "Pelo mesmo prazo do contrato"
    ]
  },
  {
    "rule": "O senhorio pode recusar renovar",
    "values": [
      "Sim, com 1 ano de aviso",
      "Sim, com 120 dias de aviso num contrato de 1 a 6 anos",
      "Sim, mas só ao fim de 3 anos de contrato",
      "Sim, mas só ao fim de 3 anos de contrato",
      "Sim, com 120 dias de aviso num contrato de 1 a 6 anos"
    ]
  },
  {
    "rule": "Rendas em atraso para pôr fim ao contrato",
    "values": [
      "Mais de 3 meses",
      "2 meses",
      "3 meses",
      "3 meses",
      "2 meses"
    ]
  },
  {
    "rule": "Despejo por falta de pagamento",
    "values": [
      "Tribunal",
      "Balcão Nacional do Arrendamento",
      "Balcão Nacional do Arrendamento",
      "Balcão do Arrendatário e do Senhorio",
      "Balcão do Arrendatário e do Senhorio, mais rápido"
    ]
  },
  {
    "rule": "Renda inicial",
    "values": [
      "Livre",
      "Livre",
      "Livre",
      "No máximo +2% sobre a anterior, se a casa esteve arrendada nos 5 anos antes de outubro de 2023 e a renda passar os limites do arrendamento acessível",
      "Livre"
    ]
  },
  {
    "rule": "Rendas adiantadas e caução",
    "values": [
      "Até 3 meses; caução livre",
      "Até 3 meses; caução livre",
      "Até 3 meses; caução livre",
      "Até 2 meses; caução até 2 rendas",
      "Até 3 meses; caução livre"
    ]
  }
]

export const churnFrom = 1990

export const coefficients: readonly Coefficient[] = [
  {
    "year": 1982,
    "free": null,
    "conditioned": 1.15,
    "nonHousing": 1.17,
    "diploma": "Portarias n.º 63/82 e n.º 62/82"
  },
  {
    "year": 1983,
    "free": null,
    "conditioned": 1.17,
    "nonHousing": 1.17,
    "diploma": "Portarias n.º 1014-B/82 e n.º 1014-A/82"
  },
  {
    "year": 1984,
    "free": null,
    "conditioned": 1.17,
    "nonHousing": 1.17,
    "diploma": "Portarias n.º 1007/83, n.º 43-B/84 e n.º 1006/83"
  },
  {
    "year": 1985,
    "free": null,
    "conditioned": 1.18,
    "nonHousing": 1.18,
    "diploma": "Portarias n.º 842-C/84 e n.º 842-B/84"
  },
  {
    "year": 1986,
    "free": 1.13,
    "conditioned": 1.14,
    "nonHousing": 1.14,
    "diploma": "Portarias n.º 179/86, n.º 29/86 e n.º 926/85"
  },
  {
    "year": 1987,
    "free": 1.085,
    "conditioned": 1.09,
    "nonHousing": 1.09,
    "diploma": "Portarias n.º 604/86, n.º 605/86 e n.º 617/86"
  },
  {
    "year": 1988,
    "free": 1.074,
    "conditioned": 1.074,
    "nonHousing": 1.074,
    "diploma": "Portarias n.º 845/87, n.º 846/87 e n.º 847-A/87"
  },
  {
    "year": 1989,
    "free": 1.073,
    "conditioned": 1.073,
    "nonHousing": 1.073,
    "diploma": "Portarias n.º 715/88 e n.º 725-A/88"
  },
  {
    "year": 1990,
    "free": 1.1,
    "conditioned": 1.1,
    "nonHousing": 1.1,
    "diploma": "Portarias n.º 965-A/89 e n.º 965-D/89"
  },
  {
    "year": 1991,
    "free": 1.11,
    "conditioned": 1.11,
    "nonHousing": 1.11,
    "diploma": "Portarias n.º 1101-A/90, n.º 1101-B/90 e n.º 1101-E/90"
  },
  {
    "year": 1992,
    "free": 1.115,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Portaria n.º 1133-A/91"
  },
  {
    "year": 1993,
    "free": 1.08,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Portaria n.º 1024/92"
  },
  {
    "year": 1994,
    "free": 1.0675,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Portaria n.º 1103-A/93"
  },
  {
    "year": 1995,
    "free": 1.045,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Portaria n.º 975-A/94"
  },
  {
    "year": 1996,
    "free": 1.037,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Portaria n.º 1300-A/95"
  },
  {
    "year": 1997,
    "free": 1.027,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Portaria n.º 616-A/96"
  },
  {
    "year": 1998,
    "free": 1.023,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Portaria n.º 1089-C/97"
  },
  {
    "year": 1999,
    "free": 1.023,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Portaria n.º 946-A/98"
  },
  {
    "year": 2000,
    "free": 1.028,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Portaria n.º 982-A/99"
  },
  {
    "year": 2001,
    "free": 1.028,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Portaria n.º 1062-A/2000"
  },
  {
    "year": 2002,
    "free": 1.043,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 13052-A/2001"
  },
  {
    "year": 2003,
    "free": 1.036,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 10012/2002"
  },
  {
    "year": 2004,
    "free": 1.037,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 10280/2003"
  },
  {
    "year": 2005,
    "free": 1.025,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 9277/2004"
  },
  {
    "year": 2006,
    "free": 1.021,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 8457/2005"
  },
  {
    "year": 2007,
    "free": 1.031,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 9635/2006 e Retificação n.º 1579/2006"
  },
  {
    "year": 2008,
    "free": 1.025,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 19303/2007"
  },
  {
    "year": 2009,
    "free": 1.028,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 23786/2008"
  },
  {
    "year": 2010,
    "free": 1.0,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 16247/2009"
  },
  {
    "year": 2011,
    "free": 1.003,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 18370/2010"
  },
  {
    "year": 2012,
    "free": 1.0319,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 19512/2011"
  },
  {
    "year": 2013,
    "free": 1.0336,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 12912/2012"
  },
  {
    "year": 2014,
    "free": 1.0099,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 11753/2013"
  },
  {
    "year": 2015,
    "free": 0.9969,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 11680/2014"
  },
  {
    "year": 2016,
    "free": 1.0016,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 10784/2015"
  },
  {
    "year": 2017,
    "free": 1.0054,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 11562/2016"
  },
  {
    "year": 2018,
    "free": 1.0112,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 11053/2017"
  },
  {
    "year": 2019,
    "free": 1.0115,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 13745/2018"
  },
  {
    "year": 2020,
    "free": 1.0051,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 15225/2019"
  },
  {
    "year": 2021,
    "free": 0.9997,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 15365/2020"
  },
  {
    "year": 2022,
    "free": 1.0043,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 17989/2021"
  },
  {
    "year": 2023,
    "free": 1.02,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Artigo 2.º da Lei n.º 19/2022 (o coeficiente apurado era 1,0543; Aviso n.º 20809-A/2022)"
  },
  {
    "year": 2024,
    "free": 1.0694,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 20980-A/2023"
  },
  {
    "year": 2025,
    "free": 1.0216,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 23099/2024/2"
  },
  {
    "year": 2026,
    "free": 1.0224,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 23174/2025/2"
  },
  {
    "year": 2027,
    "free": 1.0256,
    "conditioned": null,
    "nonHousing": null,
    "diploma": "Aviso n.º 24199/2026/2"
  }
]

export const transitionDeadlines: readonly Deadline[] = [
  {
    "date": "2013-03-01",
    "diploma": "Lei n.º 31/2012",
    "label": "5 anos de transição",
    "deadline": "2018-03-01",
    "kind": "prazo"
  },
  {
    "date": "2017-06-14",
    "diploma": "Lei n.º 43/2017",
    "label": "Passa para 8 anos",
    "deadline": "2021-03-01",
    "kind": "prazo"
  },
  {
    "date": "2020-03-31",
    "diploma": "Lei n.º 2/2020",
    "label": "Passa para 10 anos",
    "deadline": "2023-03-01",
    "kind": "prazo"
  },
  {
    "date": "2022-06-27",
    "diploma": "Lei n.º 12/2022",
    "label": "Prazo suspenso em 2022",
    "deadline": null,
    "kind": "suspenso"
  },
  {
    "date": "2023-10-06",
    "diploma": "Lei n.º 56/2023",
    "label": "O contrato deixa de transitar",
    "deadline": null,
    "kind": "nunca"
  }
]
