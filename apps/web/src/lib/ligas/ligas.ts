import { formatCountWord, formatDecimal, formatInteger, formatList, pluralWord } from '@/lib/format'

/** Como se decide o campeão. */
export type LeagueFormat = 'duas-voltas' | 'mais-voltas' | 'fase-final'
export type MapSeason = 'before' | 'now'

export const leagueFormats = ['duas-voltas', 'mais-voltas', 'fase-final'] as const

type Group = { clubs: number; rounds: number }
type Season = {
  season: string
  clubs: number
  format: LeagueFormat
  rounds: number
  groups: readonly Group[]
  points: 'full' | 'half' | null
  minGames: number
  maxGames: number
  note: string | null
  playedNote: string | null
}
type HistoryRow = { from: string; clubs: number; format: LeagueFormat; description: string }

/** O que esta lógica precisa de saber de uma liga; os dados gerados (`leagues-data.ts`) têm mais. */
export type League = {
  code: string
  country: string
  league: string
  calendarYear: boolean
  before: Season
  now: Season
  change: 'nada' | 'clubes' | 'formato' | 'ambos'
  since: string | null
  sameEndsButChanged: boolean
  history: readonly HistoryRow[]
  next: string | null
  population: number
  populationStatus: string
  populationNote: string | null
  peoplePerClub: number
  source: { confidence: 'alta' | 'média' | 'baixa' }
}

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
const clubsText = (clubs: number) => `${clubs} ${pluralWord(clubs, 'clube', 'clubes')}`
/** «uma volta», «três voltas». */
const roundsText = (rounds: number) =>
  `${formatCountWord(rounds, { feminine: true })} ${pluralWord(rounds, 'volta', 'voltas')}`

/** O ano em que começa uma época: «2016/17» e «2016» dão 2016. */
export const startYear = (season: string) => Number(season.slice(0, 4))
/** «2016/17». */
export const seasonLabel = (year: number) => `${year}/${String((year + 1) % 100).padStart(2, '0')}`

/** Como se joga: «Três voltas; depois, dois grupos de 6, a uma volta». */
export function playText({ rounds, groups, points }: Pick<Season, 'rounds' | 'groups' | 'points'>) {
  const regular = capitalize(roundsText(rounds))
  const [title, ...others] = groups
  if (!title) {
    return regular
  }
  const half = points === 'half' ? '. Os pontos da fase regular são cortados a metade' : ''
  if (others.length === 0) {
    return `${regular}; depois, só os ${title.clubs} primeiros, a ${roundsText(title.rounds)}${half}`
  }
  const sameSize = others.every((group) => group.clubs === title.clubs)
  const sameRounds = others.every((group) => group.rounds === title.rounds)
  if (sameRounds) {
    const sizes = sameSize
      ? `${formatCountWord(groups.length)} grupos de ${title.clubs}`
      : `grupos de ${formatList(groups.map((group) => String(group.clubs)))}`
    return `${regular}; depois, ${sizes}, a ${roundsText(title.rounds)}${half}`
  }
  const each = groups.map((group) => `${group.clubs} (${roundsText(group.rounds)})`)
  return `${regular}; depois, grupos de ${formatList(each)}${half}`
}

/** Jogos previstos por clube: «34» ou «30 a 40». */
export const gamesText = ({ minGames, maxGames }: Pick<Season, 'minGames' | 'maxGames'>) =>
  minGames === maxGames ? String(minGames) : `${minGames} a ${maxGames}`

/** Jogos previstos para o campeão: a fase regular e o grupo do título, que é o primeiro. */
export const championGames = ({
  clubs,
  rounds,
  groups: [title],
}: Pick<Season, 'clubs' | 'rounds' | 'groups'>) =>
  (clubs - 1) * rounds + (title ? (title.clubs - 1) * title.rounds : 0)

