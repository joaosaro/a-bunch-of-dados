// Contas e formatos do artigo sobre a temperatura no continente. Funções puras sobre os dados gerados por
// scripts/build-temperatura-portugal.py; não dependem de React.

import { requireValue } from '../article/data'
import { formatDate, formatDecimal } from '../format'

/** Uma linha de `periodChanges`: a diferença entre dois períodos num mês (0 = ano), em °C. */
export type PeriodChange = {
  view: string
  month: number
  label: string
  tmax: number
  tmed: number
  tmin: number
}

export type CycleRow = {
  month: number
  label: string
  tmax: number
  tmed: number
  tmin: number
  range: number
}

export type StationMonth = {
  station: string
  month: number
  tmax: number
  tmin: number
}

export type TrendWindow = { from: number; to: number; tmax: number; tmin: number }

/** As duas vistas da comparação, pela ordem do artigo: o nome é o de `periodChanges.view`. */
export function viewNames(changes: readonly PeriodChange[]) {
  return [...new Set(changes.map((row) => row.view))]
}

/** «1931-1960 → 2016-2025» → os dois períodos, com o ano de início, o de fim e o texto «1931–1960». */
export function periodsOfView(view: string) {
  const [from, to] = view.split(' → ').map((period) => {
    const [first, last] = period.split('-').map(Number)
    return { first: first!, last: last!, years: last! - first! + 1, text: `${first}–${last}` }
  })
  return { from: requireValue(from, view), to: requireValue(to, view) }
}

/** «1931–1960 → 2016–2025». */
export function viewLabel(view: string) {
  const { from, to } = periodsOfView(view)
  return `${from.text} → ${to.text}`
}

const rowsOfView = (changes: readonly PeriodChange[], view: string) =>
  changes.filter((row) => row.view === view)

/** Os 12 meses de uma vista, de janeiro a dezembro. */
export const monthsOfView = (changes: readonly PeriodChange[], view: string) =>
  rowsOfView(changes, view)
    .filter((row) => row.month > 0)
    .sort((a, b) => a.month - b.month)

export const yearOfView = (changes: readonly PeriodChange[], view: string) =>
  requireValue(
    rowsOfView(changes, view).find((row) => row.month === 0),
    `ano da vista ${view}`,
  )

/** 1 se aqueceram mais as máximas (os dias), −1 se as mínimas (as noites), 0 se por igual (à décima). */
export function warmedMore(row: Pick<PeriodChange, 'tmax' | 'tmin'>) {
  return Math.sign(Math.round(row.tmax * 10) - Math.round(row.tmin * 10))
}

/** O mês de maior e o de menor valor de uma variável. */
export function extremeMonths<T extends { month: number }>(
  rows: readonly T[],
  value: (row: T) => number,
) {
  const sorted = [...rows].sort((a, b) => value(a) - value(b))
  return {
    min: requireValue(sorted[0], 'mês mínimo'),
    max: requireValue(sorted.at(-1), 'mês máximo'),
  }
}

/** Os meses que, à décima, empatam no valor mais baixo, do menor para o maior. */
export function monthsTiedAtMin<T extends { month: number }>(
  rows: readonly T[],
  value: (row: T) => number,
) {
  const tenth = (row: T) => Math.round(value(row) * 10)
  const lowest = tenth(extremeMonths(rows, value).min)
  return rows.filter((row) => tenth(row) === lowest).sort((a, b) => value(a) - value(b))
}

/** Verdadeiro se, nos 12 meses, as máximas subiram e subiram mais do que as mínimas. */
export function maxAheadEveryMonth(rows: readonly PeriodChange[]) {
  return rows.length === 12 && rows.every((row) => row.tmax > 0 && row.tmax > row.tmin)
}

/** Janelas (declives por década) em que as mínimas subiram mais depressa do que as máximas. */
export const windowsWithMinAhead = (windows: readonly TrendWindow[]) =>
  windows
    .filter((window) => window.tmin > window.tmax)
    .map((window) => ({
      ...window,
      years: window.to - window.from + 1,
      text: `${window.from}–${window.to}`,
    }))

export const stationInMonth = (rows: readonly StationMonth[], station: string, month: number) =>
  requireValue(
    rows.find((row) => row.station === station && row.month === month),
    `${station}, mês ${month}`,
  )

/** O nome de um mês por extenso: 8 → «agosto». */
export const monthName = (month: number) =>
  formatDate(Date.UTC(2000, month - 1, 1), { month: 'long' })

/** «2026-10» → o ano e o mês. */
export function parseMonth(value: string) {
  const [year, month] = value.split('-').map(Number)
  return { year: year!, month: month! }
}

/** «2026-10» → «outubro de 2026». */
export function monthOfYear(value: string) {
  const { year, month } = parseMonth(value)
  return `${monthName(month)} de ${year}`
}

/** Graus com uma casa: «1,9 °C» (espaço que não quebra). */
export const degrees = (value: number, digits = 1) => `${formatDecimal(value, digits)} °C`

/** Com sinal tipográfico: «+2,8», «−0,3». */
export function signedDecimal(value: number, digits = 1) {
  const rounded = formatDecimal(Math.abs(value), digits)
  if (Number(Math.abs(value).toFixed(digits)) === 0) {
    return rounded
  }
  return `${value > 0 ? '+' : '−'}${rounded}`
}

