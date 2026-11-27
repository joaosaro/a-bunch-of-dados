// Contas do artigo sobre os despejos (lei das rendas, parte 2). Sem React: recebem as linhas dos dados gerados pelo
// script (scripts/build-lei-das-rendas-despejos.py) e devolvem os números que o texto, os gráficos e as tabelas citam.

import { formatDecimal, formatInteger, formatPct } from '../format'

export type CounterIndicatorRow = { year: number; indicator: string; value: number }
export type DurationRow = { year: number; months: number }
export type CounterDurationRow = { period: string; measure: string; months: number }
export type ReasonRow = { year: number; reason: string; share: number }
export type CourtEvictionRow = {
  year: number
  total: number
  totalMax: number
  housing: number
  habitacao_outro: number
}
export type BandRow = {
  species: string
  year: number
  /** Processos findos por escalão: ≤3, 3–6, 6–12 meses, 1–2, 2–5, 5–8, >8 anos. */
  bands: readonly number[]
  shareUpTo3Months: number
  shareUpTo6Months: number
  shareOver1Year: number
  shareOver2Years: number
  p50Band: readonly [number | null, number | null]
  meanOfficial: number | null
}

/** Limites dos escalões de duração da DGPJ, em meses. O último escalão («mais de 8 anos») é aberto. */
export const bandEdgesMonths = [3, 6, 12, 24, 60, 96] as const

/** As cinco colunas do gráfico dos escalões: os três últimos escalões da DGPJ (2–5, 5–8, mais de 8 anos) juntos. */
export const fiveBandLabels = [
  'Até 3 meses',
  '3 a 6 meses',
  '6 a 12 meses',
  '1 a 2 anos',
  'Mais de 2 anos',
] as const

/**
 * Arredonda «à mão», metades para cima, sobre o número tal como está escrito nos dados: 6,85 dá 6,9 (multiplicar por 10 em
 * vírgula flutuante podia dar 68,4999… e 6,8).
 */
export const round = (value: number, digits = 1) => {
  const sign = value < 0 ? -1 : 1
  return sign * Number(`${Math.round(Number(`${Math.abs(value)}e${digits}`))}e-${digits}`)
}

/** Arredonda para o múltiplo mais próximo: «cerca de 2 500», «perto de 8 000». */
export const roundTo = (value: number, step: number) => Math.round(value / step) * step

/** Variação em %, com uma casa decimal: 2 530 contra 4 589 → −44,9. */
export const pctChange = (value: number, base: number, digits = 1) =>
  round((value / base - 1) * 100, digits)

/** Parte de um total, em %. */
export const shareOf = (part: number, whole: number, digits = 1) =>
  round((part / whole) * 100, digits)

/** Quantos por cada 1000 (casas arrendadas, por exemplo). */
export const per1000 = (count: number, base: number, digits = 1) =>
  round((count / base) * 1000, digits)

/** Mínimo e máximo. */
export function range(values: readonly number[]): [number, number] {
  if (values.length === 0) {
    throw new Error('range: lista vazia')
  }
  return [Math.min(...values), Math.max(...values)]
}

export const mean = (values: readonly number[]) =>
  values.reduce((sum, value) => sum + value, 0) / values.length

/** Valor de um indicador do balcão num ano; `undefined` se a série não o tiver (anos em falta). */
export function counterValue(
  rows: readonly CounterIndicatorRow[],
  year: number,
  indicator: string,
): number | undefined {
  return rows.find((row) => row.year === year && row.indicator === indicator)?.value
}

/** Como `counterValue`, mas o build falha se o valor faltar, em vez de publicar um buraco. */
export function requireCounterValue(
  rows: readonly CounterIndicatorRow[],
  year: number,
  indicator: string,
): number {
  const value = counterValue(rows, year, indicator)
  if (value === undefined) {
    throw new Error(`Valor em falta: ${indicator} ${year}`)
  }
  return value
}

/** Anos com um indicador, por ordem. */
export const counterYears = (rows: readonly CounterIndicatorRow[], indicator: string) =>
  rows
    .filter((row) => row.indicator === indicator)
    .map((row) => row.year)
    .sort((a, b) => a - b)

