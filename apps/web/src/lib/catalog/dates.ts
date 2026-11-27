const months = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
] as const

/** «23 de novembro de 2026» → «2026-11-23». Falha alto se o texto não for desta forma. */
export function parsePostDate(text: string): string {
  const match = /^(\d{1,2}) de ([a-zç]+) de (\d{4})$/.exec(text.trim())
  const month = match ? months.indexOf(match[2] as (typeof months)[number]) : -1
  if (!match || month < 0) {
    throw new Error(`Data de artigo inválida: «${text}»`)
  }
  return `${match[3]}-${String(month + 1).padStart(2, '0')}-${match[1]!.padStart(2, '0')}`
}

/** «2026-11-23» → «23 nov 2026». */
export function shortDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number)
  return `${day} ${months[month! - 1]!.slice(0, 3)} ${year}`
}

/** «2026-11-23» → «23 de novembro de 2026». */
export function longDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number)
  return `${day} de ${months[month! - 1]} de ${year}`
}

export const daysBetween = (fromIso: string, toIso: string) =>
  Math.round((Date.parse(`${toIso}T00:00:00Z`) - Date.parse(`${fromIso}T00:00:00Z`)) / 86_400_000)
