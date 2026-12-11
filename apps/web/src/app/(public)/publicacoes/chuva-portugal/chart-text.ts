// Os textos e as opções dos gráficos, calculados a partir dos dados.

import {
  visibleCities,
  type CapitalsRainOptions,
  type CityLabel,
  type CityLayer,
  type CityRainPoint,
} from '@/lib/charts/create-capitals-rain-chart'
import {
  pct,
  type PctDecadeBarsOptions,
  type PctYearBarsOptions,
} from '@/lib/charts/create-annual-rain-chart'
import type { TrendGroup } from '@/lib/charts/create-trend-windows-chart'
import {
  cityMonth,
  crossesZero,
  days,
  mm,
  monthName,
  medianYearToYearChange,
  periodMean,
  periodText,
  signedWhole,
} from '@/lib/chuva/chuva'
import { formatCountWord, formatInteger, formatList, formatPct } from '@/lib/format'
import { trendWithBand } from '@/lib/chuva/trend'

import { cityKey, decadeFacts, drawFrom, figures, topCount, type NormalCity } from './article-data'
import { cityNormals, mainlandAnnual } from './chuva-portugal-data'

const f = figures
const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
const normalText = periodText(f.normal.from, f.normal.to)
const provisionalText = periodText(f.provisional.from, f.provisional.to)
const ipma = 'Fonte: IPMA, série Portugal Continental e boletins climatológicos; cálculo próprio.'
/** A década em que a descida parou (a mais seca), para «até aos anos 2000». */
export const lowestDecade = Object.entries(f.decades).reduce((low, entry) =>
  entry[1] < low[1] ? entry : low,
)[0]

/** O nome do ano normal, como aparece na linha dos 100% em V1 e V2. */
export const normalLabel = `Ano normal (${normalText}) = 100%`

/** Percentagem com sinal tipográfico e `digits` casas: «−2%», «+11%», «−2,4%». */
function signedPct(value: number, digits = 0) {
  const rounded = Number(value.toFixed(digits))
  if (rounded === 0) {
    return formatPct(0, digits)
  }
  return `${rounded > 0 ? '+' : '−'}${formatPct(Math.abs(rounded), digits)}`
}

/**
 * A normal 1991–2020 com toda a precisão (a média dos totais anuais, não os 819,3 mm arredondados): cada percentagem
 * mostrada é calculada a partir dos mm e arredondada uma só vez, ao formatar (revisão 4, R5).
 */
const normalExact = periodMean(mainlandAnnual, f.normal.from, f.normal.to)
/** mm → % de um ano normal, sem arredondar. */
export const exactPct = (mmValue: number) => (mmValue / normalExact) * 100

/** A série em % de um ano normal, a partir dos mm, para as retas. */
const pctSeries = (rows: readonly { year: number; mm: number }[]) =>
  rows.map((row) => ({ year: row.year, value: exactPct(row.mm) }))

/** A reta e a faixa de uma série em %, conferidas com o gerador (`trendsPctNormal`). */
function checkedTrend(
  rows: readonly { year: number; mm: number }[],
  reference: { slopePerDecade: number; ci95Low: number; ci95High: number },
  label: string,
) {
  const fit = trendWithBand(pctSeries(rows))
  if (
    Math.abs(fit.slopePerDecade - reference.slopePerDecade) > 0.01 ||
    Math.abs(fit.slopeLow - reference.ci95Low) > 0.01 ||
    Math.abs(fit.slopeHigh - reference.ci95High) > 0.01
  ) {
    throw new Error(`${label}: a reta desenhada não bate com a do dossier`)
  }
  return fit
}

// V1: 2000–2025 em % de um ano normal (rascunho v8), com a reta de tendência e a faixa de 95% (N77, N78).
const recentFit = checkedTrend(f.recent, f.trendPct.recent, 'V1')
const longFit = checkedTrend(mainlandAnnual, f.trendPct.long, 'V2')
const recentKey = `tendência: ${signedPct(recentFit.slopePerDecade)} por década (entre ${signedPct(recentFit.slopeLow)} e ${signedPct(recentFit.slopeHigh)})`
const recentRows = f.recent.map((row) => ({
  year: row.year,
  pct: exactPct(row.mm),
  mm: row.mm,
  provisional: row.provisional,
}))
const minPct = recentRows.find((row) => row.year === f.min.year)!
const maxPct = recentRows.find((row) => row.year === f.max.year)!

