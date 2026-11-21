/**
 * Regras e contas da série «Lei das rendas». Sem React: servem o artigo, os gráficos e os testes.
 */

export type ArticleStatus = 'igual' | 'alterado' | 'muito alterado' | 'revogado'

export const articleStatuses: readonly ArticleStatus[] = ['igual', 'alterado', 'muito alterado', 'revogado']

export const articleStatusLabels: Record<ArticleStatus, string> = {
  igual: 'Igual ou quase (90% ou mais do texto)',
  alterado: 'Alterado (50% a 90%)',
  'muito alterado': 'Muito alterado (menos de 50%)',
  revogado: 'Revogado',
}

export type SurvivalInput = { status: ArticleStatus; firstChangedBy: string | null }

export type SurvivalSummary = {
  total: number
  byStatus: Record<ArticleStatus, number>
  /** Iguais ou quase: 90% ou mais do texto de 2012 continua em vigor. */
  surviving: number
  /** Artigos que alguma lei posterior mudou (mais do que o ruído da comparação). */
  changed: number
  /** Artigos que nenhuma lei posterior mudou. */
  untouched: number
  /** Quem mexeu primeiro em cada artigo alterado, do mais frequente para o menos. */
  firstChangers: ReadonlyArray<{ diploma: string; count: number }>
}

export function summarizeSurvival(articles: readonly SurvivalInput[]): SurvivalSummary {
  const byStatus = Object.fromEntries(articleStatuses.map((status) => [status, 0])) as Record<ArticleStatus, number>
  const changers = new Map<string, number>()
  for (const article of articles) {
    byStatus[article.status] += 1
    if (article.firstChangedBy) changers.set(article.firstChangedBy, (changers.get(article.firstChangedBy) ?? 0) + 1)
  }
  const changed = [...changers.values()].reduce((sum, count) => sum + count, 0)
  return {
    total: articles.length,
    byStatus,
    surviving: byStatus.igual,
    changed,
    untouched: articles.length - changed,
    firstChangers: [...changers.entries()]
      .map(([diploma, count]) => ({ diploma, count }))
      .sort((a, b) => b.count - a.count || a.diploma.localeCompare(b.diploma)),
  }
}

export type UnitCell<T> = T & { column: number; row: number; group: number }

/**
 * Dispõe itens num gráfico de unidades: um bloco por grupo, lado a lado, cada bloco com `columns` colunas, preenchido
 * de baixo para cima. Devolve as coordenadas de cada quadrado e o número de linhas do bloco mais alto.
 */
export function layoutUnits<T>(groups: ReadonlyArray<readonly T[]>, columns: number): { cells: UnitCell<T>[]; rows: number } {
  const cells: UnitCell<T>[] = []
  let rows = 0
  groups.forEach((items, group) => {
    items.forEach((item, index) => {
      const row = Math.floor(index / columns)
      cells.push({ ...item, group, column: index % columns, row })
      rows = Math.max(rows, row + 1)
    })
  })
  return { cells, rows }
}

export type RealRentPoint = { year: number; realRent: number }

/** Variação, em %, entre dois anos de uma série. */
export function changeBetween(series: readonly RealRentPoint[], from: number, to: number): number {
  const start = series.find((point) => point.year === from)
  const end = series.find((point) => point.year === to)
  if (!start || !end) throw new Error(`Faltam anos na série: ${from} ou ${to}`)
  return (end.realRent / start.realRent - 1) * 100
}

export function extreme(series: readonly RealRentPoint[], kind: 'max' | 'min', from = -Infinity, to = Infinity): RealRentPoint {
  const window = series.filter((point) => point.year >= from && point.year <= to)
  if (window.length === 0) throw new Error('Série vazia')
  return window.reduce((best, point) => ((kind === 'max' ? point.realRent > best.realRent : point.realRent < best.realRent) ? point : best))
}

/** O último ano em que a renda real esteve pelo menos ao nível de `level`, antes de `before`. */
export function lastYearAtOrAbove(series: readonly RealRentPoint[], level: number, before: number): number | null {
  const years = series.filter((point) => point.year < before && point.realRent >= level)
  return years.length ? years[years.length - 1]!.year : null
}

export type MechanismStatus = 'em vigor' | 'revertido' | 'revertido em parte'
export type ProposalStatus = 'repõe 2012' | 'repõe em parte' | 'não mexe' | 'vai além'

export function tally<T extends string>(values: readonly T[]): Record<T, number> {
  return values.reduce(
    (counts, value) => {
      counts[value] = (counts[value] ?? 0) + 1
      return counts
    },
    {} as Record<T, number>,
  )
}

export type DeadlineStep = { date: string; deadline: string | null; kind: 'prazo' | 'suspenso' | 'nunca' }

/**
 * Para cada lei que adiou o prazo, quantos meses faltavam para o prazo anterior chegar. Um valor positivo quer dizer
 * que o adiamento chegou antes do fim do prazo que estava em vigor.
 */
export function monthsBeforeDeadline(steps: readonly DeadlineStep[]): ReadonlyArray<{ date: string; months: number | null }> {
  return steps.slice(1).map((step, index) => {
    const previous = steps[index]!.deadline
    if (!previous) return { date: step.date, months: null }
    return { date: step.date, months: monthsBetween(step.date, previous) }
  })
}

/** Meses inteiros de `from` até `to` (datas ISO). */
export function monthsBetween(from: string, to: string): number {
  const [fy, fm, fd] = from.split('-').map(Number) as [number, number, number]
  const [ty, tm, td] = to.split('-').map(Number) as [number, number, number]
  return (ty - fy) * 12 + (tm - fm) - (td < fd ? 1 : 0)
}

/** Data ISO → Date em UTC, a meio do dia (evita mudanças de dia com o fuso horário). */
export function isoDate(value: string): Date {
  const [year, month, day] = value.split('-').map(Number) as [number, number, number]
  return new Date(Date.UTC(year, month - 1, day, 12))
}
