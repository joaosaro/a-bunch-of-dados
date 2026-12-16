import * as Plot from '@observablehq/plot'

import { formatCurrency } from '../format'
import { wholeShare, type BurdenBar } from '../rents/rents'
import { blueRamp, chartColors } from './theme'
import { tipSize } from './tips'
import type { ChartSize } from './types'

export const burdenWages = {
  median: { name: 'mediano', color: blueRamp[0], ink: chartColors.text },
  mean: { name: 'médio', color: chartColors.primary, ink: '#ffffff' },
} as const

const groupHeight = 82
const barHeight = 22

/**
 * A parte do salário mediano e do salário médio que leva um contrato novo, por local. Barras desde zero para o
 * último ano; o traço branco marca onde estava a barra no ano inicial.
 */
export function createRentBurdenPlotOptions(
  bars: readonly BurdenBar[],
  { from, to }: { from: number; to: number },
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const places = [...new Set(bars.map((bar) => bar.place))]
  // Em píxeis a partir do topo: um título por local e duas barras por baixo.
  const rows = bars.map((bar) => {
    const start = places.indexOf(bar.place) * groupHeight + 22 + (bar.wage === 'mean' ? 26 : 0)
    return { ...bar, y1: start, y2: start + barHeight, middle: start + barHeight / 2 }
  })
  type Row = (typeof rows)[number]
  const headings = rows.filter((row) => row.wage === 'median')
  const height = places.length * groupHeight + 26
  const ticks = [0, 0.25, 0.5, 0.75].filter(
    (tick) => tick <= Math.max(...rows.map((row) => row.after)),
  )

  return {
    width,
    height,
    marginTop: 0,
    marginRight: 46,
    marginBottom: 26,
    marginLeft: 18,
    x: {
      domain: [0, Math.max(...rows.map((row) => row.after))],
      ticks,
      tickFormat: wholeShare,
      tickSize: 0,
      label: null,
    },
    y: { type: 'linear', domain: [places.length * groupHeight, 0], axis: null },
    marks: [
      Plot.ruleX(ticks, { stroke: chartColors.grid }),
      Plot.rect(rows, {
        x1: 0,
        x2: 'after',
        y1: 'y1',
        y2: 'y2',
        fill: (row: Row) => burdenWages[row.wage].color,
      }),
      Plot.link(rows, {
        x1: 'before',
        x2: 'before',
        y1: 'y1',
        y2: 'y2',
        stroke: '#ffffff',
        strokeWidth: 2.5,
      }),
      Plot.text(headings, {
        x: 0,
        y: (row: Row) => row.y1 - 11,
        text: 'place',
        textAnchor: 'start',
        fontSize: 13,
        fontWeight: 800,
        fill: chartColors.text,
      }),
      Plot.text(headings, {
        frameAnchor: 'right',
        y: (row: Row) => row.y1 - 11,
        text: (row: Row) => `${formatCurrency(row.rent)} por mês`,
        textAnchor: 'end',
        dx: 28,
        fontSize: 11,
        fill: chartColors.text,
      }),
      Plot.text(rows, {
        x: 0,
        y: 'middle',
        text: (row: Row) => burdenWages[row.wage].name,
        textAnchor: 'start',
        dx: 8,
        fontSize: 11,
        fontWeight: 600,
        fill: (row: Row) => burdenWages[row.wage].ink,
      }),
      Plot.text(rows, {
        x: 'after',
        y: 'middle',
        text: (row: Row) => wholeShare(row.after),
        textAnchor: 'start',
        dx: 6,
        fontSize: 13,
        fontWeight: 800,
        fill: chartColors.text,
        stroke: 'var(--panel, #fff)',
        strokeWidth: 3,
        paintOrder: 'stroke',
      }),
      Plot.tip(
        rows,
        Plot.pointerY({
          x: 'after',
          y: 'middle',
          ...tipSize(narrow),
          title: (row: Row) =>
            `${row.place}, salário ${burdenWages[row.wage].name}\n${from}: ${wholeShare(row.before)}\n${to}: ${wholeShare(row.after)} (estimativa)`,
        }),
      ),
    ],
  }
}
