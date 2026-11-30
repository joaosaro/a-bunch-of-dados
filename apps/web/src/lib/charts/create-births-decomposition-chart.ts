import * as Plot from '@observablehq/plot'

import { formatInteger } from '../format'
import { chartColors } from './theme'
import type { ChartSize } from './types'

export type EffectBar = {
  key: string
  /** O nome escrito junto à barra. */
  label: string
  value: number
  kind: 'effect' | 'total'
}

/** Inteiro com sinal tipográfico: «+3 565», «−4 596». */
export function formatSigned(value: number) {
  if (value === 0) {
    return '0'
  }
  return `${value > 0 ? '+' : '−'}${formatInteger(Math.abs(value))}`
}

const rowHeight = 62
const bandPadding = 0.45

/**
 * Barras divergentes em torno de zero: uma por efeito e uma para o total. Cada barra leva o nome escrito por cima e o
 * valor com sinal na ponta; a direção (esquerda ou direita de zero) e o sinal dizem o mesmo que a cor.
 */
export function createDecompositionPlotOptions(
  bars: readonly EffectBar[],
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const values = bars.map((bar) => bar.value)
  const low = Math.min(0, ...values)
  const high = Math.max(0, ...values)
  const pad = (high - low) * (narrow ? 0.34 : 0.26)
  const domain: [number, number] = [low < 0 ? low - pad : low, high > 0 ? high + pad : high]
  const marginTop = 6
  const marginBottom = 30
  const height = marginTop + marginBottom + bars.length * rowHeight
  const step = (height - marginTop - marginBottom) / (bars.length + bandPadding)
  const bandwidth = step * (1 - bandPadding)
  const colorOf = (bar: EffectBar) => {
    if (bar.kind === 'total') {
      return chartColors.text
    }
    return bar.value >= 0 ? chartColors.primary : chartColors.comparison
  }

  return {
    width,
    height,
    marginTop,
    marginBottom,
    marginLeft: 8,
    marginRight: 8,
    x: {
      domain,
      label: null,
      ticks: narrow ? 3 : 5,
      grid: true,
      tickFormat: (value: number) => formatSigned(value),
    },
    y: {
      type: 'band',
      domain: bars.map((bar) => bar.key),
      axis: null,
      padding: bandPadding,
    },
    marks: [
      Plot.barX(bars, {
        y: 'key',
        x1: 0,
        x2: 'value',
        fill: colorOf,
        fillOpacity: (bar: EffectBar) => (bar.kind === 'total' ? 0.9 : 0.85),
      }),
      ...[400, 700].map((fontWeight) =>
        Plot.text(
          bars.filter((bar) => (bar.kind === 'total' ? 700 : 400) === fontWeight),
          {
            y: 'key',
            x: () => domain[0],
            text: 'label',
            textAnchor: 'start',
            lineAnchor: 'bottom',
            dy: -(bandwidth / 2) - 4,
            fontSize: 12,
            fontWeight,
            fill: chartColors.text,
          },
        ),
      ),
      ...([true, false] as const).map((positive) =>
        Plot.text(
          bars.filter((bar) => bar.value >= 0 === positive),
          {
            y: 'key',
            x: 'value',
            text: (bar: EffectBar) => formatSigned(bar.value),
            textAnchor: positive ? 'start' : 'end',
            dx: positive ? 5 : -5,
            fontSize: 12,
            fontWeight: 700,
            fill: chartColors.text,
          },
        ),
      ),
      Plot.ruleX([0], { stroke: chartColors.text }),
    ],
  }
}
