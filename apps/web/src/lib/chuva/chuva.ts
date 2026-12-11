// Lógica do artigo «Chove menos do que antigamente. Desde quando?»: médias, posições, tendências e formatação.
// Não depende de React: serve as páginas, os gráficos e os testes.

import { formatDecimal, formatNumber } from '../format'

export type AnnualRain = {
  year: number
  mm: number
  anomaly: number
  pctNormal: number
  provisional: boolean
}

/** Uma reta pelos totais anuais (mínimos quadrados), como o gerador a calcula (`summary.mainland.trends`). */
export type RainTrend = {
  n: number
  from: number
  to: number
  slopePerDecade: number
  ci95Low: number
  ci95High: number
  fittedChange: number
  mean: number
}

export type CityNormal = {
  city: string
  name: string
  station: string
  /** 0 = o ano. */
  month: number
  mm: number
  rainDays: number
  heavyDays: number
  pctRainDays: number
}

export type CapitalRain = {
  period: string
  city: string
  name: string
  station: string
  mm: number
  rainDays: number | null
  pctRainDays: number | null
  wetDayMean: number | null
  /** Totais de cada ano (só Lisboa em 2020–2025, dos boletins). */
  yearly?: Readonly<Record<string, number>>
}

const MONTHS = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
] as const

/** «julho»; 0 dá «ano». */
export const monthName = (month: number) => (month === 0 ? 'ano' : MONTHS[month - 1]!)
/** «jul»; 0 dá «Ano». */
export const monthShort = (month: number) => (month === 0 ? 'Ano' : monthName(month).slice(0, 3))

/** Milímetros, arredondados: «1 098 mm». */
export const mm = (value: number, digits = 0) =>
  `${formatNumber(value, { minimumFractionDigits: digits, maximumFractionDigits: digits })} mm`

/** Número inteiro com sinal tipográfico: «+7», «−18». */
export function signedWhole(value: number) {
  const rounded = Math.round(value)
  if (rounded === 0) {
    return '0'
  }
  return `${rounded > 0 ? '+' : '−'}${formatNumber(Math.abs(rounded), { maximumFractionDigits: 0 })}`
}

/** «2000–2025». */
export const periodText = (from: number, to: number) => `${from}–${to}`

/** As linhas de um intervalo de anos, inclusive. */
export const yearsBetween = (rows: readonly AnnualRain[], from: number, to: number) =>
  rows.filter((row) => row.year >= from && row.year <= to)

export const meanOf = (values: readonly number[]) =>
  values.reduce((sum, value) => sum + value, 0) / values.length

/** Média anual de um período, a partir dos totais publicados. */
export const periodMean = (rows: readonly AnnualRain[], from: number, to: number) =>
  meanOf(yearsBetween(rows, from, to).map((row) => row.mm))

/** Quanto `value` fica abaixo de `reference`, em fração (0,13 = 13% menos). */
export const shareBelow = (value: number, reference: number) => 1 - value / reference

/** Percentagem inteira, sem espaço, como no resto do site: «13%». */
export const wholePct = (fraction: number) => `${Math.round(fraction * 100)}%`

/** Anos em comum entre dois períodos. */
export const overlapYears = (a: [number, number], b: [number, number]) =>
  Math.max(0, Math.min(a[1], b[1]) - Math.max(a[0], b[0]) + 1)

/** Os anos do mais seco para o mais chuvoso (empates pela ordem do ano). */
export const driestFirst = (rows: readonly AnnualRain[]) =>
  [...rows].sort((a, b) => a.mm - b.mm || a.year - b.year)

/** Os `count` anos mais secos, do mais seco para o menos seco. */
export const driestYears = (rows: readonly AnnualRain[], count: number) =>
  driestFirst(rows).slice(0, count)

/** Os `count` anos mais chuvosos, do mais chuvoso para o menos. */
export const wettestYears = (rows: readonly AnnualRain[], count: number) =>
  [...rows].sort((a, b) => b.mm - a.mm || a.year - b.year).slice(0, count)

