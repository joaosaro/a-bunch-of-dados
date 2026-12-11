import { requireValue } from '@/lib/article/data'
import type { Post } from '@/lib/article/post'
import {
  decadeName,
  cityMonth,
  citiesByRainDays,
  decadesAfter,
  driestYears,
  dryRank,
  meanOf,
  overlapYears,
  periodText,
  shareBelow,
  wettestDecade,
  yearsBetween,
  type RainTrend,
} from '@/lib/chuva/chuva'
import { formatCountWord, formatDate } from '@/lib/format'

import {
  capitals1991to2020,
  cityAnnual,
  cityNormals,
  consulted,
  districtCapitalNormals,
  lisbonLong,
  mainlandAnnual,
  mainlandDecades,
  mainlandDecadesPctNormal,
  mainlandPctNormal,
  rainDayThresholdMm,
  summary,
} from './chuva-portugal-data'

// Escolhas do artigo e factos que não vêm do gerador (dossier e Método). Ficam aqui, com nome, para a página não ter
// números soltos.
/** O primeiro ano que o leitor desenha: «desde 2000». */
export const drawFrom = 2000
/** A normal em vigor no IPMA. */
export const normalPeriod = { from: 1991, to: 2020 } as const
/** O «antigamente» do título: os anos antes das duas últimas normais. */
export const oldPeriod = { from: 1931, to: 1990 } as const
/** Os anos secos recentes que o texto cita como exemplo (têm de estar entre os dez mais secos). */
export const recentDryExamples = [2005, 2017] as const
/** Quantos anos mais secos e mais chuvosos se contam. */
export const topCount = 10
/** As peças do DN citadas: as datas e, na de 2017, o que diz a citação («cerca de 200 mm» em «meio século»). */
export const press = { drought: 2022, quote: 2017, quoteMm: 200, quoteYears: 50 } as const
/** Factos do Método (dossier): estações da série, dias válidos por ano, anos do DataClima, fim da série de Lisboa. */
export const method = {
  seriesStations: 50,
  minValidDays: 360,
  dataClima: { from: 1979, to: 2022 },
  lisbonDailyEnd: 'março de 2020',
  lisbonDailyEndShort: 'no princípio de 2020',
  /** As estações de Lisboa nos boletins de 2020–2025. */
  lisbonBulletinStations:
    'Gago Coutinho até maio de 2025, Instituto Geofísico depois e Relógio em abril de 2021',
  /** O ano em que o pluviómetro de Lisboa voltou a mudar de posição (dossier, ressalva 10). */
  lisbonGaugeMovedAgain: 1980,
  /** O ano em que o pluviómetro de Lisboa desceu da torre para o solo. */
  lisbonGaugeMoved: requireValue(
    lisbonLong.find((row) => row.comparable),
    'Lisboa comparável',
  ).year,
} as const

/** O último dia de consulta: as normais das capitais de distrito e as capitais de 1991–2020 (rascunho v11). */
export const consultedLast = '2026-12-09'
/** «8 e 9 de dezembro de 2026»: o primeiro dia (o do gerador) e o último. */
export const consultedText = (() => {
  const last = formatDate(consultedLast, { dateStyle: 'long' })
  const first = new Date(consulted)
  const end = new Date(consultedLast)
  if (first.getTime() === end.getTime()) {
    return last
  }
  return first.getUTCMonth() === end.getUTCMonth() &&
    first.getUTCFullYear() === end.getUTCFullYear()
    ? `${first.getUTCDate()} e ${last}`
    : `${formatDate(consulted, { dateStyle: 'long' })} e ${last}`
})()

const m = summary.mainland
const trend = (key: keyof typeof m.trends): RainTrend => m.trends[key]
const firstYear = requireValue(mainlandAnnual[0], 'primeiro ano').year
const lastRow = requireValue(mainlandAnnual.at(-1), 'último ano')
const lastYear = lastRow.year
const recent = yearsBetween(mainlandAnnual, drawFrom, lastYear)
const provisional = mainlandAnnual.filter((row) => row.provisional)
const provisionalFrom = requireValue(provisional[0], 'primeiro ano provisório').year
const means = m.periodMeans
const driest = driestYears(mainlandAnnual, topCount)
const ranks = dryRank(mainlandAnnual)
const recentDriest = driest.filter((row) => row.year >= drawFrom)

