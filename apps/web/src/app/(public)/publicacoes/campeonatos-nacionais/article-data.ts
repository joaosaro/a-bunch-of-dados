import { requireValue } from '@/lib/article/data'
import type { Post } from '@/lib/article/post'
import {
  arrivalDateText,
  arrivalPosition,
  arrivalTitles,
  cumulativeTitles,
  highestWindow,
  longestRunOfChanges,
  seasonPosition,
  titlesInSeasons,
  titlesUntil,
  withPositions,
  wonShareOf,
  wonWithText,
  type BigThree,
  type Club,
} from '@/lib/campeonatos/campeonatos'
import { eraChangeText, type EraRule } from '@/lib/charts/era-ruler'
import { formatCountWord, formatDate, formatList, pluralWord } from '@/lib/format'

import {
  arrivals,
  arrivalSpan,
  coachExtra,
  coachExtraTests,
  bigThreeGap,
  bigThreeGapPeriods,
  championships,
  earlyBelenenses,
  eraRobustness,
  eraRule,
  periods,
  streaks,
  type ArrivalRow,
} from './championships-data'

export const bigThree: readonly BigThree[] = ['Benfica', 'FC Porto', 'Sporting']
/** Com o artigo, para «era do Sporting» e «a do FC Porto». */
export const ofClub = (club: Club) => `do ${club}`
export const consulted = '2026-12-16'
export const consultedText = formatDate(consulted, { dateStyle: 'long' })

const firstSeason = championships[0]!
const lastSeason = championships.at(-1)!
const isOwned = <T extends { owner: Club | null }>(period: T): period is T & { owner: BigThree } =>
  period.owner !== null

const owned = periods.filter(isOwned)
const eraOf = (club: BigThree) => {
  const era = requireValue(
    owned.find((period) => period.owner === club),
    `era ${ofClub(club)}`,
  )
  const ownTitles = requireValue(
    era.titles.find((row) => row.club === club),
    `títulos ${ofClub(club)} na sua era`,
  ).titles
  return { ...era, ownTitles, others: era.titles.filter((row) => row.club !== club) }
}
const eras = {
  sporting: eraOf('Sporting'),
  benfica: eraOf('Benfica'),
  porto: eraOf('FC Porto'),
}
const ownerless = periods.filter((period) => period.owner === null)
const open = requireValue(
  ownerless.find((period) => period.to === lastSeason.season),
  'o período em aberto',
)
const tight = requireValue(
  ownerless.find((period) => period.from === '1954/55'),
  'o período entre o Sporting e o Benfica',
)
const tightSeasons = championships.filter((row) => row.period === tight.id)
const titles = titlesUntil(championships, championships.length)
/** Que parte dos jogos os três grandes perderam. */
export const lostShareOf = (rows: ReadonlyArray<{ lost: number; games: number }>) =>
  rows.reduce((sum, row) => sum + row.lost, 0) / rows.reduce((sum, row) => sum + row.games, 0)

const unrepeated = longestRunOfChanges(championships)
const longestStreak = streaks.reduce((best, row) => (row.titles > best.titles ? row : best))
const arrivalOf = (id: string) =>
  requireValue(
    arrivals.find((row) => row.id === id),
    `chegada: ${id}`,
  )
const ruleEras = (window: number, minTitles: number, club: BigThree) =>
  eraRobustness.filter(
    (row) => row.window === window && row.minTitles === minTitles && row.club === club,
  )

/** Os três grandes contra os outros: o primeiro período, o último e tudo o que fica entre eles. */
const gapFirst = bigThreeGapPeriods[0]!
const gapLast = bigThreeGapPeriods.at(-1)!
const gapMiddlePeriods = bigThreeGapPeriods.slice(1, -1)
const gapMiddle = bigThreeGap.filter((row) => row.season > gapFirst.to && row.season < gapLast.from)
const highestOf = <T extends { wonShare: number }>(rows: readonly T[]) =>
  rows.reduce((best, row) => (row.wonShare > best.wonShare ? row : best))
const lowestOf = <T extends { wonShare: number }>(rows: readonly T[]) =>
  rows.reduce((best, row) => (row.wonShare < best.wonShare ? row : best))
/** Épocas seguidas do teste que não usa os nossos períodos. */
const gapWindow = 10
/** Os anos que podem ir no eixo: o início de alguns períodos e a última época. */
export const gapTicks = [1934, 1943, 1959, 1984, 2013, 2025] as const

const ownerOf = (period: number) => periods.find((row) => row.id === period)!.owner
/** O mínimo que a grossura tem na era mais grossa, a do Benfica: abaixo disto a cobra já é fina. */
const thickFrom = Math.min(
  ...championships
    .filter((row) => ownerOf(row.period) === 'Benfica')
    .map((row) => row.around.titles),
)
const thickOwnerless = championships
  .filter((row) => ownerOf(row.period) === null && row.around.titles >= thickFrom)
  .map((row) => ({
    season: row.season,
    titles: row.around.titles,
    club: row.around.clubs.join(' e '),
  }))
