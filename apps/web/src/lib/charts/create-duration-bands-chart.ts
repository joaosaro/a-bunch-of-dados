import * as Plot from '@observablehq/plot'

import { formatDecimal, formatPct } from '../format'
import { chartColors } from './theme'
import type { ChartSize } from './types'

export type BandColumn = { label: string; share: number }

/**
 * Colunas com a percentagem de processos em cada escalão de duração. As colunas têm a mesma largura porque são
 * categorias (os escalões têm larguras diferentes): não se desenha uma densidade que os dados não dão.
 */
export function createDurationBandsPlotOptions(
  columns: readonly BandColumn[],
  { width }: ChartSize,
  { yMax, comparison }: { yMax: number; comparison: boolean },
): Plot.PlotOptions {
  const narrow = width < 560
  return {
    width,
    height: narrow ? 230 : 260,
    marginTop: 24,
    marginLeft: narrow ? 36 : 44,
    marginRight: 12,
    marginBottom: narrow ? 44 : 36,
    x: { domain: columns.map((column) => column.label), label: null, padding: 0.18 },
    y: {
      domain: [0, yMax],
      label: '% dos processos',
      ticks: 4,
      grid: true,
      tickFormat: (value: number) => `${value}%`,
    },
    marks: [
      Plot.axisX({ lineWidth: narrow ? 4 : 9, fontSize: 11, tickSize: 0 }),
      Plot.barY(columns, {
        x: 'label',
        y: 'share',
        fill: comparison ? chartColors.muted : chartColors.primary,
        fillOpacity: comparison ? 0.7 : 1,
      }),
      Plot.text(columns, {
        x: 'label',
        y: 'share',
        text: (column: BandColumn) => formatPct(column.share, 0),
        dy: -8,
        fontSize: 12,
        fontWeight: 700,
        fill: chartColors.text,
      }),
      Plot.ruleY([0], { stroke: chartColors.muted }),
    ],
  }
}

export type MedianRuler = {
  /** Escalão onde cai a mediana, em meses (sem interpolação). */
  medianBand: readonly [number, number]
  /** Média oficial da DGPJ, em meses. */
  mean: number
  max: number
}

/**
 * Régua de meses por baixo das colunas: uma faixa sombreada com o escalão onde cai a mediana e um ponto com a média
 * oficial. Mostra que a média fica acima do processo do meio sem inventar um ponto para a mediana.
 */
export function createMedianRulerPlotOptions(
  { medianBand, mean, max }: MedianRuler,
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const marginLeft = narrow ? 36 : 44
  const marginRight = 16
  const innerWidth = width - marginLeft - marginRight
  const meanX = marginLeft + (mean / max) * innerWidth
  // O rótulo da média não sai do gráfico: encosta à direita quando o ponto está perto do fim.
  let meanAnchor: 'start' | 'middle' | 'end' = 'middle'
  if (meanX > width - 90) {
    meanAnchor = 'end'
  } else if (meanX < marginLeft + 70) {
    meanAnchor = 'start'
  }
  const [from, to] = medianBand
  return {
    width,
    height: 118,
    marginTop: 0,
    marginLeft,
    marginRight,
    marginBottom: 34,
    x: {
      domain: [0, max],
      label: 'meses desde a entrada em tribunal →',
      labelAnchor: 'left',
      labelOffset: 30,
      ticks: narrow ? 5 : 8,
    },
    y: { type: 'identity', axis: null },
    marks: [
      Plot.rectX([{ from, to }], {
        x1: 'from',
        x2: 'to',
        y1: 22,
        y2: 54,
        fill: chartColors.primary,
        fillOpacity: 0.22,
        stroke: chartColors.primary,
        strokeDasharray: '3,2',
      }),
      Plot.text([{ from, to }], {
        x: 'from',
        y: 14,
        text: () => (narrow ? 'a mediana fica aqui' : 'a mediana fica neste intervalo'),
        textAnchor: 'start',
        fontSize: 11,
        fontWeight: 700,
        fill: chartColors.primary,
      }),
      Plot.ruleY([38], { stroke: chartColors.grid }),
      Plot.dot([{ mean }], {
        x: 'mean',
        y: 38,
        r: 6,
        fill: chartColors.comparison,
        stroke: 'var(--panel, #fff)',
        strokeWidth: 1.5,
      }),
      Plot.text([{ mean }], {
        x: 'mean',
        y: 70,
        text: (d: { mean: number }) => `média oficial: ${formatDecimal(d.mean)} meses`,
        textAnchor: meanAnchor,
        fontSize: 11,
        fontWeight: 700,
        fill: chartColors.text,
      }),
    ],
  }
}
