import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import {
  championshipsDownloads,
  eraRules,
  extraTests,
  figures,
  snake,
} from '../../app/(public)/publicacoes/campeonatos-nacionais/article-data'
import {
  arrivals,
  bigThreeGap,
  bigThreeGapPeriods,
  championships,
  coachExtra,
  earlyBelenenses,
  periods,
  titleTotals,
} from '../../app/(public)/publicacoes/campeonatos-nacionais/championships-data'
import { formatDate, formatRate } from '../format'
import {
  arrivalDateText,
  arrivalPosition,
  arrivalTitles,
  highestWindow,
  longestRunOfChanges,
  lostShareOf,
  marginText,
  seasonPosition,
  titlesInSeasons,
  titlesUntil,
  wonShareOf,
  wonWithText,
  type Club,
} from './campeonatos'

const root = new URL('../../../public', import.meta.url)

/** CSV simples: só os campos entre aspas podem ter vírgulas. */
function csv(name: string) {
  const [head, ...lines] = readFileSync(
    new URL(`${root.href}/data/campeonatos-nacionais/${name}`),
    'utf8',
  )
    .trim()
    .split(/\r?\n/)
    .map((line) =>
      [...line.matchAll(/(?:^|,)(?:"([^"]*)"|([^,]*))/g)].map(
        (match) => match[1] ?? match[2] ?? '',
      ),
    )
  return lines.map((cells) => Object.fromEntries(head!.map((key, index) => [key, cells[index]!])))
}

test('the page data matches the published CSV', () => {
  assert.deepEqual(
    championships.map((row) => [row.season, row.champion, String(row.gap)]),
    csv('campeoes-por-epoca.csv').map((row) => [row.epoca, row.campeao, row.diferenca_pontos]),
  )
  assert.deepEqual(
    periods.map((row) => [row.owner ?? 'sem dono', row.from, row.to, String(row.seasons)]),
    csv('periodos.csv').map((row) => [row.dono, row.de, row.ate, row.epocas]),
  )
  assert.deepEqual(
    arrivals.map((row) => [
      row.person,
      row.firstSeason,
      row.until,
      String(row.titles),
      String(row.seasons),
      String(row.before),
    ]),
    csv('chegadas.csv').map((row) => [
      row.pessoa,
      row.primeira_epoca,
      row.ultima_epoca_contada,
      row.titulos_do_clube,
      row.epocas,
      row.titulos_10_epocas_antes,
    ]),
  )
  assert.equal(
    eraRules.reduce((sum, rule) => sum + rule.eras.length, 0),
    csv('robustez-das-eras.csv').length,
  )
})

test('every download exists', () => {
  for (const { href } of championshipsDownloads) {
    assert.ok(readFileSync(new URL(`${root.href}${href}`)).length > 0, href)
  }
})

test('the figures of the article are those of the dossier', () => {
  assert.equal(figures.seasons, 92)
  assert.equal(figures.bigThreeTitles, 90)
  assert.equal(figures.eraSeasons, 58)
  assert.equal(figures.eraTitles, 42)
  assert.equal(figures.streaks.count, 11)
  assert.deepEqual(
    [figures.eras.sporting, figures.eras.benfica, figures.eras.porto].map((era) => [
      era.from,
      era.to,
      era.ownTitles,
      era.seasons,
    ]),
    [
      ['1943/44', '1953/54', 8, 11],
      ['1959/60', '1976/77', 14, 18],
      ['1984/85', '2012/13', 20, 29],
    ],
  )
  assert.deepEqual(
    bigThreeGapPeriods.map((period) => formatRate(period.wonShare)),
    ['77,7%', '71,0%', '67,9%', '69,4%', '73,1%', '67,7%', '78,7%'],
  )
})