const sinceDraw = [
  trend('2000-2025'),
  trend('2000-2024'),
  trend('2000-2022'),
  trend('2000-2020'),
  trend('2001-2025'),
  trend('2005-2025'),
  trend('2000-2012'),
  trend('2013-2025'),
]
const longWindows = [trend('1967-2016'), trend('1961-2025'), trend('1931-2025')]

const capitalsPeriod = '2000-2019'
const recentCapitalsPeriod = '2020-2025'
const lisbonLongStats = summary.lisbonLong

// Secção 3 e V4 (rascunho v11–v12): um ano normal, 1991–2020, nas cidades portuguesas (normais do IPMA) e nas
// capitais europeias (médias do ECA&D com a regra de anos completos).
/** «ponta-delgada» a partir de «Ponta Delgada»: a chave de cada cidade. */
export const cityKey = (name: string) =>
  name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replaceAll(' ', '-')
/** Uma cidade num ano normal, com a chuva por dia de chuva calculada dos totais (total ÷ dias com pelo menos 1 mm). */
export type NormalCity = {
  key: string
  name: string
  station: string
  region: string
  hybrid: boolean
  mm: number
  rainDays: number
  perRainDay: number
}
const portugueseCities: NormalCity[] = districtCapitalNormals.flatMap((row) =>
  row.mm === null || row.rainDays === null || row.station === null
    ? []
    : [
        {
          key: cityKey(row.city),
          name: row.city,
          station: row.station,
          region: row.region,
          hybrid: row.hybrid === true,
          mm: row.mm,
          rainDays: row.rainDays,
          perRainDay: row.mm / row.rainDays,
        },
      ],
)
const europeanCapitals: NormalCity[] = capitals1991to2020
  .filter((row) => row.use)
  .map((row) => ({
    key: row.city,
    name: row.name,
    station: row.station,
    region: 'Europa',
    hybrid: false,
    mm: row.mm,
    rainDays: row.rainDays,
    perRainDay: row.mm / row.rainDays,
  }))
const normalCity = (rows: readonly NormalCity[], key: string) =>
  requireValue(
    rows.find((row) => row.key === key),
    `${key} em 1991–2020`,
  )
const ptLisbon = normalCity(portugueseCities, 'lisboa')
const euLondon = normalCity(europeanCapitals, 'londres')
/** A posição de uma cidade numa lista, da que tem mais para a que tem menos (1 = a primeira). */
const rankOf = (rows: readonly NormalCity[], key: string, value: (row: NormalCity) => number) =>
  [...rows].sort((a, b) => value(b) - value(a)).findIndex((row) => row.key === key) + 1
const azores = portugueseCities.filter((row) => row.region === 'Açores')
const minPtPerRainDay = Math.min(...portugueseCities.map((row) => row.perRainDay))
const dailyCityYears = cityAnnual.filter((row) => row.city !== 'lisboa' && row.rainDays !== null)
const [wetDecadeKey, wetDecadeMean] = wettestDecade(m.decadeMeans)