/** As percentagens que o texto cita, com toda a precisão (arredondadas só ao formatar). */
export const pctFigures = {
  /** A média de 2000–2025 em % de um ano normal. */
  meanRecent: exactPct(periodMean(mainlandAnnual, drawFrom, f.lastYear)),
  /** A mudança típica (mediana) de um ano para o seguinte, em % de um ano normal (N87). */
  medianChange: exactPct(medianYearToYearChange(f.recent)),
  /** As médias sem anos em comum com 2000–2025, em % de um ano normal (N86). */
  noOverlap: f.noOverlap.map((period) => ({
    from: period.from,
    to: period.to,
    pct: exactPct(periodMean(mainlandAnnual, period.from, period.to)),
  })),
  /** O último ano (2025) em % de um ano normal. */
  last: exactPct(f.lastValue),
  recent: {
    slope: recentFit.slopePerDecade,
    low: recentFit.slopeLow,
    high: recentFit.slopeHigh,
    /** O que a reta desce entre o primeiro e o último ano. */
    fitted: (recentFit.slopePerDecade / 10) * (f.lastYear - drawFrom),
  },
  long: { slope: longFit.slopePerDecade, low: longFit.slopeLow, high: longFit.slopeHigh },
}

export const rainYearBars: Omit<PctYearBarsOptions, 'idPrefix'> = {
  rows: recentRows,
  yMax: 150,
  normalLabel,
  normalDirect: true,
  trend: { points: recentFit.points, label: recentKey, short: recentKey },
  valueYears: [f.min.year, f.max.year],
  marked: [],
  withRank: false,
  provisionalLabel: 'provisório',
}

if (!crossesZero({ ci95Low: recentFit.slopeLow, ci95High: recentFit.slopeHigh })) {
  throw new Error('V1: a faixa de incerteza da reta já não inclui subidas e descidas')
}
const annualList = recentRows
  .map((row) => `${row.year}: ${pct(row.pct)}${row.provisional ? ' (provisório)' : ''}`)
  .join('; ')

export const rainYearBarsText = {
  title: `Desde ${drawFrom}, a chuva sobe e desce sem rumo visível`,
  description: `Precipitação anual no continente, de ${drawFrom} a ${f.lastYear}, em percentagem de um ano normal (média de ${normalText} = 100%), com a reta de tendência e a sua margem de incerteza. Valores de ${f.provisional.from} a ${f.provisional.to} provisórios.`,
  ariaDescription: `Barras anuais de ${drawFrom} a ${f.lastYear} que sobem e descem à volta de 100%, a linha do ano normal, sem descida visível. O mínimo é ${f.min.year}, com ${pct(minPct.pct)}; o máximo é ${f.max.year}, com ${pct(maxPct.pct)}. A reta de tendência quase não desce, e a faixa de incerteza inclui subidas e descidas. Todos os anos: ${annualList}.`,
  caption: `100% = média de ${normalText} no continente (${mm(f.normal.mean)}), calculada pelo IPMA. ${provisionalText}: valores provisórios dos boletins. A normal ${normalText} inclui ${f.normalOverlap} destes ${f.recentCount} anos. ${ipma}`,
}

