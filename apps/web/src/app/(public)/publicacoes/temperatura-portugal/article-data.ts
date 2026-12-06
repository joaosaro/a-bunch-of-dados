import { requireValue } from '@/lib/article/data'
import type { Post } from '@/lib/article/post'
import { formatDate } from '@/lib/format'
import {
  changeDomain,
  extremeMonths,
  highestMonthly,
  monthlyRange,
  maxAheadEveryMonth,
  monthName,
  monthOfYear,
  monthsOfView,
  monthsTiedAtMin,
  parseMonth,
  periodsOfView,
  stationInMonth,
  viewNames,
  warmedMore,
  windowsWithMinAhead,
  yearOfView,
} from '@/lib/temperatura/temperatura'

import {
  annualNormal,
  annualSeries,
  consulted,
  lastMonth,
  monthlyAnomalies,
  monthlySeries,
  normal1991to2020,
  periodChanges,
  stationNormals,
  summary,
} from './temperatura-portugal-data'

// Parâmetros que não vêm do gerador: factos de medição das páginas do IPMA (dossier N39–N46) e escolhas do artigo.
// Ficam aqui, com nome, para a página não ter números soltos.
export const measurement = {
  /** Altura do sensor acima do solo, em metros (estações automáticas atuais). */
  heightMetres: 1.5,
  /** O dia climatológico, em horas UTC. */
  dayStartUtc: 0,
  dayEndUtc: 24,
  /** Na hora de verão, o dia vai de «1h à 1h». */
  summerClockHour: 1,
} as const
/** O ano desde o qual o IPMA usa a normal 1991–2020. */
export const normalUsedSince = 2025
/** Fica para as estações do exemplo e o mês (agosto) em que se comparam. */
export const exampleMonth = 8

/**
 * V7, a espiral de anos: desenha a anomalia de cada mês face à média desse mês em 1931–1960. A escala do raio é
 * linear e igual nas três séries, de −4,5 a +7,5 °C (`min`, `max`); o círculo 0 (a média de 1931–1960) fica a 37,5 %
 * desse intervalo, não a meio, e é destacado; há círculos finos a −4, −2, +2, +4 e +6 °C. O centro não é 0 °C nem
 * nenhuma temperatura e não tem rótulo.
 */
export const spiral = {
  min: -4.5,
  max: 7.5,
  /**
   * `ANOMALY_AXIS_OFFSET`, em °C: a distância entre o eixo e o limite −4,5 °C. O raio de um ponto é proporcional a
   * (anomalia + 4,5 + 3). Com 3 °C, −4,5 °C fica a 20 % do raio máximo (afastado do eixo, para as voltas frias não se
   * colarem ao centro) e o círculo 0 fica a 50 % do raio máximo, com tanto espaço para fora (até +7,5) como para
   * dentro (até ao eixo). É uma convenção de desenho, não um dado, e não foi escolhida para dramatizar: a distância
   * de cada ponto ao círculo 0 é a anomalia, à mesma escala em todos os pontos e nas três séries (ver os testes).
   */
  ANOMALY_AXIS_OFFSET: 3,
  /** Até esta década, máximas e mínimas andam quase juntas; depois separam-se (frase depois da revelação). */
  togetherUntil: 1990,
  reference: 0,
  rings: [-4, -2, 0, 2, 4, 6],
  /** Os círculos com o valor escrito, além da média. */
  labelledRings: [-2, 2, 4] as readonly number[],
  /** Anos marcados na régua vertical, além do primeiro e do último. */
  middleYears: [1960, 1990],
} as const

/** O valor da escala que fica no eixo: o limite −4,5 °C menos `ANOMALY_AXIS_OFFSET` (não é uma temperatura e não tem rótulo). */
export const spiralAxis = spiral.min - spiral.ANOMALY_AXIS_OFFSET

export const consultedText = formatDate(consulted, { dateStyle: 'long' })

const [longView, normalView] = viewNames(periodChanges) as [string, string]
const last = parseMonth(lastMonth)
const firstYear = requireValue(annualSeries[0], 'primeiro ano da série').year
const normalYears = periodsOfView(normalView).to

const longMonths = monthsOfView(periodChanges, longView)
const normalMonths = monthsOfView(periodChanges, normalView)
const longMax = extremeMonths(longMonths, (row) => row.tmax)
const cycleMax = extremeMonths(normal1991to2020, (row) => row.tmax)
const cycleMin = extremeMonths(normal1991to2020, (row) => row.tmin)
const cycleRange = extremeMonths(normal1991to2020, (row) => row.range)
const windows = windowsWithMinAhead(summary.trendsPerDecade)
/** O intervalo citado no texto: o mais longo em que as mínimas subiram mais e que não começa num dos períodos comparados. */
const citedWindow = requireValue(
  windows.find((window) => window.from === 1971),
  'declive 1971–2000',
)

