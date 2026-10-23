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

/** Variação de preço entre dois meses (0,1 = 10%), ou null se faltar algum índice. */
export function priceChangeBetween(set: MonthlyIndexSet, code: string, from: string, to: string): number | null {
  const start = indexAt(set, code, from)
  const end = indexAt(set, code, to)
  return start && end ? end / start - 1 : null
}

/** Taxa de variação homóloga (mês face ao mesmo mês do ano anterior), mês a mês. */
export function yearOnYear(set: MonthlyIndexSet, code: string, from?: string): MonthlyPoint[] {
  const values = set.items[code]?.values ?? []
  const points: MonthlyPoint[] = []

  values.forEach((value, offset) => {
    const before = offset >= 12 ? values[offset - 12] : null
    const month = addMonths(set.start, offset)
    if (value && before && (!from || month >= from)) points.push({ month, value: value / before - 1 })
  })

  return points
}

/**
 * Códigos filhos diretos na hierarquia COICOP (um dígito a mais), com valor publicado. Serve para séries
 * mensais e anuais: só usa os itens.
 */
export function childrenOf(set: { items: Record<string, Pick<MonthlyIndexItem, 'values'>> }, code: string): string[] {
  const length = code === '00' ? 2 : code.length + 1
  return Object.keys(set.items)
    .filter((child) => child !== code && child.length === length && (code === '00' || child.startsWith(code)))
    .filter((child) => set.items[child]?.values.some((value) => value !== null))
    .sort()
}

export function parentOf(code: string): string | null {
  if (code === '00') return null
  return code.length <= 2 ? '00' : code.slice(0, -1)
}

const monthNames = ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.']
const monthNamesLong = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']

/** «2026-09» → «set. 2026» ou «setembro de 2026». */
export function formatMonth(month: string, long = false): string {
  const [year, monthNumber = 1] = month.split('-').map(Number)
  return long ? `${monthNamesLong[monthNumber - 1]} de ${year}` : `${monthNames[monthNumber - 1]} ${year}`
}