/** O artigo de cada país; os que faltam são femininos. */
const countryArticles: Readonly<Record<string, '' | 'o' | 'os'>> = {
  Portugal: '',
  Kosovo: 'o',
  'País de Gales': 'o',
  'Países Baixos': 'os',
}
const articleOf = (country: string) => countryArticles[country] ?? 'a'
/** «a Áustria», «Portugal». */
export const theCountry = (country: string) => `${articleOf(country)} ${country}`.trim()
/** «da Áustria», «de Portugal». */
export const ofCountry = (country: string) => `d${articleOf(country) || 'e'} ${country}`
/** «na Áustria», «em Portugal». */
export const inCountry = (country: string) =>
  `${articleOf(country) ? `n${articleOf(country)}` : 'em'} ${country}`

/** O que mudou entre as duas épocas, e desde quando a liga é como é hoje. */
export function changeText(league: League, labels: Readonly<Record<LeagueFormat, string>>) {
  const { before, now, change, since } = league
  if (change === 'nada') {
    return league.sameEndsButChanged
      ? `Está igual a ${before.season}, mas mudou pelo meio.`
      : `Nada: o número de clubes e o formato são os mesmos desde ${before.season}, pelo menos.`
  }
  const lower = (format: LeagueFormat) => labels[format].toLowerCase()
  const clubs = `de ${before.clubs} para ${clubsText(now.clubs)}`
  const format = `de «${lower(before.format)}» para «${lower(now.format)}»`
  const moved = { clubes: clubs, formato: format, ambos: `${clubs} e ${format}` }[change]
  return `Passou ${moved}. É assim desde ${since}.`
}

/** Os modelos que a liga teve entre o primeiro e o atual: «2020/21: 21 clubes, duas voltas». */
export const middleTexts = ({ history, since }: Pick<League, 'history' | 'since'>) =>
  history
    .slice(
      1,
      history.findIndex((row) => row.from === since),
    )
    .map((row) => `${row.from}: ${clubsText(row.clubs)}, ${row.description}`)

export const isEstimate = ({ populationStatus }: Pick<League, 'populationStatus'>) =>
  populationStatus.startsWith('estimado')

/** «11,4 milhões de habitantes». */
export const populationText = (league: Pick<League, 'population' | 'populationStatus'>) =>
  `${formatDecimal(league.population / 1e6)} milhões de habitantes${isEstimate(league) ? ' (estimativa)' : ''}`

/** «634 668 por clube»; numa estimativa, arredondado: «cerca de 1,8 milhões por clube». */
export function perClubText(league: Pick<League, 'peoplePerClub' | 'populationStatus'>) {
  const { peoplePerClub } = league
  if (!isEstimate(league)) {
    return `${formatInteger(peoplePerClub)} por clube`
  }
  const rounded =
    peoplePerClub >= 1e6
      ? `${formatDecimal(peoplePerClub / 1e6)} milhões`
      : `${formatInteger(peoplePerClub / 1e3)} mil`
  return `cerca de ${rounded} por clube`
}

/** Quantas ligas há em cada formato, numa das duas épocas. */
export function countFormats(leagues: readonly League[], season: MapSeason) {
  const count = (format: LeagueFormat) =>
    leagues.filter((league) => league[season].format === format).length
  return Object.fromEntries(leagueFormats.map((format) => [format, count(format)])) as Record<
    LeagueFormat,
    number
  >
}

/** Onde começa cada classe de tamanho do mapa, em número de clubes. */
const sizeStarts = [0, 12, 16, 18] as const
/** A classe de tamanho de uma liga: 0 é a das mais pequenas. */
export const sizeClass = (clubs: number) => sizeStarts.filter((start) => clubs >= start).length - 1

/** As classes de tamanho, com os extremos que existem nas duas épocas e quantas ligas há em cada uma. */
export function sizeClasses(leagues: readonly League[]) {
  return sizeStarts.map((_, index) => {
    const inClass = (season: MapSeason) =>
      leagues.map((league) => league[season].clubs).filter((clubs) => sizeClass(clubs) === index)
    const [before, now] = [inClass('before'), inClass('now')]
    const [low, high] = [Math.min(...before, ...now), Math.max(...before, ...now)]
    return {
      label: low === high ? clubsText(low) : `${low} a ${clubsText(high)}`,
      before: before.length,
      now: now.length,
    }
  })
}

