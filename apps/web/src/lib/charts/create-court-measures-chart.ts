import * as Plot from '@observablehq/plot'

import type { MeasurePair } from '@/lib/evictions/evictions'

import { chartColors } from './theme'
import { formatDecimal } from '../format'
import type { ChartSize } from './types'

export type CourtMeasureLabels = { main: string; other: string }

/** Valor da série principal (meses inteiros, como a PORDATA os publica) e da outra medida (uma casa decimal). */
export const formatMainMeasure = (value: number) =>
  formatDecimal(value, Number.isInteger(value) ? 0 : 1)
export const formatOtherMeasure = (value: number) => formatDecimal(value, 1)

/** Frase para leitores de ecrã: os pares, ano a ano. */
export function describeCourtMeasures(pairs: readonly MeasurePair[], labels: CourtMeasureLabels) {
  return pairs
    .map(
      (row) =>
        `${row.year}: ${labels.main} ${formatMainMeasure(row.main)} meses, ${labels.other} ${formatOtherMeasure(row.other)}.`,
    )
    .join(' ')
}

/**
 * «Haltere» das duas medidas oficiais da duração em tribunal: uma linha por ano, círculo cheio para a série principal e
 * losango vazio para a outra medida, ligados por um traço. O valor vai junto de cada marca (a medida mais alta à direita,
 * a mais baixa à esquerda) e os nomes das séries por cima da primeira linha, para não depender da cor. Não depende de React.
 */
export function createCourtMeasuresPlotOptions(
  pairs: readonly MeasurePair[],
  labels: CourtMeasureLabels,
  { width }: ChartSize,
): Plot.PlotOptions {
  const xMax = Math.ceil(Math.max(...pairs.flatMap((row) => [row.main, row.other])) / 5) * 5
  const years = pairs.map((row) => String(row.year))
  const first = pairs.slice(0, 1)
  const high = (row: MeasurePair) => Math.max(row.main, row.other)
  const low = (row: MeasurePair) => Math.min(row.main, row.other)
  const valueText = (row: MeasurePair, which: 'high' | 'low') => {
    const mainIsHigh = row.main >= row.other
    return (which === 'high') === mainIsHigh
      ? formatMainMeasure(row.main)
      : formatOtherMeasure(row.other)
  }
  const y = (row: MeasurePair) => String(row.year)

  return {
    width,
    height: pairs.length * 44 + 76,
    marginTop: 40,
    marginRight: 34,
    marginBottom: 40,
    marginLeft: 44,
    x: {
      domain: [0, xMax],
      label: 'meses, em média →',
      labelAnchor: 'right',
      ticks: Math.max(2, Math.round(xMax / 5)),
      grid: true,
    },
    y: { domain: years, label: null, tickSize: 0, padding: 0.5 },
    marks: [
      Plot.link(pairs, {
        x1: 'other',
        x2: 'main',
        y1: y,
        y2: y,
        stroke: chartColors.muted,
        strokeWidth: 2,
      }),
      Plot.dot(pairs, {
        x: 'main',
        y,
        r: 6,
        symbol: 'circle',
        fill: chartColors.primary,
        stroke: chartColors.primary,
      }),
      Plot.dot(pairs, {
        x: 'other',
        y,
        r: 6,
        symbol: 'diamond',
        fill: 'var(--panel, #fff)',
        stroke: chartColors.text,
        strokeWidth: 2,
      }),
      Plot.text(pairs, {
        x: high,
        y,
        text: (row: MeasurePair) => valueText(row, 'high'),
        dx: 11,
        textAnchor: 'start',
        fill: chartColors.text,
        fontWeight: 700,
      }),
      Plot.text(pairs, {
        x: low,
        y,
        text: (row: MeasurePair) => valueText(row, 'low'),
        dx: -11,
        textAnchor: 'end',
        fill: chartColors.text,
        fontWeight: 700,
      }),
      // Nomes das séries por cima da primeira linha, centrados em cada marca.
      Plot.text(first, {
        x: (row: MeasurePair) => row.main,
        y,
        text: () => labels.main,
        dy: -17,
        textAnchor: 'middle',
        fill: chartColors.text,
        fontSize: 11,
      }),
      Plot.text(first, {
        x: (row: MeasurePair) => row.other,
        y,
        text: () => labels.other,
        dy: -17,
        textAnchor: 'middle',
        fill: chartColors.text,
        fontSize: 11,
      }),
      Plot.ruleX([0], { stroke: chartColors.muted }),
    ],
  }
}
