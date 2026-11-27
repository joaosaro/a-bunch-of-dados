/**
 * Séries mensais do IPC num formato compacto: um mês inicial e, por código, um vetor de índices
 * (2025 = 100), um por mês, com null onde o INE não publica valor.
 */
export type MonthlyIndexSet = {
  start: string
  end: string
  items: Record<string, MonthlyIndexItem>
}

export type MonthlyIndexItem = {
  name: string
  /** Peso no cabaz do ano mais recente, ‰. */
  weight: number | null
  values: ReadonlyArray<number | null>
}

export type MonthlyPoint = { month: string; value: number }

/** «2026-09» → índice do mês a contar de `start`. */
export function monthOffset(start: string, month: string): number {
  const [startYear = 0, startMonth = 1] = start.split('-').map(Number)
  const [year = 0, monthNumber = 1] = month.split('-').map(Number)
  return (year - startYear) * 12 + (monthNumber - startMonth)
}

export function addMonths(month: string, count: number): string {
  const [year = 0, monthNumber = 1] = month.split('-').map(Number)
  const total = year * 12 + (monthNumber - 1) + count
  return `${Math.floor(total / 12)}-${String((total % 12) + 1).padStart(2, '0')}`
}

export function indexAt(set: MonthlyIndexSet, code: string, month: string): number | null {
  const offset = monthOffset(set.start, month)
  return set.items[code]?.values[offset] ?? null
}

/** Taxa de variação homóloga (mês face ao mesmo mês do ano anterior), mês a mês. */
export function yearOnYear(set: MonthlyIndexSet, code: string, from?: string): MonthlyPoint[] {
  const values = set.items[code]?.values ?? []
  const points: MonthlyPoint[] = []

  values.forEach((value, offset) => {
    const before = offset >= 12 ? values[offset - 12] : null
    const month = addMonths(set.start, offset)
    if (value && before && (!from || month >= from)) {
      points.push({ month, value: value / before - 1 })
    }
  })

  return points
}

const monthNames = [
  'jan.',
  'fev.',
  'mar.',
  'abr.',
  'mai.',
  'jun.',
  'jul.',
  'ago.',
  'set.',
  'out.',
  'nov.',
  'dez.',
]
const monthNamesLong = [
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
]

/** «2026-09» → «set. 2026» ou «setembro de 2026». */
export function formatMonth(month: string, long = false): string {
  const [year, monthNumber = 1] = month.split('-').map(Number)
  return long
    ? `${monthNamesLong[monthNumber - 1]} de ${year}`
    : `${monthNames[monthNumber - 1]} ${year}`
}