/** Todos os números que a página cita, calculados a partir dos dados gerados. */
export const figures = {
  firstYear,
  /** O último mês publicado. */
  last: { ...last, text: monthOfYear(lastMonth), name: monthName(last.month) },
  /** Os meses do ano em curso que ainda faltam. */
  missingMonths: Array.from({ length: 12 - last.month }, (_, index) =>
    monthName(last.month + index + 1),
  ),
  series: {
    end: parseMonth(summary.seriesLastMonth),
    endText: monthOfYear(summary.seriesLastMonth),
    bulletinsStartText: monthOfYear(summary.bulletinsFirstMonth),
    stations: summary.seriesStationsApprox,
  },
  long: {
    view: longView,
    ...periodsOfView(longView),
    months: longMonths,
    year: yearOfView(periodChanges, longView),
    largestMax: longMax.max,
    smallestMax: monthsTiedAtMin(longMonths, (row) => row.tmax),
    smallestMin: extremeMonths(longMonths, (row) => row.tmin).min,
    maxAhead: maxAheadEveryMonth(longMonths),
  },
  normal: {
    view: normalView,
    ...periodsOfView(normalView),
    months: normalMonths,
    year: yearOfView(periodChanges, normalView),
    smallestMin: extremeMonths(normalMonths, (row) => row.tmin).min,
    maxAhead: maxAheadEveryMonth(normalMonths),
  },
  domain: changeDomain(periodChanges),
  windows: { minAhead: windows, cited: citedWindow },
  cycle: {
    years: normalYears,
    annual: annualNormal,
    annualRange: annualNormal.tmax - annualNormal.tmin,
    max: cycleMax,
    min: cycleMin,
    /** Os meses com a faixa mais larga e mais estreita. */
    widest: cycleRange.max,
    narrowest: cycleRange.min,
  },
  stations: {
    month: monthName(exampleMonth),
    north: stationInMonth(stationNormals, 'Bragança', exampleMonth),
    south: stationInMonth(stationNormals, 'Faro', exampleMonth),
  },
  thisYear: {
    year: last.year,
    months: last.month,
    tmed: summary.ytd.tmed,
    normalTmed: summary.ytdNormal.tmed,
    difference: summary.ytd.tmed - summary.ytdNormal.tmed,
    rank: summary.ytdRank.tmed,
  },
  spiral: {
    first: requireValue(monthlySeries[0], 'primeiro mês da série'),
    months: monthlySeries.length,
    highest: highestMonthly(monthlySeries),
    /** As anomalias mais baixa e mais alta das três séries (do gerador, sem arredondar). */
    anomalies: {
      min: Math.min(...Object.values(summary.anomaly1931to1960Extremes).map((item) => item.min)),
      max: Math.max(...Object.values(summary.anomaly1931to1960Extremes).map((item) => item.max)),
    },
    /** As mesmas, a partir dos valores mensais publicados (duas casas). */
    anomaliesRounded: monthlyRange(monthlyAnomalies),
    decades: summary.anomaly1931to1960ByDecade,
    /** As anomalias mais baixa e mais alta de cada série. */
    extremes: summary.anomaly1931to1960Extremes,
  },
  normalCheck: {
    monthly: summary.normalMaxMonthlyDiff,
    annual: summary.annualBulletin2025Normal,
  },
} as const

// O texto do artigo afirma estas coisas por extenso: se os dados mudarem, o build falha em vez de publicar um erro.
const claims: ReadonlyArray<[boolean, string]> = [
  [
    requireValue(summary.anomaly1931to1960ByDecade.at(-1), 'última década').tmed > 0,
    'entre 2020 e 2026, a temperatura média ficou acima da de 1931–1960',
  ],
  [warmedMore(figures.long.year) === 1, 'na comparação longa, aqueceram mais os dias'],
  [warmedMore(figures.normal.year) === 1, 'na comparação das normais, aqueceram mais os dias'],
  [figures.long.maxAhead, 'as máximas subiram mais em todos os meses (comparação longa)'],
  [figures.normal.maxAhead, 'as máximas subiram mais em todos os meses (normais)'],
  [figures.long.smallestMin.tmin < 0, 'há um mês em que as mínimas desceram'],
  [figures.thisYear.difference > 0, 'o ano em curso está acima do normal'],
  [figures.thisYear.rank === 1, 'o ano em curso é o mais quente nos mesmos meses'],
  [
    figures.spiral.anomalies.min > spiral.min &&
      figures.spiral.anomalies.max < spiral.max &&
      figures.spiral.anomaliesRounded.min > spiral.min &&
      figures.spiral.anomaliesRounded.max < spiral.max &&
      spiral.ANOMALY_AXIS_OFFSET > 0,
    'todas as anomalias cabem na escala da espiral, sem raios no eixo nem fora do topo',
  ],
  [
    spiral.rings.every((ring) => ring >= spiral.min && ring <= spiral.max) &&
      spiral.rings.includes(spiral.reference),
    'os círculos de referência, com o 0, estão dentro da escala',
  ],
  [
    (summary.anomaly1931to1960ByDecade.at(-1)?.tmax ?? 0) >
      (summary.anomaly1931to1960ByDecade.at(-1)?.tmin ?? 0) &&
      (summary.anomaly1931to1960ByDecade.at(-1)?.tmin ?? 0) > 0,
    'na última década, as voltas saem do círculo de 1931–1960, mais nas máximas do que nas mínimas',
  ],
  [monthlyAnomalies.length === monthlySeries.length, 'há uma anomalia para cada mês da série'],
]
for (const [holds, claim] of claims) {
  if (!holds) {
    throw new Error(`O texto já não bate com os dados: ${claim}`)
  }
}

