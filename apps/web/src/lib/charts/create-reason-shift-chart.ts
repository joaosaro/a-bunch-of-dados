import * as Plot from '@observablehq/plot'

import { formatPct } from '../format'
import { patternDefsMark, patternFill, type PatternSpec } from './patterns'
import { chartColors } from './theme'
import type { ChartSize } from './types'

export type ReasonYear = { label: string; nonPayment: number; nonRenewal: number; other: number }
export type ReasonGap = { label: string; note: string }

export type ReasonKey = 'nonPayment' | 'other' | 'nonRenewal'

/** Ordem dos segmentos: a oposição à renovação fica no fim da barra, junto à coluna onde o seu valor vai sempre escrito. */
export const reasonOrder: readonly ReasonKey[] = ['nonPayment', 'other', 'nonRenewal']

export const reasonLabels: Record<ReasonKey, string> = {
  nonPayment: 'falta de pagamento',
  other: 'outros motivos',
  nonRenewal: 'oposição à renovação',
}

/** Cor e padrão de cada motivo: o padrão repete a distinção da cor. */
export function reasonPatterns(prefix: string): Record<ReasonKey, PatternSpec> {
  return {
    nonPayment: { id: `${prefix}-pay`, kind: 'solid', color: chartColors.primary },
    other: { id: `${prefix}-other`, kind: 'dots', color: chartColors.muted },
    nonRenewal: { id: `${prefix}-renew`, kind: 'hatch', color: chartColors.comparison },
  }
}

type Segment = { label: string; key: ReasonKey; x1: number; x2: number; share: number }

/**
 * Barras a 100%, uma por ano, com o motivo dos pedidos de despejo. Uma linha sem barras marca os anos sem dados
 * comparáveis. A percentagem vai dentro do segmento quando cabe; a da oposição à renovação vai também numa coluna à
 * direita, para se ler sempre.
 */
export function createReasonShiftPlotOptions(
  rows: readonly (ReasonYear | ReasonGap)[],
  { width }: ChartSize,
  { idPrefix }: { idPrefix: string },
): Plot.PlotOptions {
  const narrow = width < 560
  const patterns = reasonPatterns(idPrefix)
  const marginLeft = narrow ? 74 : 80
  const marginRight = narrow ? 50 : 84
  const innerWidth = width - marginLeft - marginRight
  const years = rows.filter((row): row is ReasonYear => 'nonPayment' in row)
  const gaps = rows.filter((row): row is ReasonGap => 'note' in row)
  const segments: Segment[] = years.flatMap((row) => {
    let start = 0
    return reasonOrder.map((key) => {
      const segment = { label: row.label, key, x1: start, x2: start + row[key], share: row[key] }
      start += row[key]
      return segment
    })
  })
  const fits = (segment: Segment) => ((segment.x2 - segment.x1) / 100) * innerWidth > 40

  return {
    width,
    height: rows.length * (narrow ? 34 : 38) + 58,
    marginTop: 30,
    marginLeft,
    marginRight,
    marginBottom: 28,
    x: {
      domain: [0, 100],
      label: null,
      ticks: narrow ? 3 : 5,
      tickFormat: (value: number) => `${value}%`,
    },
    y: { domain: rows.map((row) => row.label), label: null, padding: 0.22, tickSize: 0 },
    marks: [
      patternDefsMark(Object.values(patterns)),
      Plot.barX(segments, {
        x1: 'x1',
        x2: 'x2',
        y: 'label',
        fill: (segment: Segment) => patternFill(patterns[segment.key].id),
        stroke: (segment: Segment) => patterns[segment.key].color,
        strokeWidth: 1,
      }),
      Plot.text(segments.filter(fits), {
        x: (segment: Segment) => (segment.x1 + segment.x2) / 2,
        y: 'label',
        text: (segment: Segment) => formatPct(segment.share, 0),
        fill: (segment: Segment) => (segment.key === 'nonPayment' ? 'white' : chartColors.text),
        stroke: (segment: Segment) =>
          segment.key === 'nonPayment' ? 'none' : 'var(--panel, #fff)',
        strokeWidth: 3,
        paintOrder: 'stroke',
        fontWeight: 700,
        fontSize: 12,
      }),
      Plot.text(
        segments.filter((segment) => segment.key === 'nonRenewal'),
        {
          x: 100,
          y: 'label',
          text: (segment: Segment) => formatPct(segment.share, segment.share < 10 ? 1 : 0),
          textAnchor: 'start',
          dx: 6,
          fill: chartColors.text,
          fontWeight: 700,
          fontSize: 12,
        },
      ),
      Plot.text(['oposição à renovação'], {
        x: 100,
        frameAnchor: 'top',
        dy: -24,
        text: () => (narrow ? 'renov. ↓' : 'renovação ↓'),
        textAnchor: 'start',
        dx: 6,
        fill: chartColors.text,
        fontSize: 11,
      }),
      Plot.text(gaps, {
        x: 50,
        y: 'label',
        text: 'note',
        fill: chartColors.muted,
        fontStyle: 'italic',
        fontSize: 11,
        lineWidth: narrow ? 16 : 40,
      }),
    ],
  }
}
