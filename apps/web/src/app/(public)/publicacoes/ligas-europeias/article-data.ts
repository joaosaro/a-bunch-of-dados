import { requireValue } from '@/lib/article/data'
import type { Post } from '@/lib/article/post'
import { clubsOnTrend } from '@/lib/charts/population-clubs'
import { formatDate, formatDecimal, formatList } from '@/lib/format'
import {
  championGames,
  changeMark,
  changeText,
  countFormats,
  finalPhaseMoves,
  formatByYear,
  gamesText,
  middleTexts,
  perClubText,
  playText,
  populationText,
  seasonLabel,
  sizeClasses,
  startYear,
  type ChangeMark,
  type LeagueFormat,
} from '@/lib/ligas/ligas'

import { clubsTrend, consulted, formatLabels, groupNames, leagues } from './leagues-data'

export const consultedText = formatDate(consulted, { dateStyle: 'long' })

const leagueOf = (code: string) =>
  requireValue(
    leagues.find((league) => league.code === code),
    `liga ${code}`,
  )
const portugal = leagueOf('PRT')
/** As duas épocas comparadas. Nas ligas de ano civil, são os anos em que começam. */
export const seasons = { before: portugal.before.season, now: portugal.now.season } as const
export const calendarYears = {
  before: startYear(seasons.before),
  now: startYear(seasons.now),
} as const
export const previousSeason = seasonLabel(calendarYears.now - 1)

const byName = [...leagues].sort((a, b) => a.country.localeCompare(b.country, 'pt'))
const names = (rows: ReadonlyArray<{ country: string }>) => rows.map((row) => row.country)
const isLikePortugal = (season: (typeof portugal)['now']) =>
  season.clubs === portugal.now.clubs && season.format === portugal.now.format
const likePortugal = {
  before: byName.filter((league) => isLikePortugal(league.before)),
  now: byName.filter((league) => isLikePortugal(league.now)),
}
const large = leagues.filter((league) => league.now.clubs >= portugal.now.clubs)
/** Os países com uma população parecida com a portuguesa. */
export const similarPopulation = { from: 9e6, to: 12e6 } as const
const similar = byName.filter(
  ({ population }) => population >= similarPopulation.from && population <= similarPopulation.to,
)
/** O maior número de clubes com que nenhuma liga joga a duas voltas. */
const smallSize = 14
const moves = finalPhaseMoves(leagues)
const allSizes = leagues.flatMap((league) => [league.before.clubs, league.now.clubs])
const clubsRange = { smallest: Math.min(...allSizes), largest: Math.max(...allSizes) } as const
const finalByYear = formatByYear(leagues, 'fase-final')
const mostClubs = (code: string) =>
  leagueOf(code).history.reduce((best, row) => (row.clubs > best.clubs ? row : best))
const roundRobinGames = (clubs: number) => (clubs - 1) * 2

/** Os grupos pela população e pelo número de clubes, do menos ao mais populoso. */
const groupFacts = groupNames.map((name, group) => {
  const members = leagues
    .filter((league) => league.group === group)
    .sort((a, b) => a.population - b.population)
  const clubs = members.map((league) => league.now.clubs)
  const formatCounts = countFormats(members, 'now')
  const [format, sameFormat] = Object.entries(formatCounts).sort((a, b) => b[1] - a[1])[0]!
  return {
    name,
    members,
    people: { from: members[0]!.population, to: members.at(-1)!.population },
    clubs: { from: Math.min(...clubs), to: Math.max(...clubs) },
    format: format as LeagueFormat,
    sameFormat,
  }
})

const aboveTrend = (league: (typeof leagues)[number]) =>
  league.now.clubs - clubsOnTrend(clubsTrend, league.population)