// V2: um gráfico com dois separadores, «Décadas» e «Anos», em % de um ano normal (rascunho v8; N82–N85).
if (f.driest.some((row) => row.provisional)) {
  throw new Error('O texto já não bate com os dados: nenhum ano provisório entre os dez mais secos')
}
const tenWord = formatCountWord(topCount)
const driestWord = formatCountWord(f.driestInRecent)
// As médias por década a partir dos totais anuais (não dos valores arredondados das tabelas).
const decadesPct = f.decadesPct.map((row) => {
  const mean = periodMean(mainlandAnnual, row.from, row.to)
  return { ...row, mm: mean, pctNormal: exactPct(mean) }
})
const firstDecade = decadesPct[0]!
const lastDecade = decadesPct.at(-1)!
const before1980 = decadesPct.filter((row) => row.decade < decadeFacts.firstBelow)
const from1980 = decadesPct.filter((row) => row.decade >= decadeFacts.firstBelow)
const full1930to1970 = before1980.filter((row) => !row.partial)
const driestPct = f.driestPct.map((row) => ({ ...row, pctNormal: exactPct(row.mm) }))
if (longFit.slopeHigh >= 0) {
  throw new Error('V2: a faixa da reta de 1931–2025 já não fica toda do lado da descida')
}

export const longRainDecades: Omit<PctDecadeBarsOptions, 'idPrefix'> = {
  decades: decadesPct.map((row) => ({
    decade: row.decade,
    from: row.from,
    to: row.to,
    years: row.years,
    pct: row.pctNormal,
    mm: row.mm,
    partial: row.partial,
    provisional: row.provisional,
  })),
  yMax: 140,
  notes: { partial: 'incompleta', provisional: 'provisório' },
}

const longRows = mainlandAnnual.map((row) => ({
  year: row.year,
  pct: exactPct(row.mm),
  mm: row.mm,
  provisional: row.provisional,
}))
/** O topo do eixo de «Anos»: o ano mais chuvoso (1963, 184%) não cabe em 150%, por isso vai até ao múltiplo de 50 acima. */
const longYMax = Math.ceil(Math.max(...longRows.map((row) => row.pct)) / 50) * 50
export const longRainYears: Omit<PctYearBarsOptions, 'idPrefix'> = {
  rows: longRows,
  yMax: longYMax,
  normalLabel,
  normalDirect: false,
  trend: {
    points: longFit.points,
    label: `tendência: ${signedPct(longFit.slopePerDecade, 1)} por década (entre ${signedPct(longFit.slopeLow, 1)} e ${signedPct(longFit.slopeHigh, 1)})`,
    short: `tendência: ${signedPct(longFit.slopePerDecade, 1)}/década (${signedPct(longFit.slopeLow, 1)} a ${signedPct(longFit.slopeHigh, 1)})`,
  },
  valueYears: [],
  marked: driestPct.map((row) => row.year),
  withRank: true,
  xTicks: {
    wide: [f.firstYear, 1950, 1970, 1990, 2010, f.lastYear],
    narrow: [f.firstYear, 1960, 1990, f.lastYear],
  },
  provisionalLabel: 'provisório',
}

const pctRange = (rows: readonly { pctNormal: number }[]) => ({
  min: Math.min(...rows.map((row) => row.pctNormal)),
  max: Math.max(...rows.map((row) => row.pctNormal)),
})
const driestRecentYears = f.recentDriest.map((row) => row.year)
/** Anos mais secos com a mesma percentagem arredondada (a ordem vem dos mm): «2017 e 2004 têm ambos 66%». */
const tied = driestPct.filter((row) =>
  driestPct.some((other) => other !== row && pct(other.pctNormal) === pct(row.pctNormal)),
)
const tiedNote =
  tied.length === 2
    ? `${tied[0]!.year} e ${tied[1]!.year} têm ambos ${pct(tied[0]!.pctNormal)}; a ordem vem dos mm.`
    : ''