const thinEra = championships
  .filter((row) => ownerOf(row.period) !== null && row.around.titles < thickFrom)
  .map((row) => ({ season: row.season, titles: row.around.titles, owner: ownerOf(row.period)! }))

/** Todos os números que a página cita, calculados a partir dos dados gerados. */
export const figures = {
  seasons: championships.length,
  first: firstSeason.season,
  last: lastSeason.season,
  titles,
  bigThreeTitles: bigThree.reduce((sum, club) => sum + titles[club], 0),
  clubsWithOne: (['Belenenses', 'Boavista'] as const).map((club) => ({
    club,
    season: requireValue(
      championships.find((row) => row.champion === club),
      `o título ${ofClub(club)}`,
    ).season,
  })),
  rule: eraRule,
  eras,
  eraSeasons: owned.reduce((sum, period) => sum + period.seasons, 0),
  eraTitles: owned.reduce((sum, period) => sum + eraOf(period.owner).ownTitles, 0),
  streaks: { count: streaks.length, longest: longestStreak },
  open,
  tight: {
    ...tight,
    level: tightSeasons.filter((row) => row.gap === 0).length,
    byOne: tightSeasons.filter((row) => row.gap === 1).length,
  },
  unrepeated: {
    from: championships[unrepeated.from]!.season,
    to: championships[unrepeated.to]!.season,
    seasons: unrepeated.to - unrepeated.from + 1,
    last: championships[unrepeated.to]!.champion,
    next: championships[unrepeated.to + 1]!,
  },
  /** A grossura da cobra e as épocas em que não acompanha a regra das eras. */
  thickness: {
    lowest: Math.min(...championships.map((row) => row.around.titles)),
    highest: Math.max(...championships.map((row) => row.around.titles)),
    eraStart: championships[seasonPosition(championships, eras.sporting.from)]!.around,
    /** A época mais grossa do período sem dono que antecede a era do Sporting. */
    before: thickOwnerless[0]!,
    thickOwnerless,
    thinEra,
  },
  arrivalSpan,
  coachExtra,
  arrivals: {
    amorim: arrivalOf('amorim'),
    varandas: arrivalOf('varandas'),
    gloria: arrivalOf('otto-gloria'),
    pedroto: arrivalOf('pedroto'),
    pintoDaCosta: arrivalOf('pinto-da-costa'),
    vieira: arrivalOf('vieira'),
    jesus: arrivalOf('jesus'),
    ribeiroFerreira: arrivalOf('ribeiro-ferreira'),
    bogalho: arrivalOf('bogalho'),
    vieiraDeBrito: arrivalOf('vieira-de-brito'),
    flores: arrivalOf('flores'),
    jesusSporting: arrivalOf('jesus-sporting'),
    stessl: arrivalOf('stessl'),
    gloriaPorto: arrivalOf('gloria-porto'),
  },
  looser: {
    window: 10,
    minTitles: 6,
    era: requireValue(ruleEras(10, 6, 'Benfica').at(-1), 'a última era do Benfica com 6 em 10'),
  },
  gap: {
    first: gapFirst,
    last: gapLast,
    /** Derrotas por jogo no último período; um teste confirma que é a parte mais baixa de todos. */
    lastLostShare: lostShareOf(bigThreeGap.filter((row) => row.season >= gapLast.from)),
    /** A primeira época do último período, ainda dentro do que era normal. */
    firstOfLast: bigThreeGap.find((row) => row.season === gapLast.from)!,
    middle: {
      from: gapMiddle[0]!.season,
      to: gapMiddle.at(-1)!.season,
      seasons: gapMiddle.length,
      wonShare: wonShareOf(gapMiddle),
      lowest: lowestOf(gapMiddlePeriods),
      highest: highestOf(gapMiddlePeriods),
      bestSeason: highestOf(gapMiddle),
      /** As épocas soltas com uma parte maior do que a do último período. */
      above: gapMiddle.filter((row) => row.wonShare > gapLast.wonShare).map((row) => row.season),
    },
    window: {
      seasons: gapWindow,
      middle: highestWindow(gapMiddle, gapWindow),
      last: wonShareOf(bigThreeGap.slice(-gapWindow)),
    },
    lowestSeason: lowestOf(bigThreeGap),
    highestSeason: highestOf(bigThreeGap),
    clubs: {
      fewest: Math.min(...bigThreeGap.map((row) => row.clubs)),
      most: Math.max(...bigThreeGap.map((row) => row.clubs)),
    },
    belenenses: earlyBelenenses,
  },
} as const

// As regras testadas, com a do artigo primeiro; as outras da mais larga para a mais apertada.
const ruleOrder = [
  [eraRule.window, eraRule.minTitles],
  [10, 5],
  [10, 6],
  [8, 5],
  [12, 8],
  [8, 6],
  [12, 9],
  [10, 8],
  [10, 9],
] as const
const startYear = (season: string) => Number(season.slice(0, 4))
export const eraRules = ruleOrder.map(([window, minTitles], index) => ({
  key: `${minTitles}-${window}`,
  window,
  minTitles,
  label: `${minTitles} títulos em ${window} épocas${index === 0 ? ' (a nossa regra)' : ''}`,
  eras: eraRobustness
    .filter((row) => row.window === window && row.minTitles === minTitles)
    .map((row) => ({
      club: row.club as BigThree,
      from: startYear(row.from),
      to: startYear(row.to),
      range: `${row.from} a ${row.to}`,
      last: row.to,
      titles: row.titles,
      seasons: row.seasons,
      text: `${row.from} a ${row.to}: ${row.titles} títulos em ${row.seasons} épocas`,
    })),
}))

