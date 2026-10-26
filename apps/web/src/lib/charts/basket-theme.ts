import { formatNumber } from './format'
import { chartColors } from './theme'

/**
 * Subidas e descidas de peso no cabaz. Par coral/azul validado para daltonismo sobre fundo claro;
 * o sentido também vai sempre no texto (+/−), nunca só na cor.
 */
export const changeColors = {
  up: chartColors.comparison,
  down: '#466eb6',
} as const

export const formatPermille = (value: number, digits = 1) =>
  formatNumber(value, { minimumFractionDigits: digits, maximumFractionDigits: digits })

/** Diferença em pontos de ‰, sempre com sinal: «+24,4» ou «−41,5». */
export const formatPermilleChange = (value: number, digits = 1) =>
  `${value > 0 ? '+' : value < 0 ? '−' : ''}${formatPermille(Math.abs(value), digits)}`

/** Peso em % a partir de ‰: «22,5%». */
export const formatShare = (permille: number, digits = 1) =>
  `${formatNumber(permille / 10, { minimumFractionDigits: digits, maximumFractionDigits: digits })}%`

/** Diferença entre duas percentagens, em pontos percentuais e com sinal: «+2,4 p.p.» ou «−4,2 p.p.». */
export const formatPointChange = (points: number, digits = 1) =>
  `${points > 0 ? '+' : points < 0 ? '−' : ''}${formatNumber(Math.abs(points), { minimumFractionDigits: digits, maximumFractionDigits: digits })} p.p.`

/** Valor que já está em %: «4,8%». */
export const formatPct = (value: number, digits = 1) =>
  `${formatNumber(value, { minimumFractionDigits: digits, maximumFractionDigits: digits })}%`