/** Todos os números que a página cita, calculados a partir dos dados gerados. */
export const figures = {
  leagues: leagues.length,
  clubs: portugal.now.clubs,
  games: portugal.now.maxGames,
  before: countFormats(leagues, 'before'),
  now: countFormats(leagues, 'now'),
  changed: leagues.filter((league) => league.change !== 'nada').length,
  moreClubs: leagues.filter((league) => league.now.clubs > league.before.clubs).length,
  fewerClubs: leagues.filter((league) => league.now.clubs < league.before.clubs).length,
  returned: names(byName.filter((league) => league.sameEndsButChanged)),
  turkey: { most: mostClubs('TUR'), now: leagueOf('TUR').now.clubs },
  moves,
  /** As que mantiveram o formato, mas não o número de clubes. */
  resized: moves.unchanged.filter(({ code }) => {
    const { history } = leagueOf(code)
    return history.some((row) => row.clubs !== history[0]!.clubs)
  }).length,
  mostFinals: Math.max(...finalByYear.map((row) => row.leagues)),
  seasons: finalByYear.length,
  likePortugal: {
    before: likePortugal.before.length,
    now: likePortugal.now.length,
    /** As que já eram assim em 2016/17, sem Portugal. */
    others: names(
      likePortugal.now.filter(
        (league) => league !== portugal && likePortugal.before.includes(league),
      ),
    ),
    joined: names(likePortugal.now.filter((league) => !likePortugal.before.includes(league))),
  },
  large: large.length,
  /** Os extremos nas duas épocas: a liga com menos clubes e a que tem mais. */
  ...clubsRange,
  similar: names(similar),
  smallSize,
  examples: {
    small: { clubs: 12, games: roundRobinGames(12) },
    scotland: leagueOf('SCT').now,
    croatia: leagueOf('HRV').now,
    switzerland: leagueOf('CHE'),
    belgium: leagueOf('BEL'),
  },
  /** Ligas em que o campeão faz mais jogos do que o português. */
  longerThanPortugal: leagues.filter(
    (league) => championGames(league.now) > championGames(portugal.now),
  ).length,
  groups: {
    portugal: groupFacts[portugal.group]!,
    /** Os outros países do grupo de Portugal. */
    neighbours: names(byName.filter((l) => l.group === portugal.group && l !== portugal)),
    edge: leagues.filter((league) => league.groupEdge).length,
    hungary: leagueOf('HUN'),
    portugalPeople: portugal.population,
  },
  /** O que a regressão dá a Portugal, e os países que se afastam ainda mais dela para cima. */
  trend: {
    ...clubsTrend,
    portugal: clubsOnTrend(clubsTrend, portugal.population),
    /** Países em que a linha falha por mais de dois clubes. */
    missed: leagues.filter((l) => Math.abs(aboveTrend(l)) > 2).length,
    further: names(leagues.filter((l) => aboveTrend(l) > aboveTrend(portugal))),
    /** Os que ficam menos de meio clube abaixo de Portugal nessa distância à linha. */
    close: names(
      byName.filter((l) => {
        const gap = aboveTrend(portugal) - aboveTrend(l)
        return gap > 0 && gap < 0.5
      }),
    ),
  },
  calendarYear: names(byName.filter((league) => league.calendarYear)),
} as const
const f = figures

/** O que o texto da página afirma e os números não mostram sozinhos: se os dados mudarem, a página avisa. */
const claims: ReadonlyArray<readonly [holds: boolean, claim: string]> = [
  [
    ['ENG', 'ESP', 'ITA', 'DEU', 'FRA'].every((code) =>
      (['before', 'now'] as const).every(
        (season) => leagueOf(code)[season].format === 'duas-voltas',
      ),
    ),
    'Inglaterra, Espanha, Itália, Alemanha e França jogam a duas voltas',
  ],
  [
    ['ENG', 'ESP', 'ITA', 'DEU', 'FRA'].every((code) =>
      [f.clubs, f.largest].includes(leagueOf(code).now.clubs),
    ),
    'essas cinco ligas têm 18 ou 20 clubes',
  ],
  [
    leagues.every((league) =>
      [league.before, league.now].every(
        ({ clubs, format }) =>
          (clubs < portugal.now.clubs || format === 'duas-voltas') &&
          (clubs > smallSize || format !== 'duas-voltas'),
      ),
    ),
    'com 18 ou mais clubes joga-se a duas voltas; com 14 ou menos, nunca',
  ],
  [
    (['before', 'now'] as const).every((season) => {
      const clubs = leagues.map((league) => league[season].clubs)
      return Math.min(...clubs) === f.smallest && Math.max(...clubs) === f.largest
    }),
    'nas duas épocas, a liga mais pequena e a maior têm o mesmo número de clubes',
  ],
  [
    new Set(similar.map((league) => league.now.format)).size === 3,
    'os países de 9 a 12 milhões de habitantes usam os três formatos',
  ],
  [
    likePortugal.before.every((league) => likePortugal.now.includes(league)),
    'as ligas que eram como a portuguesa continuam a sê-lo',
  ],
  [
    startYear(f.turkey.most.from) === 2020,
    'a Turquia teve mais clubes na época a seguir à suspensão das descidas',
  ],
  [
    portugal.history.length === 1 &&
      large.every((league) => league.population >= portugal.population),
    'Portugal não mudou e é o menos populoso dos países com 18 ou mais clubes',
  ],
  [
    startYear(f.examples.belgium.since!) === calendarYears.now &&
      isLikePortugal(f.examples.belgium.now),
    'a Bélgica largou a fase final esta época e tem o formato português',
  ],
  [
    leagueOf('WLS').groupEdge &&
      leagueOf('IRL').groupEdge &&
      !portugal.groupEdge &&
      f.groups.hungary.group !== portugal.group,
    'Portugal não está na fronteira do seu grupo; o País de Gales e a Irlanda estão; a Hungria está noutro',
  ],
  [
    f.trend.further.join() === 'País de Gales' &&
      f.trend.close.length > 1 &&
      f.trend.low > 0 &&
      aboveTrend(portugal) > 0,
    'só o País de Gales está mais acima da linha de tendência do que Portugal, e há países quase tão acima',
  ],
  [
    moves.returned.map((row) => row.code).join() === 'SRB,EST',
    'só a Sérvia e a Estónia mudaram de formato e voltaram ao mesmo',
  ],
]
for (const [holds, claim] of claims) {
  if (!holds) {
    throw new Error(`O texto já não bate com os dados: ${claim}`)
  }
}