/** Todos os números que a página cita, calculados a partir dos dados gerados. */
export const figures = {
  firstYear,
  lastYear,
  years: mainlandAnnual.length,
  drawFrom,
  recent,
  recentCount: recent.length,
  provisional: { from: provisionalFrom, to: lastYear },
  normal: { ...normalPeriod, mean: m.normal1991to2020 },
  /** Anos de 2000–2025 que também estão na normal. */
  normalOverlap: overlapYears([drawFrom, lastYear], [normalPeriod.from, normalPeriod.to]),
  mean: m.mean2000to2025,
  min: m.min2000to2025,
  max: m.max2000to2025,
  maxOverMin: m.max2000to2025.mm / m.min2000to2025.mm,
  medianChange: m.medianYearToYearChange,
  trend: trend('2000-2025'),
  from2001: trend('2001-2025'),
  from2005: trend('2005-2025'),
  to2024: trend('2000-2024'),
  since1961: trend('1961-2025'),
  fiftyYears: trend('1967-2016'),
  windows: { sinceDraw, long: longWindows },
  sinceDraw8: sinceDraw.length,
  sinceDrawDown: sinceDraw.filter((item) => item.slopePerDecade < 0).length,
  sinceDrawUp: sinceDraw.filter((item) => item.slopePerDecade > 0).length,
  /** Quantas vezes a mudança típica de um ano para o outro cabe na descida da reta nos 26 anos. */
  changeOverFitted: m.medianYearToYearChange / Math.abs(trend('2000-2025').fittedChange),
  driest,
  recentDriest,
  driestInRecent: m.driest10In2000to2025,
  wettestInRecent: m.wettest10In2000to2025,
  expectedByChance: m.expectedIn10ByChance,
  old: { ...oldPeriod, mean: means['1931-1990'] },
  belowOld: shareBelow(m.mean2000to2025, means['1931-1990']),
  diffOld: means['1931-1990'] - m.mean2000to2025,
  before: { from: 1974, to: 1999, mean: means['1974-1999'] },
  belowBefore: shareBelow(m.mean2000to2025, means['1974-1999']),
  /** As médias de 30 anos e a de 2000–2025, para V2. */
  periods: [
    { from: 1931, to: 1960, mean: means['1931-1960'] },
    { from: 1961, to: 1990, mean: means['1961-1990'] },
    { from: 1991, to: 2020, mean: means['1991-2020'] },
    { from: drawFrom, to: lastYear, mean: m.mean2000to2025 },
  ],
  /** Médias sem anos em comum com 2000–2025. */
  noOverlap: [
    { from: 1991, to: 1999, mean: means['1991-1999'] },
    { from: drawFrom, to: normalPeriod.to, mean: means['2000-2020'] },
    { from: provisionalFrom, to: lastYear, mean: means['2021-2025'] },
  ],
  decades: m.decadeMeans,
  /** As médias por década, com as incompletas (1931–1939 e 2020–2025), para V2 e a secção 2. */
  decadeRows: mainlandDecades,
  /** 2000–2025 em % de um ano normal (V1, N77). */
  recentPct: mainlandPctNormal,
  /** As médias por década em % de um ano normal (V2 «Décadas», N83). */
  decadesPct: mainlandDecadesPctNormal,
  /** Os dez anos mais secos em % de um ano normal (V2 «Anos», N85). */
  driestPct: m.driest10PctNormal,
  /** As retas em % de um ano normal: 2000–2025 (N78) e 1931–2025 (N84). */
  trendPct: { recent: m.trendsPctNormal['2000-2025'], long: m.trendsPctNormal['1931-2025'] },
  /** A série homogeneizada, sem anos provisórios: 2000–2020. */
  homogeneous: trend('2000-2020'),
  lastProvisionalWet: lastRow.provisional && m.wettest5.some((row) => row.year === lastRow.year),
  /** A tendência que a citação de 2017 implica, em mm por década. */
  quotePerDecade: press.quoteMm / (press.quoteYears / 10),
  wettestDecade: { key: wetDecadeKey, mean: wetDecadeMean },
  decadesAfterPeak: decadesAfter(m.decadeMeans, wetDecadeKey),
  first30: { from: 1931, to: 1960, mean: means['1931-1960'] },
  lastValue: lastRow.mm,
  /** Lisboa e as capitais em 2000–2019 e 2020–2025 (tabela 6 do separador Dados e legenda de V5). */
  capitals: {
    period: capitalsPeriod,
    recentPeriod: recentCapitalsPeriod,
  },
  /** Um ano normal (1991–2020): cidades portuguesas e capitais europeias (secção 3, V4, tabela 5). */
  normals: {
    from: normalPeriod.from,
    to: normalPeriod.to,
    portugal: portugueseCities,
    europe: europeanCapitals,
    /** As capitais de distrito sem normal publicada (Leiria e Viana do Castelo). */
    missing: districtCapitalNormals.filter((row) => row.mm === null).map((row) => row.city),
    hybridCount: portugueseCities.filter((row) => row.hybrid).length,
    /** Capitais com anos em falta (Madrid, com 29 anos). */
    shortCapitals: capitals1991to2020.filter((row) => row.use && row.missingYears.length > 0),
    /** Capitais fora por anos incompletos (Dublin). */
    excludedCapitals: capitals1991to2020.filter((row) => !row.use).map((row) => row.name),
    lisbon: ptLisbon,
    london: euLondon,
    paris: normalCity(europeanCapitals, 'paris'),
    berlin: normalCity(europeanCapitals, 'berlim'),
    /** Lisboa/Instituto Geofísico no ECA&D, 1991–2019 (ressalva 16). */
    lisbonEcad: {
      ...summary.lisbonEcad1991to2019,
      from: normalPeriod.from,
      to: normalPeriod.from + summary.lisbonEcad1991to2019.years - 1,
    },
    /** A percentagem dos dias do ano com chuva em Londres («cerca de 1 em cada 3»). */
    londonPctDays: (euLondon.rainDays / 365.25) * 100,
    lisbonMmRank: rankOf(portugueseCities, 'lisboa', (row) => row.mm),
    lisbonDaysRank: rankOf(portugueseCities, 'lisboa', (row) => row.rainDays),
    /** As capitais europeias com mais chuva do que Lisboa. */
    aboveLisbon: europeanCapitals.filter((row) => row.mm > ptLisbon.mm),
    moreMmThanLondon: portugueseCities.filter((row) => row.mm > euLondon.mm).length,
    moreDaysThanLondon: portugueseCities.filter((row) => row.rainDays > euLondon.rainDays),
    azores,
    /** As capitais europeias com tanta chuva por dia de chuva como alguma cidade portuguesa (Roma). */
    perRainDayExceptions: europeanCapitals.filter((row) => row.perRainDay >= minPtPerRainDay),
  },
  cities: {
    order: citiesByRainDays(cityNormals),
    faroJuly: cityMonth(cityNormals, 'faro', 7),
    portoJuly: cityMonth(cityNormals, 'porto', 7),
    portoYear: cityMonth(cityNormals, 'porto', 0),
    faroYear: cityMonth(cityNormals, 'faro', 0),
    lisbonYear: cityMonth(cityNormals, 'lisboa', 0),
    count: citiesByRainDays(cityNormals).length,
    dailyEnd: Math.max(...dailyCityYears.map((row) => row.year)),
    /** O último ano da série mensal do Porto/Serra do Pilar. */
    portoMonthlyEnd: Math.max(
      ...cityAnnual
        .filter((row) => row.city === 'porto' && row.mmStation === 'Porto/Serra do Pilar')
        .map((row) => row.year),
    ),
  },
  lisbonDays: {
    mean2000to2019: lisbonLongStats['mean2000-2019'].rainDays,
    mean1990to2019: lisbonLongStats['mean1990-2019'].rainDays,
  },
  /** O total de 2020 no boletim anual, igual ao da série (Método). */
  bulletin2020: requireValue(
    mainlandAnnual.find((row) => row.year === normalPeriod.to),
    '2020',
  ).mm,
  thresholdMm: rainDayThresholdMm,
  lisbonLong: {
    first: requireValue(lisbonLong[0], 'Lisboa, primeiro ano').year,
    last: requireValue(lisbonLong.at(-1), 'Lisboa, último ano').year,
  },
} as const

