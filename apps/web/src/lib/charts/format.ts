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

export function formatDate(
  value: Date | number | string,
  options: Intl.DateTimeFormatOptions = { month: 'short', year: 'numeric' },
  locale = defaultLocale,
) {
  return new Intl.DateTimeFormat(locale, { timeZone: 'UTC', ...options }).format(new Date(value))
}