export const longRainText = {
  title: `Desde os anos ${decadeFacts.firstBelow}, nenhuma década voltou aos níveis de antes`,
  decades: {
    description: `Média anual da chuva no continente por década, de ${f.firstYear} a ${f.lastYear}, em percentagem de um ano normal.`,
    ariaDescription: `Uma barra por década. As décadas de ${firstDecade.from} a ${decadeFacts.firstBelow - 1} ficam entre ${pct(pctRange(full1930to1970.concat(before1980.filter((row) => row.partial))).min)} e ${pct(pctRange(before1980).max)} de um ano normal, com o pico nos anos ${decadeFacts.wettest}. Desde os anos ${decadeFacts.firstBelow}, todas ficam entre ${pct(pctRange(from1980).min)} e ${pct(pctRange(from1980).max)}. ${periodText(firstDecade.from, firstDecade.to)} e ${periodText(lastDecade.from, lastDecade.to)} são décadas incompletas; ${periodText(lastDecade.from, lastDecade.to)} é provisória. Por década: ${decadesPct.map((row) => `${periodText(row.from, row.to)}, ${pct(row.pctNormal)}`).join('; ')}.`,
    caption: `100% = média de ${normalText} no continente (${mm(f.normal.mean)}), calculada pelo IPMA. ${periodText(firstDecade.from, firstDecade.to)}: ${formatInteger(firstDecade.years)} anos. ${periodText(lastDecade.from, lastDecade.to)}: ${formatInteger(lastDecade.years)} anos, com ${provisionalText} provisórios. Fonte: IPMA; cálculo próprio.`,
  },
  years: {
    subtitle: `${capitalize(driestWord)} dos ${tenWord} anos mais secos desde ${f.firstYear} são deste século`,
    description: `Chuva anual no continente de ${f.firstYear} a ${f.lastYear}, em percentagem de um ano normal, com a reta de tendência e os ${tenWord} anos mais secos assinalados.`,
    ariaDescription: `Barras anuais de ${f.firstYear} a ${f.lastYear} que sobem e descem à volta de uma reta que desce devagar; a faixa de incerteza da reta fica toda do lado da descida. Os ${tenWord} anos mais secos, entre ${pct(pctRange(driestPct).min)} e ${pct(pctRange(driestPct).max)} de um ano normal, estão assinalados com o ano: ${driestWord} são de ${Math.min(...driestRecentYears)} a ${Math.max(...driestRecentYears)}. Os ${tenWord} mais secos: ${formatList(driestPct.map((row) => `${row.year} (${pct(row.pctNormal)})`))}. Os valores de todos os anos estão no separador Dados.`,
    caption: `Reta pelos totais anuais (mínimos quadrados), com o intervalo de confiança a 95%. 100% = média de ${normalText} (${mm(f.normal.mean)}). ${provisionalText} provisórios, nenhum entre os ${tenWord} mais secos. ${tiedNote} Fonte: IPMA; cálculo próprio.`,
  },
}

// V4: um ano normal (1991–2020) nas cidades portuguesas e nas capitais europeias (rascunho v11–v12; N88–N92,
// ressalva 16). As capitais vêm todas de `capitals1991to2020` (as que têm `use`): uma capital nova entra sozinha.
const n = f.normals
const normalsText = periodText(n.from, n.to)
const sources: Record<CityLayer, string> = { portugal: 'normal do IPMA', europe: 'ECA&D' }
const toPoint =
  (layer: CityLayer) =>
  (row: NormalCity): CityRainPoint => ({
    key: row.key,
    name: row.name,
    station: row.station,
    layer,
    source: sources[layer],
    mm: row.mm,
    rainDays: row.rainDays,
    perRainDay: row.perRainDay,
  })
const cityPoints = [...n.portugal.map(toPoint('portugal')), ...n.europe.map(toPoint('europe'))]
const byMm = [...n.portugal].sort((a, b) => b.mm - a.mm)
const byDays = [...n.portugal].sort((a, b) => b.rainDays - a.rainDays)
const wettestCity = byMm[0]!
const driestCity = byMm.at(-1)!
const mostDaysCity = byDays[0]!
if (driestCity.key !== byDays.at(-1)!.key) {
  throw new Error('V4: a cidade com menos chuva já não é a que tem menos dias')
}
/**
 * Os nomes escritos, por ordem de prioridade (rascunho v13): os que não couberem sem colisões ficam só na dica.
 * `base` é a vista por omissão (Lisboa e as capitais europeias); `withOthers`, com a caixa marcada, junta as outras
 * cidades portuguesas.
 */
