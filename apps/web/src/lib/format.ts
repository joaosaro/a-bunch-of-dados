const defaultLocale = 'pt-PT'

export function formatNumber(
  value: number,
  options: Intl.NumberFormatOptions = {},
  locale = defaultLocale,
) {
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 1,
    // Em pt-PT o Intl não agrupa números de 4 algarismos (1191); o texto escreve 1 191.
    useGrouping: 'always',
    ...options,
  }).format(value)
}

export function formatCompactNumber(value: number, locale = defaultLocale) {
  return formatNumber(value, { notation: 'compact', maximumFractionDigits: 1 }, locale)
}

export function formatPercent(value: number, locale = defaultLocale) {
  return new Intl.NumberFormat(locale, {
    style: 'percent',
    maximumFractionDigits: 1,
  }).format(value)
}

export function formatCurrency(
  value: number,
  currency = 'EUR',
  options: Intl.NumberFormatOptions = {},
  locale = defaultLocale,
) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
    useGrouping: 'always',
    ...options,
  }).format(value)
}

const cardinalWords = [
  'zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez',
  'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezasseis', 'dezassete', 'dezoito', 'dezanove', 'vinte',
]
const ordinalWords = ['', 'primeir', 'segund', 'terceir', 'quart', 'quint', 'sext', 'sétim', 'oitav', 'non', 'décim']

type WordOptions = { feminine?: boolean; capitalize?: boolean }

const finish = (word: string, capitalize?: boolean) => (capitalize ? word.charAt(0).toUpperCase() + word.slice(1) : word)

/**
 * Número inteiro por extenso, como se escreve no texto em PT-PT («três regras», «Quatro estão…»). Até 20; acima disso,
 * em algarismos.
 */
export function formatCountWord(value: number, { feminine = false, capitalize }: WordOptions = {}) {
  if (!Number.isInteger(value) || value < 0 || value > 20) return formatNumber(value, { maximumFractionDigits: 0 })
  const word = feminine && value === 1 ? 'uma' : feminine && value === 2 ? 'duas' : cardinalWords[value]!
  return finish(word, capitalize)
}

/** Ordinal por extenso, de 1 a 10 («terceira», «quarto»). */
export function formatOrdinalWord(value: number, { feminine = false, capitalize }: WordOptions = {}) {
  if (!Number.isInteger(value) || value < 1 || value > 10) return `${formatNumber(value, { maximumFractionDigits: 0 })}.${feminine ? 'ª' : 'º'}`
  return finish(`${ordinalWords[value]}${feminine ? 'a' : 'o'}`, capitalize)
}

export function formatDate(
  value: Date | number | string,
  options: Intl.DateTimeFormatOptions = { month: 'short', year: 'numeric' },
  locale = defaultLocale,
) {
  return new Intl.DateTimeFormat(locale, { timeZone: 'UTC', ...options }).format(new Date(value))
}

/** Número inteiro, arredondado: «1 191». */
export const formatInteger = (value: number) => formatNumber(value, { maximumFractionDigits: 0 })

/** Número com casas decimais fixas: «22,5», «3,0». */
export const formatDecimal = (value: number, digits = 1) =>
  formatNumber(value, { minimumFractionDigits: digits, maximumFractionDigits: digits })

/** Valor que já está em %: «4,8%». */
export const formatPct = (value: number, digits = 1) => `${formatDecimal(value, digits)}%`

/** Fração em %: 0,048 → «4,8%». */
export const formatRate = (value: number, digits = 1) => formatPct(value * 100, digits)

/** Peso em % a partir de ‰: «22,5%». */
export const formatShare = (permille: number, digits = 1) => formatPct(permille / 10, digits)

/** Diferença entre duas percentagens, em pontos percentuais e com sinal: «+2,4 p.p.» ou «−4,2 p.p.». */
export const formatPointChange = (points: number, digits = 1) =>
  `${points > 0 ? '+' : points < 0 ? '−' : ''}${formatDecimal(Math.abs(points), digits)} p.p.`

/** Lista em PT-PT: «a, b e c». */
export const formatList = (items: readonly string[]) =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} e ${items.at(-1)}`
