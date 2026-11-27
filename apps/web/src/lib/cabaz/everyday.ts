/**
 * Índices anuais do IPC (médias anuais, 2025 = 100) num formato compacto: um ano inicial e, por código,
 * um vetor de índices, um por ano, com null onde o INE não publica valor.
 */
export type AnnualIndexSet = {
  start: number
  end: number
  items: Record<string, { name: string; values: ReadonlyArray<number | null> }>
}

export type EverydayItem = { code: string; label: string }

export type EverydayChange = EverydayItem & {
  /** Variação de preço entre os dois anos (0,1 = 10%). */
  change: number
  /** Nome oficial da categoria do INE. */
  officialName: string
}

export function annualIndexAt(set: AnnualIndexSet, code: string, year: number): number | null {
  return set.items[code]?.values[year - set.start] ?? null
}

/** Variação de preço entre dois anos (0,1 = 10%), ou null se faltar algum índice. */
export function annualChange(
  set: AnnualIndexSet,
  code: string,
  from: number,
  to: number,
): number | null {
  const start = annualIndexAt(set, code, from)
  const end = annualIndexAt(set, code, to)
  return start && end ? end / start - 1 : null
}

/** Variação de cada coisa da lista entre dois anos, da que mais subiu para a que mais desceu. Ignora as que não têm dados. */
export function everydayChanges(
  set: AnnualIndexSet,
  items: readonly EverydayItem[],
  from: number,
  to: number,
): EverydayChange[] {
  return items
    .flatMap((item) => {
      const change = annualChange(set, item.code, from, to)
      return change === null
        ? []
        : [{ ...item, change, officialName: set.items[item.code]?.name ?? item.label }]
    })
    .sort((a, b) => b.change - a.change)
}
