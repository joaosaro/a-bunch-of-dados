// Campeões nacionais de futebol: contas e formas dos dados que os gráficos do artigo `campeonatos-nacionais` usam.

import { formatList } from '../format'

export type Club = 'Benfica' | 'FC Porto' | 'Sporting' | 'Belenenses' | 'Boavista'
export type BigThree = 'Benfica' | 'FC Porto' | 'Sporting'

/** A letra de cada clube na cobra e nas barras: nada depende só da cor. */
export const clubLetters: Record<Club, string> = {
  Benfica: 'B',
  'FC Porto': 'P',
  Sporting: 'S',
  Belenenses: 'Be',
  Boavista: 'Bo',
}

export type Champion = {
  season: string
  year: number
  champion: Club
  runnerUp: string
  gap: number
  /** Títulos do clube mais ganhador (ou clubes, se empatados) nas 10 épocas à volta. */
  around: { titles: number; clubs: readonly Club[]; from: string; to: string }
}

/** Um conjunto de épocas seguidas, pelas posições da primeira e da última (a contar de zero). */
export type Span = { from: number; to: number }

type SeasonRange = { from: string; to: string }

/** «1943/44» → a posição da época na lista. */
export function seasonPosition(seasons: ReadonlyArray<{ season: string }>, season: string) {
  const position = seasons.findIndex((row) => row.season === season)
  if (position === -1) {
    throw new Error(`Época fora da lista: ${season}`)
  }
  return position
}

/** Troca o nome da primeira e da última época pelas suas posições. */
export const withPositions = <T extends SeasonRange>(
  rows: readonly T[],
  seasons: ReadonlyArray<{ season: string }>,
) =>
  rows.map((row) => ({
    ...row,
    from: seasonPosition(seasons, row.from),
    to: seasonPosition(seasons, row.to),
  }))

/** Títulos de cada clube nas primeiras `count` épocas. */
export function titlesUntil(
  champions: ReadonlyArray<{ champion: Club }>,
  count: number,
): Record<Club, number> {
  const titles: Record<Club, number> = {
    Benfica: 0,
    'FC Porto': 0,
    Sporting: 0,
    Belenenses: 0,
    Boavista: 0,
  }
  for (const row of champions.slice(0, count)) {
    titles[row.champion] += 1
  }
  return titles
}

/** Títulos acumulados de um clube, época a época. */
export function cumulativeTitles(champions: readonly Champion[], club: Club) {
  let total = 0
  return champions.map((row) => {
    total += row.champion === club ? 1 : 0
    return { x: row.year, y: total }
  })
}

/**
 * A série mais longa de épocas seguidas em que o campeão foi outro do que na época anterior. A época antes da série não
 * entra: pode ela própria ter sido uma repetição.
 */
export function longestRunOfChanges(champions: ReadonlyArray<{ champion: Club }>): Span {
  let best: Span = { from: 1, to: 0 }
  let from = 1
  for (let index = 1; index <= champions.length; index += 1) {
    if (index < champions.length && champions[index]!.champion !== champions[index - 1]!.champion) {
      continue
    }
    if (index - from > best.to - best.from + 1) {
      best = { from, to: index - 1 }
    }
    from = index + 1
  }
  return best
}

/** O resultado em pontos do campeão, para a dica: «mais 3 pontos do que o Sporting». */
export function marginText({ gap, runnerUp }: Pick<Champion, 'gap' | 'runnerUp'>) {
  if (gap === 0) {
    return `com os mesmos pontos do segundo (${runnerUp})`
  }
  return `com mais ${gap} ${gap === 1 ? 'ponto' : 'pontos'} do que o segundo (${runnerUp})`
}

type GamesRecord = { won: number; games: number }

/** A parte dos jogos ganhos num conjunto de épocas: vitórias a dividir por jogos, e não a média das épocas. */
export const wonShareOf = (rows: readonly GamesRecord[]) =>
  rows.reduce((sum, row) => sum + row.won, 0) / rows.reduce((sum, row) => sum + row.games, 0)