test('an era widens to neighbouring titles only while the rounded share does not fall', () => {
  const rounded = (titles: number, seasons: number) => Math.round((100 * titles) / seasons)
  const changed: string[] = []
  for (const { owner, from, to, core } of periods) {
    if (!owner || !core) {
      continue
    }
    const [start, end] = [core.from, core.to].map((season) => seasonPosition(championships, season))
    // Todas as extensões que começam e acabam num título do dono.
    const won = championships.flatMap((row, index) => (row.champion === owner ? [index] : []))
    const spans = won
      .filter((first) => first <= start!)
      .flatMap((first) =>
        won
          .filter((last) => last >= end!)
          .map((last) => ({ first, last, seasons: last - first + 1 })),
      )
      .filter(({ first, last, seasons }) => {
        const titles = won.filter((index) => index >= first && index <= last).length
        return rounded(titles, seasons) >= rounded(core.titles, core.seasons)
      })
      .sort((a, b) => b.seasons - a.seasons)
    assert.deepEqual(
      [championships[spans[0]!.first]!.season, championships[spans[0]!.last]!.season],
      [from, to],
      owner,
    )
    if (from !== core.from || to !== core.to) {
      changed.push(owner)
    }
  }
  assert.deepEqual(changed, ['FC Porto'])
  assert.deepEqual(figures.eras.porto.core, {
    from: '1987/88',
    to: '2012/13',
    seasons: 26,
    titles: 18,
  })
  assert.deepEqual(
    periods.filter((row) => row.owner === null).map((row) => row.seasons),
    [9, 5, 7, 13],
  )
})

test('counts the titles up to a season', () => {
  assert.equal(titlesUntil(championships, 1)['FC Porto'], 1)
  const all = titlesUntil(championships, championships.length)
  assert.deepEqual(
    titleTotals.map((row) => all[row.club]),
    titleTotals.map((row) => row.titles),
  )
})

test('the longest run of new champions starts after a repeat and ends where the champion wins again', () => {
  const run = longestRunOfChanges(championships)
  assert.equal(championships[run.from]!.season, '2017/18')
  assert.equal(championships[run.from - 1]!.champion, championships[run.from - 2]!.champion)
  assert.equal(run.to - run.from + 1, 7)
  assert.equal(championships[run.to]!.season, '2023/24')
  assert.equal(championships[run.to + 1]!.champion, championships[run.to]!.champion)

  const clubs = (letters: string) =>
    [...letters].map((letter) => ({
      champion: ({ B: 'Benfica', P: 'FC Porto' } as Record<string, Club>)[letter]!,
    }))
  assert.deepEqual(longestRunOfChanges(clubs('BBPBPPB')), { from: 2, to: 4 })
  assert.deepEqual(longestRunOfChanges(clubs('BPB')), { from: 1, to: 2 })
})

test('the periods of the gap chart are those of the snake and add up the published seasons', () => {
  const seasons = csv('tres-grandes-contra-os-outros.csv')
  assert.deepEqual(
    seasons.map((row) => row.epoca),
    championships.map((row) => row.season),
  )
  assert.deepEqual(
    bigThreeGapPeriods.map(({ period, owner, from, to }) => [period, owner, from, to]),
    periods.map(({ id, owner, from, to }) => [id, owner, from, to]),
  )
  for (const period of bigThreeGapPeriods) {
    const chosen = seasons.filter((row) => row.epoca! >= period.from && row.epoca! <= period.to)
    const sum = (key: string) => chosen.reduce((total, row) => total + Number(row[key]), 0)
    assert.equal(chosen.length, period.seasons)
    assert.equal(sum('vitorias'), period.won)
    assert.equal(sum('jogos'), period.games)
    assert.equal(Number((period.won / period.games).toFixed(4)), period.wonShare)
  }
  for (const row of bigThreeGap) {
    assert.equal(row.won + row.drawn + row.lost, row.games)
    assert.equal(row.games, 6 * (row.clubs - 3), row.season)
  }
})

test('the level of the last period stands out without our periods too', () => {
  const { middle, window, belenenses, clubs } = figures.gap
  assert.deepEqual([middle.from, middle.to, middle.seasons], ['1943/44', '2012/13', 70])
  assert.equal(formatRate(middle.wonShare), '69,1%')
  assert.deepEqual([formatRate(window.middle), formatRate(window.last)], ['72,9%', '78,8%'])
  assert.deepEqual(middle.above, ['1946/47', '1960/61', '1962/63', '1990/91'])
  assert.deepEqual([clubs.fewest, clubs.most], [8, 20])
  assert.deepEqual([earlyBelenenses.topThree, belenenses.seasons], [5, 9])
  assert.equal(formatRate(belenenses.wonShare), '83,3%')
})

