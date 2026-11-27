import * as Plot from '@observablehq/plot'
import { max } from 'd3'

import { availableYears } from '@/lib/cabaz/basket'
import { coicopCodes, coicopShortNames, type ClassWeight } from '@/lib/cabaz/types'

import { formatPct } from '../format'
import { chartColors } from './theme'
import type { ChartSize } from './types'

/** Anos em que começou uma nova base do IPC, com novo inquérito às despesas das famílias. */
export const basketBreakYears = [2009, 2013] as const

export type TrendPoint = {
  code: string
  label: string
  year: number
  /** null nos anos sem fonte primária: a linha interrompe-se em vez de inventar o caminho. */
  weight: number | null
  column: number
  row: number
}

export function prepareBasketTrends(data: readonly ClassWeight[], columns: number): TrendPoint[] {
  const years = availableYears(data)
  const first = years[0] ?? 0
  const last = years.at(-1) ?? 0
  const byKey = new Map(data.map((datum) => [`${datum.year}-${datum.code}`, datum.weight]))

  return coicopCodes.flatMap((code, index) =>
    Array.from({ length: last - first + 1 }, (_, offset) => {
      const year = first + offset
      return {
        code,
        label: coicopShortNames[code],
        year,
        weight: byKey.get(`${year}-${code}`) ?? null,
        column: index % columns,
        row: Math.floor(index / columns),
      }
    }),
  )
}

/** Colunas de pequenos gráficos: 2 em ecrãs estreitos, 3 em médios, 4 em largos. */
function columnsFor(width: number, narrow: boolean) {
  if (narrow) {
    return 2
  }
  return width < 820 ? 3 : 4
}

export function createBasketTrendsPlotOptions(
  data: readonly ClassWeight[],
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const columns = columnsFor(width, narrow)
  // Os pesos vêm em ‰; o gráfico mostra % do cabaz.
  const points = prepareBasketTrends(data, columns).map((point) => ({
    ...point,
    weight: point.weight === null ? null : point.weight / 10,
  }))
  const defined = points.filter((point) => point.weight !== null)
  const rows = Math.ceil(coicopCodes.length / columns)
  const yMax = Math.ceil((max(defined, (point) => point.weight ?? 0) ?? 1) / 5) * 5
  const years = availableYears(data)
  const first = years[0] ?? 2002
  const last = years.at(-1) ?? 2025
  const firstPoints = coicopCodes.flatMap((code) =>
    defined.filter((point) => point.code === code).slice(0, 1),
  )
  const lastPoints = coicopCodes.flatMap((code) =>
    defined.filter((point) => point.code === code).slice(-1),
  )
  const panel = { fx: 'column', fy: 'row' } as const
  // Marcas com fx/fy precisam de dados: uma linha por painel e por valor de referência.
  const panels = coicopCodes.map((code, index) => ({
    code,
    column: index % columns,
    row: Math.floor(index / columns),
  }))
  const gridLines = panels.flatMap((cell) =>
    [0, 10, 20].filter((y) => y <= yMax).map((y) => ({ ...cell, y })),
  )

  return {
    width,
    height: rows * (narrow ? 150 : 160) + 40,
    marginTop: 24,
    marginRight: narrow ? 26 : 30,
    marginBottom: 28,
    marginLeft: 34,
    fx: { axis: null, padding: 0.14 },
    fy: { axis: null, padding: 0.22 },
    x: {
      domain: [first, last],
      ticks: [first, last],
      // Em ecrã estreito os anos das pontas de painéis vizinhos colam-se: «’02» e «’25».
      tickFormat: (value: number) => (narrow ? `’${String(value).slice(2)}` : String(value)),
      label: null,
    },
    y: {
      domain: [0, yMax],
      ticks: [0, 10, 20].filter((tick) => tick <= yMax),
      tickFormat: (value: number) => `${value}%`,
      label: null,
    },
    marks: [
      Plot.ruleY(gridLines, {
        ...panel,
        y: 'y',
        stroke: (line: { y: number }) => (line.y === 0 ? chartColors.muted : chartColors.grid),
      }),
      Plot.ruleX(
        points.filter((point) => (basketBreakYears as readonly number[]).includes(point.year)),
        {
          ...panel,
          x: 'year',
          stroke: chartColors.muted,
          strokeOpacity: 0.4,
          strokeDasharray: '2,3',
        },
      ),
      Plot.text(panels, {
        ...panel,
        text: (cell: { code: (typeof coicopCodes)[number] }) => coicopShortNames[cell.code],
        frameAnchor: 'top-left',
        dy: -14,
        fill: chartColors.text,
        fontWeight: 700,
        fontSize: 12,
      }),
      Plot.lineY(points, {
        ...panel,
        x: 'year',
        y: 'weight',
        z: 'code',
        stroke: chartColors.primary,
        strokeWidth: 2,
      }),
      Plot.dot(defined, { ...panel, x: 'year', y: 'weight', r: 2.2, fill: chartColors.primary }),
      Plot.text(firstPoints, {
        ...panel,
        x: 'year',
        y: 'weight',
        text: (point: TrendPoint) => formatPct(point.weight ?? 0),
        dy: -9,
        textAnchor: 'start',
        fill: chartColors.muted,
        fontSize: 10,
      }),
      Plot.text(lastPoints, {
        ...panel,
        x: 'year',
        y: 'weight',
        text: (point: TrendPoint) => formatPct(point.weight ?? 0),
        dy: -9,
        textAnchor: 'end',
        fill: chartColors.text,
        fontWeight: 700,
        fontSize: 10,
      }),
      Plot.tip(
        defined,
        Plot.pointerX({
          ...panel,
          x: 'year',
          y: 'weight',
          title: (point: TrendPoint) =>
            `${point.label}, ${point.year}\n${formatPct(point.weight ?? 0)} do cabaz`,
        }),
      ),
    ],
  }
}
