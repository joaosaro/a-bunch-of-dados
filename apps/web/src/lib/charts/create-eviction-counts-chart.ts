import * as Plot from '@observablehq/plot'

import { formatInteger } from '../format'
import { chartColors } from './theme'
import type { ChartSize } from './types'

export type CounterYear = {
  year: number
  value: number | null
  alternative: number | null
  source: 'relatorio' | 'imprensa' | null
}

export type CourtYear = { year: number; total: number; totalMax: number }

const thousands = (value: number) => formatInteger(value)

/**
 * Pedidos de despejo no balcão, um ano por barra. Barras cheias para o relatório oficial, só com contorno para os
 * números citados na imprensa (com a legenda escrita junto às barras); anos sem dados com a etiqueta «sem dados», sem
 * barra; um traço para o valor de uma segunda extração; uma linha na mudança de balcão.
 */
export function createCounterRequestsPlotOptions(
  rows: readonly CounterYear[],
  { width }: ChartSize,
  {
    switchAt,
    switchLabel,
    labelled,
  }: { switchAt: number; switchLabel: string; labelled: readonly number[] },
): Plot.PlotOptions {
  const narrow = width < 560
  const withValue = rows.filter((row): row is CounterYear & { value: number } => row.value !== null)
  const missing = rows.filter((row) => row.value === null)
  const max = Math.max(...withValue.map((row) => Math.max(row.value, row.alternative ?? 0)))
  const yMax = Math.ceil((max * 1.22) / 1000) * 1000
  const half = 0.36
  const group = (source: 'relatorio' | 'imprensa') =>
    withValue.filter((row) => row.source === source)
  const groupLabel = (source: 'relatorio' | 'imprensa', text: string) => {
    const items = group(source)
    if (items.length === 0) {
      return []
    }
    return [
      {
        x: (items[0]!.year + items.at(-1)!.year) / 2,
        y: Math.max(...items.map((row) => Math.max(row.value, row.alternative ?? 0))) + yMax * 0.14,
        text,
      },
    ]
  }

  return {
    width,
    height: narrow ? 260 : 290,
    marginTop: 18,
    marginLeft: narrow ? 48 : 54,
    marginRight: 10,
    marginBottom: 30,
    x: {
      domain: [rows[0]!.year - 0.5, rows.at(-1)!.year + 0.5],
      label: null,
      ticks: narrow ? 4 : 7,
      tickFormat: (year: number) => String(year),
    },
    y: { domain: [0, yMax], label: 'pedidos', ticks: 4, grid: true, tickFormat: thousands },
    marks: [
      Plot.ruleX([switchAt], { stroke: chartColors.muted, strokeDasharray: '2,3' }),
      Plot.text([switchAt], {
        x: (value: number) => value,
        y: yMax,
        text: () => switchLabel,
        textAnchor: 'end',
        dx: -4,
        lineAnchor: 'top',
        fontSize: 11,
        fill: chartColors.muted,
      }),
      Plot.rectY(group('relatorio'), {
        x1: (row: CounterYear) => row.year - half,
        x2: (row: CounterYear) => row.year + half,
        y1: 0,
        y2: 'value',
        fill: chartColors.primary,
      }),
      Plot.rectY(group('imprensa'), {
        x1: (row: CounterYear) => row.year - half,
        x2: (row: CounterYear) => row.year + half,
        y1: 0,
        y2: 'value',
        fill: 'var(--panel, #fff)',
        stroke: chartColors.primary,
        strokeWidth: 1.5,
        inset: 0.75,
      }),
      // Segunda extração do mesmo ano: um traço à altura do outro valor.
      Plot.ruleY(
        withValue.filter((row) => row.alternative !== null),
        {
          x1: (row: CounterYear) => row.year - half,
          x2: (row: CounterYear) => row.year + half,
          y: 'alternative',
          stroke: chartColors.text,
          strokeWidth: 2,
          strokeDasharray: '3,2',
        },
      ),
      Plot.text(missing, {
        x: 'year',
        y: 0,
        text: () => 'sem dados',
        rotate: -90,
        textAnchor: 'start',
        dy: 0,
        dx: 0,
        fontSize: 10,
        fill: chartColors.muted,
      }),
      Plot.text(
        [...groupLabel('relatorio', 'relatório oficial'), ...groupLabel('imprensa', 'imprensa')],
        {
          x: 'x',
          y: 'y',
          text: 'text',
          fontSize: 11,
          fontStyle: 'italic',
          fill: chartColors.muted,
        },
      ),
      Plot.text(
        withValue.filter((row) => labelled.includes(row.year)),
        {
          x: (row: CounterYear) => row.year + half,
          y: 'value',
          text: (row: CounterYear) => thousands(row.value ?? 0),
          textAnchor: 'end',
          dy: -8,
          fontSize: 11,
          fontWeight: 700,
          fill: chartColors.text,
          stroke: 'var(--panel, #fff)',
          strokeWidth: 3,
          paintOrder: 'stroke',
        },
      ),
      Plot.ruleY([0], { stroke: chartColors.muted }),
    ],
  }
}

