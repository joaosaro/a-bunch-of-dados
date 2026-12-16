import * as Plot from '@observablehq/plot'

import { wholeShare, type Place, type RisePoint } from '../rents/rents'
import {
  estimateDash,
  panelGrid,
  panelHeadings,
  panelLayout,
  panelYears,
  rentColors,
} from './rent-panels'
import { chartColors } from './theme'
import { tipSize } from './tips'
import type { ChartSize } from './types'

export type StockRentsOptions = {
  places: readonly Place[]
  /** A renda média em parte do salário médio: pontos nos Censos, estimativa entre eles. */
  share: readonly RisePoint[]
  years: readonly [number, number]
}

/** Todos os contratos: a renda média em percentagem do salário médio, um painel por local, à mesma escala. */
export function createStockRentsPlotOptions(
  { places, share, years }: StockRentsOptions,
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const { rows, facet } = panelGrid(places, width)
  const tens = Math.ceil(Math.max(...share.map((point) => point.value)) * 10)
  const ticks = Array.from({ length: tens + 1 }, (_, index) => index / 10)
  const at = { ...facet, x: 'year', y: 'value' } as const
  const tipRows = share.map((point) => ({
    ...point,
    title: `${point.place}, ${point.year}\n${wholeShare(point.value)} do salário médio${point.estimated ? ' (estimativa)' : ''}`,
  }))

  return {
    ...panelLayout(width, rows, 54),
    x: { domain: [...years], axis: null },
    y: {
      domain: [0, tens / 10],
      ticks,
      tickFormat: wholeShare,
      tickSize: 0,
      label: null,
    },
    marks: [
      Plot.ruleY(
        places.flatMap((place) => ticks.map((y) => ({ place, y }))),
        {
          ...facet,
          y: 'y',
          stroke: (line: { y: number }) => (line.y === 0 ? chartColors.muted : chartColors.grid),
        },
      ),
      // Entre Censos, a renda é sempre estimada: a linha inteira vai a tracejado.
      Plot.line(share, {
        ...at,
        stroke: rentColors.stock,
        strokeWidth: 2.25,
        strokeDasharray: estimateDash,
      }),
      Plot.dot(
        share.filter((point) => !point.estimated),
        {
          ...at,
          r: narrow ? 4 : 4.5,
          fill: rentColors.stock,
          stroke: 'var(--panel, #fff)',
          strokeWidth: 1.5,
        },
      ),
      ...years.map((year, index) =>
        Plot.text(
          share.filter((point) => point.year === year),
          {
            ...at,
            text: (point: RisePoint) => wholeShare(point.value),
            textAnchor: index === 0 ? 'start' : 'end',
            dx: index === 0 ? 0 : 5,
            dy: -13,
            fontSize: 11,
            fontWeight: 700,
            fill: chartColors.text,
            stroke: 'var(--panel, #fff)',
            strokeWidth: 3,
            paintOrder: 'stroke',
          },
        ),
      ),
      ...panelYears(places, years, facet),
      ...panelHeadings(places, facet),
      Plot.tip(tipRows, Plot.pointerX({ ...at, ...tipSize(narrow), title: 'title' })),
    ],
  }
}