const named = (...keys: string[]): CityLabel[] => keys.map((key) => ({ key }))
const lisbonLabels: CityLabel[] = [
  { key: n.lisbon.key, values: true },
  { key: n.london.key, values: true },
]
const wideBase: CityLabel[] = [
  ...lisbonLabels,
  ...named('paris', 'berlim', 'amesterdao', 'madrid', 'roma'),
]
const narrowBase: CityLabel[] = [...lisbonLabels, ...named('amesterdao', 'madrid')]
const extremes = named(wettestCity.key, driestCity.key, mostDaysCity.key)
const islands = named(...['Ponta Delgada', 'Funchal', 'Porto'].map(cityKey))
const wideLabels = {
  base: wideBase,
  withOthers: [...lisbonLabels, ...extremes, ...islands, ...wideBase.slice(2)],
}
const narrowLabels = {
  base: narrowBase,
  withOthers: [...lisbonLabels, ...named('amesterdao', 'madrid'), ...extremes],
}
export const capitalsRain: CapitalsRainOptions = {
  rows: cityPoints,
  highlight: n.lisbon.key,
  labels: { wide: wideLabels, narrow: narrowLabels },
  quadrants: { topLeft: 'Muita chuva em poucos dias', bottomRight: 'Pouca chuva em muitos dias' },
  axes: { x: 'mais dias de chuva →', y: 'mais chuva ↑ (mm por ano)' },
  maxDays: 150,
  maxMm: 1500,
}
if (cityPoints.some((row) => row.rainDays > capitalsRain.maxDays || row.mm > capitalsRain.maxMm)) {
  throw new Error('V4: há cidades fora dos eixos')
}
const range = (values: readonly number[], format: (value: number) => string) =>
  `${format(Math.min(...values))} a ${format(Math.max(...values))}`
const plainMm = (value: number) => formatInteger(value)
const cityWord = (count: number) => `${formatInteger(count)} ${count === 1 ? 'cidade' : 'cidades'}`
const capitalWord = (count: number) =>
  `${formatInteger(count)} ${count === 1 ? 'capital europeia' : 'capitais europeias'}`
const layersText = `${cityWord(n.portugal.length)} portuguesas e ${capitalWord(n.europe.length)}`
/** A vista por omissão: Lisboa e as capitais europeias (as outras cidades portuguesas vêm com a caixa). */
const baseText = `${n.lisbon.name} e ${capitalWord(n.europe.length)}`
const otherCities = n.portugal.length - 1
const aboveLisbon = n.aboveLisbon.map((row) => row.name)
if (aboveLisbon.length !== 1) {
  throw new Error('V4: o texto alternativo supõe uma só capital com mais chuva do que Lisboa')
}
const europeMm = n.europe.map((row) => row.mm)
const europeDays = n.europe.map((row) => row.rainDays)
const between = (values: readonly number[], format: (value: number) => string) =>
  `${format(Math.min(...values))} e ${format(Math.max(...values))}`
const europeRanges = `${range(europeMm, plainMm)} mm e ${range(europeDays, days)} dias de chuva`
const perCity = (rows: readonly CityRainPoint[]) =>
  rows.map((row) => `${row.name}, ${at(row)}`).join('; ')
const at = (row: { mm: number; rainDays: number }) => `${mm(row.mm)} em ${days(row.rainDays)} dias`
/** As estações das capitais que a legenda nomeia (as outras estão no separador Dados). */
const captionStations = ['londres', 'paris', 'amesterdao', 'roma'].flatMap((key) => {
  const row = n.europe.find((item) => item.key === key)
  return row ? [row.station] : []
})
const shortCapitals = n.shortCapitals.map(
  (row) => `${row.name} com ${formatInteger(row.years)} anos`,
)

