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
