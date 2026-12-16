import * as Plot from '@observablehq/plot'

import { wholeShare, type Place, type RisePoint } from '../rents/rents'
import {
  estimateDash,
  lineSegments,
  panelGrid,
  panelHeadings,
  panelLayout,
  panelYears,
  rentColors,
} from './rent-panels'
import { chartColors } from './theme'
import { tipSize } from './tips'
import type { ChartSize } from './types'

export type LeaseShareOptions = {
  places: readonly Place[]
  /** A parte do salário médio que leva um contrato novo, na metodologia antiga e na atual do INE. */
  old: readonly RisePoint[]
  current: readonly RisePoint[]
  years: readonly [number, number]
}

/** Contratos novos: a renda em percentagem do salário médio, um painel por local, à mesma escala. */
export function createLeaseSharePlotOptions(
  { places, old, current, years }: LeaseShareOptions,
  { width }: ChartSize,
): Plot.PlotOptions {
  const { rows, facet } = panelGrid(places, width)
  const points = [...old, ...current]
  const tens = Math.ceil(Math.max(...points.map((point) => point.value)) * 10)
  const ticks = Array.from({ length: tens + 1 }, (_, index) => index / 10)
  const segments = lineSegments(current)
  type Segment = (typeof segments)[number]
  const at = { ...facet, x: 'year', y: 'value' } as const
  const label = {
    ...at,
    text: (point: RisePoint) => wholeShare(point.value),
    dy: -13,
    fontSize: 11,
    fontWeight: 700,
    fill: chartColors.text,
    stroke: 'var(--panel, #fff)',
    strokeWidth: 3,
    paintOrder: 'stroke',
  } as const
  const tipRows = points.map((point) => ({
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
      // Como no gráfico de stock contra fluxo: a metodologia antiga vai mais fina, sem emenda com a atual.
      Plot.line(old, { ...at, stroke: rentColors.flow, strokeWidth: 1.5 }),
      ...[false, true].map((dashed) =>
        Plot.link(
          segments.filter((segment) => segment.dashed === dashed),
          {
            ...facet,
            x1: (segment: Segment) => segment.from.year,
            y1: (segment: Segment) => segment.from.value,
            x2: (segment: Segment) => segment.to.year,
            y2: (segment: Segment) => segment.to.value,
            stroke: rentColors.flow,
            strokeWidth: 3.25,
            strokeDasharray: dashed ? estimateDash : undefined,
          },
        ),
      ),
      Plot.text(
        old.filter((point) => point.year === years[0]),
        // Por baixo: a linha sobe logo a seguir e passaria por trás do valor.
        { ...label, textAnchor: 'start', dy: 14 },
      ),
      Plot.text(
        current.filter((point) => point.year === years[1]),
        { ...label, textAnchor: 'end', dx: 5 },
      ),
      ...panelYears(places, years, facet),
      ...panelHeadings(places, facet),
      Plot.tip(tipRows, Plot.pointerX({ ...at, ...tipSize(width < 560), title: 'title' })),
    ],
  }
}