/** As regras da régua: as que têm a nossa janela, da mais larga para a mais apertada. */
const ruler = eraRules
  .filter((rule) => rule.window === eraRule.window)
  .map(({ minTitles, eras }) => ({
    minTitles,
    eras: eras.map(({ club, from, to, range, last, titles, seasons }) => ({
      club,
      from: from - firstSeason.year,
      to: to - firstSeason.year,
      range,
      last,
      titles,
      seasons,
    })),
  }))
  .sort((a, b) => a.minTitles - b.minTitles)
const ourRule = requireValue(
  ruler.find((rule) => rule.minTitles === eraRule.minTitles),
  'a nossa regra na régua',
)
/** O máximo de campeonatos de um clube em 10 épocas seguidas, e quem lá chegou. */
const mostInWindow = (club: BigThree) =>
  Math.max(
    ...championships
      .slice(0, 1 - eraRule.window)
      .map(
        (_, index) =>
          championships
            .slice(index, index + eraRule.window)
            .filter((season) => season.champion === club).length,
      ),
  )
const windowRecord = Math.max(...(['Benfica', 'FC Porto', 'Sporting'] as const).map(mostInWindow))
export const rulerRecord = {
  titles: windowRecord,
  clubs: (['Benfica', 'FC Porto', 'Sporting'] as const).filter(
    (club) => mostInWindow(club) === windowRecord,
  ),
}
const noEraText = (minTitles: number) =>
  `Nenhuma era: nunca um clube ganhou ${minTitles} campeonatos em ${eraRule.window} épocas seguidas. O máximo foi ${rulerRecord.titles}, ${formatList(rulerRecord.clubs.map(ofClub))}.`

function ruleChange(rule: (typeof ruler)[number]) {
  if (rule === ourRule) {
    return `A nossa regra: ${formatCountWord(rule.eras.length, { feminine: true })} eras, uma de cada vez, e ninguém desde ${open.from}.`
  }
  return rule.eras.length === 0 ? noEraText(rule.minTitles) : eraChangeText(rule.eras, ourRule.eras)
}
export const rulerRules: readonly EraRule[] = ruler.map((rule) => ({
  ...rule,
  change: ruleChange(rule),
}))

/** Épocas que são do clube em todas as regras com alguma era: o miolo comum. */
const alwaysCovered = (club: BigThree, from: string, to: string) =>
  eraRules
    .filter((rule) => rule.eras.length > 0)
    .every((rule) =>
      rule.eras.some(
        (era) => era.club === club && era.from <= startYear(from) && era.to >= startYear(to),
      ),
    )
export const robustCore = {
  benfica: { from: '1959/60', to: '1976/77' },
  porto: [
    { from: '1989/90', to: '1998/99' },
    { from: '2002/03', to: '2012/13' },
  ],
  /** Regras sem era do Sporting. */
  withoutSporting: eraRules.filter((rule) => rule.eras.every((era) => era.club !== 'Sporting')),
} as const

/**
 * As chegadas apontadas na cobra, por ordem. `stay`: quando chegou e saiu, como se lê na explicação; as datas são as do
 * dossier.
 */
const marks = [
  {
    id: 'ribeiro-ferreira',
    name: 'Ribeiro Ferreira, com Cândido de Oliveira',
    shortName: 'Ribeiro Ferreira, com Cândido',
    stay: 'Eleito em janeiro de 1946. Morreu no cargo, em fevereiro de 1953.',
  },
  { id: 'otto-gloria', name: 'Otto Glória', stay: 'Chegou em junho de 1954 e saiu em 1959.' },
  { id: 'guttmann', name: 'Guttmann', stay: 'Chegou em 1959 e saiu em 1962.' },
  {
    id: 'pedroto',
    name: 'Pedroto',
    stay: 'Chegou em 1976 e saiu em 1980. Voltou em 1982, até adoecer, em dezembro de 1983.',
  },
  {
    id: 'pinto-da-costa',
    name: 'Pinto da Costa',
    stay: 'Eleito em abril de 1982. Saiu em maio de 2024.',
  },
  {
    id: 'vieira',
    name: 'Luís Filipe Vieira',
    stay: 'Eleito em outubro de 2003. Saiu em julho de 2021.',
  },
  { id: 'jesus', name: 'Jorge Jesus', stay: 'Chegou em junho de 2009 e saiu em junho de 2015.' },
  {
    id: 'amorim',
    name: 'Amorim, com Varandas',
    stay: 'Chegou em março de 2020 e saiu em novembro de 2024.',
  },
] as const