/** Ano com o valor mais alto de um indicador (entre os anos com dados). */
export function counterPeak(
  rows: readonly CounterIndicatorRow[],
  indicator: string,
): { year: number; value: number } {
  const candidates = rows.filter((row) => row.indicator === indicator)
  if (candidates.length === 0) {
    throw new Error(`Sem dados: ${indicator}`)
  }
  const peak = candidates.reduce((best, row) => (row.value > best.value ? row : best))
  return { year: peak.year, value: peak.value }
}

/** De onde vem o valor de um ano: do relatório até `reportUntil`, da imprensa depois; sem valor, de nenhum lado. */
function sourceOf(value: number | null, year: number, reportUntil: number): CounterBar['source'] {
  if (value === null) {
    return null
  }
  return year <= reportUntil ? 'relatorio' : 'imprensa'
}

export type CounterBar = {
  year: number
  value: number | null
  alternative: number | null
  /** De onde vem o número: relatório da DGAJ (2014–2017) ou valores oficiais citados na imprensa. */
  source: 'relatorio' | 'imprensa' | null
}

/**
 * Pedidos de despejo no balcão, ano a ano, com os anos em falta como `null` (sem interpolação). `reportUntil` é o último
 * ano que vem do relatório da DGAJ; os outros vêm da imprensa.
 */
export function counterRequestSeries(
  rows: readonly CounterIndicatorRow[],
  from: number,
  to: number,
  reportUntil: number,
): CounterBar[] {
  return Array.from({ length: to - from + 1 }, (_, index) => {
    const year = from + index
    const value = counterValue(rows, year, 'pedidos') ?? null
    return {
      year,
      value,
      alternative: counterValue(rows, year, 'pedidos_alternativo') ?? null,
      source: sourceOf(value, year, reportUntil),
    }
  })
}

/** Duração num ano (média anual). */
export function durationAt(rows: readonly DurationRow[], year: number): number {
  const row = rows.find((item) => item.year === year)
  if (!row) {
    throw new Error(`Duração em falta: ${year}`)
  }
  return row.months
}

/** Mínimo e máximo das durações entre dois anos (inclusive). */
export const durationRange = (rows: readonly DurationRow[], from: number, to: number) =>
  range(rows.filter((row) => row.year >= from && row.year <= to).map((row) => row.months))

/** Um ano com as duas medidas oficiais da duração em tribunal: a série principal e a outra extração. */
export type MeasurePair = { year: number; main: number; other: number }

/**
 * Junta, ano a ano, a série principal e uma segunda medida que só existe em alguns anos (por exemplo, a PORDATA/DGPJ e a
 * extração feita para a DGAJ). Só entram os anos da segunda medida, por ordem; o build falha se a série principal não
 * tiver um desses anos.
 */
export function courtMeasurePairs(
  main: readonly DurationRow[],
  other: readonly DurationRow[],
): MeasurePair[] {
  return [...other]
    .sort((a, b) => a.year - b.year)
    .map((row) => ({ year: row.year, main: durationAt(main, row.year), other: row.months }))
}

/** Variação de cada medida entre dois anos com as duas (último menos primeiro), arredondada a duas casas. */
export function courtMeasureChange(pairs: readonly MeasurePair[], from: number, to: number) {
  const pair = (year: number) => {
    const found = pairs.find((row) => row.year === year)
    if (!found) {
      throw new Error(`Sem as duas medidas em ${year}`)
    }
    return found
  }
  const [start, end] = [pair(from), pair(to)]
  return {
    from: start,
    to: end,
    main: round(end.main - start.main, 2),
    other: round(end.other - start.other, 2),
  }
}

/** Mínimo e máximo de uma medida da duração no balcão (por exemplo, «média, sem oposição») nos anos dados. */
export function counterDurationRange(
  rows: readonly CounterDurationRow[],
  measure: string,
  years: readonly number[],
): [number, number] {
  const values = rows
    .filter((row) => row.measure === measure && years.includes(Number(row.period)))
    .map((row) => row.months)
  if (values.length !== years.length) {
    throw new Error(`Duração do balcão incompleta: ${measure}`)
  }
  return range(values)
}

/** Linha de uma espécie e ano nos escalões de duração. */
export function bandRow<T extends Pick<BandRow, 'species' | 'year'>>(
  rows: readonly T[],
  species: string,
  year: number,
): T {
  const row = rows.find((item) => item.species === species && item.year === year)
  if (!row) {
    throw new Error(`Escalões em falta: ${species} ${year}`)
  }
  return row
}