/** Posição de cada ano entre os mais secos (1 = o mais seco). */
export function dryRank(rows: readonly AnnualRain[]) {
  return new Map(driestFirst(rows).map((row, index) => [row.year, index + 1]))
}

/** Posição de cada ano entre os mais chuvosos (1 = o mais chuvoso). */
export function wetRank(rows: readonly AnnualRain[]) {
  return new Map(wettestYears(rows, rows.length).map((row, index) => [row.year, index + 1]))
}

/** A mediana das mudanças, em valor absoluto, de um ano para o seguinte. */
export function medianYearToYearChange(rows: readonly AnnualRain[]) {
  const changes = rows
    .slice(1)
    .map((row, index) => Math.abs(row.mm - rows[index]!.mm))
    .sort((a, b) => a - b)
  const middle = Math.floor(changes.length / 2)
  return changes.length % 2 ? changes[middle]! : (changes[middle - 1]! + changes[middle]!) / 2
}

/** Declive da reta dos mínimos quadrados, em mm por década. */
export function slopePerDecade(rows: readonly AnnualRain[]) {
  const meanYear = meanOf(rows.map((row) => row.year))
  const meanMm = meanOf(rows.map((row) => row.mm))
  const covariance = rows.reduce((sum, row) => sum + (row.year - meanYear) * (row.mm - meanMm), 0)
  const variance = rows.reduce((sum, row) => sum + (row.year - meanYear) ** 2, 0)
  return (covariance / variance) * 10
}

/** A margem de erro (intervalo de confiança a 95%) inclui o zero: a reta não se distingue de zero. */
export const crossesZero = (trend: Pick<RainTrend, 'ci95Low' | 'ci95High'>) =>
  trend.ci95Low < 0 && trend.ci95High > 0

/** «anos 1960» a partir da chave do gerador («1960s»). */
export const decadeName = (key: string) => `anos ${key.replace('s', '')}`

/** A década mais chuvosa, a partir das médias por década. */
export function wettestDecade(decades: Readonly<Record<string, number>>) {
  return Object.entries(decades).reduce((best, entry) => (entry[1] > best[1] ? entry : best))
}

/** As décadas a seguir a `from`, por ordem, com a média de cada uma. */
export const decadesAfter = (decades: Readonly<Record<string, number>>, from: string) =>
  Object.entries(decades).filter(([key]) => key > from)

/** «1 em cada 5» a partir de uma percentagem de dias. */
export const oneIn = (pct: number) => `1 em cada ${Math.round(100 / pct)}`

/** As cidades pela ordem dos dias de chuva num ano normal, da que tem mais para a que tem menos. */
export function citiesByRainDays(rows: readonly CityNormal[]) {
  return rows
    .filter((row) => row.month === 0)
    .sort((a, b) => b.rainDays - a.rainDays)
    .map((row) => ({ city: row.city, name: row.name, station: row.station }))
}

/** A normal de uma cidade num mês (0 = ano). Falha se não existir. */
export function cityMonth(rows: readonly CityNormal[], city: string, month: number) {
  const row = rows.find((item) => item.city === city && item.month === month)
  if (!row) {
    throw new Error(`Falta a normal de ${city} no mês ${month}`)
  }
  return row
}

/** Os dados de uma capital num período. Falha se não existir. */
export function capitalOf(rows: readonly CapitalRain[], period: string, city: string) {
  const row = rows.find((item) => item.period === period && item.city === city)
  if (!row) {
    throw new Error(`Falta ${city} em ${period}`)
  }
  return row
}

/** Dias, com uma casa decimal só abaixo de 1 («0,2»), como no texto. */
export const days = (value: number) =>
  value < 1 ? formatDecimal(value) : formatNumber(value, { maximumFractionDigits: 0 })

/** O nome do estado de um ano: provisório (boletins) ou definitivo (série). */
export const statusName = (provisional: boolean) => (provisional ? 'provisório' : 'definitivo')
