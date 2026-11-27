/**
 * Regras e contas da série «Lei das rendas». Sem React: servem o artigo, os gráficos e os testes.
 */

import { formatCountWord, formatDate, formatList } from '../format'

export type ArticleStatus = 'igual' | 'alterado' | 'muito alterado' | 'revogado'

export const articleStatuses: readonly ArticleStatus[] = [
  'igual',
  'alterado',
  'muito alterado',
  'revogado',
]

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
  const byStatus = Object.fromEntries(articleStatuses.map((status) => [status, 0])) as Record<
    ArticleStatus,
    number
  >
  const changers = new Map<string, number>()
  for (const article of articles) {
    byStatus[article.status] += 1
    if (article.firstChangedBy) {
      changers.set(article.firstChangedBy, (changers.get(article.firstChangedBy) ?? 0) + 1)
    }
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

export type ArticleRef = { host: string; article: string }

/** Artigos do procedimento especial de despejo que a Lei 31/2012 acrescentou ao NRAU (15.º-A a 15.º-S). */
export function isEvictionProcedure({ host, article }: ArticleRef): boolean {
  return host === 'NRAU' && /^Artigo 15\.º-[A-Z]+$/.test(article)
}

export type ChangeHistory = ArticleRef & {
  firstChangedBy: string | null
  lastChangedBy: string | null
  changes: number
}

/** Dos artigos que `diploma` mudou primeiro, quantos voltaram a ser mudados depois por outra lei. */
export function changedAgainAfter(
  articles: readonly ChangeHistory[],
  diploma: string,
): { first: number; again: number } {
  const first = articles.filter((article) => article.firstChangedBy === diploma)
  return {
    first: first.length,
    again: first.filter((article) => article.lastChangedBy !== diploma).length,
  }
}

/** Os artigos mais vezes mudados, do mais para o menos; inclui todos os que empatam com o último. */
export function mostChanged<T extends ChangeHistory>(articles: readonly T[], limit: number): T[] {
  const sorted = [...articles].sort((a, b) => b.changes - a.changes)
  const cut = sorted[limit - 1]?.changes ?? 0
  return sorted
    .filter((article, index) => index < limit || article.changes === cut)
    .filter((article) => article.changes > 0)
}

export type DiplomaCount = { diploma: string; year: number; total: number }

// Como a PGDL os escreve: «Retificação n.º 7/2019», «Rect. n.º 24/2006», «Declaração de 30/11 de 1990».
const rectification = /^(Retifica|Rectifica|Rect\.|Declaração)/

/** Retificações e declarações: corrigem o texto de outro diploma, não são leis novas. */
export function isRectification(diploma: string): boolean {
  return rectification.test(diploma)
}

/** Diplomas entre dois anos (inclusive): quantos, quantos são retificações e que anos ficaram sem nenhum. */
export function diplomasBetween(rows: readonly DiplomaCount[], from: number, to: number) {
  const inRange = rows.filter((row) => row.year >= from && row.year <= to)
  const years = new Set(inRange.map((row) => row.year))
  const emptyYears: number[] = []
  for (let year = from; year <= to; year += 1) {
    if (!years.has(year)) {
      emptyYears.push(year)
    }
  }
  return {
    total: inRange.length,
    rectifications: inRange.filter((row) => isRectification(row.diploma)).length,
    emptyYears,
  }
}

/** Posição de um diploma pelo número de versões que escreveu (1 = o que escreveu mais). */
export function rankByVersions(rows: readonly DiplomaCount[], diploma: string): number {
  const own = rows.find((row) => row.diploma === diploma)
  if (!own) {
    throw new Error(`Diploma em falta: ${diploma}`)
  }
  return rows.filter((row) => row.total > own.total).length + 1
}

export type IndexYear = { year: number; cpi: number }

/** Anos entre `from` e `to` em que o índice subiu mais de `threshold` % face ao ano anterior. */
export function yearsWithGrowthAbove(
  series: readonly IndexYear[],
  threshold: number,
  from: number,
  to: number,
): number[] {
  const byYear = new Map(series.map((point) => [point.year, point.cpi]))
  const years: number[] = []
  for (let year = from; year <= to; year += 1) {
    const current = byYear.get(year)
    const previous = byYear.get(year - 1)
    if (
      current !== undefined &&
      previous !== undefined &&
      (current / previous - 1) * 100 > threshold
    ) {
      years.push(year)
    }
  }
  return years
}

export type UnitCell<T> = T & { column: number; row: number; group: number }

/**
 * Dispõe itens num gráfico de unidades: um bloco por grupo, lado a lado, cada bloco com `columns` colunas, preenchido
 * de baixo para cima. Devolve as coordenadas de cada quadrado e o número de linhas do bloco mais alto.
 */
export function layoutUnits<T>(
  groups: ReadonlyArray<readonly T[]>,
  columns: number,
): { cells: UnitCell<T>[]; rows: number } {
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
  if (!start || !end) {
    throw new Error(`Faltam anos na série: ${from} ou ${to}`)
  }
  return (end.realRent / start.realRent - 1) * 100
}

export function extreme(
  series: readonly RealRentPoint[],
  kind: 'max' | 'min',
  from = -Infinity,
  to = Infinity,
): RealRentPoint {
  const window = series.filter((point) => point.year >= from && point.year <= to)
  if (window.length === 0) {
    throw new Error('Série vazia')
  }
  return window.reduce((best, point) =>
    (kind === 'max' ? point.realRent > best.realRent : point.realRent < best.realRent)
      ? point
      : best,
  )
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

/** Os quatro momentos de cada regra: o NRAU de 2006, a Lei Cristas, hoje e a proposta do Governo. */
export type LawStage = 'antes' | 'cristas' | 'hoje' | 'proposta'

export const lawStages: readonly LawStage[] = ['antes', 'cristas', 'hoje', 'proposta']

/**
 * Quanto da mudança feita pela Lei Cristas se aplica numa regra: 0 nada, 1 uma parte, 2 tudo, 3 mais do que isso. É
 * uma ordem, não uma medida: «uma parte» quer dizer que a regra ficou entre as duas versões, não a meio caminho exato.
 */
export type CristasShare = 0 | 1 | 2 | 3

export const cristasShares: readonly CristasShare[] = [0, 1, 2, 3]

export const cristasShareLabels: Record<CristasShare, string> = {
  0: 'Nada',
  1: 'Uma parte',
  2: 'Tudo',
  3: 'Vai além',
}

export type StagedMechanism = {
  before: string
  cristas: string
  after: string
  status: MechanismStatus
  pl103: string
  pl103Status: ProposalStatus
}

export type RuleAtStage = {
  stage: LawStage
  share: CristasShare
  /** Onde estava a regra no momento anterior; `null` no primeiro. */
  previousShare: CristasShare | null
  /** O texto da regra nesse momento. */
  text: string
  /** Se o texto da regra mudou face ao momento anterior. */
  changed: boolean
}

const shareToday: Record<MechanismStatus, CristasShare> = {
  revertido: 0,
  'revertido em parte': 1,
  'em vigor': 2,
}

// Nos dados, «Sem alteração» quer dizer que a regra ficou como no momento anterior.
const isUnchanged = (text: string) => /^sem alteração$/i.test(text.trim())

function shareAt(mechanism: StagedMechanism, stage: LawStage): CristasShare {
  switch (stage) {
    case 'antes': {
      return 0
    }
    case 'cristas': {
      return 2
    }
    case 'hoje': {
      return shareToday[mechanism.status]
    }
    case 'proposta': {
      switch (mechanism.pl103Status) {
        case 'repõe 2012': {
          return 2
        }
        case 'repõe em parte': {
          return 1
        }
        case 'vai além': {
          return 3
        }
        case 'não mexe': {
          return shareToday[mechanism.status]
        }
      }
    }
  }
}

function textAt(mechanism: StagedMechanism, stage: LawStage): string {
  switch (stage) {
    case 'antes': {
      return mechanism.before
    }
    case 'cristas': {
      return mechanism.cristas
    }
    case 'hoje': {
      return isUnchanged(mechanism.after) ? mechanism.cristas : mechanism.after
    }
    case 'proposta': {
      return isUnchanged(mechanism.pl103) ? textAt(mechanism, 'hoje') : mechanism.pl103
    }
  }
}

function changedAt(mechanism: StagedMechanism, stage: LawStage): boolean {
  switch (stage) {
    case 'antes': {
      return false
    }
    case 'cristas': {
      return mechanism.cristas !== mechanism.before
    }
    case 'hoje': {
      return !isUnchanged(mechanism.after)
    }
    case 'proposta': {
      return mechanism.pl103Status !== 'não mexe'
    }
  }
}

/** Uma regra num dos quatro momentos: onde está, onde estava antes, o que diz e se mudou. */
export function ruleAtStage(mechanism: StagedMechanism, stage: LawStage): RuleAtStage {
  const index = lawStages.indexOf(stage)
  return {
    stage,
    share: shareAt(mechanism, stage),
    previousShare: index > 0 ? shareAt(mechanism, lawStages[index - 1]!) : null,
    text: textAt(mechanism, stage),
    changed: changedAt(mechanism, stage),
  }
}

/** A frase que resume um momento, com as contagens tiradas das regras. */
export function describeStage(mechanisms: readonly StagedMechanism[], stage: LawStage): string {
  const count = (value: number, capitalize = false) =>
    formatCountWord(value, { feminine: true, capitalize })
  const parts = (pieces: ReadonlyArray<[number, string]>) =>
    formatList(
      pieces.filter(([value]) => value > 0).map(([value, text]) => `${count(value)} ${text}`),
    )
  const total = mechanisms.length

  switch (stage) {
    case 'antes': {
      return `Antes da Lei Cristas: as ${count(total)} regras como estavam no NRAU de 2006.`
    }
    case 'cristas': {
      const changed = mechanisms.filter((mechanism) => changedAt(mechanism, 'cristas')).length
      return changed === total
        ? `Em 2012, a Lei Cristas mudou as ${count(total)} regras.`
        : `Em 2012, a Lei Cristas mudou ${count(changed)} das ${count(total)} regras.`
    }
    case 'hoje': {
      const status = tally(mechanisms.map((mechanism) => mechanism.status))
      return `Hoje, ${parts([
        [status['em vigor'] ?? 0, 'estão como em 2012'],
        [status['revertido em parte'] ?? 0, 'caíram em parte'],
        [status.revertido ?? 0, 'caíram'],
      ])}.`
    }
    case 'proposta': {
      const status = tally(mechanisms.map((mechanism) => mechanism.pl103Status))
      return `Com a proposta do Governo, ${parts([
        [status['repõe 2012'] ?? 0, 'voltariam a ser como em 2012'],
        [status['repõe em parte'] ?? 0, 'ficariam entre a regra de hoje e a de 2012'],
        [status['vai além'] ?? 0, 'iriam além de 2012'],
        [status['não mexe'] ?? 0, 'ficariam como estão'],
      ])}.`
    }
  }
}

export type DeadlineStep = {
  date: string
  deadline: string | null
  kind: 'prazo' | 'suspenso' | 'nunca'
}

/**
 * Para cada lei que adiou o prazo, quantos meses faltavam para o prazo anterior chegar. Um valor positivo quer dizer
 * que o adiamento chegou antes do fim do prazo que estava em vigor.
 */
export function monthsBeforeDeadline(
  steps: readonly DeadlineStep[],
): ReadonlyArray<{ date: string; months: number | null }> {
  return steps.slice(1).map((step, index) => {
    const previous = steps[index]!.deadline
    if (!previous) {
      return { date: step.date, months: null }
    }
    return { date: step.date, months: monthsBetween(step.date, previous) }
  })
}

/** Quantas leis empurraram o prazo (adiaram ou suspenderam) e se uma acabou com ele. O primeiro passo é o prazo original. */
export function deadlineChanges(steps: readonly DeadlineStep[]): {
  postponed: number
  ended: boolean
} {
  const later = steps.slice(1)
  return {
    postponed: later.filter((step) => step.kind !== 'nunca').length,
    ended: later.some((step) => step.kind === 'nunca'),
  }
}

/** Último dia do mês de uma data ISO, em ISO. */
export function endOfMonth(value: string): string {
  const [year, month] = value.split('-').map(Number) as [number, number]
  const last = new Date(Date.UTC(year, month, 0)).getUTCDate()
  return `${year}-${String(month).padStart(2, '0')}-${String(last).padStart(2, '0')}`
}

/** O último dia do mês que fica `months` meses depois do mês de `from`. */
export function monthEndAfter(from: string, months: number): string {
  const [year, month] = from.split('-').map(Number) as [number, number]
  const index = year * 12 + (month - 1) + months
  return endOfMonth(`${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, '0')}-01`)
}

export type TransitionState = {
  /** Posição, em `steps`, da última lei publicada até `asOf`. */
  index: number
  /** Meses que faltam, a `asOf`, para o fim do prazo em vigor (nulo se suspenso ou sem prazo). */
  monthsLeft: number | null
  /** Se a lei em vigor saiu no mês de `asOf`. */
  changedThisMonth: boolean
}

/** O que estava em vigor numa data: a última lei já publicada e quantos meses faltavam para o prazo que ela fixou. */
export function transitionStateAt(
  steps: readonly DeadlineStep[],
  asOf: string,
): TransitionState | null {
  let index = -1
  steps.forEach((step, position) => {
    if (step.date <= asOf) {
      index = position
    }
  })
  if (index < 0) {
    return null
  }
  const step = steps[index]!
  const deadline = step.kind === 'prazo' ? step.deadline : null
  return {
    index,
    monthsLeft: deadline ? monthsBetween(asOf, deadline) : null,
    changedThisMonth: step.date.slice(0, 7) === asOf.slice(0, 7),
  }
}

export type NamedDeadlineStep = DeadlineStep & { diploma: string; label: string }

const monthLong = (value: string) => formatDate(isoDate(value), { month: 'long', year: 'numeric' })
const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)
const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`
/** «faltam 8 meses», «falta 1 mês». */
const remaining = (count: number) =>
  `${count === 1 ? 'falta' : 'faltam'} ${plural(count, 'mês', 'meses')}`

/**
 * Uma frase para cada mês do slider da transição dos contratos antigos: de que lei é o prazo, até quando vai e quanto
 * falta. Quando sai uma lei nesse mês, diz quanto faltava para o prazo anterior. O contrato nunca chegou a transitar,
 * por isso as frases falam do prazo e não dizem que o contrato «passa» ao regime novo.
 */
export function describeTransitionAt(steps: readonly NamedDeadlineStep[], asOf: string): string {
  const state = transitionStateAt(steps, asOf)
  const month = capitalize(monthLong(asOf))
  if (!state) {
    return `${month}: ainda não há prazo.`
  }
  const step = steps[state.index]!
  const before = state.index > 0 ? monthsBeforeDeadline(steps)[state.index - 1]!.months : null
  const deadline = step.deadline ? monthLong(step.deadline) : null
  // A carta é só no primeiro mês; nos seguintes, a frase é a de qualquer prazo em vigor.
  if (state.index === 0 && state.changedThisMonth) {
    return `${month}: a D. Amélia responde à carta da senhoria. Com a ${step.diploma}, o contrato passaria ao regime novo em ${deadline}${state.monthsLeft !== null ? `, daqui a ${plural(state.monthsLeft, 'mês', 'meses')}` : ''}.`
  }
  if (step.kind === 'prazo') {
    return state.changedThisMonth && before !== null
      ? `${month}: sai a ${step.diploma}, quando ${remaining(before)} para o fim do prazo. Novo prazo: ${deadline}.`
      : `${month}: vale o prazo da ${step.diploma}. Prazo em vigor: ${deadline}. ${capitalize(remaining(state.monthsLeft ?? 0))}.`
  }
  if (step.kind === 'suspenso') {
    return state.changedThisMonth && before !== null
      ? `${month}: a ${step.diploma} suspende a contagem, quando ${remaining(before)} para o fim do prazo.`
      : `${month}: a contagem do prazo está suspensa pela ${step.diploma}, por um tempo que a lei não fixa.`
  }
  return state.changedThisMonth
    ? `${month}: a ${step.diploma} decide que estes contratos não passam ao regime novo. O prazo acaba sem nunca ter chegado.`
    : `${month}: já não há prazo. Desde a ${step.diploma}, o contrato da D. Amélia não passa ao regime novo.`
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
