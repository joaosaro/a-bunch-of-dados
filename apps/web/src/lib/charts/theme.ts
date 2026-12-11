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
/**
 * Cinzento neutro dos pontos «de fundo» (neutral-500 da marca, 3,8:1 sobre o branco). Com o azul de `chartColors.primary`
 * e o coral de `comparison`, validado com o `validate_palette.js --pairs all` sobre branco: azul e cinzento a ΔE 24,6
 * em protanopia e 25,9 com visão normal; o par mais próximo é coral e cinzento (ΔE 9,0 em protanopia, 17,5 normal),
 * acima do mínimo de 8. O azul escuro e o cinzento ficam fora da faixa de luminosidade e do mínimo de croma do
 * validador por serem, de propósito, a tinta da marca e um neutro; por isso a cor nunca é a única pista (legenda,
 * nomes e fonte na dica).
 */
export const chartNeutral = brandPalette.neutral['500']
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
 * Rampa de cinco classes para mapas de calor com o valor escrito em cada célula (blue-400, 600, 700, 800 e 900 da
 * marca), do valor mais baixo ao mais alto. Validada com o `validate_palette.js --ordinal` sobre branco (um só tom,
 * claridade a descer, a ponta clara a 2,6:1). Os passos saltam o azul do meio, onde nem o texto escuro nem o branco
 * chegam a 4,5:1: assim o valor escrito tem sempre pelo menos 5,4:1 (escuro no primeiro passo, branco nos outros,
 * `blueStepsText`).
 */
export const blueSteps = ['#85a2d4', '#49699f', '#335286', '#1f3c6e', '#112954'] as const
export const blueStepsText = [chartColors.text, '#ffffff', '#ffffff', '#ffffff', '#ffffff'] as const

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
