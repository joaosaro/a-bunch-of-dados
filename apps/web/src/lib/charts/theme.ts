import * as Plot from '@observablehq/plot'
import type { PlotOptions } from '@observablehq/plot'

import type { HousingPlace } from '@/lib/housing/types'

export const chartColors = {
  primary: 'var(--chart-primary)',
  comparison: 'var(--chart-comparison)',
  highlight: 'var(--chart-highlight)',
  grid: 'var(--chart-grid)',
  muted: 'var(--chart-muted)',
  text: 'var(--chart-text)',
} as const

/**
 * Cores sem token CSS, usadas onde o par coral/teal não chega. Validadas para daltonismo sobre fundo claro.
 */
export const chartBlue = '#49699f'
export const chartGold = '#c99a1e'

/**
 * Subidas e descidas. Par coral/azul validado para daltonismo sobre fundo claro;
 * o sentido também vai sempre no texto (+/−), nunca só na cor.
 */
export const changeColors = {
  up: chartColors.comparison,
  down: chartBlue,
} as const

/**
 * Cores por local, validadas para daltonismo (deutan/protan/tritan) sobre fundo claro.
 * Portugal é a referência: tinta escura e linha tracejada, nunca só cor.
 */
export const placeColors: Record<HousingPlace, string> = {
  Portugal: chartColors.text,
  Lisboa: '#e0654c',
  Porto: chartBlue,
  Coimbra: chartGold,
}

export const placeDash: Record<HousingPlace, string | undefined> = {
  Portugal: '6,4',
  Lisboa: undefined,
  Porto: undefined,
  Coimbra: undefined,
}

export function chartMargins(width: number) {
  const narrow = width < 560

  return {
    marginTop: narrow ? 30 : 36,
    marginRight: narrow ? 52 : 72,
    marginBottom: 48,
    marginLeft: narrow ? 48 : 58,
  }
}

export function withChartTheme(options: PlotOptions): PlotOptions {
  return {
    style: {
      background: 'transparent',
      color: chartColors.text,
      fontFamily: 'inherit',
      fontSize: '12px',
    },
    ...options,
  }
}

/** Creates Plot's native SVG/HTML output without depending on React. */
export function createPlotChart(options: PlotOptions): HTMLElement | SVGSVGElement {
  return Plot.plot(withChartTheme(options))
}