const f = figures

/**
 * O que o texto e V2 dizem das médias por década (rascunho v6): os anos 1960 são os mais chuvosos; os anos 1970 ficam
 * dentro do intervalo das décadas anteriores; a partir dos anos 1980, nenhuma volta ao nível mais baixo das anteriores;
 * desde os anos 2000, as décadas ficam a menos de 50 mm umas das outras; a última está incompleta e é provisória.
 */
export const decadeFacts = (() => {
  const rows = mainlandDecades
  // A primeira década a partir da qual todas ficam abaixo da mais seca das anteriores.
  const firstBelow = requireValue(
    rows.find((row, index) => {
      const earlier = rows.slice(0, index)
      return (
        earlier.length > 0 &&
        rows.slice(index).every((later) => later.mm < Math.min(...earlier.map((item) => item.mm)))
      )
    }),
    'primeira década abaixo das anteriores',
  ).decade
  const before1980 = rows.filter((row) => row.decade < firstBelow)
  const from1980 = rows.filter((row) => row.decade >= firstBelow)
  const from2000 = rows.filter((row) => row.decade >= drawFrom)
  const earlier1970 = rows.filter((row) => row.decade < 1970 && row.decade !== 1960)
  const r1970 = rows.find((row) => row.decade === 1970)!
  const last = rows.at(-1)!
  const wettest = rows.reduce((best, row) => (row.mm > best.mm ? row : best))
  const floorBefore = Math.min(...before1980.map((row) => row.mm))
  const ok =
    firstBelow === 1980 &&
    wettest.decade === 1960 &&
    r1970.mm >= Math.min(...earlier1970.map((row) => row.mm)) &&
    r1970.mm <= Math.max(...earlier1970.map((row) => row.mm)) &&
    from1980.every((row) => row.mm < floorBefore) &&
    Math.max(...from2000.map((row) => row.mm)) - Math.min(...from2000.map((row) => row.mm)) < 50 &&
    last.partial &&
    last.provisional
  return {
    ok,
    before1980: { min: floorBefore, max: Math.max(...before1980.map((row) => row.mm)) },
    from1980: {
      min: Math.min(...from1980.map((row) => row.mm)),
      max: Math.max(...from1980.map((row) => row.mm)),
    },
    firstBelow,
    wettest: wettest.decade,
    last,
  }
})()
const roundTo = (value: number, step: number) => Math.round(value / step) * step

