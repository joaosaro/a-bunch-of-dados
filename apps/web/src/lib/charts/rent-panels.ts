import * as Plot from '@observablehq/plot'

import type { InferredPoint, Place } from '../rents/rents'
import { palette } from '../brand/tokens'
import { blueRamp, chartColors } from './theme'

// Pequenos gráficos iguais, um por local, para os dois gráficos de linhas das rendas contra os salários.

/**
 * As cores dos dois lados da comparação, iguais em todos os gráficos do artigo: rendas em coral (todos os contratos no
 * tom claro, contratos novos no escuro) e salários em azul (o médio no escuro, o mediano no claro).
 */
export const rentColors = {
  stock: chartColors.comparison,
  flow: palette.coral['600'],
  wage: chartColors.primary,
  medianWage: blueRamp[1],
} as const

/** O tracejado dos valores estimados, em todos os gráficos do artigo. */
export const estimateDash = '4,3'

/** As duas metades de uma linha: troços de ano para ano, a tracejado quando uma das pontas é estimada. */
export function lineSegments<T extends { place?: Place; estimated: boolean }>(
  points: readonly T[],
): Array<{ place: T['place']; from: T; to: T; dashed: boolean }> {
  return points.slice(1).flatMap((to, index) => {
    const from = points[index]!
    return from.place === to.place
      ? [{ place: to.place, from, to, dashed: from.estimated || to.estimated }]
      : []
  })
}

/** Dois painéis por linha no telemóvel, três nos outros ecrãs. */
export const panelColumns = (width: number) => (width < 560 ? 2 : 3)

/** A posição de cada local na grelha, pela ordem da lista. */
export function panelGrid(places: readonly Place[], width: number) {
  const columns = panelColumns(width)
  const cells = places.map((place, index) => ({
    place,
    column: index % columns,
    row: Math.floor(index / columns),
  }))
  const cellOf = new Map(cells.map((cell) => [cell.place, cell]))
  return {
    cells,
    rows: Math.ceil(places.length / columns),
    facet: {
      fx: (item: { place: Place }) => cellOf.get(item.place)!.column,
      fy: (item: { place: Place }) => cellOf.get(item.place)!.row,
    },
  }
}

/** Tamanho, margens e grelha comuns. */
export function panelLayout(
  width: number,
  rows: number,
  marginLeft: number,
  panelHeight = width < 560 ? 190 : 210,
) {
  const narrow = width < 560
  return {
    width,
    height: rows * panelHeight + 50,
    marginTop: 28,
    marginRight: 14,
    marginBottom: 26,
    marginLeft,
    fx: { axis: null, padding: narrow ? 0.12 : 0.1 },
    fy: { axis: null, padding: 0.24 },
  } satisfies Plot.PlotOptions
}

/**
 * A renda média inferida depois do último Censo: faixa clara (o intervalo), linha de pontos e marcador vazio. É um desenho
 * próprio, diferente do ponto cheio (Censo) e do tracejado (estimativa entre Censos).
 */
export function inferredMarks(
  points: readonly InferredPoint[],
  facet: ReturnType<typeof panelGrid>['facet'],
): Plot.Markish[] {
  const ends = points.flatMap((point) => [
    { place: point.place, year: point.from.year, low: point.from.value, high: point.from.value },
    { place: point.place, year: point.year, low: point.low, high: point.high },
  ])
  return [
    Plot.areaY(ends, {
      ...facet,
      x: 'year',
      y1: 'low',
      y2: 'high',
      z: 'place',
      fill: rentColors.stock,
      fillOpacity: 0.22,
    }),
    Plot.link(points, {
      ...facet,
      x1: (point: InferredPoint) => point.from.year,
      y1: (point: InferredPoint) => point.from.value,
      x2: 'year',
      y2: 'value',
      stroke: rentColors.stock,
      strokeWidth: 2.25,
      strokeLinecap: 'round',
      strokeDasharray: '0.1,4.5',
    }),
    Plot.dot(points, {
      ...facet,
      x: 'year',
      y: 'value',
      r: 4,
      fill: 'var(--panel, #fff)',
      stroke: rentColors.stock,
      strokeWidth: 2,
    }),
  ]
}

/** O primeiro e o último ano por baixo de cada painel, encostados às pontas para não se colarem aos do vizinho. */
export function panelYears(
  places: readonly Place[],
  years: readonly [number, number],
  facet: ReturnType<typeof panelGrid>['facet'],
  dy = 8,
): Plot.Markish[] {
  return (['start', 'end'] as const).map((textAnchor, index) =>
    Plot.text(
      places.map((place) => ({ place, year: years[index]! })),
      {
        ...facet,
        x: 'year',
        text: (item: { year: number }) => String(item.year),
        frameAnchor: 'bottom',
        lineAnchor: 'top',
        textAnchor,
        dy,
        fontSize: 11,
        fill: 'var(--muted)',
      },
    ),
  )
}

/** O nome do local por cima do painel. */
export function panelHeadings(
  places: readonly Place[],
  facet: ReturnType<typeof panelGrid>['facet'],
): Plot.Markish[] {
  return [
    Plot.text(
      places.map((place) => ({ place })),
      {
        ...facet,
        text: 'place',
        frameAnchor: 'top-left',
        dy: -18,
        fill: chartColors.text,
        fontSize: 13,
        fontWeight: 800,
      },
    ),
  ]
}