test('shares add up wins and games, and the highest window slides one season at a time', () => {
  const rows = [
    { won: 1, games: 2 },
    { won: 9, games: 10 },
    { won: 5, games: 10 },
  ]
  assert.equal(wonShareOf(rows), 15 / 22)
  assert.equal(highestWindow(rows, 2), 10 / 12)
  assert.equal(highestWindow(rows, 3), 15 / 22)
})

/** A última época que alguém começou no cargo, pela data de saída: até julho, a que está a acabar. */
function lastStarted(exit: string) {
  const [year, month = 6] = exit.split('-').map(Number)
  return month >= 8 ? year! : year! - 1
}

test('presidents count the whole term, coaches their spell and two more seasons', () => {
  assert.equal(coachExtra, 2)
  const lastYear = championships.at(-1)!.year
  for (const row of arrivals) {
    const first = seasonPosition(championships, row.firstSeason)
    const end = row.exit && lastStarted(row.exit) + (row.role === 'treinador' ? coachExtra : 0)
    const until = Math.min(end || lastYear, lastYear)
    assert.equal(championships[first + row.seasons - 1]!.year, until, row.person)
    assert.equal(row.open, !end || end > lastYear, row.person)
    const won = (from: number, to: number) =>
      championships.slice(from, to).filter((season) => season.champion === row.club)
    assert.deepEqual(
      won(first, first + row.seasons).map((season) => season.season),
      row.titleSeasons,
      row.person,
    )
    assert.equal(won(first - 10, first).length, row.before, row.person)
  }
})

test('a return joins the spell only if it starts right after the two extra seasons', () => {
  const row = (id: string) => arrivals.find((item) => item.id === id)!
  // Pedroto voltou em 1982/83, logo a seguir a 1980/81 e 1981/82; Jesus só em 2020/21.
  assert.equal(row('pedroto').until, '1985/86')
  assert.equal(row('jesus').until, '2016/17')
  assert.equal(row('otto-gloria').until, '1960/61')
})

test('the titles of each coach add up to the titles counted', () => {
  for (const row of arrivals) {
    if (row.wonWith) {
      assert.deepEqual(
        row.wonWith.flatMap((group) => group.seasons),
        row.titleSeasons,
        row.person,
      )
    } else {
      assert.equal(row.id, 'pinto-da-costa')
    }
  }
  const jesus = arrivals.find((row) => row.id === 'jesus')!
  assert.equal(wonWithText(jesus.wonWith!), '3 com Jorge Jesus e 2 com Rui Vitória')
  const amorim = arrivals.find((row) => row.id === 'amorim')!
  assert.equal(
    wonWithText(amorim.wonWith!),
    '2 com Ruben Amorim e 1 repartido por Ruben Amorim, João Pereira e Rui Borges',
  )
})

test('the two extra seasons only change the direction of three comparisons', () => {
  assert.deepEqual(extraTests.sensitive, ['stessl', 'flores', 'jesus-sporting'])
  assert.deepEqual(
    [extraTests.jesus, extraTests.gloria].map(({ without }) => [without.titles, without.seasons]),
    [
      [3, 6],
      [2, 5],
    ],
  )
})

test('writes margins and counts', () => {
  const counts = { titles: 5, seasons: 8 }
  assert.equal(titlesInSeasons(counts), '5 títulos em 8 épocas')
  assert.equal(titlesInSeasons({ titles: 1, seasons: 3 }), '1 título em 3 épocas')
  assert.match(marginText({ gap: 0, runnerUp: 'Benfica' }), /mesmos pontos/)
  assert.match(marginText({ gap: 1, runnerUp: 'Benfica' }), /mais 1 ponto do/)
  assert.match(marginText({ gap: 3, runnerUp: 'Benfica' }), /mais 3 pontos do/)
  assert.throws(() => seasonPosition(championships, '1933/34'))
})