/** «Contamos de 2009/10 a 2016/17…», com o porquê. */
function countedText(row: ArrivalRow) {
  if (row.role === 'presidente') {
    return `Contamos de ${row.firstSeason} a ${row.until}: o mandato todo.`
  }
  const extra = `a passagem e mais ${formatCountWord(coachExtra, { feminine: true })} épocas`
  if (row.open) {
    return `Contamos de ${row.firstSeason} a ${row.planned!}: ${extra}. Ainda está em aberto.`
  }
  const back = row.id === 'pedroto' ? ', com o regresso incluído' : ''
  return `Contamos de ${row.firstSeason} a ${row.until}: ${extra}${back}.`
}

const noChangeText = 'Não encontrámos uma mudança concreta documentada no clube.'

/** A explicação de cada chegada da cobra: datas, épocas contadas, títulos e com quem, o antes e a mudança no clube. */
function arrivalNote(row: ArrivalRow, stay: string) {
  const won = `${row.open ? 'Até agora, o' : 'O'} ${row.club} ganhou ${titlesInSeasons(row)}`
  return {
    id: row.id,
    title: `${row.person}, ${row.role} do ${row.club}`,
    facts: [
      stay,
      countedText(row),
      row.wonWith === null
        ? `${won}, com vários treinadores.`
        : `${won}: ${wonWithText(row.wonWith)}.`,
      `Nas ${row.beforeSeasons} épocas antes: ${row.before || 'nenhum'} ${pluralWord(Math.max(1, row.before), 'título', 'títulos')}.`,
      row.documentedChange ? `No clube: ${lowerFirst(row.documentedChange)}` : noChangeText,
      ...(row.id === 'amorim' ? [varandasText()] : []),
    ],
  }
}
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)
function varandasText() {
  const row = arrivalOf('varandas')
  return `Frederico Varandas é presidente desde setembro de 2018: ${titlesInSeasons(row)}, os mesmos.`
}

/** «Era do Sporting», «Sem dono» ou, no período que chega à última época, «Sem dono, até hoje». */
function periodLabel(period: { id: number; owner: Club | null }) {
  if (isOwned(period)) {
    return `Era ${ofClub(period.owner)}`
  }
  return period.id === open.id ? 'Sem dono, até hoje' : 'Sem dono'
}

export const snake = {
  seasons: championships,
  periods: withPositions(periods, championships).map((period) => ({
    from: period.from,
    to: period.to,
    owner: period.owner,
    label: periodLabel(period),
    detail: isOwned(period)
      ? `${eraOf(period.owner).ownTitles} em ${period.seasons} campeonatos`
      : undefined,
  })),
  streaks: withPositions(streaks, championships).map(({ from, to, club, name }) => ({
    from,
    to,
    club,
    name,
  })),
  arrivals: marks.map((mark) => {
    const row = arrivalOf(mark.id)
    return {
      id: mark.id,
      position: arrivalPosition(row, championships),
      name: mark.name,
      shortName: 'shortName' in mark ? mark.shortName : undefined,
      detail: `${arrivalDateText(row.arrival)} · ${arrivalTitles(row)}`,
      open: row.open,
      club: row.club,
      from: seasonPosition(championships, row.firstSeason),
      to: seasonPosition(championships, row.until),
    }
  }),
  notes: marks.map((mark) => arrivalNote(arrivalOf(mark.id), mark.stay)),
}

const byVerdict = (verdict: ArrivalRow['verdict']) =>
  arrivals.filter((row) => row.verdict === verdict)
export const withChange = byVerdict('passa')
/** Sem mudança documentada: entra por decisão do editor, assinalado como exceção. */
export const exceptions = byVerdict('exceção')
/** A conta ainda não acabou. */
export const openArrivals = byVerdict('em aberto')
/** Outros treinadores, sem mudança documentada. */
export const comparisons = byVerdict('comparação')
const share = (row: { titles: number; seasons: number }) => row.titles / row.seasons
const rises = (row: ArrivalRow) => share(row) > row.before / row.beforeSeasons
/**
 * A conta de um treinador se não contassem épocas depois da saída, e se a comparação com as 10 épocas antes muda de
 * sentido com 0, 1 ou 3 em vez de 2.
 */
const extraOf = (id: string) => {
  const test = requireValue(
    coachExtraTests.find((row) => row.id === id),
    `teste das épocas a mais: ${id}`,
  )
  return {
    without: test.counts.find((count) => count.extra === 0)!,
    changes:
      new Set(test.counts.map((count) => Math.sign(share(count) - test.before / arrivalSpan)))
        .size > 1,
  }
}
export const extraTests = {
  jesus: extraOf('jesus'),
  gloria: extraOf('otto-gloria'),
  guttmann: extraOf('guttmann'),
  flores: extraOf('flores'),
  /** Treinadores em que o sentido depende de quantas épocas contamos depois da saída. */
  sensitive: coachExtraTests.map((row) => row.id).filter((id) => extraOf(id).changes),
}