/**
 * Ações de despejo findas nos tribunais, uma barra por ano, com a quebra de série marcada. Quando há células escondidas
 * pelo segredo estatístico, a barra vai até ao total publicado e um traço marca o máximo possível.
 */
export function createCourtEndedPlotOptions(
  rows: readonly CourtYear[],
  { width }: ChartSize,
  {
    breakAt,
    breakLabel,
    labelled,
  }: { breakAt: number; breakLabel: string; labelled: readonly number[] },
): Plot.PlotOptions {
  const narrow = width < 560
  const max = Math.max(...rows.map((row) => row.totalMax))
  const yMax = Math.ceil((max * 1.15) / 1000) * 1000
  const half = 0.38
  return {
    width,
    height: narrow ? 240 : 270,
    marginTop: 18,
    marginLeft: narrow ? 48 : 54,
    marginRight: 10,
    marginBottom: 30,
    x: {
      domain: [rows[0]!.year - 0.5, rows.at(-1)!.year + 0.5],
      label: null,
      ticks: narrow ? 4 : 8,
      tickFormat: (year: number) => String(year),
    },
    y: { domain: [0, yMax], label: 'ações findas', ticks: 4, grid: true, tickFormat: thousands },
    marks: [
      Plot.rectY(rows, {
        x1: (row: CourtYear) => row.year - half,
        x2: (row: CourtYear) => row.year + half,
        y1: 0,
        y2: 'total',
        fill: chartColors.primary,
        fillOpacity: 0.85,
      }),
      Plot.ruleY(
        rows.filter((row) => row.totalMax > row.total),
        {
          x1: (row: CourtYear) => row.year - half,
          x2: (row: CourtYear) => row.year + half,
          y: 'totalMax',
          stroke: chartColors.text,
          strokeWidth: 1,
        },
      ),
      Plot.ruleX([breakAt - 0.5], {
        stroke: chartColors.comparison,
        strokeWidth: 1.5,
        strokeDasharray: '4,3',
      }),
      Plot.text([breakAt - 0.5], {
        x: (value: number) => value,
        y: yMax,
        text: () => breakLabel,
        textAnchor: 'start',
        lineAnchor: 'top',
        dx: 5,
        lineWidth: narrow ? 11 : 20,
        fontSize: 11,
        fill: chartColors.text,
      }),
      Plot.text(
        rows.filter((row) => labelled.includes(row.year)),
        {
          x: (row: CourtYear) => row.year + half,
          y: 'totalMax',
          text: (row: CourtYear) =>
            row.totalMax > row.total
              ? `${thousands(row.total)}–${thousands(row.totalMax)}`
              : thousands(row.total),
          dy: -8,
          textAnchor: 'end',
          fontSize: 11,
          fontWeight: 700,
          fill: chartColors.text,
          stroke: 'var(--panel, #fff)',
          strokeWidth: 3,
          paintOrder: 'stroke',
        },
      ),
      Plot.ruleY([0], { stroke: chartColors.muted }),
    ],
  }
}
