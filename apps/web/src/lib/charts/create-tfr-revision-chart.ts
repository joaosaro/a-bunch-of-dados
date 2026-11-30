import * as Plot from '@observablehq/plot'

import { formatDecimal } from '../format'
import { chartColors } from './theme'
import type { ChartSize } from './types'

export type RevisionPoint = {
  year: number
  /** O valor antes da revisão (nulo se o ano já saiu com as estimativas novas). */
  before: number | null
  /** O outro valor publicado para o mesmo ano antes da revisão, quando as fontes divergem. */
  beforeAlt: number | null
  after: number
  /** Texto do valor «antes» (por exemplo, «1,42–1,43 (a confirmar)»). */
  beforeLabel?: string
}

/**
 * ISF antes e depois da revisão das estimativas de população, um ano por coluna: círculo oco para «antes», cheio
 * para «depois», ligados por um segmento. O eixo não começa em zero (e diz-o na escala).
 */
export function createTfrRevisionPlotOptions(
  points: readonly RevisionPoint[],
  { width }: ChartSize,
  { domain }: { domain: readonly [number, number] },
): Plot.PlotOptions {
  const narrow = width < 560
  const from = points[0]!.year
  const to = points.at(-1)!.year
  const withBefore = points.filter(
    (point): point is RevisionPoint & { before: number } => point.before !== null,
  )
  const withAlt = withBefore.filter((point) => point.beforeAlt !== null)

  return {
    width,
    height: narrow ? 300 : 330,
    marginTop: 18,
    marginBottom: 30,
    marginLeft: narrow ? 40 : 48,
    marginRight: 12,
    x: {
      domain: [from - 0.6, to + 0.6],
      label: null,
      ticks: points.map((point) => point.year),
      tickFormat: (year: number) => String(year),
    },
    y: {
      domain: [...domain],
      label: null,
      ticks: 6,
      grid: true,
      tickFormat: (value: number) => formatDecimal(value, 2),
    },
    marks: [
      Plot.ruleX(withBefore, {
        x: 'year',
        y1: 'before',
        y2: 'after',
        stroke: chartColors.muted,
        strokeWidth: 2,
      }),
      // Dois valores publicados para o mesmo ano: um pequeno intervalo.
      Plot.ruleX(withAlt, {
        x: 'year',
        y1: 'beforeAlt',
        y2: 'before',
        stroke: chartColors.text,
        strokeWidth: 7,
        strokeOpacity: 0.35,
        strokeLinecap: 'round',
      }),
      Plot.dot(withBefore, {
        x: 'year',
        y: 'before',
        r: 5,
        fill: 'var(--panel, #fff)',
        stroke: chartColors.text,
        strokeWidth: 2,
      }),
      Plot.dot(points, {
        x: 'year',
        y: 'after',
        r: 5,
        fill: chartColors.primary,
        stroke: 'var(--panel, #fff)',
        strokeWidth: 1.5,
      }),
      Plot.text(withBefore, {
        x: 'year',
        y: (point: RevisionPoint & { before: number }) =>
          Math.max(point.before, point.beforeAlt ?? 0),
        text: (point: RevisionPoint & { before: number }) =>
          point.beforeLabel ?? formatDecimal(point.before, 2),
        lineAnchor: 'bottom',
        dy: -10,
        lineWidth: narrow ? 6 : 9,
        fontSize: 11,
        fontWeight: 700,
        fill: chartColors.text,
        stroke: 'var(--panel, #fff)',
        strokeWidth: 3,
        paintOrder: 'stroke',
      }),
      Plot.text(points, {
        x: 'year',
        y: 'after',
        text: (point: RevisionPoint) => formatDecimal(point.after, 2),
        lineAnchor: 'top',
        dy: 10,
        fontSize: 11,
        fontWeight: 700,
        fill: chartColors.primary,
        stroke: 'var(--panel, #fff)',
        strokeWidth: 3,
        paintOrder: 'stroke',
      }),
    ],
  }
}
