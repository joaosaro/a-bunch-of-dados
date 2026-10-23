import * as Plot from '@observablehq/plot'

import type { RentComparison } from '@/lib/cabaz/rent-2021'

import { changeColors } from './basket-theme'
import { createPlotChart } from './create-chart'
import { formatNumber } from './format'
import { chartColors } from './theme'
import type { ChartSize } from './types'

export type RentRange = { key: 'stock' | 'newLease'; label: string; low: number; high: number; color: string }

const euros = (value: number) => formatNumber(value, { maximumFractionDigits: 0 })

/** As duas faixas de renda mensal de 2021, na mesma escala em euros. */
export function prepareRentRanges(comparison: RentComparison, labels: { stock: string; newLease: string }): RentRange[] {
  return [
    { key: 'stock', label: labels.stock, ...comparison.stock, color: changeColors.down },
    { key: 'newLease', label: labels.newLease, ...comparison.newLease, color: changeColors.up },
  ]
}

export function createRentComparePlotOptions(ranges: readonly RentRange[], { width }: ChartSize): Plot.PlotOptions {
  const narrow = width < 560
  const xMax = Math.ceil((Math.max(...ranges.map((range) => range.high)) + 60) / 100) * 100

  return {
    width,
    height: narrow ? 170 : 150,
    marginTop: 12,
    marginBottom: 36,
    marginLeft: narrow ? 8 : 190,
    marginRight: 16,
    x: { domain: [0, xMax], label: 'Renda por mês (€)', tickFormat: (value: number) => euros(value), ticks: narrow ? 4 : 7, grid: true },
    y: { domain: ranges.map((range) => range.label), label: null, tickSize: 0, padding: 0.35, axis: narrow ? null : 'left' },
    marks: [
      Plot.barX(ranges, { x1: 'low', x2: 'high', y: 'label', fill: (range: RentRange) => range.color, rx: 4 }),
      Plot.text(ranges, {
        x: (range: RentRange) => (range.low + range.high) / 2,
        y: 'label',
        text: (range: RentRange) => `${euros(Math.round(range.low))}–${euros(Math.floor(range.high))} €`,
        fill: '#ffffff',
        fontWeight: 800,
        fontSize: 12,
      }),
      // No telemóvel, o nome de cada faixa vai por cima dela.
      ...(narrow
        ? [
            Plot.text(ranges, {
              x: 0,
              y: 'label',
              text: 'label',
              dy: -20,
              textAnchor: 'start',
              fill: chartColors.text,
              fontWeight: 700,
              fontSize: 11,
            }),
          ]
        : []),
    ],
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createRentCompareChart(ranges: readonly RentRange[], size: ChartSize) {
  return createPlotChart(createRentComparePlotOptions(ranges, size))
}