/** Campeonatos acumulados dos três grandes, para a imagem de partilha. */
export const titleRace = bigThree.map((club) => ({
  club,
  values: cumulativeTitles(championships, club),
}))

const f = figures
// O texto afirma estas coisas por extenso: se os dados mudarem, o build falha em vez de publicar um erro.
const claims: ReadonlyArray<[boolean, string]> = [
  [
    f.titles.Belenenses === 1 && f.titles.Boavista === 1,
    'Belenenses e Boavista têm um título cada',
  ],
  [
    owned.map((period) => period.owner).join() === 'Sporting,Benfica,FC Porto',
    'três eras, por esta ordem: Sporting, Benfica e FC Porto',
  ],
  [
    eraRobustness
      .filter((row) => row.widened)
      .map((row) => `${row.club} ${row.minTitles}-${row.window}`)
      .join() === `FC Porto ${eraRule.minTitles}-${eraRule.window},FC Porto 5-10` &&
      eras.porto.core !== null &&
      eras.porto.core.to === eras.porto.to &&
      eras.porto.ownTitles / eras.porto.seasons < eras.porto.core.titles / eras.porto.core.seasons,
    'o segundo passo só muda a era do FC Porto, com a nossa regra e com 5 em 10; sem arredondar, a percentagem baixa',
  ],
  [
    rulerRules
      .filter((rule) => rule.eras.some((era) => era.to >= seasonPosition(championships, open.from)))
      .map((rule) => rule.minTitles)
      .join() === `5,${f.looser.minTitles}` && f.looser.era.from <= eras.porto.to,
    'na régua, só com 5 ou 6 em 10 há dono desde 2013/14, numa era que começa dentro da do FC Porto',
  ],
  [
    f.eras.benfica.others.length === 1 && f.eras.benfica.others[0]!.club === 'Sporting',
    'na era do Benfica, os outros títulos foram todos do Sporting',
  ],
  [
    f.thickness.before.season < eras.sporting.from &&
      f.thickness.thickOwnerless.every((row) => row.club === 'Benfica') &&
      f.thickness.thinEra.every(
        (row) => (row.owner === 'Sporting' || row.owner === 'FC Porto') && row.titles >= 4,
      ) &&
      f.thickness.eraStart.titles < f.thickness.before.titles,
    'onde a grossura não acompanha as eras: Benfica nos períodos sem dono; pontas das eras do Sporting e do FC Porto',
  ],
  [
    ownerless.every((period) => period === open || period.seasons < open.seasons),
    'o período em aberto é o mais longo sem dono',
  ],
  [
    f.tight.level + f.tight.byOne === f.tight.seasons,
    '1954/55 a 1958/59: todos por um ponto ou menos',
  ],
  [
    f.unrepeated.next.champion === f.unrepeated.last,
    'a série de mudanças de campeão acabou com uma repetição',
  ],
  [
    streaks.filter((row) => row.titles === f.streaks.longest.titles).length === 1,
    'só houve um penta',
  ],
  [
    alwaysCovered('Benfica', robustCore.benfica.from, robustCore.benfica.to) &&
      robustCore.porto.every(({ from, to }) => alwaysCovered('FC Porto', from, to)),
    'o miolo das eras do Benfica e do FC Porto aparece em todas as regras com eras',
  ],
  [
    robustCore.withoutSporting.map((rule) => rule.key).join() === '9-12,8-10,9-10' &&
      rulerRules.filter((rule) => rule.eras.length === 0).length === 1 &&
      rulerRecord.titles === 8 &&
      rulerRecord.clubs.join() === 'Benfica,FC Porto',
    'a era do Sporting desaparece com 8 em 10 e 9 em 12; com 9 em 10 não há eras, porque o máximo é 8',
  ],
  [
    [...withChange, ...exceptions, ...openArrivals].every(rises) &&
      withChange.every((row) => row.documentedChange) &&
      exceptions.every((row) => !row.documentedChange),
    'o clube ganhou uma parte maior dos campeonatos nas onze contas; só na exceção falta a mudança documentada',
  ],
  [
    comparisons
      .filter(rises)
      .map((row) => row.id)
      .join() === 'flores' &&
      f.arrivals.flores.titles === 1 &&
      f.arrivals.flores.wonWith![0]!.coaches.join() === 'Jorge Jesus',
    'nas comparações, só sobe Quique Flores, com um título de Jorge Jesus',
  ],
  [
    f.arrivals.jesus.wonWith![0]!.coaches.join() === 'Jorge Jesus' &&
      f.arrivals.jesus.wonWith!.length === 2 &&
      f.arrivals.bogalho.titles === f.arrivals.vieiraDeBrito.titles &&
      f.arrivals.bogalho.seasons === f.arrivals.vieiraDeBrito.seasons &&
      f.arrivals.bogalho.before === f.arrivals.vieiraDeBrito.before,
    'os títulos de Jesus dividem-se por dois treinadores; Bogalho e Vieira de Brito têm a mesma conta',
  ],
  [
    extraTests.sensitive.join() === 'stessl,flores,jesus-sporting',
    'as épocas a mais só mudam o sentido em três treinadores, todos das comparações',
  ],
  [
    [f.arrivals.bogalho, f.arrivals.vieiraDeBrito].every(
      (row) => rises(row) && (row.titles - 1) / row.seasons < row.before / row.beforeSeasons,
    ),
    'Bogalho e Vieira de Brito: com menos um título, a comparação invertia-se',
  ],
  [
    periods.every(
      (period) => period.owner !== 'Benfica' || period.to < f.arrivals.vieira.firstSeason,
    ),
    'não houve uma era do Benfica depois de Vieira e de Jesus',
  ],
  [
    openArrivals.every((row) => row.open && row.before === 0) &&
      f.arrivals.amorim.titleSeasons.join() === f.arrivals.varandas.titleSeasons.join(),
    'Amorim e Varandas: os mesmos campeonatos, depois de 10 épocas sem nenhum',
  ],
  [
    bigThreeGapPeriods.every(
      (row, index) =>
        row.period === periods[index]!.id &&
        row.from === periods[index]!.from &&
        row.to === periods[index]!.to,
    ) && f.gap.last.from === open.from,
    'os três grandes contra os outros: os mesmos períodos da cobra, até ao que está em aberto',
  ],
  [
    f.gap.middle.lowest.wonShare > 0.67 && f.gap.middle.highest.wonShare < 0.74,
    'de 1943/44 a 2012/13, todos os períodos andam à volta dos 70%',
  ],
  [
    f.gap.last.wonShare - f.gap.middle.highest.wonShare > 0.05 &&
      f.gap.window.last - f.gap.window.middle > 0.05,
    'a parte atual destaca-se das anteriores a partir de 1943/44, com os nossos períodos e com 10 épocas quaisquer',
  ],
  [
    Math.abs(f.gap.last.wonShare - f.gap.first.wonShare) < 0.02 &&
      f.gap.belenenses.wonShare > f.gap.first.wonShare,
    'só o primeiro período fica perto do atual, e sem o Belenenses a parte dos três grandes era ainda maior',
  ],
]
for (const [holds, claim] of claims) {
  if (!holds) {
    throw new Error(`O texto já não bate com os dados: ${claim}`)
  }
}

