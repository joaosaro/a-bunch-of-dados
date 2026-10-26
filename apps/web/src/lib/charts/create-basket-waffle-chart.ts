import * as Plot from '@observablehq/plot'

import { allocateCells, weightsForYear } from '@/lib/cabaz/basket'
import { coicopCodes, coicopShortNames, type ClassWeight } from '@/lib/cabaz/types'

import { createPlotChart } from './create-chart'
import { chartColors } from './theme'
import type { ChartSize } from './types'

const side = 10

/** Tom mais claro do coral, alternado com o coral entre classes escolhidas vizinhas. */
const lightComparison = '#e8a598'

export type WaffleCell = {
  year: number
  code: string
  column: number
  row: number
  /** Posição da classe na ordem de escolha (0 = primeira), ou -1 se não foi escolhida. */
  rank: number
  /** Alterna dois tons entre classes vizinhas para se ver a fronteira. */
  shade: number
}

/** Quadrados de cada classe num ano, repartidos sempre pela ordem da COICOP (a contagem não muda com a escolha). */
export function cellCounts(data: readonly ClassWeight[], year: number): Map<string, number> {
  const weights = weightsForYear(data, year)
  const cells = allocateCells(coicopCodes.map((code) => ({ code, weight: weights.get(code) ?? 0 })), side * side)
  return new Map(coicopCodes.map((code) => [code, cells.filter((cell) => cell === code).length]))
}

/**
 * Cem quadrados por ano, um por cada euro de 100 gastos. As classes escolhidas vêm primeiro, pela ordem
 * em que foram escolhidas, a partir do canto superior esquerdo; as restantes seguem pela ordem da COICOP.
 */
export function prepareBasketWaffle(data: readonly ClassWeight[], years: readonly number[], selected: readonly string[]): WaffleCell[] {
  const others = coicopCodes.filter((code) => !selected.includes(code))
  const order = [...selected, ...others]

  return years.flatMap((year) => {
    const counts = cellCounts(data, year)
    const codes = order.flatMap((code) => Array.from({ length: counts.get(code) ?? 0 }, () => code))

    return codes.map((code, index) => {
      const rank = selected.indexOf(code)
      return {
        year,
        code,
        column: index % side,
        row: Math.floor(index / side),
        rank,
        shade: (rank >= 0 ? rank : others.indexOf(code as (typeof coicopCodes)[number])) % 2,
      }
    })
  })
}

export function countSelected(cells: readonly WaffleCell[], year: number) {
  return cells.filter((cell) => cell.year === year && cell.rank >= 0).length
}

export function createBasketWafflePlotOptions(
  data: readonly ClassWeight[],
  years: readonly number[],
  selected: readonly string[],
  { width }: ChartSize,
  /** Título de cada ano; por omissão, os quadrados escolhidos em 100 €. */
  yearLabel: (year: number, cells: number) => string = (year, cells) => `${year}: ${cells} em 100 €`,
): Plot.PlotOptions {
  const cells = prepareBasketWaffle(data, years, selected)
  const narrow = width < 560
  const padding = narrow ? 0.08 : 0.16
  // Quadrados: a altura útil acompanha a largura de cada painel.
  const facetWidth = ((width - 8) / years.length) * (1 - padding)
  const name = (code: string) => coicopShortNames[code as keyof typeof coicopShortNames] ?? code
  const subtitle =
    selected.length === 0 ? 'Escolhe uma ou mais classes' : selected.length === 1 ? name(selected[0] ?? '') : `${selected.length} classes juntas`

  return {
    width,
    height: Math.round(facetWidth) + 50,
    marginTop: 40,
    marginBottom: 10,
    marginLeft: 4,
    marginRight: 4,
    fx: { domain: years, label: null, padding, axis: null },
    x: { domain: Array.from({ length: side }, (_, i) => i), axis: null, padding: 0 },
    y: { domain: Array.from({ length: side }, (_, i) => i), axis: null, padding: 0 },
    marks: [
      Plot.cell(cells, {
        fx: 'year',
        x: 'column',
        y: 'row',
        inset: 1.5,
        rx: 2,
        fill: (cell: WaffleCell) => (cell.rank < 0 ? chartColors.muted : cell.shade ? lightComparison : chartColors.comparison),
        fillOpacity: (cell: WaffleCell) => (cell.rank >= 0 ? 1 : cell.shade ? 0.32 : 0.18),
        title: (cell: WaffleCell) => `${cell.year}: ${name(cell.code)}`,
      }),
      Plot.text(years, {
        fx: (year: number) => year,
        frameAnchor: 'top',
        dy: -26,
        text: (year: number) => yearLabel(year, countSelected(cells, year)),
        fill: chartColors.text,
        fontWeight: 800,
        fontSize: 14,
      }),
      Plot.text(years, {
        fx: (year: number) => year,
        frameAnchor: 'top',
        dy: -10,
        text: () => subtitle,
        fill: chartColors.muted,
        fontSize: 11,
      }),
    ],
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createBasketWaffleChart(
  data: readonly ClassWeight[],
  years: readonly number[],
  selected: readonly string[],
  size: ChartSize,
  yearLabel?: (year: number, cells: number) => string,
) {
  return createPlotChart(createBasketWafflePlotOptions(data, years, selected, size, yearLabel))
}