/**
 * A escala vertical comum às vistas da comparação, de 0,2 em 0,2 por baixo e de 0,5 em 0,5 por cima, para que a
 * mesma subida tenha a mesma altura nas duas.
 */
export function changeDomain(changes: readonly PeriodChange[]): [number, number] {
  const values = changes.flatMap((row) => [row.tmax, row.tmin])
  const low = Math.min(0, ...values)
  const high = Math.max(0, ...values)
  return [Math.floor((low - 0.1) * 5) / 5, Math.ceil(high * 2) / 2]
}

/** Um mês da série completa (`monthlySeries`). */
export type MonthlyRow = {
  year: number
  month: number
  tmax: number
  tmed: number
  tmin: number
  provisional: boolean
}

export type TemperatureKey = 'tmax' | 'tmed' | 'tmin'

/** As três séries, pela ordem do artigo: o texto do botão e o nome por extenso. */
export const temperatureKeys: ReadonlyArray<{ key: TemperatureKey; label: string; name: string }> =
  [
    { key: 'tmax', label: 'Máxima', name: 'Média das máximas' },
    { key: 'tmed', label: 'Média', name: 'Temperatura média' },
    { key: 'tmin', label: 'Mínima', name: 'Média das mínimas' },
  ]

/** «Média das máximas de cada mês». */
export const seriesTitle = (key: TemperatureKey) =>
  `${
    requireValue(
      temperatureKeys.find((item) => item.key === key),
      key,
    ).name
  } de cada mês`

/** Os meses da série com o valor de uma variável, para a espiral de anos. */
export const monthsOf = (rows: readonly MonthlyRow[], key: TemperatureKey) =>
  rows.map((row) => ({
    year: row.year,
    month: row.month,
    value: row[key],
    provisional: row.provisional,
  }))

/** O maior valor mensal da série, em qualquer variável (para confirmar que cabe na escala da espiral). */
export const highestMonthly = (rows: readonly MonthlyRow[]) =>
  Math.max(...rows.flatMap((row) => [row.tmax, row.tmed, row.tmin]))

/** O valor mais baixo e o mais alto das três séries (por exemplo, das anomalias). */
export function monthlyRange(rows: readonly MonthlyRow[]) {
  const values = rows.flatMap((row) => [row.tmax, row.tmed, row.tmin])
  return { min: Math.min(...values), max: Math.max(...values) }
}

/**
 * A série numa grelha: uma linha por ano, uma coluna por mês (`null` nos meses que faltam). Cada célula diz o valor
 * e se é provisório.
 */
export function yearGrid(rows: readonly MonthlyRow[], key: TemperatureKey) {
  const years = [...new Set(rows.map((row) => row.year))].sort((a, b) => a - b)
  const byMonth = new Map(rows.map((row) => [`${row.year}-${row.month}`, row]))
  return years.map((year) => ({
    year,
    months: Array.from({ length: 12 }, (_, index) => {
      const row = byMonth.get(`${year}-${index + 1}`)
      return row ? { value: row[key], provisional: row.provisional } : null
    }),
  }))
}

/** Uma linha de `summary.anomaly1931to1960ByDecade`: médias das anomalias de uma década (°C). */
export type DecadeAnomaly = {
  decade: number
  months: number
  tmax: number
  tmed: number
  tmin: number
}

/**
 * As médias por década de uma série, para escrever ao lado da espiral: o primeiro ano com dados, quantos anos tem e o
 * texto «1931–39 −0,5 °C»; a última década, se acabar a meio do ano, vai até ao último mês: «2020–out. 2026 +2,2 °C».
 */
export function decadeLabels(
  rows: readonly DecadeAnomaly[],
  key: TemperatureKey,
  { firstYear, lastYear, lastMonth }: { firstYear: number; lastYear: number; lastMonth: number },
) {
  return rows.map((row) => {
    const from = Math.max(row.decade, firstYear)
    const to = Math.min(row.decade + 9, lastYear)
    const end =
      to === lastYear && lastMonth < 12
        ? `${monthName(lastMonth).slice(0, 3)}. ${lastYear}`
        : String(to).slice(-2)
    return {
      from,
      years: row.months / 12,
      label: `${from}–${end} ${signedDecimal(row[key])} °C`,
    }
  })
}

/**
 * As médias por década até ao ano escolhido na barra «Até ao ano». Só as décadas cujo último ano já está visível
 * levam o número; a década em curso aparece sem número, «1970–… (em curso)», porque a média de parte de uma década
 * não é a da década. A última década do período publicado (por exemplo «2020–out. 2026») só leva número com a barra no
 * último ano.
 */
export function decadeRows(
  rows: readonly DecadeAnomaly[],
  key: TemperatureKey,
  period: { firstYear: number; lastYear: number; lastMonth: number },
  untilYear: number,
) {
  const labels = decadeLabels(rows, key, period)
  return rows.flatMap((row, index) => {
    const item = labels[index]!
    const end = Math.min(row.decade + 9, period.lastYear)
    if (end <= untilYear) {
      return [item]
    }
    if (item.from <= untilYear) {
      return [{ ...item, label: `${item.from}–… (em curso)` }]
    }
    return []
  })
}

/** O valor da barra «Até ao ano»: «até 1975»; no último ano, «até outubro de 2026, provisório». */
export function untilYearText(year: number, period: { lastYear: number; lastMonth: number }) {
  return year >= period.lastYear
    ? `até ${monthName(period.lastMonth)} de ${period.lastYear}, provisório`
    : `até ${year}`
}
