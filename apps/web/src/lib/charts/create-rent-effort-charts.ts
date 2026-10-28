import * as Plot from '@observablehq/plot'

import { createPlotChart } from './create-chart'
import { formatNumber } from './format'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

const pct = (value: number) => `${formatNumber(value * 100, { maximumFractionDigits: 0 })}%`

export type RentShareRow = { year: number; share: number; estimate: boolean }

type RentPoint = RentShareRow & { group: 'stock' | 'newLease'; date: Date }

export const rentGroupLabels = { stock: 'Quem já arrendava (todos os contratos)', newLease: 'Quem assina um contrato novo' } as const

/**
 * Renda em % do salário médio: todos os contratos (Censos, de dez em dez anos) e os contratos novos (desde 2020).
 * Duas formas e dois traços, para não depender só da cor.
 */
export function createRentSharesPlotOptions(
  stock: readonly RentShareRow[],
  newLease: readonly RentShareRow[],
  { width, compact }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const toPoint = (group: RentPoint['group']) => (row: RentShareRow): RentPoint => ({ ...row, group, date: new Date(Date.UTC(row.year, 6, 1)) })
  const stockPoints = stock.map(toPoint('stock'))
  const leasePoints = newLease.map(toPoint('newLease'))
  const all = [...stockPoints, ...leasePoints]
  const yMax = Math.ceil((Math.max(...all.map((point) => point.share)) * 100 + 6) / 5) * 5
  const lastLease = leasePoints.filter((point) => !point.estimate).at(-1)
  const lastStock = stockPoints.at(-1)

  return {
    width,
    height: compact ? 240 : narrow ? 300 : 340,
    ...chartMargins(width),
    marginRight: narrow ? 24 : 40,
    x: {
      domain: [new Date(Date.UTC((all[0]?.year ?? 2000) - 1, 0, 1)), new Date(Date.UTC((all.at(-1)?.year ?? 2025) + 1, 0, 1))],
      label: null,
      ticks: narrow ? 4 : 8,
      tickFormat: (value: Date) => String(value.getUTCFullYear()),
    },
    y: { domain: [0, yMax], label: 'Renda, % do salário médio bruto', ticks: 5, tickFormat: (value: number) => `${value}%` },
    marks: [
      Plot.gridY({ stroke: chartColors.grid }),
      Plot.ruleY([0], { stroke: chartColors.muted }),
      Plot.lineY(stockPoints, { x: 'date', y: (point: RentPoint) => point.share * 100, stroke: chartColors.primary, strokeWidth: 2, strokeDasharray: '5,4' }),
      Plot.dot(stockPoints, { x: 'date', y: (point: RentPoint) => point.share * 100, r: 6, fill: chartColors.primary, symbol: 'square' }),
      Plot.lineY(leasePoints.filter((point) => !point.estimate), { x: 'date', y: (point: RentPoint) => point.share * 100, stroke: chartColors.comparison, strokeWidth: 2.5 }),
      Plot.dot(leasePoints, {
        x: 'date',
        y: (point: RentPoint) => point.share * 100,
        r: 4.5,
        fill: (point: RentPoint) => (point.estimate ? 'var(--panel, #fff)' : chartColors.comparison),
        stroke: chartColors.comparison,
        strokeWidth: 2,
      }),
      Plot.text(stockPoints, {
        x: 'date',
        y: (point: RentPoint) => point.share * 100,
        text: (point: RentPoint) => pct(point.share),
        dy: 16,
        fill: chartColors.text,
        fontWeight: 700,
      }),
      Plot.text(lastStock ? [lastStock] : [], {
        x: 'date',
        y: (point: RentPoint) => point.share * 100,
        text: () => (narrow ? 'Todos os contratos' : 'Todos os contratos (Censos)'),
        dy: 32,
        textAnchor: 'end',
        fill: chartColors.primary,
        fontWeight: 800,
      }),
      Plot.text(lastLease ? [lastLease] : [], {
        x: 'date',
        y: (point: RentPoint) => point.share * 100,
        text: (point: RentPoint) => `${narrow ? 'Novos' : 'Contratos novos'}: ${pct(point.share)}`,
        dy: -14,
        textAnchor: 'end',
        fill: chartColors.comparison,
        fontWeight: 800,
      }),
      ...(compact
        ? []
        : [
            Plot.tip(
              all,
              Plot.pointer({
                x: 'date',
                y: (point: RentPoint) => point.share * 100,
                title: (point: RentPoint) =>
                  `${point.year}${point.estimate ? ' (estimativa)' : ''}\n${rentGroupLabels[point.group]}\n${pct(point.share)} do salário médio`,
              }),
            ),
          ]),
    ],
  }
}

export function createRentSharesChart(stock: readonly RentShareRow[], newLease: readonly RentShareRow[], size: ChartSize) {
  return createPlotChart(createRentSharesPlotOptions(stock, newLease, size))
}