export const temperaturaPost = {
  category: 'Sociedade',
  title: 'Portugal continental aqueceu. Mais de dia ou de noite?',
  summary: `Uma espiral mostra, volta a volta desde ${firstYear}, o continente a aquecer. Antes de a separarmos em dias e noites, faz o teu palpite: qual subiu mais?`,
  date: '4 de dezembro de 2026',
  dataPeriod: `${firstYear} – ${figures.last.text}`,
  byline: { workflow: '3.0', editor: 'João Saro' },
  image: {
    alt: 'Ilustração de um abrigo meteorológico numa estação ao ar livre, entre o dia e a noite.',
    src: '/images/publicacoes/temperatura-portugal/abrigo.svg',
    caption:
      'Ilustração: um abrigo meteorológico, que protege o sensor de temperatura do sol e da chuva.',
  },
  slug: '/publicacoes/temperatura-portugal',
  tabs: ['dados', 'metodo'] as const,
} satisfies Post

const consultedNote = `(consultado a ${consultedText})`

export const temperaturaSources = [
  {
    label: `IPMA, Séries longas, série «Portugal Continental» ${consultedNote}`,
    url: 'https://www.ipma.pt/pt/oclima/series.longas/',
  },
  {
    label: `IPMA, Boletins climatológicos mensais, ${figures.series.bulletinsStartText} a ${figures.last.text}, e boletim anual de ${last.year - 1} ${consultedNote}`,
    url: 'https://www.ipma.pt/pt/publicacoes/boletins.jsp?cmbDep=cli&cmbTema=pcl&idDep=cli&idTema=pcl',
  },
  {
    label: `IPMA, Normais climatológicas ${normalYears.first}-${normalYears.last} (Bragança e Faro) ${consultedNote}`,
    url: 'https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/',
  },
  {
    label: `IPMA, Normais climatológicas: método ${consultedNote}`,
    url: 'https://www.ipma.pt/pt/oclima/normais.clima/index.jsp',
  },
  {
    label: `IPMA, Observação de superfície, valores diários (altura de medição) ${consultedNote}`,
    url: 'https://www.ipma.pt/pt/otempo/obs.superficie/index-map-dia-chart.jsp',
  },
  {
    label: `IPMA, Área educativa, Temperatura e humidade relativa do ar (abrigo das estações automáticas) ${consultedNote}`,
    url: 'https://www.ipma.pt/pt/educativa/observar.tempo/index.jsp?page=ema.temp.humid.xml',
  },
] as const

const csv = (name: string) => `/data/temperatura-portugal/${name}`

export const temperaturaDownloads = [
  {
    label: `O continente mês a mês, janeiro de ${firstYear} a ${figures.last.text}, com a diferença para a normal e o estado (definitivo ou provisório)`,
    href: csv('temperatura-continente-mensal.csv'),
  },
  {
    label: `Médias anuais (média dos 12 meses) e de janeiro a ${figures.last.name}`,
    href: csv('temperatura-continente-anual.csv'),
  },
  { label: 'O ano normal, por mês', href: csv('normal-1991-2020-continente.csv') },
  { label: 'Médias por mês em quatro períodos', href: csv('comparacao-periodos.csv') },
  {
    label: `A diferença de cada mês, desde ${firstYear}, face à média desse mês em ${figures.long.from.text}`,
    href: csv('anomalias-1931-1960-mensal.csv'),
  },
  {
    label: 'Quanto subiram as máximas, as médias e as mínimas, por mês, nas duas comparações',
    href: csv('diferencas-periodos.csv'),
  },
  {
    label: `Normais de ${summary.stationCount} estações do continente`,
    href: csv('normais-estacoes-1991-2020.csv'),
  },
  {
    label: 'Como verificámos os boletins mensais do IPMA',
    href: csv('verificacao-boletins.csv'),
  },
  {
    label: 'Como verificámos os boletins anuais do IPMA',
    href: csv('boletins-anuais-comparacao.csv'),
  },
] as const
