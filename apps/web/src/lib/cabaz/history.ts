import type { PriceHistoryRow } from './types'

export type HistoryLevel = 'classe' | 'grupo' | 'subgrupo' | 'produto'

const levelByLength: Record<number, HistoryLevel> = {
  2: 'classe',
  3: 'grupo',
  4: 'subgrupo',
  5: 'produto',
}

export function historyLevel(code: string): HistoryLevel | 'total' {
  return code === '00' ? 'total' : (levelByLength[code.length] ?? 'produto')
}

/** Quantas vezes o preço do último ano é o de cada ano de referência (null sem índice nesse ano). */
export function multipliers(row: PriceHistoryRow): Array<number | null> {
  const last = row.values.at(-1)
  return row.values.map((value) => (value && last ? last / value : null))
}

/** Normaliza para pesquisa: minúsculas e sem acentos («Saúde» encontra «saude»). */
export function searchKey(text: string) {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
}

/**
 * Linhas a mostrar: com pesquisa, procura em todos os níveis; sem pesquisa, só o nível escolhido.
 * Ordena por código ou, com `sortYear`, pelo maior multiplicador desde esse ano (sem dados no fim).
 */
export function filterHistory(
  rows: readonly PriceHistoryRow[],
  { level, query, sortIndex }: { level: HistoryLevel; query: string; sortIndex: number | null },
): PriceHistoryRow[] {
  const key = searchKey(query.trim())
  const selected = rows.filter(
    (row) =>
      row.code !== '00' &&
      (key
        ? searchKey(row.name).includes(key) || row.code.startsWith(key)
        : historyLevel(row.code) === level),
  )

  if (sortIndex === null) {
    return selected.sort((a, b) => a.code.localeCompare(b.code))
  }

  return selected.sort(
    (a, b) => (multipliers(b)[sortIndex] ?? -1) - (multipliers(a)[sortIndex] ?? -1),
  )
}
