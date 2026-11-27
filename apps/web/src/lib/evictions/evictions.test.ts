import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import { figures } from '../../app/(public)/publicacoes/lei-das-rendas-despejos/article-data'
import {
  counterIndicators,
  courtEvictionDuration,
  courtEvictions,
  derived,
  durationPercentiles,
  pedCourt,
  scale,
} from '../../app/(public)/publicacoes/lei-das-rendas-despejos/evictions-data'
import {
  bandLabel,
  counterRequestSeries,
  courtMeasureChange,
  courtMeasurePairs,
  describeBands,
  fiveBandShares,
  pctChange,
  per1000,
  range,
  reasonSplit,
  round,
  roundTo,
  shareInWords,
  shareOf,
} from './evictions'

/** Lê um CSV publicado (com campos entre aspas) e devolve as linhas como objetos. */
function csv(name: string): Record<string, string>[] {
  const text = readFileSync(
    new URL(`../../../public/data/lei-das-rendas-despejos/${name}`, import.meta.url),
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

const num = (value: string | undefined) => Number(value)

test('rounds half up on the written decimal, not on the binary value', () => {
  assert.equal(round(6.85, 1), 6.9)
  assert.equal(round(3.95, 1), 4)
  assert.equal(round(6.25, 1), 6.3)
  assert.equal(round(-44.85, 1), -44.9)
  assert.equal(round(11.5, 0), 12)
  assert.equal(roundTo(2530, 100), 2500)
  assert.equal(roundTo(2187, 50), 2200)
})

test('computes changes, shares and ratios', () => {
  assert.equal(pctChange(2530, 4589), -44.9)
  assert.equal(shareOf(601, 4166), 14.4)
  assert.equal(per1000(2530, 922810), 2.7)
  assert.deepEqual(range([3, 1, 2]), [1, 3])
  assert.throws(() => range([]))
})

test('names the band where the median falls', () => {
  assert.equal(bandLabel([0, 3]), 'até 3 meses')
  assert.equal(bandLabel([3, 6]), 'entre 3 e 6 meses')
  assert.equal(bandLabel([6, 12]), 'entre 6 e 12 meses')
  assert.equal(bandLabel([12, 24]), 'entre 1 e 2 anos')
  assert.equal(bandLabel([96, null]), 'mais de 8 anos')
})

test('puts shares into words for titles', () => {
  assert.equal(shareInWords(20.6), 'um em cada cinco')
  assert.equal(shareInWords(26.3), 'um em cada quatro')
  assert.equal(shareInWords(68.4), 'dois em cada três')
})

test('the counter series keeps missing years as gaps, never interpolated', () => {
  const series = counterRequestSeries(counterIndicators, 2013, 2025, 2017)
  assert.deepEqual(
    series.filter((row) => row.value === null).map((row) => row.year),
    [2013, 2018, 2020, 2021],
  )
  assert.equal(series.find((row) => row.year === 2015)?.source, 'relatorio')
  assert.equal(series.find((row) => row.year === 2025)?.source, 'imprensa')
  assert.equal(series.find((row) => row.year === 2025)?.alternative, 2562)
  assert.equal(series.find((row) => row.year === 2019)?.alternative, 3090)
})

test('band shares match the published CSV for every species and year', () => {
  const rows = csv('duracao-percentis-escaloes-2007-2025.csv')
  assert.equal(rows.length, durationPercentiles.length)
  for (const row of durationPercentiles) {
    const published = rows.find(
      (item) => item.especie === row.species && num(item.ano) === row.year,
    )
    assert.ok(published, `${row.species} ${row.year}`)
    assert.equal(row.shareUpTo3Months, num(published.pct_ate_3_meses))
    assert.equal(row.shareOver1Year, num(published.pct_mais_de_1_ano))
    const five = fiveBandShares(row.bands)
    // As cinco colunas do gráfico batem com as percentagens publicadas (a menos de arredondamentos).
    assert.ok(Math.abs(five[0]! - num(published.pct_ate_3_meses)) <= 0.1)
    assert.ok(Math.abs(five[0]! + five[1]! - num(published.pct_ate_6_meses)) <= 0.15)
    assert.ok(Math.abs(five[3]! + five[4]! - num(published.pct_mais_de_1_ano)) <= 0.15)
    assert.ok(Math.abs(five[4]! - num(published.pct_mais_de_2_anos)) <= 0.1)
    assert.ok(Math.abs(five.reduce((sum, value) => sum + value, 0) - 100) <= 0.3)
  }
})

test('the band figures quoted in the article', () => {
  const y2019 = figures.bna(2019)
  const y2021 = figures.bna(2021)
  const y2024 = figures.bna(2024)
  assert.deepEqual(
    [y2019.shareUpTo3Months, y2019.shareOver1Year, y2019.meanOfficial],
    [71.7, 3.8, 3.2],
  )
  assert.deepEqual(
    [y2021.shareUpTo3Months, y2021.shareOver1Year, y2021.meanOfficial],
    [49.5, 20.6, 7.1],
  )
  assert.deepEqual(
    [y2024.shareUpTo3Months, y2024.shareOver1Year, y2024.meanOfficial],
    [55.2, 4, 3.9],
  )
  assert.deepEqual(y2019.p50Band, [0, 3])
  assert.deepEqual(y2021.p50Band, [3, 6])
  const common = figures.commonActions
  assert.deepEqual(
    [common.shareUpTo3Months, common.shareOver1Year, common.shareOver2Years, common.meanOfficial],
    [24.6, 37, 15.6, 13.1],
  )
  assert.deepEqual(common.p50Band, [6, 12])
  assert.deepEqual(
    [figures.basAction.shareUpTo3Months, figures.basAction.shareUpTo6Months],
    [76.6, 96.8],
  )
  assert.equal(figures.basAuthorization.shareUpTo3Months, 95.7)
  assert.equal(figures.basAuthorization.p50, 1.6)
  assert.equal(figures.basAuthorization.meanOfficial, 0.9)
  // «Em todos os anos de 2014 a 2019 e de 2022 a 2024, mais de metade… e nunca mais de 7% passou de um ano.»
  assert.deepEqual(figures.typicalBnaYears, [2014, 2015, 2016, 2017, 2018, 2019, 2022, 2023, 2024])
  assert.equal(figures.typicalMinUpTo3, 52.6)
  assert.equal(figures.typicalMaxOver1Year, 6.5)
  assert.deepEqual(figures.beforePandemicUpTo3, [65, 71.7])
  assert.equal(figures.bna(2025).shareOver1Year, 11.5)
  assert.equal(
    describeBands(y2021, '2021'),
    '2021: menos de metade (49,5%) acabou em 3 meses ou menos e 21% passaram de um ano. A média oficial foi de 7,1 meses.',
  )
  assert.equal(
    describeBands(common, 'Comuns'),
    'Comuns: 25% acabaram em 3 meses ou menos e 37% passaram de um ano. A média oficial foi de 13,1 meses.',
  )
  assert.equal(
    describeBands(y2019, '2019'),
    '2019: 72% acabaram em 3 meses ou menos e 4% passaram de um ano. A média oficial foi de 3,2 meses.',
  )
})

test('the judicial phase: entries, means and the scale against requests', () => {
  const rows = csv('procedimento-despejo-fase-judicial-2013-2025.csv')
  const bna = (year: number) =>
    rows.find((row) => row.especie.startsWith('BNA: ação especial') && num(row.ano) === year)!
  assert.deepEqual(
    [2019, 2020, 2021].map((year) => num(bna(year).entrados)),
    [289, 130, 178],
  )
  assert.deepEqual(
    [2020, 2021].map((year) => num(bna(year).duracao_media_meses)),
    [6.6, 7.1],
  )
  assert.deepEqual([2020, 2021].map(figures.bnaMean), [6.6, 7.1])
  assert.equal(figures.bnaEntered(2021), 178)
  // R1 da revisão 2: entradas da ação especial sobre os pedidos do mesmo ano, 2014–2017.
  for (const year of [2014, 2015, 2016, 2017] as const) {
    const requests = counterIndicators.find(
      (row) => row.year === year && row.indicator === 'pedidos',
    )!.value
    assert.equal(
      shareOf(num(bna(year).entrados), requests),
      derived.pedCourtActionEntriesShareOfRequests2014to2017[year],
    )
  }
  assert.deepEqual(figures.courtActionRange, [8.7, 14.4])
  assert.deepEqual(figures.oppositionRange, [7, 7.8])
  assert.deepEqual(figures.refusedRange, [33.8, 45.4])
  assert.deepEqual(figures.titlesRange, [40.5, 44.8])
  const entered2025 = pedCourt.filter(
    (row) => row.year === 2025 && ['bas_acao', 'bna_acao'].includes(row.species),
  )
  assert.equal(
    shareOf(
      entered2025.reduce((sum, row) => sum + row.entered, 0),
      2530,
    ),
    figures.courtAction2025Share,
  )
  assert.equal(figures.courtAction2025Share, 27.2)
})

test('the judicial phase: the other BNA procedures in court and the referrals (revisão 3, B1)', () => {
  const rows = csv('procedimento-despejo-fase-judicial-2013-2025.csv')
  const entered = (prefix: string, year: number) =>
    num(rows.find((row) => row.especie.startsWith(prefix) && num(row.ano) === year)!.entrados)
  const requests = (year: number) =>
    counterIndicators.find((row) => row.year === year && row.indicator === 'pedidos')!.value
  for (const year of [2014, 2015, 2016, 2017] as const) {
    const other = entered('BNA: outros procedimentos', year)
    const action = entered('BNA: ação especial', year)
    assert.equal(
      shareOf(other, requests(year)),
      derived.bnaOtherProceduresShareOfRequests2014to2017[year],
    )
    assert.equal(
      shareOf(other + action, requests(year)),
      derived.pedCourtAllEntriesShareOfRequests2014to2017[year],
    )
  }
  assert.deepEqual(
    [2014, 2015, 2016, 2017].map((year) => entered('BNA: outros procedimentos', year)),
    [657, 762, 943, 711],
  )
  assert.deepEqual(figures.otherProceduresRange, [15.8, 21.6])
  assert.deepEqual(figures.allCourtEntriesRange, [27.1, 30.3])
  // Todas as espécies do procedimento entradas em tribunal em 2025, sobre os pedidos (só dossier).
  const all2025 = pedCourt
    .filter((row) => row.year === 2025)
    .reduce((sum, row) => sum + row.entered, 0)
  assert.equal(all2025, 1802)
  assert.equal(shareOf(all2025, requests(2025)), derived.pedCourtAllEntries2025ShareOfRequests)
  assert.equal(derived.pedCourtAllEntries2025ShareOfRequests, 71.2)
  // Encaminhamentos do balcão para tribunal (IGFEJ): não comparáveis com 2014–2017.
  const sent = (year: number) =>
    counterIndicators.find((row) => row.year === year && row.indicator === 'remetidos_tribunal')!
      .value
  assert.equal(shareOf(sent(2024), requests(2024)), derived.counterSentToCourt2024ShareOfRequests)
  assert.equal(derived.counterSentToCourt2024ShareOfRequests, 34.5)
  assert.equal(derived.counterSentToCourt2025ShareOfRequests, 86.1)
  assert.equal(figures.bnaStartYear, 2013)
})

test('the 293 days: the period is not stated, and 2013 belongs to the DN article (revisão 3, R1)', () => {
  const row = csv('balcao-despejo-duracao.csv').find((line) => line.ate.includes('293 dias'))!
  assert.equal(
    row.periodo,
    'não explicitado (o mesmo artigo do DN conta registos de 2013 a 17/07/2026)',
  )
  assert.equal(num(row.meses), figures.counterMonths)
})

test('counter requests, vacations and changes match the CSV', () => {
  const rows = csv('balcao-despejo-indicadores-2014-2025.csv')
  const value = (year: number, indicator: string) =>
    num(rows.find((row) => num(row.ano) === year && row.indicador === indicator)?.valor)
  assert.equal(figures.requests(2025), value(2025, 'pedidos'))
  assert.equal(figures.requests(2025), 2530)
  assert.deepEqual(figures.requestsPeak, { year: 2015, value: 4589 })
  assert.equal(figures.requestsVsPeak, -44.9)
  assert.equal(Math.round(Math.abs(figures.requestsVsPeak)), 45)
  assert.deepEqual(figures.requestsVs2019, [
    pctChange(2530, value(2019, 'pedidos')),
    pctChange(2530, value(2019, 'pedidos_alternativo')),
  ])
  assert.deepEqual(
    figures.requestsVs2019.map((change) => Math.round(Math.abs(change))),
    [22, 18],
  )
  assert.equal(figures.requestsVsLastYear, pctChange(2530, value(2024, 'pedidos')))
  assert.equal(figures.requestsVsLastYear, 2.1)
  assert.equal(figures.requests2023vs2022, 14.7)
  assert.equal(figures.vacated(2025), 1393)
  assert.equal(figures.vacatedChange, pctChange(1393, value(2024, 'desocupacoes')))
  assert.equal(figures.vacatedChange, 37.5)
  assert.deepEqual(figures.titlesPeak, { year: 2016, value: 1931 })
  assert.equal(figures.vacatedVsTitlesPeak, -27.9)
  assert.deepEqual(figures.missingRequestYears, [2013, 2018, 2020, 2021])
})

test('court evictions: counts, ranges and pending cases', () => {
  const rows = csv('acoes-despejo-findas-1994-2025.csv')
  assert.equal(rows.length, courtEvictions.length)
  for (const row of courtEvictions) {
    const published = rows.find((item) => num(item.ano) === row.year)!
    assert.equal(row.total, num(published.total_publicado))
    assert.equal(row.totalMax, num(published.total_maximo))
  }
  assert.deepEqual(figures.courtEnded2025, [2342, 2354])
  assert.equal(figures.courtEnded2025About, 2350)
  assert.equal(figures.courtEnded2006, 8197)
  assert.equal(figures.courtEndedBeforeBreak, 8000)
  assert.deepEqual(figures.courtEndedSince2021, [2200, 2650])
  assert.equal(figures.courtEndedMj, 2439)
  assert.equal(pctChange(2439, 2342), figures.courtEndedMjGap)
  const mj = csv('acoes-despejo-ministerio-justica-2021-2025.csv')
  const pending = (year: number) =>
    num(mj.find((row) => num(row.ano) === year && row.indicador === 'pendentes')?.valor)
  assert.deepEqual([2021, 2022, 2025].map(figures.pending), [2021, 2022, 2025].map(pending))
  assert.equal(figures.pendingChange, pctChange(pending(2025), pending(2022)))
  assert.equal(Math.round(figures.pendingChange), 16)
  assert.deepEqual(
    [derived.housingOtherReasonShare[2007], derived.housingOtherReasonShare[2025]],
    [17, 33.4],
  )
})

test('court duration: the long series, the DGAJ extraction and the ranges in the text', () => {
  const rows = csv('acoes-despejo-duracao-media-1993-2025.csv')
  assert.equal(rows.length, courtEvictionDuration.length)
  for (const row of courtEvictionDuration) {
    assert.equal(
      row.months,
      num(rows.find((item) => num(item.ano) === row.year)?.duracao_media_meses),
    )
  }
  assert.equal(figures.courtLast, 12)
  assert.deepEqual(figures.courtRange2021, [11, 12])
  assert.deepEqual(figures.court2021to2024, [11, 11])
  assert.deepEqual(figures.court1990s, [16, 19])
  assert.deepEqual([figures.courtPeak.year, figures.courtPeak.months], [2008, 21])
  assert.deepEqual([2016, 2019, 2020].map(figures.courtAt), [12, 8, 10])
  assert.deepEqual(figures.dgajRange, [7.23, 9.98])
  assert.deepEqual(
    figures.dgajRange.map((value) => round(value, 0)),
    [7, 10],
  )
  assert.deepEqual(figures.pordataSameYearsRange, [10, 17])
  assert.deepEqual(
    figures.noOpposition.map((value) => round(value, 1)),
    [2.7, 4],
  )
  assert.deepEqual(
    figures.withOpposition.map((value) => round(value, 1)),
    [6.9, 10.6],
  )
  assert.deepEqual(
    Object.values(figures.dgajCompare).map((row) => round(Math.abs(row.difference), 1)),
    [0.2, 2.1],
  )
  assert.equal(figures.counterDays, 293)
  assert.equal(figures.counterMonths, 9.6)
})

test('court duration: the two official measures, paired by year against the published CSV', () => {
  const rows = csv('acoes-despejo-duracao-media-1993-2025.csv').filter(
    (row) => row.duracao_media_meses_extracao_dgaj_2018 !== '',
  )
  const expected = rows.map((row) => ({
    year: num(row.ano),
    main: num(row.duracao_media_meses),
    other: num(row.duracao_media_meses_extracao_dgaj_2018),
  }))
  assert.deepEqual(figures.courtMeasures, expected)
  assert.deepEqual(
    figures.courtMeasures.map((row) => [row.year, row.main, row.other]),
    [
      [2011, 17, 9.98],
      [2012, 17, 8.37],
      [2016, 12, 7.23],
      [2017, 10, 8.36],
    ],
  )
  // Da Lei Cristas (2012) ao último ano da DGAJ (2017): a PORDATA desce 7 meses, a DGAJ fica praticamente igual.
  assert.deepEqual(
    [figures.courtMeasureTrend.from.year, figures.courtMeasureTrend.to.year],
    [2012, 2017],
  )
  assert.equal(figures.courtMeasureTrend.main, -7)
  assert.equal(figures.courtMeasureTrend.other, -0.01)
  // Pares por ordem de ano, mesmo que a segunda medida venha desordenada; falha se a série principal não tiver o ano.
  const main = [2010, 2011, 2012].map((year) => ({ year, months: year - 2000 }))
  assert.deepEqual(
    courtMeasurePairs(main, [
      { year: 2012, months: 5 },
      { year: 2010, months: 4 },
    ]).map((row) => row.year),
    [2010, 2012],
  )
  assert.throws(() => courtMeasurePairs(main, [{ year: 2013, months: 5 }]))
  assert.throws(() => courtMeasureChange(figures.courtMeasures, 2014, 2017))
})

test('reasons for eviction requests', () => {
  const rows = csv('balcao-despejo-motivos-2014-2025.csv')
  const share = (year: number, reason: string) =>
    num(rows.find((row) => num(row.ano) === year && row.motivo === reason)?.pct_dos_pedidos)
  assert.equal(figures.reasonsFirst.nonPayment, share(2014, 'falta_pagamento'))
  assert.deepEqual(figures.reasonsFirst, { nonPayment: 94.1, nonRenewal: 1.7, other: 4.2 })
  assert.deepEqual(
    reasonSplit(
      [
        { year: 1, reason: 'falta_pagamento', share: 60 },
        { year: 1, reason: 'oposicao_renovacao_senhorio', share: 30 },
      ],
      1,
    ),
    {
      nonPayment: 60,
      nonRenewal: 30,
      other: 10,
    },
  )
  assert.deepEqual([figures.reasonsLast.nonPayment, figures.reasonsLast.nonRenewal], [64.2, 26.3])
  // Título de V6: de 9 em 10 para menos de 2 em 3; de 2% a 5% para 1 em 4.
  assert.deepEqual(figures.nonPaymentRange.report, [90.5, 94.1])
  assert.ok(figures.nonPaymentRange.recent[1] < 200 / 3)
  assert.deepEqual(
    figures.nonRenewalRange.report.map((value) => round(value, 0)),
    [2, 5],
  )
  assert.deepEqual(figures.nonRenewalRange.recent, [25.2, 26.3])
})

test('scale: per 1000 rented homes', () => {
  const rows = csv('escala-casas-arrendadas.csv')
  const rented = num(rows[0]!.valor)
  assert.equal(rented, scale.rentedDwellings2021)
  assert.equal(per1000(2530, rented), figures.per1000.requests)
  assert.equal(per1000(1393, rented), figures.per1000.vacated)
  const housing2025 = courtEvictions.find((row) => row.year === 2025)!.housing
  assert.equal(housing2025, 1538)
  assert.equal(per1000(housing2025, rented), figures.per1000.court)
  assert.deepEqual(figures.per1000, { requests: 2.7, vacated: 1.5, court: 1.7 })
  assert.deepEqual(figures.nonHousingShare, [22.5, 27.5])
})
