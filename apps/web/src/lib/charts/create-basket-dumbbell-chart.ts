import * as Plot from '@observablehq/plot'
import { max } from 'd3'

import { classChanges, type ClassChange } from '@/lib/cabaz/basket'
import { coicopShortNames, type ClassWeight, type CoicopCode } from '@/lib/cabaz/types'

import { changeColors, formatPointChange } from './basket-theme'
import { formatNumber } from './format'
import { createPlotChart } from './create-chart'
import { chartColors, chartMargins } from './theme'
import type { ChartSize } from './types'

export type BasketDumbbellRow = ClassChange & { label: string }

/** Linhas em % do cabaz (os pesos vêm em ‰); a diferença fica em pontos percentuais. */
export function prepareBasketDumbbell(data: readonly ClassWeight[], fromYear: number, toYear: number): BasketDumbbellRow[] {
  return classChanges(data, fromYear, toYear)
    .map((row) => ({
      ...row,
      from: row.from / 10,
      to: row.to / 10,
      change: Math.round(row.to) / 10 - Math.round(row.from) / 10,
      label: coicopShortNames[row.code as CoicopCode] ?? row.code,
    }))
    .sort((a, b) => b.to - a.to)
}

export function createBasketDumbbellPlotOptions(
  data: readonly ClassWeight[],
  fromYear: number,
  toYear: number,
  { width }: ChartSize,
): Plot.PlotOptions {
  const rows = prepareBasketDumbbell(data, fromYear, toYear)
  const narrow = width < 560
  const xMax = Math.ceil((max(rows, (row) => Math.max(row.from, row.to)) ?? 1) / 5) * 5
  const pct = (value: number) => `${formatNumber(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`
  const colorOf = (row: BasketDumbbellRow) => (row.change >= 0 ? changeColors.up : changeColors.down)

  return {
    width,
    height: rows.length * (narrow ? 34 : 36) + 70,
    ...chartMargins(width),
    marginLeft: narrow ? 128 : 160,
    marginRight: narrow ? 46 : 64,
    marginTop: 34,
    x: { domain: [0, xMax], label: '% do cabaz', ticks: narrow ? 4 : 6, grid: true, tickFormat: (value: number) => `${value}%` },
    y: { domain: rows.map((row) => row.label), label: null, tickSize: 0, padding: 0.4 },
    marks: [
      Plot.link(rows, {
        x1: 'from',
        x2: 'to',
        y1: 'label',
        y2: 'label',
        stroke: colorOf,
        strokeOpacity: 0.35,
        strokeWidth: 5,
        strokeLinecap: 'round',
      }),
      Plot.dot(rows, {
        x: 'from',
        y: 'label',
        r: 5,
        fill: 'var(--panel, #fff)',
        stroke: chartColors.muted,
        strokeWidth: 2,
      }),
      Plot.dot(rows, {
        x: 'to',
        y: 'label',
        r: 6,
        fill: colorOf,
        stroke: 'var(--panel, #fff)',
        strokeWidth: 2,
      }),
      Plot.text(rows, {
        x: (row: BasketDumbbellRow) => Math.max(row.from, row.to),
        y: 'label',
        text: (row: BasketDumbbellRow) => formatPointChange(row.change),
        dx: 12,
        textAnchor: 'start',
        fill: chartColors.text,
        fontWeight: 700,
        fontSize: 11,
      }),
      Plot.tip(
        rows,
        Plot.pointerY({
          x: 'to',
          y: 'label',
          title: (row: BasketDumbbellRow) =>
            `${row.label}\n${fromYear}: ${pct(row.from)}\n${toYear}: ${pct(row.to)}\nDiferença: ${formatPointChange(row.change)}`,
        }),
      ),
    ],
  }
}

/** Framework-agnostic entry point; append the returned element to any DOM node. */
export function createBasketDumbbellChart(data: readonly ClassWeight[], fromYear: number, toYear: number, size: ChartSize) {
  return createPlotChart(createBasketDumbbellPlotOptions(data, fromYear, toYear, size))
}