// O texto do artigo afirma estas coisas por extenso: se os dados mudarem, o build falha em vez de publicar um erro.
const claims: ReadonlyArray<[boolean, string]> = [
  [f.recentCount === 26 && f.normalOverlap === 21, '26 anos desde 2000, 21 deles na normal'],
  [Math.abs(f.mean - f.normal.mean) < 10, 'a média desde 2000 é quase a de um ano normal'],
  [
    f.maxOverMin > 2 && f.lastValue / f.min.mm > 2,
    'o mais chuvoso (e 2025) têm mais do dobro do mais seco',
  ],
  [ranks.get(f.min.year) === 1, 'o ano mais seco desde 2000 é o mais seco desde 1931'],
  [
    recentDryExamples.every((year) => f.driest.some((row) => row.year === year)),
    '2005 e 2017 estão entre os dez mais secos desde 1931',
  ],
  [
    f.recentDriest.length === f.driestInRecent && f.driestInRecent > topCount / 2,
    'a maioria dos dez mais secos é deste século',
  ],
  [
    JSON.stringify(f.driest.map((row) => row.year)) === JSON.stringify(m.driest10Since1931),
    'os dez mais secos calculados batem com o gerador',
  ],
  [f.wettestInRecent === 0, 'nenhum dos dez mais chuvosos é deste século'],
  [
    f.trend.slopePerDecade < 0 && f.trend.ci95Low < 0 && f.trend.ci95High > 0,
    'desde 2000 a reta desce sem se distinguir de zero',
  ],
  [f.from2001.slopePerDecade > 0 && f.from2005.slopePerDecade > 0, 'desde 2001 e 2005 a reta sobe'],
  [f.to2024.slopePerDecade < 0, 'até 2024 a reta desce'],
  [
    sinceDraw.every((item) => item.ci95Low < 0 && item.ci95High > 0),
    'nenhuma janela desde 2000 se distingue de zero',
  ],
  [
    longWindows.filter((item) => item.from !== 1967).every((item) => item.ci95High < 0) &&
      trend('1967-2016').ci95Low < 0 &&
      trend('1967-2016').ci95High > 0,
    'as janelas desde 1961 e 1931 ficam abaixo de zero; a de 1967–2016 atravessa o zero',
  ],
  [
    Math.round(f.changeOverFitted) === 4,
    'a descida da reta em 26 anos é um quarto da mudança típica de um ano',
  ],
  [
    f.sinceDraw8 === 8 && f.sinceDrawDown === 6 && f.sinceDrawUp === 2,
    'oito janelas desde 2000: seis descem, duas sobem',
  ],
  [
    f.homogeneous.slopePerDecade < f.trend.slopePerDecade &&
      f.homogeneous.to === f.provisional.from - 1,
    'só com a série homogeneizada (até 2020) a reta desce mais',
  ],
  [f.lastProvisionalWet, '2025 é provisório e um dos anos mais chuvosos'],
  [
    f.fiftyYears.ci95Low < -f.quotePerDecade && f.fiftyYears.ci95High > 0,
    'a margem de 1967–2016 inclui zero e os 40 mm por década da citação',
  ],
  [
    decadeName(f.wettestDecade.key) === `anos ${Math.floor(f.since1961.from / 10) * 10}`,
    '1961 cai na década mais chuvosa',
  ],
  [decadeFacts.ok, 'as médias por década dizem o que o texto diz'],
  [
    Math.round(m.medianYearToYearChangePctNormal) === 22 &&
      Math.round(
        m.medianYearToYearChangePctNormal / Math.abs(m.trendsPctNormal['2000-2025'].fittedChange),
      ) === 4,
    'a mudança típica é 22% de um ano normal, quatro vezes a descida da reta (6%)',
  ],
  [
    Math.abs(
      Math.abs(m.trendsPctNormal['1931-2025'].slopePerDecade) -
        Math.abs(m.trendsPctNormal['2000-2025'].slopePerDecade),
    ) < 0.5,
    'a reta de 1931–2025 desce quase ao mesmo ritmo da reta desde 2000',
  ],
  [
    Math.round(f.trendPct.recent.meanPctNormal) === 99,
    'desde 2000 choveu, em média, 99% de um ano normal',
  ],
  [
    Math.round(Math.abs(f.trendPct.recent.fittedChange)) === 6 &&
      Math.round(Math.abs(f.trendPct.recent.slopePerDecade)) === 2,
    'a reta de V1 desce cerca de 6% entre 2000 e 2025, 2% por década',
  ],
  [
    f.trendPct.recent.ci95Low < 0 && f.trendPct.recent.ci95High > 0,
    'a margem da reta de V1 vai de uma descida a uma subida',
  ],
  [
    Math.round(Math.abs(f.trendPct.long.slopePerDecade)) === 2 && f.trendPct.long.ci95High < 0,
    'a reta de 1931 a 2025 desce cerca de 2% por década, com a margem toda do lado da descida',
  ],
  [
    (f.recentPct.at(-1)?.pctNormal ?? 0) >
      2 * (f.recentPct.find((row) => row.year === f.min.year)?.pctNormal ?? 0),
    'em 2025 choveu mais do dobro de 2005',
  ],
  [wetDecadeKey === '1960s', 'a década mais chuvosa é a de 1960'],
  [
    f.decadesAfterPeak
      .slice(0, 4)
      .every(([, value], index, list) =>
        index === 0 ? value < wetDecadeMean : value < list[index - 1]![1],
      ),
    'depois dos anos 1960, cada década teve menos chuva até aos anos 2000',
  ],
  [
    Math.abs(f.decades['1970s'] - f.first30.mean) < 10 && f.decades['1980s'] < f.first30.mean - 50,
    'os anos 1970 ao nível de 1931–1960 e os anos 1980 abaixo',
  ],
  [f.decades['2010s'] > f.decades['2000s'], 'nos anos 2010 deixou de descer'],
  [
    f.normals.portugal.length === 20 && f.normals.missing.length === 2,
    '20 cidades portuguesas com normal; Leiria e Viana do Castelo sem normal',
  ],
  [f.normals.hybridCount === 19, '19 das 20 normais são séries híbridas'],
  [
    f.normals.aboveLisbon.length === 1 && f.normals.aboveLisbon[0]!.key === 'amesterdao',
    'num ano normal, das capitais europeias só Amesterdão recebe mais chuva do que Lisboa',
  ],
  [
    f.normals.paris.mm < ptLisbon.mm &&
      f.normals.berlin.mm < ptLisbon.mm &&
      euLondon.mm < ptLisbon.mm,
    'num ano normal, Paris, Londres e Berlim recebem menos chuva do que Lisboa',
  ],
  [
    [euLondon, f.normals.paris, f.normals.berlin].every(
      (row) => row.rainDays > ptLisbon.rainDays * 1.3,
    ),
    'Lisboa tem muito menos dias de chuva do que Londres, Paris e Berlim',
  ],
  [
    Math.round(100 / cityMonth(cityNormals, 'lisboa', 0).pctRainDays) === 5 &&
      Math.round(100 / f.normals.londonPctDays) === 3,
    'Lisboa chove em 1 de cada 5 dias; Londres em cerca de 1 de cada 3',
  ],
  [
    f.normals.lisbonMmRank === 12 && f.normals.lisbonDaysRank === 13,
    'Lisboa é 12.ª de 20 em chuva e 13.ª em dias',
  ],
  [f.normals.moreMmThanLondon === 15, 'quinze das 20 cidades recebem mais chuva do que Londres'],
  [
    f.normals.azores.length === 3 &&
      f.normals.moreDaysThanLondon.length === 4 &&
      f.normals.moreDaysThanLondon.every((row) => row.key === 'braga' || row.region === 'Açores'),
    'só Braga e as três cidades dos Açores têm mais dias de chuva do que Londres',
  ],
  [
    (() => {
      // v12: todas as cidades portuguesas recebem mais chuva por dia de chuva do que as capitais europeias, exceto
      // Roma, que fica a meio das portuguesas. (A frase da v11, sem exceção, deixou de ser verdade quando Roma entrou.)
      const exceptions = f.normals.perRainDayExceptions
      const rome = exceptions[0]
      if (exceptions.length !== 1 || rome?.key !== 'roma') {
        return false
      }
      const below = f.normals.portugal.filter((row) => row.perRainDay < rome.perRainDay).length
      const share = below / f.normals.portugal.length
      return share >= 0.3 && share <= 0.7
    })(),
    'as cidades portuguesas recebem mais chuva por dia de chuva do que as capitais europeias, exceto Roma, a meio',
  ],
  [f.cities.faroJuly.rainDays < 1, 'num julho normal chove em Faro em menos de um dia'],
  [f.cities.dailyEnd === 2010, 'as séries diárias das cidades acabam em 2010'],
  [roundTo(Math.abs(f.since1961.fittedChange), 10) === 220, 'cerca de 220 mm desde 1961'],
  [
    f.fiftyYears.ci95Low < 0 && f.fiftyYears.ci95High > 0,
    'nos 50 anos até 2016, a reta não se distingue de zero',
  ],
  [
    Math.abs(meanOf(f.recent.map((row) => row.mm)) - f.mean) < 0.1,
    'a média publicada bate com a média dos anos',
  ],
]
for (const [holds, claim] of claims) {
  if (!holds) {
    throw new Error(`O texto já não bate com os dados: ${claim}`)
  }
}