/**
 * Percentagem de processos em cada uma das cinco colunas do gráfico, sobre os processos com escalão. As células
 * escondidas pelo segredo estatístico já vêm a 1,5 do script.
 */
export function fiveBandShares(bands: readonly number[]): number[] {
  const total = bands.reduce((sum, value) => sum + value, 0)
  const columns = [
    bands[0] ?? 0,
    bands[1] ?? 0,
    bands[2] ?? 0,
    bands[3] ?? 0,
    (bands[4] ?? 0) + (bands[5] ?? 0) + (bands[6] ?? 0),
  ]
  return columns.map((value) => round((value / total) * 100, 1))
}

/** O escalão onde cai a mediana, em palavras: «até 3 meses», «entre 3 e 6 meses». */
export function bandLabel([from, to]: readonly [number | null, number | null]): string {
  const months = (value: number) =>
    value % 12 === 0 && value >= 24 ? `${value / 12} anos` : `${value} meses`
  if (to === null) {
    return `mais de ${months(from ?? 0)}`
  }
  if (!from) {
    return `até ${months(to)}`
  }
  return to >= 24 && from >= 12
    ? `entre ${from / 12} e ${to / 12} anos`
    : `entre ${from} e ${months(to)}`
}

/** Percentagem por extenso para os títulos: «dois em cada três», «um em cada quatro». */
export function shareInWords(value: number): string {
  const fractions: ReadonlyArray<[number, string]> = [
    [100 / 2, 'um em cada dois'],
    [100 / 3, 'um em cada três'],
    [200 / 3, 'dois em cada três'],
    [100 / 4, 'um em cada quatro'],
    [100 / 5, 'um em cada cinco'],
    [100 / 10, 'um em cada dez'],
    [90, 'nove em cada dez'],
  ]
  const [, words] = fractions.reduce((best, item) =>
    Math.abs(item[0] - value) < Math.abs(best[0] - value) ? item : best,
  )
  return words
}

const pct0 = (value: number) => formatPct(value, 0)

/**
 * Frase do estado do gráfico dos escalões, para o `aria-live` e a descrição: quantos acabaram em 3 meses ou menos,
 * quantos passaram de um ano e a média oficial. Logo abaixo de metade (40% a 50%), escreve «menos de metade» e o valor
 * com uma casa, para o arredondamento não dar «50%».
 */
export function describeBands(row: BandRow, lead: string): string {
  const upTo3 =
    row.shareUpTo3Months < 50 && row.shareUpTo3Months >= 40
      ? `menos de metade (${formatPct(row.shareUpTo3Months)}) acabou em 3 meses ou menos`
      : `${pct0(row.shareUpTo3Months)} acabaram em 3 meses ou menos`
  const mean =
    row.meanOfficial === null
      ? ''
      : ` A média oficial foi de ${formatDecimal(row.meanOfficial)} meses.`
  return `${lead}: ${upTo3} e ${pct0(row.shareOver1Year)} passaram de um ano.${mean}`
}

export type ReasonSplit = { nonPayment: number; nonRenewal: number; other: number }

/** Falta de pagamento, oposição do senhorio à renovação e o resto, em % dos pedidos do ano. */
export function reasonSplit(rows: readonly ReasonRow[], year: number): ReasonSplit {
  const share = (reason: string) => {
    const row = rows.find((item) => item.year === year && item.reason === reason)
    if (!row) {
      throw new Error(`Motivo em falta: ${reason} ${year}`)
    }
    return row.share
  }
  const nonPayment = share('falta_pagamento')
  const nonRenewal = share('oposicao_renovacao_senhorio')
  return { nonPayment, nonRenewal, other: round(100 - nonPayment - nonRenewal, 1) }
}

/** Ações de despejo findas num ano: o total publicado e o máximo (células escondidas a 2). */
export function courtEndedAt(rows: readonly CourtEvictionRow[], year: number): CourtEvictionRow {
  const row = rows.find((item) => item.year === year)
  if (!row) {
    throw new Error(`Ações findas em falta: ${year}`)
  }
  return row
}

/** Intervalo «2 342–2 354» quando há células escondidas; um só número quando não há. */
export const formatInterval = ([low, high]: readonly [number, number]) =>
  low === high ? formatInteger(low) : `${formatInteger(low)}–${formatInteger(high)}`
