/** Contagem de casas num escalão dos Censos (renda mensal ou área útil). */
export type BracketCount = { bracket: string; count: number }

export type Bounds = { low: number; high: number }

/**
 * Limites de um escalão dos Censos: «De 200 a 299,99 euros» → 200–299,99; «60 m² - 79 m²» → 60–79;
 * «Menos de 30 m²» → 0–30; «200 m² ou mais» → 200–∞.
 */
export function bracketBounds(label: string): Bounds {
  const numbers = (label.match(/\d+(?:,\d+)?/g) ?? []).map((value) => Number(value.replace(',', '.')))
  if (/^menos/i.test(label)) return { low: 0, high: numbers[0] ?? 0 }
  if (/ou mais/i.test(label)) return { low: numbers[0] ?? 0, high: Infinity }
  return { low: numbers[0] ?? 0, high: numbers[1] ?? numbers[0] ?? 0 }
}

/** Escalão onde fica a mediana (o INE só publica escalões). Junta linhas repetidas do mesmo escalão. */
export function medianBracket(rows: readonly BracketCount[]): (Bounds & { label: string }) | null {
  const totals = new Map<string, number>()
  for (const row of rows) totals.set(row.bracket, (totals.get(row.bracket) ?? 0) + row.count)
  const sorted = [...totals].map(([label, count]) => ({ label, count, ...bracketBounds(label) })).sort((a, b) => a.low - b.low)
  const total = sorted.reduce((sum, row) => sum + row.count, 0)
  if (total === 0) return null

  let cumulative = 0
  const median = sorted.find((row) => (cumulative += row.count) >= total / 2)
  return median ? { label: median.label, low: median.low, high: median.high } : null
}

export type RentComparison = {
  /** Renda mediana de todos os contratos em vigor (Censos 2021), em €/mês, como escalão. */
  stock: Bounds
  /** Área útil mediana das casas arrendadas (Censos 2021), em m², como escalão. */
  area: Bounds
  /** Renda de um contrato novo para essa área: mediana €/m² dos novos contratos × área, em €/mês. */
  newLease: Bounds
}

/** Põe na mesma unidade (€/mês) o stock dos Censos e a mediana por m² dos novos contratos do mesmo ano. */
export function compareRents2021(rents: readonly BracketCount[], areas: readonly BracketCount[], perM2: number): RentComparison | null {
  const stock = medianBracket(rents)
  const area = medianBracket(areas)
  if (!stock || !area || !Number.isFinite(area.high)) return null

  return {
    stock: { low: stock.low, high: stock.high },
    area: { low: area.low, high: area.high },
    newLease: { low: perM2 * area.low, high: perM2 * area.high },
  }
}