export const chuvaPost = {
  category: 'Sociedade',
  title: 'Chove menos do que antigamente. Desde quando?',
  summary: `Quanto choveu em Portugal continental em cada ano desde ${drawFrom}, comparado com as décadas anteriores, com outras capitais europeias e entre cidades.`,
  date: '11 de dezembro de 2026',
  dataPeriod: `${periodText(firstYear, lastYear)} (${periodText(provisionalFrom, lastYear)} provisório)`,
  byline: { workflow: '4.0', editor: 'João Saro' },
  image: {
    alt: 'Ilustração de um pluviómetro numa estação meteorológica, entre a chuva e o sol.',
    src: '/images/publicacoes/chuva-portugal/pluviometro.svg',
    caption: 'Ilustração: o pluviómetro mede quanta chuva cai, em milímetros.',
  },
  slug: '/publicacoes/chuva-portugal',
  tabs: ['dados', 'metodo'] as const,
} satisfies Post

export const chuvaSources = [
  {
    label: `IPMA, Séries longas, série «Portugal Continental» (precipitação mensal ${periodText(firstYear, normalPeriod.to)})`,
    url: 'https://www.ipma.pt/pt/oclima/series.longas/',
  },
  {
    label: `IPMA, Boletins climatológicos mensais e anuais de Portugal continental (${periodText(normalPeriod.to, lastYear)})`,
    url: 'https://www.ipma.pt/pt/publicacoes/boletins.jsp?cmbDep=cli&cmbTema=pcl&idDep=cli&idTema=pcl',
  },
  {
    label: `IPMA, Séries longas, séries mensais das estações`,
    url: 'https://www.ipma.pt/pt/oclima/series.longas/list.jsp',
  },
  {
    label: `IPMA, Normais climatológicas ${periodText(normalPeriod.from, normalPeriod.to)}`,
    url: 'https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/',
  },
  {
    label: `IPMA, ficha das normais de Lisboa/Instituto Geofísico (nota «Série híbrida»)`,
    url: 'https://www.ipma.pt/bin/file.data/climate-normal/cn_91-20_LISBOA_GEOFISICO.pdf',
  },
  {
    label: `IPMA, DataClima, página de método (dias de chuva modelados)`,
    url: 'https://dataclima.ipma.pt/en/about-project/',
  },
  {
    label: `ECA&D, European Climate Assessment & Dataset (KNMI), séries diárias de precipitação. Klein Tank, A.M.G. and Coauthors, 2002, Int. J. of Climatol., 22, 1441-1453`,
    url: 'https://www.ecad.eu/dailydata/predefinedseries.php',
  },
  {
    label: `DN, 9 de agosto de ${press.drought} (sobre a seca e os alertas do IPMA)`,
    url: 'https://www.dn.pt/sociedade/seca-14-dos-ultimos-20-anos-foram-de-pouca-chuva-15079858.html',
  },
  {
    label: `DN, 21 de novembro de ${press.quote} (declarações de Filipe Duarte Santos)`,
    url: 'https://www.dn.pt/sociedade/interior/nos-proximos-meses-tera-de-chover-quase-tanto-como-a-media-anual-8931583.html',
  },
] as const

