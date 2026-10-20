import * as Plot from '@observablehq/plot'
import { max } from 'd3'

import { findMedianSale, formatQuarter, relativeChange } from '@/lib/housing/series'
import { housingPlaces, type HousingPlace, type MedianSaleDatum } from '@/lib/housing/types'

import { createPlotChart } from './create-chart'
import { formatCurrency, formatNumber } from './format'
import { placeColors } from './housing-theme'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

const formatChange = (value: number) => `+${formatNumber(value * 100, { maximumFractionDigits: 0 })}%`

export type SalesBasis = 'nominal' | 'real'

export type DumbbellRow = {
  place: HousingPlace
  from: number
  to: number
  change: number
}

export function prepareSalesDumbbell(
  data: readonly MedianSaleDatum[],
  basis: SalesBasis,
  fromQuarter: string,
  toQuarter: string,
): DumbbellRow[] {
  return housingPlaces.flatMap((place) => {
    const from = findMedianSale(data, place, fromQuarter)
    const to = findMedianSale(data, place, toQuarter)

    return from && to ? [{ place, from: from[basis], to: to[basis], change: relativeChange(from[basis], to[basis]) }] : []
  })
}

export function createSalesDumbbellPlotOptions(
  data: readonly MedianSaleDatum[],
  basis: SalesBasis,
  fromQuarter: string,
  toQuarter: string,
  { width }: ChartSize,
): Plot.PlotOptions {
  const rows = prepareSalesDumbbell(data, basis, fromQuarter, toQuarter).sort((a, b) => b.to - a.to)
  const narrow = width < 560
  const xMax = Math.ceil((max(rows, (row) => row.to) ?? 1) / 1000) * 1000

  return {
    width,
    height: narrow ? 300 : 320,
    ...chartMargins(width),
    marginLeft: narrow ? 72 : 88,
    marginRight: narrow ? 34 : 28,
    marginTop: 40,
    x: {
      domain: [0, xMax],
      label: basis === 'real' ? '€/m², a preços dos 12 meses até março de 2026' : '€/m²',
      tickFormat: (value: number) => formatCurrency(value),
      ticks: narrow ? 3 : 6,
      grid: true,
    },
    y: { domain: rows.map((row) => row.place), label: null, tickSize: 0, padding: 0.5 },
    marks: [
      Plot.link(rows, {
        x1: 'from',
        x2: 'to',
        y1: 'place',
        y2: 'place',
        stroke: chartColors.grid,
        strokeWidth: 6,
        strokeLinecap: 'round',
      }),
      Plot.dot(rows, {
        x: 'from',
        y: 'place',
        r: 6,
        fill: 'var(--panel, #fff)',
        stroke: chartColors.muted,
        strokeWidth: 2,
        tip: true,
        title: (row: DumbbellRow) => `${row.place}, ${formatQuarter(fromQuarter)}\n${formatCurrency(row.from)}/m²`,
      }),
      Plot.dot(rows, {
        x: 'to',
        y: 'place',
        r: 7,
        fill: (row: DumbbellRow) => placeColors[row.place],
        stroke: 'var(--panel, #fff)',
        strokeWidth: 2,
        tip: true,
        title: (row: DumbbellRow) =>
          `${row.place}, ${formatQuarter(toQuarter)}\n${formatCurrency(row.to)}/m² (${formatChange(row.change)})`,
      }),
      Plot.text(rows, {
        x: 'to',
        y: 'place',
        text: (row: DumbbellRow) => formatChange(row.change),
        dy: -16,
        fill: chartColors.text,
        fontWeight: 800,
        fontSize: 12,
      }),
      // Em ecrãs estreitos o valor inicial colide com o final; fica na dica e na tabela.
      Plot.text(narrow ? [] : rows, {
        x: 'from',
        y: 'place',
        text: (row: DumbbellRow) => formatCurrency(row.from),
        dy: 18,
        fill: chartColors.muted,
        fontSize: 11,
      }),
      Plot.text(rows, {
        x: 'to',
        y: 'place',
        text: (row: DumbbellRow) => formatCurrency(row.to),
        dy: 18,
        fill: chartColors.text,
        fontSize: 11,
        fontWeight: 700,
      }),
    ],
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createSalesDumbbellChart(
  data: readonly MedianSaleDatum[],
  basis: SalesBasis,
  fromQuarter: string,
  toQuarter: string,
  size: ChartSize,
) {
  return createPlotChart(createSalesDumbbellPlotOptions(data, basis, fromQuarter, toQuarter, size))
}