export const championshipsPost = {
  category: 'Desporto',
  title: 'O campeonato português já teve dono, e não foi sempre o mesmo',
  summary: `Os ${f.seasons} campeonatos de futebol desde ${f.first}, época a época: quem mandou e quando.`,
  date: '16 de dezembro de 2026',
  dataPeriod: `${f.first}–${f.last}`,
  byline: { workflow: '5.0', editor: 'João Saro' },
  image: {
    alt: 'Ilustração de uma cobra às voltas, feita de troços vermelhos, azuis e verdes, mais grossa nuns sítios do que noutros.',
    src: '/images/publicacoes/campeonatos-nacionais/cobra.svg',
    caption: 'Ilustração: cada troço da cobra é um campeonato, com a cor do campeão.',
  },
  slug: '/publicacoes/campeonatos-nacionais',
  tabs: ['dados', 'metodo'] as const,
} satisfies Post

/** O Campeonato de Portugal, a prova a eliminar que não conta como campeonato nacional. */
export const portugalCup = { from: 1922, to: 1938 } as const
/** A idade do exemplo da última secção. */
export const exampleAge = 10
/** «À volta dos 70%»: o valor redondo à volta do qual andaram os períodos do meio. */
export const usualWonShare = 0.7

export const cupClaimUrl =
  'https://www.noticiasaominuto.com/desporto/2025288/ag-da-fpf-rejeita-recontagem-dos-titulos-de-campeao-nacional'