const csv = (name: string) => `/data/chuva-portugal/${name}`

export const chuvaDownloads = [
  {
    label: `O continente ano a ano, ${periodText(firstYear, lastYear)}, com a posição de cada ano e o estado`,
    href: csv('chuva-continente-anual.csv'),
  },
  {
    label: `O continente ano a ano, ${periodText(drawFrom, lastYear)}, em % da normal ${periodText(normalPeriod.from, normalPeriod.to)}`,
    href: csv('chuva-continente-percentagem-normal.csv'),
  },
  {
    label: `Médias por década, ${periodText(firstYear, lastYear)} (${periodText(mainlandDecades[0]!.from, mainlandDecades[0]!.to)} e ${periodText(mainlandDecades.at(-1)!.from, mainlandDecades.at(-1)!.to)} incompletas)`,
    href: csv('chuva-continente-decadas.csv'),
  },
  {
    label: `As mesmas médias, em % da normal ${periodText(normalPeriod.from, normalPeriod.to)}`,
    href: csv('chuva-continente-decadas-percentagem-normal.csv'),
  },
  {
    label: `O continente ano a ano, ${periodText(firstYear, lastYear)}, em % da normal`,
    href: csv('chuva-continente-percentagem-normal-1931-2025.csv'),
  },
  {
    label: `O continente mês a mês, ${periodText(firstYear, lastYear)}, com a normal de cada mês`,
    href: csv('chuva-continente-mensal.csv'),
  },
  {
    label: `Normal ${periodText(normalPeriod.from, normalPeriod.to)} e média, mínimo e máximo de ${periodText(drawFrom, lastYear)}, por mês`,
    href: csv('chuva-continente-calendario.csv'),
  },
  { label: 'Tendências e médias para vários períodos', href: csv('tendencias-continente.csv') },
  {
    label: `Normais mensais de ${formatCountWord(figures.cities.count, { feminine: true })} cidades (séries híbridas): mm, dias de chuva, % dos dias`,
    href: csv('normais-1991-2020-cidades.csv'),
  },
  {
    label: `${formatCountWord(figures.cities.count, { capitalize: true, feminine: true })} cidades ano a ano (quantidade e, até ${figures.cities.dailyEnd}, dias de chuva; Lisboa até ${figures.lisbonLong.last})`,
    href: csv('chuva-cidades-anual.csv'),
  },
  {
    label: `Lisboa/Instituto Geofísico, quantidade e dias de chuva, ${periodText(figures.lisbonLong.first, figures.lisbonLong.last)} (comparável desde ${method.lisbonGaugeMoved})`,
    href: csv('lisboa-geofisico-anual-1864-2019.csv'),
  },
  {
    label: `Lisboa e as capitais, ${capitalsPeriod.replace('-', '–')} e ${recentCapitalsPeriod.replace('-', '–')}`,
    href: csv('capitais-europeias.csv'),
  },
  {
    label: `${figures.normals.portugal.length} cidades portuguesas, normais ${periodText(normalPeriod.from, normalPeriod.to)} do IPMA`,
    href: csv('capitais-distrito-normais-1991-2020.csv'),
  },
  {
    label: `As capitais europeias, médias de ${periodText(normalPeriod.from, normalPeriod.to)}`,
    href: csv('capitais-europeias-1991-2020.csv'),
  },
  {
    label: `Lisboa, valores mensais dos boletins do IPMA, ${periodText(normalPeriod.to, lastYear)}`,
    href: csv('lisboa-boletins-2020-2025.csv'),
  },
  { label: 'Porque não usámos a reanálise ERA5', href: csv('validacao-era5.csv') },
] as const