/** Os degraus do filtro da população, em milhões: mais juntos onde há mais países. */
export const populationStops = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20, 30, 40, 50, 60, 70, 90,
] as const
/** Se uma população está entre dois valores em milhões, incluindo as pontas. */
export const isInPopulationRange = (people: number, from: number, to: number) =>
  people >= from * 1e6 && people <= to * 1e6

/** Como o mapa assinala um país: mudou, mudou e voltou ao mesmo, ou nada. */
export type ChangeMark = 'changed' | 'returned' | null
export function changeMark(league: Pick<League, 'change' | 'sameEndsButChanged'>): ChangeMark {
  if (league.change !== 'nada') {
    return 'changed'
  }
  return league.sameEndsButChanged ? 'returned' : null
}

/** `fromLabel` e `toLabel`: as épocas como a liga as escreve, «2019/20» ou, no ano civil, «2019». */
export type TimelineSpan = {
  from: number
  to: number
  fromLabel: string
  toLabel: string
  format: LeagueFormat
}
export type TimelineRow = { code: string; country: string; spans: readonly TimelineSpan[] }

/** Os formatos de uma liga ao longo das épocas, juntando as seguidas com o mesmo formato. */
export function formatSpans(history: readonly HistoryRow[], lastYear: number): TimelineSpan[] {
  const spans: TimelineSpan[] = []
  history.forEach((row, index) => {
    const next = history[index + 1]
    const to = next ? startYear(next.from) - 1 : lastYear
    const toLabel = row.from.includes('/') ? seasonLabel(to) : String(to)
    const previous = spans.at(-1)
    if (previous?.format === row.format) {
      Object.assign(previous, { to, toLabel })
    } else {
      spans.push({
        from: startYear(row.from),
        to,
        fromLabel: row.from,
        toLabel,
        format: row.format,
      })
    }
  })
  return spans
}

export type FinalPhaseMoves = {
  /** Não tinham fase final em 2016/17 e têm em 2026/27. */
  entered: readonly TimelineRow[]
  /** Tinham e deixaram de ter. */
  left: readonly TimelineRow[]
  /** O mesmo formato nas duas pontas, com outro pelo meio. */
  returned: readonly TimelineRow[]
  /** O mesmo formato em todas as épocas, por formato; o número de clubes pode ter mudado. */
  unchanged: readonly TimelineRow[]
}

/** O formato das ligas ao longo das épocas: as que mudaram, por sentido e pela época da última mudança, e as que não. */
export function finalPhaseMoves(leagues: readonly League[]): FinalPhaseMoves {
  const lastYear = Math.max(...leagues.map((league) => startYear(league.now.season)))
  const rows = leagues
    .map((league) => ({
      league,
      row: {
        code: league.code,
        country: league.country,
        spans: formatSpans(league.history, lastYear),
      },
    }))
    .sort(
      (a, b) =>
        a.row.spans.at(-1)!.from - b.row.spans.at(-1)!.from ||
        a.row.country.localeCompare(b.row.country, 'pt'),
    )
  const pick = (test: (league: League) => boolean) =>
    rows.filter(({ league, row }) => row.spans.length > 1 && test(league)).map(({ row }) => row)
  const steady = rows.map(({ row }) => row).filter((row) => row.spans.length === 1)
  const has = (season: Season) => season.format === 'fase-final'
  return {
    entered: pick((league) => !has(league.before) && has(league.now)),
    left: pick((league) => has(league.before) && !has(league.now)),
    returned: pick((league) => has(league.before) === has(league.now)),
    unchanged: leagueFormats.flatMap((format) =>
      steady.filter((row) => row.spans[0]!.format === format),
    ),
  }
}

/** Quantas ligas tinham um formato em cada época, da primeira à última. */
export function formatByYear(leagues: readonly League[], format: LeagueFormat) {
  const first = Math.min(...leagues.map((league) => startYear(league.before.season)))
  const last = Math.max(...leagues.map((league) => startYear(league.now.season)))
  const spans = leagues.map((league) => formatSpans(league.history, last))
  return Array.from({ length: last - first + 1 }, (_, index) => {
    const year = first + index
    return {
      year,
      leagues: spans.filter((row) =>
        row.some((span) => span.format === format && span.from <= year && year <= span.to),
      ).length,
    }
  })
}