// --- mapa ---------------------------------------------------------------------------------------

export const formats = [
  {
    key: 'duas-voltas',
    label: formatLabels['duas-voltas'],
    hint: 'todos contra todos, em casa e fora',
  },
  {
    key: 'mais-voltas',
    label: formatLabels['mais-voltas'],
    hint: 'os mesmos clubes encontram-se mais vezes',
  },
  {
    key: 'fase-final',
    label: 'Fase final',
    hint: 'depois da fase regular, os primeiros decidem o título entre si',
  },
] as const satisfies ReadonlyArray<{ key: LeagueFormat; label: string; hint: string }>
/** As classes da vista por número de clubes. */
export const sizes = sizeClasses(leagues)
const shortLabels = Object.fromEntries(
  formats.map((format) => [format.key, format.label]),
) as Record<LeagueFormat, string>

const lowConfidence: Readonly<Record<'média' | 'baixa', string>> = {
  média:
    'Não encontrámos o regulamento desta época: o formato vem da imprensa, de clubes, de sites da especialidade ou de épocas anteriores.',
  baixa: `Por confirmar: o número de clubes desta época vem de um site de resultados e o formato é o de ${previousSeason}.`,
}

type CardSeason = {
  label: string
  clubs: number
  format: LeagueFormat
  play: string
  games: string
}
/** O que o quadro de um país mostra, já em texto. */
export type CountryCard = {
  code: string
  country: string
  league: string
  before: CardSeason
  now: CardSeason
  mark: ChangeMark
  /** Uma fonte fraca: o número leva um asterisco no mapa. */
  unconfirmed: boolean
  change: string
  middle: readonly string[]
  next: string | null
  /** A população em número, para o filtro do mapa. */
  people: number
  population: string
  populationNote: string | null
  notes: readonly string[]
}

const cardSeason = (season: (typeof portugal)['now']): CardSeason => ({
  label: season.season,
  clubs: season.clubs,
  format: season.format,
  play: playText(season),
  games: gamesText(season),
})

export const countryCards: readonly CountryCard[] = byName.map((league) => {
  const { before, now, source } = league
  const seasonNote = (season: typeof now, note: string | null) =>
    note ? `${season.season}: ${note}.` : null
  return {
    code: league.code,
    country: league.country,
    league: league.league,
    before: cardSeason(before),
    now: cardSeason(now),
    mark: changeMark(league),
    unconfirmed: source.confidence === 'baixa',
    change: changeText(league, shortLabels),
    middle: middleTexts(league),
    next: league.next,
    people: league.population,
    population: `${populationText(league)}, ${perClubText(league)}.`,
    populationNote: league.populationNote && tidy(league.populationNote),
    notes: [
      league.calendarYear
        ? `Joga-se no ano civil: comparamos ${before.season} com ${now.season}.`
        : null,
      seasonNote(before, before.note),
      seasonNote(before, before.playedNote),
      seasonNote(now, now.note),
      seasonNote(now, now.playedNote),
      source.confidence === 'alta' ? null : lowConfidence[source.confidence],
    ].filter((note) => note !== null),
  }
})

/** Uma nota dos dados, sem os milhares partidos em duas linhas. */
function tidy(text: string) {
  return text.replaceAll(/(\d) (?=\d{3})/g, '$1\u00A0')
}

// --- grupos --------------------------------------------------------------------------------------

