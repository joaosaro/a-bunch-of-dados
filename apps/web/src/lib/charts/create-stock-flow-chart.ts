import * as Plot from '@observablehq/plot'

import { formatInteger } from '../format'
import type { EuroPoint, InferredPoint, Place } from '../rents/rents'
import {
  estimateDash,
  inferredMarks,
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

export type StockFlowOptions = {
  places: readonly Place[]
  /** A renda de todos os contratos: pontos nos Censos e, se houver, estimativas entre eles (a tracejado). */
  stock: readonly EuroPoint[]
  /** A renda de todos os contratos inferida depois do último Censo, com intervalo. */
  inferred: readonly InferredPoint[]
  /** A renda de um contrato novo, na metodologia antiga e na atual. */
  old: readonly EuroPoint[]
  current: readonly EuroPoint[]
  /** O salário médio por mês, quando a vista o compara com as rendas. */
  wage?: readonly EuroPoint[]
  years: readonly [number, number]
  /** O topo do eixo, igual nas duas vistas (reais e nominais) para o botão mostrar a diferença. */
  top: number
}

const euros = (value: number) => `${formatInteger(value)} €`

/** Stock contra fluxo, em euros por mês, um painel por local e a mesma escala em todos. */
export function createStockFlowPlotOptions(
  { places, stock, inferred, old, current, wage = [], years, top }: StockFlowOptions,
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const { rows, facet } = panelGrid(places, width)
  const step = wage.length > 0 ? 1000 : 400
  const ticks = Array.from({ length: Math.floor(top / step) + 1 }, (_, index) => index * step)
  const wageSegments = lineSegments(wage)
  type Segment = (typeof wageSegments)[number]
  const grid = places.flatMap((place) => ticks.map((y) => ({ place, y })))
  const census = stock.filter((point) => !point.estimated)
  const at = { x: 'year', y: 'euros' } as const
  const label = {
    ...facet,
    ...at,
    text: (point: EuroPoint) => euros(point.euros),
    fontSize: 11,
    fontWeight: 700,
    fill: chartColors.text,
    stroke: 'var(--panel, #fff)',
    strokeWidth: 3,
    paintOrder: 'stroke',
  } as const
  const tipRows = [
    ...stock.map((point) => ({
      ...point,
      title: `${point.place}, ${point.year}\nTodos os contratos: ${euros(point.euros)}${point.estimated ? ' (estimativa)' : ''}`,
    })),
    ...[...old, ...current].map((point) => ({
      ...point,
      title: `${point.place}, ${point.year}\nContrato novo: ${euros(point.euros)}`,
    })),
    ...wage.map((point) => ({
      ...point,
      title: `${point.place}, ${point.year}\nSalário médio: ${euros(point.euros)}${point.estimated ? ' (estimativa)' : ''}`,
    })),
    ...inferred.map((point) => ({
      place: point.place,
      year: point.year,
      euros: point.value,
      title: `${point.place}, ${point.year}\nTodos os contratos: cerca de ${euros(point.value)}\nInferência nossa, entre ${euros(point.low)} e ${euros(point.high)}`,
    })),
  ]
  // Sem estimativas entre Censos, a linha só liga os pontos: cheia e fina, para o tracejado ficar para a inferência.
  const joinsCensuses = census.length === stock.length
  const lastCensus = Math.max(...census.map((point) => point.year))
  // O rótulo do último Censo fica por baixo da linha que sobe até ele: à altura que ela tem onde o rótulo começa.
  const labelYears = 5
  const belowLine = (point: EuroPoint) => {
    const before = census.filter((item) => item.place === point.place && item.year < point.year)
    const previous = before.at(-1)
    if (!previous) {
      return point.euros
    }
    const slope = (point.euros - previous.euros) / (point.year - previous.year)
    return point.euros - Math.max(0, slope) * labelYears
  }

  return {
    ...panelLayout(width, rows, 48, narrow ? 240 : 250),
    x: { domain: [...years], axis: null },
    y: {
      domain: [0, top],
      ticks,
      tickFormat: (value: number) => formatInteger(value),
      tickSize: 0,
      label: null,
    },
    marks: [
      Plot.ruleY(grid, {
        ...facet,
        y: 'y',
        stroke: (line: { y: number }) => (line.y === 0 ? chartColors.muted : chartColors.grid),
      }),
      ...[false, true].map((dashed) =>
        Plot.link(
          wageSegments.filter((segment) => segment.dashed === dashed),
          {
            ...facet,
            x1: (segment: Segment) => segment.from.year,
            y1: (segment: Segment) => segment.from.euros,
            x2: (segment: Segment) => segment.to.year,
            y2: (segment: Segment) => segment.to.euros,
            stroke: rentColors.wage,
            strokeWidth: 2.25,
            strokeDasharray: dashed ? estimateDash : undefined,
          },
        ),
      ),
      ...inferredMarks(inferred, facet),
      Plot.line(stock, {
        ...facet,
        ...at,
        stroke: rentColors.stock,
        strokeWidth: joinsCensuses ? 1.5 : 2.25,
        strokeDasharray: joinsCensuses ? undefined : estimateDash,
      }),
      Plot.dot(census, {
        ...facet,
        ...at,
        r: narrow ? 4 : 4.5,
        fill: rentColors.stock,
        stroke: 'var(--panel, #fff)',
        strokeWidth: 1.5,
      }),
      // A metodologia antiga vai mais fina: vê-se onde muda sem encher os painéis de pontos.
      Plot.line(old, { ...facet, ...at, stroke: rentColors.flow, strokeWidth: 1.5 }),
      Plot.line(current, { ...facet, ...at, stroke: rentColors.flow, strokeWidth: 3.25 }),
      Plot.text(
        stock.filter((point) => point.year === years[0]),
        { ...label, textAnchor: 'start', dy: narrow ? -20 : -18 },
      ),
      // No telemóvel não cabe ao lado do rótulo de 2025: o valor do último Censo fica na tabela e ao tocar no ponto.
      Plot.text(
        stock.filter((point) => !narrow && point.year === lastCensus),
        {
          ...label,
          y: belowLine,
          lineAnchor: 'top',
          textAnchor: 'end',
          dx: -18,
          dy: 5,
        },
      ),
      Plot.text(inferred, {
        ...label,
        // Por baixo do último Censo, para não tapar o ponto nem a linha; em duas linhas, para caber ao lado.
        y: (point: InferredPoint) => point.from.value,
        // Com o salário, a escala é maior e só cabe uma linha entre a renda e o eixo.
        text: (point: InferredPoint) =>
          wage.length > 0 ? `≈ ${euros(point.value)}` : `inferência\n≈ ${euros(point.value)}`,
        lineAnchor: 'top',
        textAnchor: 'end',
        dx: 6,
        dy: narrow ? 12 : 10,
      }),
      Plot.text(
        current.filter((point) => point.year === years[1]),
        { ...label, textAnchor: 'end', dx: 6, dy: -12 },
      ),
      Plot.text(
        wage.filter((point) => point.year === years[0]),
        { ...label, textAnchor: 'start', dy: -13 },
      ),
      Plot.text(
        wage.filter((point) => point.year === years[1]),
        { ...label, textAnchor: 'end', dx: 6, dy: -12 },
      ),
      ...panelYears(places, years, facet),
      ...panelHeadings(places, facet),
      Plot.tip(
        tipRows,
        Plot.pointer({ ...facet, ...at, ...tipSize(narrow), title: 'title', maxRadius: 60 }),
      ),
    ],
  }
}