/** Os textos à volta do gráfico: «Como ler», a legenda, a caixa e o aviso aos leitores de ecrã. */
export const capitalsRainGuide = {
  howToRead:
    'Cada ponto é uma cidade: quanto mais à direita, mais dias de chuva; quanto mais acima, mais chuva por ano. Marca a caixa para juntar as outras cidades portuguesas.',
  layers: {
    highlight: n.lisbon.name,
    portugal: 'Cidades portuguesas (normais do IPMA)',
    europe: 'Capitais europeias (observações)',
  },
  showOthers: `Mostrar as outras cidades portuguesas (capitais de distrito e das ilhas)`,
  /** O aviso aos leitores de ecrã quando a caixa muda. */
  status: {
    base: `A mostrar ${baseText}.`,
    withOthers: `A mostrar ${layersText}.`,
  },
  /** No telemóvel, as anotações de quadrante passam para a legenda. */
  narrowCaption: `Em cima à esquerda, ${capitalsRain.quadrants.topLeft.toLowerCase()}; em baixo à direita, ${capitalsRain.quadrants.bottomRight.toLowerCase()}.`,
}
const baseRows = visibleCities(capitalsRain, false)
const allRows = visibleCities(capitalsRain, true)
export const capitalsRainText = {
  title: 'Lisboa recebe mais chuva do que Londres, em muito menos dias',
  description: `Chuva e dias de chuva num ano normal (${normalsText}) em ${baseText}; uma caixa junta mais ${formatInteger(otherCities)} cidades portuguesas.`,
  ariaDescription: {
    base: `Dispersão de ${baseText}, num ano normal. As capitais ficam entre ${between(europeMm, plainMm)} mm e entre ${between(europeDays, days)} dias de chuva. ${n.lisbon.name}, com ${at(n.lisbon)}, recebe mais chuva do que todas menos ${aboveLisbon[0]}; ${n.london.name} tem ${at(n.london)}. Por cidade: ${perCity(baseRows)}.`,
    withOthers: `Dispersão de ${layersText}, num ano normal. As capitais europeias juntam-se em baixo, com ${europeRanges}. As cidades portuguesas espalham-se mais: de ${driestCity.name}, com ${at(driestCity)}, a ${wettestCity.name}, com ${at(wettestCity)}; as ${formatCountWord(n.azores.length, { feminine: true })} dos Açores têm mais dias de chuva, de ${range(
      n.azores.map((row) => row.rainDays),
      days,
    )}. ${n.lisbon.name} fica a meio das portuguesas, com ${at(n.lisbon)}, acima de ${n.london.name}, com ${at(n.london)}. Por cidade: ${perCity(allRows)}.`,
  },
  caption: `Médias de ${n.from} a ${n.to}. Dia de chuva: pelo menos ${formatInteger(f.thresholdMm)} mm. Cidades portuguesas: normais do IPMA, ${formatInteger(n.hybridCount)} das ${formatInteger(n.portugal.length)} em séries híbridas (observações completadas com o modelo meteorológico WRF); ${formatList(n.missing)} ficam de fora por não terem normal publicada. Capitais europeias: observações diárias do ECA&D, uma estação por cidade (${captionStations.join(', ')}${shortCapitals.length ? `; ${formatList(shortCapitals)}` : ''}); ${formatList(n.excludedCapitals)} fica de fora por anos incompletos. São tipos de dados diferentes: em ${n.lisbon.name}, a série do ECA&D dá ${mm(n.lisbonEcad.mm)} e ${days(n.lisbonEcad.rainDays)} dias (${periodText(n.lisbonEcad.from, n.lisbonEcad.to)}).`,
  source: `Fonte: IPMA, Normais climatológicas ${normalsText}; ECA&D (Klein Tank et al., 2002); cálculo próprio.`,
}

// V5: o calendário da chuva.
const order = f.cities.order
const winter = [12, 1, 2]
const summer = [7, 8]
const porto = 'porto'
const south = ['beja', 'faro']
if (
  !winter.every((month) => cityMonth(cityNormals, porto, month).pctRainDays > 100 / 3) ||
  !south.every((city) =>
    summer.every((month) => cityMonth(cityNormals, city, month).pctRainDays < 2),
  )
) {
  throw new Error('V5: o texto alternativo já não bate com as normais')
}
const cityLine = (city: string) =>
  `${cityMonth(cityNormals, city, 0).name}: ${Array.from({ length: 12 }, (_, index) => {
    const row = cityMonth(cityNormals, city, index + 1)
    return `${monthName(row.month)} ${days(row.rainDays)}`
  }).join(', ')}; ano ${days(cityMonth(cityNormals, city, 0).rainDays)} dias`