/** Uma ficha do terceiro gráfico, já em texto. */
export type CountryGroup = {
  name: string
  codes: readonly string[]
  range: string
  countries: string
  format: string
}
const millionsText = (people: number) => formatDecimal(people / 1e6)

export const countryGroups: readonly CountryGroup[] = groupFacts.map((group) => ({
  name: group.name,
  codes: group.members.map((league) => league.code),
  range: `${group.members.length} países, de ${millionsText(group.people.from)} a ${millionsText(group.people.to)} milhões de habitantes; ${group.clubs.from} a ${group.clubs.to} clubes.`,
  countries: `${formatList(names(group.members))}.`,
  format:
    group.sameFormat === group.members.length
      ? `Todas as ligas: ${shortLabels[group.format].toLowerCase()}.`
      : `${group.sameFormat} das ${group.members.length} ligas: ${shortLabels[group.format].toLowerCase()}.`,
}))
export const populationItems = leagues.map((league) => ({
  code: league.code,
  country: league.country,
  clubs: league.now.clubs,
  people: league.population,
}))

// --- metadados ----------------------------------------------------------------------------------

export const leaguesPost = {
  category: 'Desporto',
  title: 'Em que países da Europa se joga um campeonato como o nosso?',
  summary: `Quantos clubes tem cada liga, como se joga e o que mudou em dez anos: um mapa de ${seasons.before} a ${seasons.now}.`,
  date: '28 de dezembro de 2026',
  dataPeriod: `${seasons.before}–${seasons.now}`,
  byline: { workflow: '5.2', editor: 'João Saro' },
  image: {
    alt: 'Mapa da Europa ocidental e central com o número de clubes da liga principal de cada país e três padrões, um por formato.',
    caption: `O número de clubes de cada liga em ${seasons.now}. Azul: duas voltas. Riscas amarelas: três ou quatro voltas. Pontos vermelhos: fase final.`,
    src: '/images/publicacoes/ligas-europeias/mapa-formatos.svg',
  },
  slug: '/publicacoes/ligas-europeias',
  tabs: ['dados', 'metodo'] as const,
} satisfies Post

export const leaguesSources = [
  {
    label: 'RSSSF, classificações e formatos por país e época',
    url: 'https://rsssf.org/results-eur.html',
  },
  {
    label: 'Federação turca (TFF), suspensão das descidas em 2019/20, TamSaha n.º 189',
    url: 'https://www.tff.org/Resources/Tamsaha/189/38-39/',
  },
  {
    label: 'football-data.co.uk, resultados de 2026/27',
    url: 'https://www.football-data.co.uk/data.php',
  },
  {
    label: 'Eurostat, população a 1 de janeiro (tps00001)',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/tps00001/default/table?lang=en',
  },
  {
    label: 'ONS, população do Reino Unido em meados de 2025',
    url: 'https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationestimates/bulletins/annualmidyearpopulationestimates/mid2025',
  },
  {
    label: 'Agência de Estatísticas do Kosovo, estimativa da população',
    url: 'https://askdata.rks-gov.net/api/v1/en/ASKdata/Population/Estimate%2C%20projection%20and%20structure%20of%20population/Population%20estimate/estimationCensus1921_2024.px',
  },
  {
    label: 'Ukrainska Pravda, estimativa do Instituto Ptukha para a Ucrânia, 22 de outubro de 2026',
    url: 'https://www.pravda.com.ua/eng/news/2026/10/22/8059280/',
  },
  {
    label:
      'Big Kyiv, território a que se refere a estimativa para a Ucrânia, 22 de outubro de 2026',
    url: 'https://bigkyiv.com.ua/naselennya-ukrayiny-skorotylosya-do-285-miljona-lyudej-libanova/',
  },
  {
    label: 'Natural Earth, fronteiras (domínio público)',
    url: 'https://www.naturalearthdata.com/about/terms-of-use/',
  },
] as const

const csv = (name: string) => `/data/ligas-europeias/${name}`

export const leaguesDownloads = [
  {
    label: 'As ligas nas duas épocas: clubes, formato, grupos e jogos',
    href: csv('ligas-por-epoca.csv'),
  },
  { label: 'O que mudou em cada liga, e desde quando', href: csv('mudancas.csv') },
  { label: 'Clubes e formato em todas as épocas', href: csv('historico.csv') },
  { label: 'População e habitantes por clube', href: csv('populacao.csv') },
  { label: 'Grupos por população e número de clubes', href: csv('grupos.csv') },
  { label: 'Ligas por formato', href: csv('contagens.csv') },
] as const

export const seasonYears = finalByYear.map((row) => seasonLabel(row.year))