/** A mesma conta com as derrotas. */
export const lostShareOf = (rows: ReadonlyArray<{ lost: number; games: number }>) =>
  rows.reduce((sum, row) => sum + row.lost, 0) / rows.reduce((sum, row) => sum + row.games, 0)

/** O valor mais alto dessa parte em `size` épocas seguidas. */
export const highestWindow = (rows: readonly GamesRecord[], size: number) =>
  Math.max(
    ...rows
      .slice(0, rows.length - size + 1)
      .map((_, from) => wonShareOf(rows.slice(from, from + size))),
  )

/** Uma chegada: campeonatos do clube nas épocas que contam e nas anteriores. */
export type ArrivalCount = {
  key: string
  name: string
  club: BigThree
  titles: number
  seasons: number
  before: number
  beforeSeasons: number
  /** Ainda faltam épocas à conta. */
  open: boolean
  note: string
}

/** «5 títulos em 8 épocas». */
export const titlesInSeasons = ({ titles, seasons }: Pick<ArrivalCount, 'titles' | 'seasons'>) =>
  `${titles} ${titles === 1 ? 'título' : 'títulos'} em ${seasons} épocas`

type ArrivalTitles = Pick<ArrivalCount, 'titles' | 'seasons'> & {
  person: string
  role: string
  wonWith: ReadonlyArray<{ coaches: readonly string[]; seasons: readonly string[] }> | null
}

/**
 * Os títulos que contam para um treinador, separados entre os dele e os que o clube ganhou já sem ele: «3 + 2 após
 * sair». `null` quando não há nada a separar: presidentes (o mandato todo) e treinadores que os ganharam todos.
 */
export function splitTitles({ person, role, titles, wonWith }: ArrivalTitles) {
  if (role !== 'treinador' || wonWith === null) {
    return null
  }
  const own = wonWith
    .filter(({ coaches }) => coaches.length === 1 && coaches[0] === person)
    .reduce((sum, { seasons }) => sum + seasons.length, 0)
  return own === titles ? null : { own, after: titles - own }
}

/** A etiqueta de uma chegada: «6 títulos em 7 épocas» ou «3 títulos + 2 após sair», para não dar a um os de outro. */
export function arrivalTitles(row: ArrivalTitles) {
  const split = splitTitles(row)
  return split
    ? `${split.own} ${split.own === 1 ? 'título' : 'títulos'} + ${split.after} após sair`
    : titlesInSeasons(row)
}

/** Quem treinava quando o clube ganhou: «3 com Jorge Jesus e 2 com Rui Vitória». */
export const wonWithText = (
  groups: ReadonlyArray<{ coaches: readonly string[]; seasons: readonly string[] }>,
) =>
  formatList(
    groups.map(({ coaches, seasons }) =>
      coaches.length > 1
        ? `${seasons.length} repartido por ${formatList(coaches)}`
        : `${seasons.length} com ${coaches[0]!}`,
    ),
  )

const shortMonths = [
  'jan.',
  'fev.',
  'mar.',
  'abr.',
  'mai.',
  'jun.',
  'jul.',
  'ago.',
  'set.',
  'out.',
  'nov.',
  'dez.',
]

/** «1946-01-19» → «jan. 1946»; só com o ano, o ano. */
export function arrivalDateText(date: string) {
  const [year, month] = date.split('-')
  return month === undefined ? year! : `${shortMonths[Number(month) - 1]!} ${year!}`
}

/**
 * A altura da época em que alguém chegou, contada em épocas desde a primeira da lista. Uma época vai de agosto a maio:
 * quem chega em janeiro fica a meio. Quem chega em junho ou julho (ou sem mês conhecido) fica no início da primeira
 * época que conta.
 */
export function arrivalPosition(
  { arrival, firstSeason }: { arrival: string; firstSeason: string },
  seasons: ReadonlyArray<{ season: string; year: number }>,
) {
  const [year, month, day] = arrival.split('-').map(Number)
  if (month === undefined || month === 6 || month === 7) {
    return seasonPosition(seasons, firstSeason)
  }
  const monthsIn = ((month + 4) % 12) + ((day ?? 1) - 1) / 30
  const startYear = month >= 8 ? year! : year! - 1
  return startYear - seasons[0]!.year + monthsIn / 10
}
