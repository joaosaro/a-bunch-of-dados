import type { HousingPlace } from '@/lib/housing/types'

import { chartColors } from './theme'

/**
 * Cores por local, validadas para daltonismo (deutan/protan/tritan) sobre fundo claro.
 * Portugal é a referência: tinta escura e linha tracejada, nunca só cor.
 */
export const placeColors: Record<HousingPlace, string> = {
  Portugal: chartColors.text,
  Lisboa: '#d75f4b',
  Porto: '#466eb6',
  Coimbra: '#c99a1e',
}

export const placeDash: Record<HousingPlace, string | undefined> = {
  Portugal: '6,4',
  Lisboa: undefined,
  Porto: undefined,
  Coimbra: undefined,
}

/**
 * Afasta etiquetas de fim de linha que ficariam sobrepostas. Recebe posições em píxeis
 * e devolve novas posições com pelo menos `gap` píxeis entre vizinhas, mantendo a ordem.
 */
export function spreadLabelPositions(positions: readonly number[], gap: number): number[] {
  const order = positions.map((value, index) => ({ value, index })).sort((a, b) => a.value - b.value)
  const placed: number[] = []

  for (const item of order) {
    const previous = placed.at(-1)
    placed.push(previous === undefined ? item.value : Math.max(item.value, previous + gap))
  }

  // Centra o bloco empurrado para não o deixar todo a descair para um lado.
  const shift = (order.reduce((sum, item) => sum + item.value, 0) - placed.reduce((sum, value) => sum + value, 0)) / order.length
  const result = new Array<number>(positions.length)
  order.forEach((item, rank) => {
    result[item.index] = (placed[rank] ?? item.value) + shift
  })

  return result
}
