import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import {
  countryCards,
  countryGroups,
  figures,
  formats,
} from '../../app/(public)/publicacoes/ligas-europeias/article-data'
import {
  changeCounts,
  formatCounts,
  formatLabels,
  groupNames,
  leagues,
} from '../../app/(public)/publicacoes/ligas-europeias/leagues-data'
import {
  changeMark,
  championGames,
  changeText,
  countFormats,
  finalPhaseMoves,
  formatByYear,
  formatSpans,
  inCountry,
  isEstimate,
  isInPopulationRange,
  leagueFormats,
  middleTexts,
  ofCountry,
  perClubText,
  playText,
  populationStops,
  populationText,
  seasonLabel,
  sizeClasses,
  theCountry,
} from './ligas'

const root = new URL('../../../public', import.meta.url)

/** CSV simples: só os campos entre aspas podem ter vírgulas ou aspas. */
function csv(name: string) {
  const [head, ...lines] = readFileSync(
    new URL(`${root.href}/data/ligas-europeias/${name}`),
    'utf8',
  )
    .trim()
    .split(/\r?\n/)
    .map((line) =>
      [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map(
        (match) => match[1]?.replaceAll('""', '"') ?? match[2] ?? '',
      ),
    )
  return lines.map((cells) => Object.fromEntries(head!.map((key, index) => [key, cells[index]!])))
}

const leagueOf = (code: string) => leagues.find((league) => league.code === code)!
const names = (rows: ReadonlyArray<{ country: string }>) => rows.map((row) => row.country)

test('the page data matches the published CSV', () => {
  assert.deepEqual(
    leagues.flatMap((league) =>
      [league.before, league.now].map((season) =>
        [
          league.code,
          season.season,
          season.clubs,
          formatLabels[season.format],
          season.minGames,
          season.maxGames,
        ].map(String),
      ),
    ),
    csv('ligas-por-epoca.csv').map((row) => [
      row.codigo,
      row.epoca,
      row.clubes,
      row.formato,
      row.jogos_por_clube_min,
      row.jogos_por_clube_max,
    ]),
  )
  assert.deepEqual(
    leagues.flatMap((league) =>
      league.history.map((row) => [
        league.code,
        row.from,
        String(row.clubs),
        formatLabels[row.format],
        row.description,
      ]),
    ),
    csv('historico.csv').map((row) => [
      row.codigo,
      row.desde,
      row.clubes,
      row.formato,
      row.descricao,
    ]),
  )
  const population = new Map(csv('populacao.csv').map((row) => [row.codigo, row]))
  for (const league of leagues) {
    const row = population.get(league.code)!
    assert.deepEqual(
      [
        league.population,
        league.populationStatus,
        league.peoplePerClub,
        league.peoplePerClubRank,
      ].map(String),
      [row.populacao, row.estado, row.habitantes_por_clube, row.posicao_do_menor_para_o_maior],
      league.country,
    )
  }
  assert.deepEqual(
    leagues.map((league) => [league.code, league.change]),
    csv('mudancas.csv').map((row) => [row.codigo, row.o_que_mudou]),
  )
})

test('the counts match the published CSV and the generated ones', () => {
  assert.deepEqual(countFormats(leagues, 'before'), formatCounts.before)
  assert.deepEqual(countFormats(leagues, 'now'), formatCounts.now)
  assert.deepEqual(
    leagueFormats.map((format) =>
      [formatLabels[format], figures.before[format], figures.now[format]].map(String),
    ),
    csv('contagens.csv').map((row) => [row.formato, row.ligas_2016_17, row.ligas_2026_27]),
  )
  assert.equal(figures.changed, leagues.length - changeCounts.nada)
})

test('the numbers quoted in the article', () => {
  assert.equal(figures.leagues, 38)
  assert.deepEqual(figures.now, { 'duas-voltas': 13, 'mais-voltas': 10, 'fase-final': 15 })
  assert.deepEqual(figures.before, { 'duas-voltas': 12, 'mais-voltas': 14, 'fase-final': 12 })
  assert.deepEqual([figures.changed, figures.moreClubs, figures.fewerClubs], [21, 9, 8])
  assert.deepEqual(figures.returned, ['Bulgária', 'Estónia', 'Macedónia do Norte', 'Turquia'])
  assert.deepEqual([figures.turkey.most.clubs, figures.turkey.most.from], [21, '2020/21'])
  assert.deepEqual(figures.likePortugal, {
    before: 4,
    now: 7,
    others: ['Alemanha', 'Países Baixos', 'Turquia'],
    joined: ['Bélgica', 'França', 'Polónia'],
  })
  assert.deepEqual([figures.large, figures.longerThanPortugal, figures.games], [10, 19, 34])
  assert.deepEqual([figures.mostFinals, figures.seasons], [16, 11])
  assert.deepEqual(figures.examples.small, { clubs: 12, games: 22 })
  assert.equal(figures.similar.length, 8)
  assert.equal(figures.calendarYear.length, 7)
})

test('who took up the final phase, who dropped it and who went back', () => {
  const moves = finalPhaseMoves(leagues)
  assert.deepEqual(names(moves.entered), [
    'Eslováquia',
    'Áustria',
    'Finlândia',
    'Grécia',
    'Chéquia',
    'Moldávia',
    'Albânia',
    'Suíça',
  ])
  assert.deepEqual(names(moves.left), [
    'Bósnia e Herzegovina',
    'Lituânia',
    'Polónia',
    'Ucrânia',
    'Bélgica',
  ])
  assert.deepEqual(names(moves.returned), ['Sérvia', 'Estónia'])
  assert.equal(moves.unchanged.length, 23)
  assert.equal(Object.values(moves).flat().length, leagues.length)
  assert.equal(figures.resized, 10)
  const switched = leagues.filter((league) => league.before.format !== league.now.format)
  assert.equal(moves.entered.length + moves.left.length, switched.length)
})

test('the size classes cover every league, in both seasons', () => {
  assert.deepEqual(sizeClasses(leagues), [
    { label: '8 a 11 clubes', before: 10, now: 11 },
    { label: '12 a 14 clubes', before: 13, now: 11 },
    { label: '16 clubes', before: 7, now: 6 },
    { label: '18 a 20 clubes', before: 8, now: 10 },
  ])
  assert.deepEqual([figures.smallest, figures.largest], [8, 20])
})

test('the population filter opens with every league and finds the ones the article names', () => {
  const inRange = (from: number, to: number) =>
    countryCards.filter((card) => isInPopulationRange(card.people, from, to))
  assert.equal(inRange(populationStops[0], populationStops.at(-1)!).length, leagues.length)
  assert.deepEqual(names(inRange(9, 12)), figures.similar)
  assert.ok([9, 12].every((stop) => (populationStops as readonly number[]).includes(stop)))
})

test('the groups match the published CSV and cover every country', () => {
  const rows = csv('grupos.csv')
  assert.equal(rows.length, leagues.length)
  for (const row of rows) {
    const league = leagueOf(row.codigo!)
    assert.deepEqual(
      [groupNames[league.group], league.groupEdge ? 'sim' : 'não'],
      [row.grupo, row.de_fronteira],
    )
  }
  assert.deepEqual(
    countryGroups.map((group) => group.codes.length),
    [12, 11, 8, 7],
  )
  assert.ok(countryGroups[2]!.codes.includes('PRT'))
  assert.equal(figures.groups.edge, 6)
})

test('the champion plays the title group, not the longest one', () => {
  assert.equal(championGames(leagueOf('GRC').now), 32)
  assert.equal(leagueOf('GRC').now.maxGames, 36)
  assert.equal(championGames(leagueOf('ROU').now), 40)
  assert.equal(championGames(leagueOf('PRT').now), 34)
})

test('a new split inside the same format does not restart «desde»', () => {
  const albania = leagueOf('ALB')
  assert.equal(albania.since, '2023/24')
  assert.deepEqual(middleTexts(albania), [])
})

test('calendar-year leagues keep their own season labels', () => {
  const labels = (code: string) =>
    formatSpans(leagueOf(code).history, 2026).map((span) => [span.fromLabel, span.toLabel])
  assert.deepEqual(labels('FIN'), [
    ['2016', '2018'],
    ['2019', '2026'],
  ])
  assert.deepEqual(labels('EST')[1], ['2020', '2021'])
  assert.deepEqual(labels('MDA')[1], ['2017', '2017'])
  assert.deepEqual(labels('CHE').at(-1), ['2023/24', '2026/27'])
})

test('countries take the right article', () => {
  assert.deepEqual(['Portugal', 'Áustria'].map(theCountry), ['Portugal', 'a Áustria'])
  assert.deepEqual(['Portugal', 'Países Baixos'].map(ofCountry), [
    'de Portugal',
    'dos Países Baixos',
  ])
  assert.deepEqual(['Portugal', 'Kosovo', 'Croácia'].map(inCountry), [
    'em Portugal',
    'no Kosovo',
    'na Croácia',
  ])
})

test('every league has a format in every season, without gaps', () => {
  for (const league of leagues) {
    const spans = formatSpans(league.history, 2026)
    assert.equal(spans[0]!.from, 2016, league.country)
    assert.equal(spans.at(-1)!.to, 2026, league.country)
    assert.equal(spans.at(-1)!.format, league.now.format, league.country)
    spans.slice(1).forEach((span, index) => {
      assert.equal(span.from, spans[index]!.to + 1, league.country)
      assert.notEqual(span.format, spans[index]!.format, league.country)
    })
  }
  const byFormat = leagueFormats.map((format) => formatByYear(leagues, format))
  byFormat[0]!.forEach((_, index) => {
    assert.equal(
      byFormat.reduce((sum, rows) => sum + rows[index]!.leagues, 0),
      leagues.length,
    )
  })
})

test('a league that is the same at both ends but changed in between is not called unchanged', () => {
  for (const league of leagues) {
    const text = changeText(league, formatLabels)
    if (league.sameEndsButChanged) {
      assert.match(text, /mudou pelo meio/)
      assert.equal(changeMark(league), 'returned')
      assert.ok(middleTexts(league).length > 0, league.country)
    } else if (league.change === 'nada') {
      assert.match(text, /^Nada/)
      assert.equal(league.history.length, 1, league.country)
    } else {
      assert.match(text, new RegExp(`desde ${league.since}`))
      assert.equal(changeMark(league), 'changed')
    }
  }
})

test('how each league is played, in words', () => {
  assert.equal(playText(leagueOf('PRT').now), 'Duas voltas')
  assert.equal(playText(leagueOf('SCT').now), 'Três voltas; depois, dois grupos de 6, a uma volta')
  assert.equal(
    playText(leagueOf('WLS').now),
    'Duas voltas; depois, grupos de 6, 4 e 6, a uma volta',
  )
  assert.equal(
    playText(leagueOf('ALB').now),
    'Três voltas; depois, grupos de 6 (duas voltas) e 4 (três voltas). Os pontos da fase regular são cortados a metade',
  )
  assert.equal(
    playText(leagueOf('LTU').before),
    'Quatro voltas; depois, só os 6 primeiros, a uma volta',
  )
})

test('an estimated population is always said to be one', () => {
  assert.equal(populationText(leagueOf('UKR')), '28,5 milhões de habitantes (estimativa)')
  assert.equal(perClubText(leagueOf('UKR')), 'cerca de 1,8 milhões por clube')
  assert.equal(perClubText(leagueOf('KOS')), 'cerca de 158 mil por clube')
  for (const card of countryCards) {
    assert.equal(card.population.includes('estimativa'), isEstimate(leagueOf(card.code)))
  }
  assert.deepEqual(
    countryCards.filter((card) => card.unconfirmed).map((card) => card.country),
    ['Kosovo'],
  )
  assert.equal(formats.length, leagueFormats.length)
})

test('writes a season from the year it starts', () => {
  assert.equal(seasonLabel(2016), '2016/17')
  assert.equal(seasonLabel(2099), '2099/00')
})