test('the arrivals point to the moment of the season they happened', () => {
  const at = (arrival: string, firstSeason: string) =>
    arrivalPosition({ arrival, firstSeason }, championships)
  // Janeiro: a meio da época de 1945/46 (a 12.ª). Junho ou só o ano: o início da primeira que conta.
  assert.ok(Math.abs(at('1946-01-19', '1946/47') - 11.56) < 0.01)
  assert.equal(at('1954-06-24', '1954/55'), 20)
  assert.equal(at('1959', '1959/60'), 25)
  // Agosto abre a época; abril já vai perto do fim.
  assert.equal(at('2007-08-01', '2007/08'), 73)
  assert.ok(Math.abs(at('1982-04-17', '1982/83') - 47.85) < 0.01)
  assert.equal(arrivalDateText('1946-01-19'), 'jan. 1946')
  assert.equal(arrivalDateText('1976'), '1976')
})

test('each arrival on the snake has its count, its seasons and its explanation', () => {
  for (const arrival of snake.arrivals) {
    const row = arrivals.find((item) => item.id === arrival.id)!
    assert.ok(arrival.detail.endsWith(arrivalTitles(row)), arrival.name)
    assert.equal(arrival.open, row.open)
    assert.equal(arrival.to - arrival.from + 1, row.seasons)
    // A pessoa chega na época anterior à primeira que conta ou logo no início desta.
    assert.ok(arrival.position > arrival.from - 1 && arrival.position <= arrival.from, arrival.name)

    const note = snake.notes.find((item) => item.id === arrival.id)!
    const text = note.facts.join(' ')
    assert.ok(text.includes(row.firstSeason) && text.includes(titlesInSeasons(row)), arrival.name)
    // As datas escritas por extenso são as dos dados.
    for (const date of [row.arrival, row.exit!]) {
      const [year, month] = date.split('-')
      assert.ok(note.facts[0]!.includes(year!), `${arrival.name}, ${year}`)
      if (month) {
        const name = formatDate(date.length === 7 ? `${date}-01` : date, { month: 'long' })
        assert.ok(note.facts[0]!.includes(name), `${arrival.name}, ${name}`)
      }
    }
  }
})

test('the width of the snake counts the top club in the ten seasons around', () => {
  const last = championships.length - 10
  championships.forEach((season, index) => {
    const from = Math.max(0, Math.min(last, index - 5))
    const titles = titlesUntil(championships.slice(from), 10)
    const most = Math.max(...Object.values(titles))
    assert.equal(season.around.titles, most, season.season)
    assert.deepEqual(
      [...season.around.clubs].sort(),
      (Object.keys(titles) as Club[]).filter((club) => titles[club] === most).sort(),
    )
    assert.equal(season.around.from, championships[from]!.season)
    assert.equal(season.around.to, championships[from + 9]!.season)
  })
})

test('a coach is not credited with titles the club won after he left', () => {
  const label = (id: string) => arrivalTitles(arrivals.find((row) => row.id === id)!)

  assert.equal(label('jesus'), '3 títulos + 2 após sair')
  assert.equal(label('otto-gloria'), '2 títulos + 2 após sair')
  assert.equal(label('guttmann'), '2 títulos + 2 após sair')
  assert.equal(label('pedroto'), '2 títulos + 2 após sair')
  assert.equal(label('amorim'), '2 títulos + 1 após sair')
  // Os presidentes estiveram no cargo em todas as épocas que contam.
  assert.equal(label('ribeiro-ferreira'), '6 títulos em 7 épocas')
  assert.equal(label('pinto-da-costa'), '23 títulos em 42 épocas')
  assert.equal(label('vieira'), '7 títulos em 17 épocas')
})

test('the big three lost a smaller share of games in the last period than in any other', () => {
  const shares = bigThreeGapPeriods.map((period) => {
    const seasons = bigThreeGap.filter(
      (row) => row.season >= period.from && row.season <= period.to,
    )
    assert.equal(period.won + period.drawn + period.lost, period.games)
    assert.equal(lostShareOf(seasons), period.lost / period.games)
    return lostShareOf(seasons)
  })
  assert.equal(Math.min(...shares), shares.at(-1))
  assert.equal(formatRate(figures.gap.lastLostShare), '7,9%')
  assert.equal(formatRate(figures.gap.firstOfLast.wonShare), '73,1%')
})
