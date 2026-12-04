import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import {
  figures,
  oldRentsDownloads,
  oldRentsPost,
  recomputed,
} from '../../app/(public)/publicacoes/lei-das-rendas-antigas/article-data'
import {
  cutoffYear,
  governmentEstimates,
  quizDistractors,
  rentGroupLimits,
  rentThresholds,
  rules,
} from '../../app/(public)/publicacoes/lei-das-rendas-antigas/context-data'
import {
  censuses,
  derived,
  planapp,
  planappAge,
  planappIncome,
} from '../../app/(public)/publicacoes/lei-das-rendas-antigas/old-rents-data'
import {
  bandLowerBound,
  bandRangeText,
  bandShares,
  cumulativeShares,
  groupBands,
  inThousands,
  medianBand,
  oneInEvery,
  percentChange,
  planappValue,
  rentBandRows,
  round,
  shareBelow,
  shareOf,
  shareOverAge,
  shareUpToIncome,
  shortBandLabel,
  sum,
} from './oldrents'

/** Lê um CSV publicado (com campos entre aspas) e devolve as linhas como objetos. */
function csv(name: string): Record<string, string>[] {
  const text = readFileSync(
    new URL(`../../../public/data/lei-das-rendas-antigas/${name}`, import.meta.url),
    'utf-8',
  ).trim()
  const rows: string[][] = []
  let field = ''
  let row: string[] = []
  let quoted = false
  for (let index = 0; index < text.length; index++) {
    const char = text[index]!
    if (quoted) {
      if (char === '"' && text[index + 1] === '"') {
        field += '"'
        index++
      } else if (char === '"') {
        quoted = false
      } else {
        field += char
      }
    } else if (char === '"') {
      quoted = true
    } else if (char === ',') {
      row.push(field)
      field = ''
    } else if (char === '\n') {
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else {
      field += char
    }
  }
  row.push(field)
  rows.push(row)
  const [head, ...body] = rows
  return body.map((cells) =>
    Object.fromEntries(head!.map((key, index) => [key, cells[index] ?? ''])),
  )
}

const [census2011, census2021] = censuses

test('round goes half up on the written number', () => {
  assert.equal(round(6.85), 6.9)
  assert.equal(round(34.53), 34.5)
  assert.equal(round(-43.62), -43.6)
})

test('contracts up to 1990 and rented dwellings match the published CSV', () => {
  const rows = csv('contratos-ate-1990-2011-2021.csv')
  assert.equal(rows.length, 2)
  for (const row of rows) {
    const census = censuses.find((item) => item.year === Number(row.ano_censos))!
    assert.equal(census.upTo1990, Number(row.contratos_ate_1990))
    assert.equal(census.rented, Number(row.casas_arrendadas))
    assert.equal(shareOf(census.upTo1990, census.rented), Number(row.peso_pct))
    assert.equal(census.periodsUpTo1990.join(' + '), row.epocas_somadas)
  }
  assert.equal(figures.count2021, 151_620)
  assert.equal(figures.share2021, 16.4)
  assert.equal(figures.share2011, 34.5)
})

test('the periods of each census add up to the totals and to the contracts up to 1990', () => {
  const rows = csv('rendas-por-epoca-do-contrato-2011-2021.csv')
  const count = (row: Record<string, string>) => Number(row.alojamentos)
  for (const census of censuses) {
    const ofYear = rows.filter((row) => Number(row.ano_censos) === census.year)
    // Cada época tem 12 escalões e uma linha «Total» que os soma.
    const periods = [...new Set(ofYear.map((row) => row.epoca_do_contrato))].filter(
      (period) => period !== 'Total',
    )
    assert.deepEqual(periods, census.periods)
    for (const period of [...periods, 'Total']) {
      const ofPeriod = ofYear.filter((row) => row.epoca_do_contrato === period)
      const bandRows = ofPeriod.filter((row) => row.escalao_renda_mensal !== 'Total')
      const totalRow = ofPeriod.find((row) => row.escalao_renda_mensal === 'Total')!
      assert.equal(bandRows.length, census.bands.length)
      assert.equal(sum(bandRows.map(count)), count(totalRow))
    }
    const totalOf = (period: string) =>
      count(
        ofYear.find(
          (row) => row.epoca_do_contrato === period && row.escalao_renda_mensal === 'Total',
        )!,
      )
    assert.equal(totalOf('Total'), census.rented)
    assert.equal(sum(periods.map(totalOf)), census.rented)
    assert.equal(sum(census.periodsUpTo1990.map(totalOf)), census.upTo1990)
    assert.equal(sum(census.upTo1990ByBand), census.upTo1990)
    assert.equal(sum(census.latestByBand), totalOf(census.latestPeriod))
  }
})

test('the changes between the censuses match the derived figures', () => {
  assert.equal(figures.lost, 117_292)
  assert.equal(census2011!.upTo1990 - census2021!.upTo1990, figures.lost)
  assert.equal(
    percentChange(census2011!.upTo1990, census2021!.upTo1990),
    derived.upTo1990Change2011to2021Pct,
  )
  assert.equal(
    percentChange(census2011!.rented, census2021!.rented),
    derived.rentedChange2011to2021Pct,
  )
  assert.equal(figures.lostPct, 43.6)
  assert.equal(figures.rentedGrowthPct, 18.5)
})

test('the rent bands match the published CSV, share by share', () => {
  const rows = csv('renda-contratos-ate-1990-vs-recentes-2021.csv')
  const groups = [
    ['ate_1990', rentBandRows(census2021!.bands, census2021!.upTo1990ByBand)],
    ['Entre 2017 e 2021', rentBandRows(census2021!.bands, census2021!.latestByBand)],
  ] as const
  for (const [group, bandRows] of groups) {
    const ofGroup = rows.filter((row) => row.grupo === group)
    assert.equal(ofGroup.length, bandRows.length)
    bandRows.forEach((row, index) => {
      const published = ofGroup[index]!
      assert.equal(published.escalao_renda_mensal, row.label)
      assert.equal(Number(published.alojamentos), row.count)
      assert.equal(Number(published.peso_pct), row.share)
      assert.equal(Number(published.peso_acumulado_pct), row.cumulative)
    })
  }
})

test('rent figures computed from the bands equal the derived ones', () => {
  assert.equal(recomputed.below200Old, derived.upTo1990ShareBelow200_2021)
  assert.equal(recomputed.below200Recent, derived.latestShareBelow200_2021)
  assert.equal(recomputed.medianOld, derived.upTo1990MedianBand2021)
  assert.equal(recomputed.medianRecent, derived.latestMedianBand2021)
  // N22: abaixo de 100 euros, lido do CSV (acumulado até «De 75 a 99,99 euros»).
  const rows = csv('renda-contratos-ate-1990-vs-recentes-2021.csv')
  const cumulativeAt = (group: string) =>
    Number(
      rows.find((row) => row.grupo === group && row.escalao_renda_mensal === 'De 75 a 99,99 euros')!
        .peso_acumulado_pct,
    )
  assert.equal(figures.below100.old, cumulativeAt('ate_1990'))
  assert.equal(figures.below100.recent, cumulativeAt('Entre 2017 e 2021'))
  assert.equal(figures.below100.old, 47.9)
  assert.equal(figures.below100.recent, 3.8)
})

test('the four rent groups of V3 add up the published bands and agree with N16 and N22', () => {
  const rows = csv('renda-contratos-ate-1990-vs-recentes-2021.csv')
  const groups = [
    ['ate_1990', figures.oldGroups],
    ['Entre 2017 e 2021', figures.recentGroups],
  ] as const
  assert.deepEqual(rentGroupLimits, [100, 200, 400])
  for (const [group, grouped] of groups) {
    const ofGroup = rows.filter((row) => row.grupo === group)
    const total = sum(ofGroup.map((row) => Number(row.alojamentos)))
    assert.deepEqual(
      grouped.map((item) => item.label),
      ['Menos de 100 €', '100 a 199,99 €', '200 a 399,99 €', '400 € ou mais'],
    )
    grouped.forEach((item, index) => {
      // Soma, a partir do CSV, os escalões que começam entre este limite e o seguinte.
      const to = rentGroupLimits[index] ?? Infinity
      const count = sum(
        ofGroup
          .filter((row) => {
            const lower = bandLowerBound(row.escalao_renda_mensal!)
            return lower >= item.from && lower < to
          })
          .map((row) => Number(row.alojamentos)),
      )
      assert.equal(item.count, count)
      assert.equal(item.share, shareOf(count, total))
    })
    assert.equal(sum(grouped.map((item) => item.count)), total)
    assert.equal(round(sum(grouped.map((item) => item.share)), 1), 100)
  }
  // Menos de 100 euros é o N22; os dois primeiros grupos somam o N16 (abaixo de 200 euros).
  assert.equal(figures.oldGroups[0]!.share, figures.below100.old)
  assert.equal(figures.recentGroups[0]!.share, figures.below100.recent)
  assert.equal(
    round(figures.oldGroups[0]!.share + figures.oldGroups[1]!.share, 1),
    figures.below200.old,
  )
  assert.equal(
    round(figures.recentGroups[0]!.share + figures.recentGroups[1]!.share, 1),
    figures.below200.recent,
  )
  assert.deepEqual(
    figures.oldGroups.map((item) => item.share),
    [47.9, 31.0, 17.6, 3.5],
  )
  assert.deepEqual(
    figures.recentGroups.map((item) => item.share),
    [3.8, 7.2, 42.7, 46.3],
  )
  // A mediana de cada grupo cai no grupo de renda que o gráfico marca a meio da barra.
  assert.equal(bandLowerBound(figures.medianOld), 100)
  assert.equal(bandLowerBound(figures.medianRecent), 300)
  assert.equal(figures.privateShare, 81.8)
})

test('the page never reads the excluded 2011 rent share', () => {
  assert.ok('upTo1990ShareBelow200_2011' in derived)
  assert.equal(
    Object.values(figures).some((value) => value === derived.upTo1990ShareBelow200_2011),
    false,
  )
})

test('the PlanAPP figures match the published CSV and add up', () => {
  const rows = csv('planapp-contratos-anteriores-1990.csv')
  assert.equal(rows.length, planapp.length)
  for (const row of planapp) {
    const published = rows.find((item) => item.indicador === row.key)!
    assert.equal(Number(published.valor), row.value)
    assert.equal(published.unidade, row.unit)
  }
  const plan = (key: string) => planappValue(planapp, key)
  assert.equal(plan('alojamentos_ate_1990'), census2021!.upTo1990)
  assert.equal(
    plan('alojamentos_ate_1990') -
      plan('alojamentos_ate_1990_senhorio_publico_ou_sem_fins_lucrativos'),
    plan('alojamentos_ate_1990_restantes'),
  )
  assert.equal(
    plan('arrendatarios_rabc_senhorio_privado') + plan('arrendatarios_rabc_senhorio_publico'),
    plan('arrendatarios_rabc_nos_censos'),
  )
  assert.equal(
    plan('arrendatarios_rabc_distintos') - plan('arrendatarios_rabc_fora_dos_censos'),
    plan('arrendatarios_rabc_nos_censos'),
  )
  assert.throws(() => planappValue(planapp, 'nao-existe'), /em falta/)
})

test('the shares taken from the PlanAPP study match the derived figures', () => {
  assert.equal(figures.publicShare, 18.2)
  assert.equal(round(100 - derived.privateLandlordUpTo1990Share2021, 1), figures.publicShare)
  assert.equal(recomputed.rabcShareOfPrivate, derived.rabcPrivateShareOfPrivateUpTo1990)
  assert.equal(recomputed.over70, derived.rabcOver70Pct)
  assert.equal(recomputed.incomeUpTo, derived.rabcIncomeUpTo15992Pct)
  assert.equal(sum(planappIncome.map((row) => row.n)), derived.rabcIncomeKnown)
  assert.equal(
    sum(planappAge.map((row) => row.n)),
    planappValue(planapp, 'arrendatarios_rabc_nos_censos'),
  )
  // «No máximo»: as casas com pedido não passam de 21 084, logo no máximo 17,0% das 124 083.
  assert.ok(figures.rabcPrivate / figures.privateLandlord < 0.1705)
})

test('the words used in the text agree with the numbers', () => {
  // «Cerca de uma em cada seis» (16,4%) e «mais de uma em cada três» (34,5%).
  assert.equal(figures.oneInN2021, 6)
  assert.equal(figures.oneInN2011, 3)
  assert.ok(figures.share2011 > 100 / 3)
  // «Menos de metade do peso».
  assert.ok(figures.share2021 / figures.share2011 < 0.5)
  // Títulos: «35 em cada 100» e «16 em cada 100», «1 em cada 9».
  assert.deepEqual(figures.per100, { y2011: 35, y2021: 16 })
  assert.equal(figures.recentOneInN, 9)
  // «Quase quatro em cada cinco» (78,9%) e «quase metade» (47,9%), «menos de 4 em cada 100» (3,8%).
  assert.ok(figures.below200.old < 80 && figures.below200.old > 75)
  assert.ok(figures.below100.old < 50 && figures.below100.old > 45)
  assert.ok(figures.below100.recent < 4)
  // Palpites: a opção certa é a mais próxima do valor real e os distratores ficam longe.
  assert.ok(Math.abs(Math.round(figures.rabcShareOfPrivate) - figures.rabcShareOfPrivate) < 1)
  assert.ok(quizDistractors.proof.half > 2 * figures.rabcShareOfPrivate)
  assert.ok(quizDistractors.rent.half < figures.below200.old - 20)
  // «Menos de um em cada cinco» (17,0%).
  assert.ok(figures.rabcShareOfPrivate < 20)
})

test('the article constants are consistent with the data', () => {
  // A D. Amélia (contrato de 1978) cai na primeira época dos Censos 2021.
  assert.equal(figures.ameliaPeriod, 'Antes de 1987')
  assert.ok(1978 < 1987 && cutoffYear === 1990)
  assert.equal(rules.transition.map((item) => item.years).join(), '5,8,10')
  // As duas estimativas do Governo não batem uma com a outra.
  assert.ok(governmentEstimates.minister.value > governmentEstimates.lusa.to)
  assert.deepEqual(rentThresholds, { low: 100, high: 200 })
  assert.equal(figures.recentSpan, '2017–2021')
  assert.equal(oldRentsPost.dataPeriod, '2011–2022')
  assert.equal(figures.privateThousands, 124)
})

test('the post lists the published downloads', () => {
  for (const download of oldRentsDownloads) {
    const name = download.href.split('/').at(-1)!
    assert.doesNotThrow(() => csv(name))
  }
  assert.equal(oldRentsPost.tabs.join(), 'dados,metodo')
})

test('band helpers', () => {
  assert.equal(bandLowerBound('Menos de 20 euros'), 0)
  assert.equal(bandLowerBound('De 20 a 49,99 euros'), 20)
  assert.equal(bandLowerBound('1000 euros ou mais'), 1000)
  assert.equal(shortBandLabel('De 20 a 49,99 euros'), '20 a 49,99 €')
  assert.equal(shortBandLabel('Menos de 20 euros'), 'Menos de 20 €')
  assert.equal(shortBandLabel('1000 euros ou mais'), '1000 € ou mais')
  assert.equal(bandRangeText('De 100 a 149,99 euros'), '100 e 149,99 euros')
  assert.equal(bandRangeText('De 300 a 399,99 euros', 'a'), '300 a 399,99 euros')
  assert.deepEqual(bandShares([1, 1, 2]), [25, 25, 50])
  assert.deepEqual(cumulativeShares([1, 1, 2]), [25, 50, 100])
  assert.equal(medianBand(['a', 'b', 'c'], [1, 1, 2]), 'b')
  assert.equal(
    shareBelow(['Menos de 20 euros', 'De 20 a 49,99 euros', 'De 50 a 74,99 euros'], [1, 1, 2], 50),
    50,
  )
  assert.throws(
    () => shareBelow(['Menos de 20 euros', 'De 20 a 49,99 euros'], [1, 1], 30),
    /Nenhum escalão/,
  )
  assert.equal(
    shareOverAge(
      [
        { age: 'até 40', n: 1 },
        { age: '71 a 80', n: 1 },
        { age: 'mais de 90', n: 2 },
      ],
      70,
    ),
    75,
  )
  assert.equal(
    shareUpToIncome(
      [
        { band: 'até 7 479 €', n: 1 },
        { band: '7 480 a 11 284 €', n: 1 },
        { band: 'mais de 78 835 €', n: 2 },
      ],
      11_284,
    ),
    50,
  )
  assert.deepEqual(
    groupBands(
      ['Menos de 20 euros', 'De 20 a 49,99 euros', 'De 50 a 74,99 euros', '75 euros ou mais'],
      [1, 1, 1, 1],
      [50],
    ),
    [
      { label: 'Menos de 50 €', from: 0, count: 2, share: 50 },
      { label: '50 € ou mais', from: 50, count: 2, share: 50 },
    ],
  )
  assert.equal(
    groupBands(
      ['Menos de 20 euros', 'De 20 a 49,99 euros', 'De 50 a 74,99 euros'],
      [1, 1, 1],
      [20, 50],
    )[1]!.label,
    '20 a 49,99 €',
  )
  assert.throws(
    () => groupBands(['Menos de 20 euros', 'De 20 a 49,99 euros'], [1, 1], [30]),
    /Nenhum/,
  )
  assert.throws(
    () =>
      groupBands(
        ['Menos de 20 euros', 'De 20 a 49,99 euros', 'De 50 a 74,99 euros'],
        [1, 1, 1],
        [50, 20],
      ),
    /crescer/,
  )
  assert.equal(oneInEvery(16.4), 6)
  assert.equal(inThousands(124_083), 124)
})
