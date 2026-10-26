import type { ClassIndex, ClassWeight } from './types'

export function weightsForYear(data: readonly ClassWeight[], year: number): Map<string, number> {
  return new Map(data.filter((datum) => datum.year === year).map((datum) => [datum.code, datum.weight]))
}

export function availableYears(data: readonly ClassWeight[]): number[] {
  return [...new Set(data.map((datum) => datum.year))].sort((a, b) => a - b)
}

export type ClassChange = {
  code: string
  from: number
  to: number
  change: number
}

/** Diferença de peso (pontos de ‰) entre dois anos, para as classes presentes nos dois. */
export function classChanges(data: readonly ClassWeight[], fromYear: number, toYear: number): ClassChange[] {
  const from = weightsForYear(data, fromYear)
  const to = weightsForYear(data, toYear)

  return [...to].flatMap(([code, weight]) => {
    const start = from.get(code)
    return start === undefined ? [] : [{ code, from: start, to: weight, change: weight - start }]
  })
}

/**
 * Reparte `cells` quadrados pelas classes, proporcionalmente ao peso, pelo método dos maiores
 * restos: cada classe recebe a parte inteira e os quadrados que sobram vão para os maiores restos.
 * Devolve os códigos pela ordem original, um por quadrado.
 */
export function allocateCells(weights: ReadonlyArray<{ code: string; weight: number }>, cells = 100): string[] {
  const total = weights.reduce((sum, item) => sum + item.weight, 0)
  if (total <= 0) return []

  const shares = weights.map((item, order) => {
    const exact = (item.weight / total) * cells
    return { code: item.code, order, count: Math.floor(exact), remainder: exact - Math.floor(exact) }
  })
  let left = cells - shares.reduce((sum, item) => sum + item.count, 0)
  for (const item of [...shares].sort((a, b) => b.remainder - a.remainder || a.order - b.order)) {
    if (left <= 0) break
    item.count += 1
    left -= 1
  }

  return shares.flatMap((item) => Array.from({ length: item.count }, () => item.code))
}

/** Variação de preços de cada classe entre dois anos (0,1 = 10%), a partir dos índices anuais. */
export function classPriceChanges(indices: readonly ClassIndex[], fromYear: number, toYear: number): Map<string, number> {
  const from = new Map(indices.filter((datum) => datum.year === fromYear).map((datum) => [datum.code, datum.index]))

  return new Map(
    indices
      .filter((datum) => datum.year === toYear && from.has(datum.code))
      .map((datum) => [datum.code, datum.index / (from.get(datum.code) ?? 1) - 1]),
  )
}

/**
 * Despesa por classe, em euros inteiros, repartindo o orçamento mensal na proporção dos pesos. Os pesos
 * publicados, arredondados, não somam exatamente 1000: reparte-se pela soma real e arredonda-se pelo método
 * dos maiores restos, para o total dar sempre o orçamento.
 */
export function basketForBudget(weights: Readonly<Record<string, number>>, budget: number): Record<string, number> {
  const totalWeight = Object.values(weights).reduce((sum, weight) => sum + weight, 0)
  const exact = Object.entries(weights).map(([code, weight], order) => {
    const value = totalWeight > 0 ? (weight / totalWeight) * budget : 0
    return { code, order, amount: Math.floor(value), remainder: value - Math.floor(value) }
  })
  let left = Math.round(budget) - exact.reduce((sum, item) => sum + item.amount, 0)
  if (totalWeight <= 0) left = 0
  for (const item of [...exact].sort((a, b) => b.remainder - a.remainder || a.order - b.order)) {
    if (left <= 0) break
    item.amount += 1
    left -= 1
  }
  return Object.fromEntries(exact.map((item) => [item.code, item.amount]))
}

/**
 * Inflação de um cabaz pessoal: média das variações de preço de cada classe, ponderada pela despesa.
 * É uma aproximação de cabaz fixo, não o índice encadeado do INE. Devolve null sem despesa.
 */
export function basketInflation(spending: Readonly<Record<string, number>>, priceChanges: ReadonlyMap<string, number>): number | null {
  let total = 0
  let weighted = 0

  for (const [code, amount] of Object.entries(spending)) {
    const change = priceChanges.get(code)
    if (change === undefined || !(amount > 0)) continue
    total += amount
    weighted += amount * change
  }

  return total > 0 ? weighted / total : null
}

/** Fatias de um cabaz (0–1, somam 1) na proporção dos pesos. */
export function sharesFromWeights(weights: Readonly<Record<string, number>>): Record<string, number> {
  const total = Object.values(weights).reduce((sum, weight) => sum + weight, 0)
  return Object.fromEntries(Object.entries(weights).map(([code, weight]) => [code, total > 0 ? weight / total : 0]))
}

/**
 * Muda a fatia de uma classe (0–1) e reparte o resto pelas outras na proporção em que já estavam, para o total
 * continuar a dar 1. Se as outras estiverem todas a zero, o resto segue a proporção de `fallback`.
 */
export function setShare(
  shares: Readonly<Record<string, number>>,
  code: string,
  next: number,
  fallback: Readonly<Record<string, number>>,
): Record<string, number> {
  const share = Math.min(1, Math.max(0, next))
  const others = Object.keys(shares).filter((key) => key !== code)
  const from = others.some((key) => (shares[key] ?? 0) > 0) ? shares : fallback
  const othersTotal = others.reduce((sum, key) => sum + (from[key] ?? 0), 0)

  return Object.fromEntries(
    Object.keys(shares).map((key) => [key, key === code ? share : othersTotal > 0 ? ((from[key] ?? 0) / othersTotal) * (1 - share) : 0]),
  )
}