export const championshipsSources = [
  {
    label: 'RSSSF, Paulo Claro, lista de campeões de Portugal',
    url: 'https://www.rsssf.org/tablesp/portchamp.html',
  },
  {
    label: 'zerozero, vencedores do campeonato',
    url: 'https://www.zerozero.pt/competicao/liga-portuguesa/3/vencedores',
  },
  {
    label: 'Liga Portugal, palmarés do FC Porto',
    url: 'https://www.ligaportugal.pt/equipa/157/fc-porto',
  },
  {
    label: 'Liga Portugal, palmarés do Benfica',
    url: 'https://www.ligaportugal.pt/equipa/278/sl-benfica',
  },
  {
    label: 'Liga Portugal, palmarés do Sporting',
    url: 'https://www.ligaportugal.pt/equipa/303/sporting-cp',
  },
  {
    label: 'Liga Portugal, dossier de imprensa com os campeões de 1934/35 a 2023/24 (PDF)',
    url: 'https://www.ligaportugal.pt/backoffice/assets/Boavista_FC_CD_Nacional_Jornada_29_ac89bd303f.pdf',
  },
  {
    label: 'A Bola, todos os campeões',
    url: 'https://www.abola.pt/noticias/portugal-todos-os-campeoes-2024050517570998655',
  },
  {
    label:
      'RSSSF, Jorge Miguel Teixeira, classificações e resultados de 1934/35 a 2004/05 (uma página por época)',
    url: 'https://www.rsssf.org/tablesp/porthist193435.html',
  },
  {
    label: 'football-data.co.uk, resultados dos jogos desde 1994/95',
    url: 'https://www.football-data.co.uk/portugalm.php',
  },
  { label: 'Lusa, a FPF rejeita a recontagem dos títulos, 29 de junho de 2022', url: cupClaimUrl },
  {
    label: 'Ribeiro Ferreira e Cândido de Oliveira: A Bola, 10 de novembro de 2023',
    url: 'https://www.abola.pt/futebol/noticias/7-2-do-benfica-pos-candido-no-sporting-de-graca-2023111009511927889',
  },
  {
    label: 'Ribeiro Ferreira: Observador, os 43 presidentes do Sporting',
    url: 'https://observador.pt/especiais/militares-medicos-advogados-empresarios-o-politico-que-renunciou-no-dia-seguinte-quem-sao-e-o-que-fizeram-os-43-presidentes-do-sporting/',
  },
  {
    label: 'Bogalho: SL Benfica',
    url: 'https://www.slbenfica.pt/en-us/instituicao/clube/historia/presidentes/joaquim-bogalho',
  },
  {
    label: 'Otto Glória: Record, 26 de novembro de 2019',
    url: 'https://www.record.pt/opiniao/cronistas/ribeiro-soares/detalhe/de-otto-gloria-a-jorge-jesus',
  },
  {
    label: 'Otto Glória: DN, novembro de 2019',
    url: 'https://www.dn.pt/desportos/jesus-agita-o-brasil-65-anos-depois-da-revolucao-de-otto-gloria-em-portugal-11539218.html',
  },
  {
    label: 'Vieira de Brito e Guttmann: SL Benfica',
    url: 'https://www.slbenfica.pt/instituicao/clube/historia/presidentes/mauricio-de-brito',
  },
  {
    label: 'Guttmann: FIFA (em francês)',
    url: 'https://inside.fifa.com/fr/news/guttmann-gagne-tout-et-ne-pardonne-rien-2823715',
  },
  {
    label: 'Guttmann: UEFA',
    url: 'https://pt.uefa.com/uefachampionsleague/news/0222-0e9b70a0d11f-31baa121b100-1000--melhores-equipas-de-sempre-benfica-1960-62/',
  },
  {
    label: 'Pedroto: Público, 9 de janeiro de 2010',
    url: 'https://www.publico.pt/2010/01/09/jornal/o-mestre-da-tactica-e-do-conflito-18544041',
  },
  {
    label: 'Pedroto: Record, 7 de janeiro de 2000',
    url: 'https://www.record.pt/futebol/futebol-nacional/liga-betclic/fc-porto/detalhe/futebol-clube-pedroto',
  },
  {
    label: 'Pinto da Costa: Record, 17 de abril de 2002',
    url: 'https://www.record.pt/futebol/futebol-nacional/liga-betclic/fc-porto/detalhe/eleicao-de-pinto-da-costa-aconteceu-ha-vinte-anos',
  },
  {
    label: 'Pinto da Costa: Lusa, 15 de fevereiro de 2025',
    url: 'https://www.noticiasaominuto.com/desporto/2729011/marcos-historicos-de-pinto-da-costa-na-presidencia-do-fc-porto',
  },
  {
    label: 'Luís Filipe Vieira: SL Benfica',
    url: 'https://www.slbenfica.pt/instituicao/clube/historia/presidentes/luis-filipe-vieira',
  },
  {
    label: 'Luís Filipe Vieira: DN, outubro de 2018',
    url: 'https://www.dn.pt/desportos/15-factos-que-marcaram-os-15-anos-de-vieira-na-presidencia-do-benfica-10110999.html',
  },
  {
    label: 'Treinadores campeões pelo Sporting: A Bola, 17 de maio de 2025',
    url: 'https://www.abola.pt/noticias/todos-os-treinadores-campeoes-pelo-sporting-2025051713081286463',
  },
  {
    label: 'Treinadores campeões na primeira época: A Bola, 30 de abril de 2026',
    url: 'https://www.abola.pt/noticias/farioli-e-o-39o-treinador-a-ser-campeao-nacional-a-primeira-2026043018095219792',
  },
  {
    label: 'Otto Glória e Guttmann, épocas e títulos: Record, «Treinadores em Portugal»',
    url: 'https://www.record.pt/opiniao/cronistas/ribeiro-soares/detalhe/treinadores-em-portugal-1',
  },
  {
    label: 'Artur Jorge campeão pelo FC Porto: DN, maio de 2022',
    url: 'https://www.dn.pt/arquivo/diario-de-noticias/conceicao-entra-no-restrito-lote-de-treinadores-tricampeoes-nos-dragoes-14835391.html',
  },
  {
    label: 'Pinto da Costa, 23 campeonatos e a saída: A Bola, 7 de maio de 2024',
    url: 'https://www.abola.pt/noticias/os-jogos-os-treinadores-e-os-trofeus-de-42-anos-de-pinto-da-costa-2024050721183860526',
  },
  {
    label: 'Pedroto, as passagens e o último jogo: Lusa',
    url: 'https://pt.soccerway.com/noticias/futebol-taca-de-portugal-sergio-conceicao-iguala-pedroto-como-treinador-com-mais-jogos-pelo-fc-porto/vRxzhGHs',
  },
  {
    label: 'Rui Vitória e Bruno Lage campeões pelo Benfica: Sábado, 19 de maio de 2019',
    url: 'https://www.sabado.pt/desporto/detalhe/sensacional-recuperacao-de-bruno-lage-sela-tri-de-rui-vitoria',
  },
  {
    label: 'Regressos de treinadores ao Benfica: A Bola, setembro de 2024',
    url: 'https://www.abola.pt/noticias/os-bons-e-os-maus-regressos-de-treinadores-do-benfica-2024091120091084103',
  },
  {
    label: 'Quique Flores: A Bola',
    url: 'https://www.abola.pt/noticias/neste-dia-em-2009-tribunal-da-luz-nao-poupa-quique-flores-2025031418180355389',
  },
  {
    label: 'Stessl: Observador, o verão de 1980 no FC Porto',
    url: 'https://observador.pt/2020/08/01/pinto-da-costa-de-saida-pedroto-a-chamar-traidor-ao-presidente-jogadores-em-greve-a-final-da-taca-que-mudou-a-historia-do-fc-porto/',
  },
  {
    label: 'Ruben Amorim, a chegada: DN, 5 de março de 2020',
    url: 'https://www.dn.pt/desportos/sporting-oficializa-ruben-amorim-e-confirma-que-pagou-10-milhoes-de-euros-11889479.html',
  },
  {
    label: 'Ruben Amorim, a saída: DN, 10 de novembro de 2024',
    url: 'https://www.dn.pt/6622265385/harder-trouxe-a-estrelinha-que-fez-amorim-sorrir-no-adeus-com-reviravolta-em-braga/',
  },
  {
    label: 'Ruben Amorim e os jovens da Academia: DN, 13 de maio de 2021',
    url: 'https://www.dn.pt/arquivo/diario-de-noticias/campeoes-da-formacao-e-dos-minutos-jogados-13714536.html',
  },
  {
    label: 'Ruben Amorim e os jovens que lançou: A Bola, 12 de novembro de 2024',
    url: 'https://www.abola.pt/noticias/os-11-leoes-que-ganharam-duas-ligas-com-amorim-2024111118321034363',
  },
  {
    label: 'Os três treinadores do Sporting em 2024/25: Lusa, maio de 2025',
    url: 'https://pt.soccerway.com/noticias/futebol-liga-portugal-betclic-sporting-campeao-leoes-vencem-com-tres-tecnicos-e-replicam-benfica-de-1967-68/x8phlhnQ',
  },
  {
    label: 'Frederico Varandas, a eleição: ECO, 9 de setembro de 2018',
    url: 'https://eco.sapo.pt/2018/09/09/varandas-toma-posse-e-promete-virar-a-pagina-e-unir-o-sporting/',
  },
  {
    label: 'Frederico Varandas e a Academia: Notícias ao Minuto, 21 de junho de 2022',
    url: 'https://www.noticiasaominuto.com/desporto/2019434/a-formacao-do-sporting-tem-uma-pagina-de-ouro-no-futebol-portugues',
  },
  {
    label: 'Frederico Varandas no Sporting: Observador, 13 de março de 2026',
    url: 'https://observador.pt/especiais/da-mudanca-de-paradigma-no-futebol-ao-investimento-nas-infraestruturas-os-oito-capitulos-da-melhor-era-do-sporting-desde-os-cinco-violinos/',
  },
  {
    label: 'Jorge Jesus no Benfica e no Sporting: Maisfutebol, 18 de julho de 2020',
    url: 'https://maisfutebol.iol.pt/analise/jorge-jesus/jesus-e-o-benfica-da-traicao-ao-abraco-cronologia-de-uma-relacao',
  },
] as const

const csv = (name: string) => `/data/campeonatos-nacionais/${name}`

export const championshipsDownloads = [
  {
    label: 'Campeões, segundos e avanço em pontos, época a época',
    href: csv('campeoes-por-epoca.csv'),
  },
  { label: 'Eras e períodos sem dono', href: csv('periodos.csv') },
  { label: 'Três ou mais títulos seguidos', href: csv('mini-ciclos.csv') },
  { label: 'As eras com outras regras', href: csv('robustez-das-eras.csv') },
  {
    label: 'Chegadas: campeonatos do clube, com que treinador e nas 10 épocas antes',
    href: csv('chegadas.csv'),
  },
  {
    label: 'Treinadores: a conta com 0, 1, 2 e 3 épocas depois da saída',
    href: csv('treinadores-mais-0-1-2-3-epocas.csv'),
  },
  {
    label: 'Jogos dos três grandes contra os outros clubes, por época',
    href: csv('tres-grandes-contra-os-outros.csv'),
  },
  {
    label: 'Jogos dos três grandes contra os outros clubes, por período',
    href: csv('tres-grandes-por-periodo.csv'),
  },
] as const