const lisbonYear = f.cities.lisbonYear
const faroJuly = f.cities.faroJuly

export const rainCalendar = {
  rows: cityNormals,
  /** A anotação direta: a resposta à pergunta do texto (dias de chuva em Faro em julho). */
  note: { city: faroJuly.city, month: faroJuly.month, text: `${days(faroJuly.rainDays)} dias` },
  cityOrder: order.map((row) => row.city),
}
export const rainCalendarText = {
  title: 'Chove mais vezes no norte e no inverno',
  description: `Dias de chuva por mês, em ${formatCountWord(order.length, { feminine: true })} cidades, normais de ${f.normal.from} a ${f.normal.to}.`,
  ariaDescription: `Uma linha por cidade, com os dias de chuva de cada um dos doze meses. O Porto tem mais de um terço dos dias com chuva em dezembro, janeiro e fevereiro; Beja e Faro ficam perto de zero em julho e agosto. ${order.map((row) => cityLine(row.city)).join('. ')}.`,
  caption: `${faroJuly.name} em ${monthName(faroJuly.month)}: ${days(faroJuly.rainDays)} dias de chuva. Normais ${normalText} do IPMA, séries híbridas: observações completadas com o modelo meteorológico WRF (o IPMA não diz que parte é modelada). Dia de chuva: pelo menos ${formatInteger(f.thresholdMm)} mm. Estações: Porto/Pedras Rubras, Coimbra/Bencanta, Bragança, Lisboa/Instituto Geofísico, Beja, Faro. Os dias de chuva de Lisboa na normal (${days(lisbonYear.rainDays)} por ano) não coincidem com as médias observadas de outros períodos (${days(f.lisbonDays.mean2000to2019)} em ${f.capitals.period.replace('-', '–')}, ${days(f.lisbonDays.mean1990to2019)} em 1990–2019). Fonte: IPMA, Normais climatológicas ${f.normal.from}-${f.normal.to}.`,
}

// V3: as tendências, período a período.
const allWindows = [...f.windows.sinceDraw, ...f.windows.long]
const describeWindow = (trend: (typeof allWindows)[number]) =>
  `${periodText(trend.from, trend.to)}: ${signedWhole(trend.slopePerDecade)} mm por década, margem de erro de ${signedWhole(trend.ci95Low)} a ${signedWhole(trend.ci95High)}${crossesZero(trend) ? ', não se distingue de zero' : ''}`
const [fifty, since1961, since1931] = f.windows.long
if (
  !fifty ||
  !since1961 ||
  !since1931 ||
  !crossesZero(fifty) ||
  crossesZero(since1961) ||
  crossesZero(since1931)
) {
  throw new Error('V3: o texto alternativo já não bate com as janelas longas')
}
export const trendGroups: readonly TrendGroup[] = [
  { title: `Desde ${drawFrom}`, trends: f.windows.sinceDraw },
  { title: 'Séries longas', trends: f.windows.long },
]
export const trendWindowsText = {
  title: `Desde ${drawFrom}, nenhuma tendência se distingue de zero`,
  description: `Tendência da precipitação anual no continente, em mm por década, com o intervalo de confiança a 95%, para ${formatCountWord(allWindows.length)} períodos, todos na mesma escala. Ponto cheio: a tendência distingue-se de zero.`,
  ariaDescription: `As ${formatCountWord(f.windows.sinceDraw.length, { feminine: true })} janelas que começam em ${drawFrom} ou depois têm barras largas que atravessam o zero: ${formatCountWord(f.sinceDrawDown, { feminine: true })} descem e ${formatCountWord(f.sinceDrawUp, { feminine: true })} sobem. As janelas desde ${since1961.from} e desde ${since1931.from} descem e as barras ficam abaixo de zero; a de ${periodText(fifty.from, fifty.to)} atravessa o zero. ${allWindows.map(describeWindow).join('. ')}.`,
  caption: `Reta pelos totais anuais (mínimos quadrados), em mm por década. ${provisionalText} provisórios. Todos os períodos estão na mesma escala: quanto mais curto, mais larga a margem de erro. Fonte: IPMA; cálculo próprio.`,
}
