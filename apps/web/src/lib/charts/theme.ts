import * as Plot from '@observablehq/plot'
import type { PlotOptions } from '@observablehq/plot'

import { palette as brandPalette } from '@/lib/brand/tokens'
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
 * Cor pelo ano (espiral de temperatura): frio no passado, quente no presente, com as cores que o artigo já usa.
 * Azul-900 da marca em 1931, o azul das mínimas da comparação (`#3d6ab0`) em 1960 e o laranja das máximas (coral-500)
 * em 2026, interpolados em OKLab. A luminosidade sobe sempre (L 0,29 → 0,65); as três âncoras distinguem-se também
 * em daltonismo; todo o gradiente tem pelo menos 3,4:1 de contraste sobre o branco. Validado com `year-color.test.ts`.
 */
export const yearColorStops = [
  [1931, brandPalette.blue['900']],
  [1960, '#3d6ab0'],
  [2026, brandPalette.coral['500']],
] as const

/**
 * Rampa ordinal azul de quatro passos (blue-400, 500, 700 e 900 da marca), do valor mais baixo ao mais alto. Validada
 * com o `validate_palette.js --ordinal` sobre branco: um só tom, claridade a descer, a ponta clara a 2,6:1. O texto
 * escrito por cima vai escuro no primeiro passo e branco nos outros (`blueRampText`).
 */
export const blueRamp = ['#85a2d4', '#6283bb', '#335286', '#112954'] as const
export const blueRampText = [chartColors.text, '#ffffff', '#ffffff', '#ffffff'] as const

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
