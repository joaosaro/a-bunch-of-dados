import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import {
  cristasArticles,
  cristasMethod,
  cristasRevocations,
  diplomaVersions,
  mechanisms,
  realRent,
  realRentBase,
  realRentFrom,
  rentFlatRun,
  transitionDeadlines,
} from '../../app/(public)/publicacoes/lei-das-rendas/rent-law-data'
import { formatCountWord, formatOrdinalWord } from '../format'
import {
  changeBetween,
  changedAgainAfter,
  deadlineChanges,
  describeStage,
  describeTransitionAt,
  diplomasBetween,
  endOfMonth,
  extreme,
  isEvictionProcedure,
  isRectification,
  layoutUnits,
  monthsBeforeDeadline,
  monthEndAfter,
  monthsBetween,
  mostChanged,
  rankByVersions,
  ruleAtStage,
  summarizeSurvival,
  tally,
  transitionStateAt,
  yearsWithGrowthAbove,
} from './rentlaw'

const csv = (name: string) =>
  readFileSync(new URL(`../../../public/data/lei-das-rendas/${name}`, import.meta.url), 'utf-8')
    .trim()
    .split('\n')
    .slice(1)

test('summarizes which Lei Cristas texts survive', () => {
  const summary = summarizeSurvival([
    { status: 'igual', firstChangedBy: null },
    { status: 'igual', firstChangedBy: 'Lei B' },
    { status: 'alterado', firstChangedBy: 'Lei A' },
    { status: 'alterado', firstChangedBy: 'Lei B' },
  ])
  assert.equal(summary.total, 4)
  assert.equal(summary.surviving, 2)
  assert.equal(summary.changed, 3)
  assert.equal(summary.untouched, 1)
  assert.deepEqual(summary.firstChangers, [
    { diploma: 'Lei B', count: 2 },
    { diploma: 'Lei A', count: 1 },
  ])
})

test('the generated Lei Cristas data matches the downloadable CSV', () => {
  const rows = csv('lei-cristas-artigos.csv')
  assert.equal(rows.length, cristasArticles.length)
  const summary = summarizeSurvival(cristasArticles)
  // Contagens do artigo (texto oficial de 2012 contra o de hoje, scripts/build-lei-das-rendas.py).
  assert.equal(summary.total, 64)
  assert.equal(summary.surviving, 31)
  assert.equal(summary.changed, 45)
  assert.equal(summary.byStatus.revogado, 4)
  assert.deepEqual(
    summary.firstChangers.map((row) => [row.diploma, row.count]),
    [
      ['Lei n.º 79/2014, de 19/12', 18],
      ['Lei n.º 56/2023, de 06/10', 14],
      ['Lei n.º 13/2019, de 12/02', 9],
      ['Lei n.º 43/2017, de 14/06', 4],
    ],
  )
})

test('lays out unit charts block by block', () => {
  const { cells, rows } = layoutUnits([[{ id: 'a' }, { id: 'b' }, { id: 'c' }], [{ id: 'd' }]], 2)
  assert.equal(rows, 2)
  assert.deepEqual(
    cells.map(({ id, group, column, row }) => [id, group, column, row]),
    [
      ['a', 0, 0, 0],
      ['b', 0, 1, 0],
      ['c', 0, 0, 1],
      ['d', 1, 0, 0],
    ],
  )
})

test('measures the real rent series', () => {
  const series = [
    { year: 2000, realRent: 80 },
    { year: 2001, realRent: 100 },
    { year: 2002, realRent: 60 },
  ]
  assert.equal(changeBetween(series, 2000, 2001), 25)
  assert.equal(extreme(series, 'max').year, 2001)
  assert.equal(extreme(series, 'min', 2000, 2001).year, 2000)
  assert.throws(() => changeBetween(series, 1999, 2001))
})

test('the real rent series matches the CSV and the article figures', () => {
  const rows = csv('renda-real-1976-2025.csv')
  assert.equal(rows.length, realRent.length)
  // A série começa na base de 1976: os anos da base de 1948, de cobertura não documentada, ficam de fora.
  assert.equal(realRent[0]!.year, realRentFrom)
  assert.equal(realRentFrom, 1976)
  assert.equal(realRent.find((row) => row.year === realRentBase)?.realRent, 100)
  assert.equal(Math.round(realRent[0]!.realRent), 164)
  const trough = extreme(realRent, 'min')
  assert.equal(trough.year, 1985)
  assert.ok(Math.abs(changeBetween(realRent, 1976, 1985) - -62.2) < 0.2)
  // De 2000 a 2013 a renda real quase não saiu de uma faixa estreita: o texto diz «entre 97 e 102».
  const plateau = {
    min: extreme(realRent, 'min', 2000, 2013),
    max: extreme(realRent, 'max', 2000, 2013),
  }
  assert.equal(Math.round(plateau.min.realRent), 97)
  assert.equal(Math.round(plateau.max.realRent), 102)
})

test('counts mechanisms by status', () => {
  assert.deepEqual(tally(['a', 'b', 'a']), { a: 2, b: 1 })
  const statuses = tally(mechanisms.map((mechanism) => mechanism.status))
  assert.equal(
    statuses['em vigor'] + statuses.revertido + statuses['revertido em parte'],
    mechanisms.length,
  )
})

test('counts months between dates and before each deadline', () => {
  assert.equal(monthsBetween('2017-06-14', '2018-03-01'), 8)
  assert.equal(monthsBetween('2020-03-31', '2021-03-01'), 11)
  const steps = monthsBeforeDeadline(transitionDeadlines)
  assert.equal(steps.length, transitionDeadlines.length - 1)
  assert.ok(steps.slice(0, 3).every((step) => step.months !== null && step.months > 0))
})

test('counts the article figures the text quotes', () => {
  assert.equal(cristasArticles.filter(isEvictionProcedure).length, 19)
  assert.deepEqual(changedAgainAfter(cristasArticles, 'Lei n.º 79/2014, de 19/12'), {
    first: 18,
    again: 11,
  })
  assert.deepEqual(
    mostChanged(cristasArticles, 2).map((article) => [article.article, article.changes]),
    [
      ['Artigo 35.º', 5],
      ['Artigo 36.º', 4],
    ],
  )
})

test('the 2012 revocations match the CSV', () => {
  const rows = csv('lei-cristas-revogacoes.csv')
  assert.equal(rows.length, cristasRevocations.length)
  assert.equal(cristasRevocations.length, 15)
  assert.equal(cristasRevocations.filter((row) => row.stillRevoked).length, 14)
  assert.deepEqual(
    cristasRevocations.filter((row) => !row.stillRevoked).map((row) => row.article),
    ['Artigo 1104.º'],
  )
})

test('ranks diplomas and counts rectifications', () => {
  assert.equal(rankByVersions(diplomaVersions, 'Lei n.º 31/2012, de 14/08'), 3)
  assert.deepEqual(diplomasBetween(diplomaVersions, 2017, 2023), {
    total: 11,
    rectifications: 2,
    emptyYears: [2021],
  })
  const all = diplomasBetween(diplomaVersions, 1990, 2023)
  assert.equal(all.total, 25)
  assert.equal(all.rectifications, 4)
  assert.ok(isRectification('Rect. n.º 24/2006, de 17/04'))
  assert.ok(!isRectification('Lei n.º 13/2019, de 12/02'))
})

test('inflation above 20% and the run of identical rent increases', () => {
  assert.deepEqual(
    yearsWithGrowthAbove(realRent, 20, 1977, 1985),
    [1977, 1978, 1979, 1982, 1983, 1984],
  )
  assert.deepEqual(rentFlatRun, { from: 1979, to: 1983, rate: 6.7 })
})

test('steps through the transition month by month', () => {
  assert.equal(endOfMonth('2017-06-14'), '2017-06-30')
  assert.equal(endOfMonth('2024-02-01'), '2024-02-29')
  assert.equal(monthEndAfter('2013-03-01', 0), '2013-03-31')
  assert.equal(monthEndAfter('2013-03-01', 10), '2014-01-31')
  // Antes da carta da D. Amélia não há prazo.
  assert.equal(transitionStateAt(transitionDeadlines, '2013-02-28'), null)
  assert.deepEqual(transitionStateAt(transitionDeadlines, '2013-03-31'), {
    index: 0,
    monthsLeft: 59,
    changedThisMonth: true,
  })
  assert.deepEqual(transitionStateAt(transitionDeadlines, '2017-05-31'), {
    index: 0,
    monthsLeft: 9,
    changedThisMonth: false,
  })
  assert.deepEqual(transitionStateAt(transitionDeadlines, '2017-06-30'), {
    index: 1,
    monthsLeft: 44,
    changedThisMonth: true,
  })
  assert.deepEqual(transitionStateAt(transitionDeadlines, '2022-12-31'), {
    index: 3,
    monthsLeft: null,
    changedThisMonth: false,
  })
  assert.deepEqual(transitionStateAt(transitionDeadlines, '2026-11-30'), {
    index: 4,
    monthsLeft: null,
    changedThisMonth: false,
  })
})

test('describes each month of the transition slider', () => {
  assert.equal(
    describeTransitionAt(transitionDeadlines, '2013-03-31'),
    'Março de 2013: a D. Amélia responde à carta da senhoria. Com a Lei n.º 31/2012, o contrato passaria ao regime novo em março de 2018, daqui a 59 meses.',
  )
  assert.equal(
    describeTransitionAt(transitionDeadlines, '2015-05-31'),
    'Maio de 2015: vale o prazo da Lei n.º 31/2012. Prazo em vigor: março de 2018. Faltam 33 meses.',
  )
  assert.equal(
    describeTransitionAt(transitionDeadlines, '2017-06-30'),
    'Junho de 2017: sai a Lei n.º 43/2017, quando faltam 8 meses para o fim do prazo. Novo prazo: março de 2021.',
  )
  assert.equal(
    describeTransitionAt(transitionDeadlines, '2020-04-30'),
    'Abril de 2020: vale o prazo da Lei n.º 2/2020. Prazo em vigor: março de 2023. Faltam 34 meses.',
  )
  assert.equal(
    describeTransitionAt(transitionDeadlines, '2022-06-30'),
    'Junho de 2022: a Lei n.º 12/2022 suspende a contagem, quando faltam 8 meses para o fim do prazo.',
  )
  // Durante a suspensão não há prazo, por isso não há contagem de meses.
  assert.equal(
    describeTransitionAt(transitionDeadlines, '2023-01-31'),
    'Janeiro de 2023: a contagem do prazo está suspensa pela Lei n.º 12/2022, por um tempo que a lei não fixa.',
  )
  assert.equal(
    describeTransitionAt(transitionDeadlines, '2023-10-31'),
    'Outubro de 2023: a Lei n.º 56/2023 decide que estes contratos não passam ao regime novo. O prazo acaba sem nunca ter chegado.',
  )
  assert.match(
    describeTransitionAt(transitionDeadlines, '2026-11-30'),
    /^Novembro de 2026: já não há prazo/,
  )
  for (const asOf of ['2013-03-31', '2017-06-30', '2020-04-30', '2022-06-30', '2023-10-31']) {
    assert.doesNotMatch(
      describeTransitionAt(transitionDeadlines, asOf),
      /contrato passa ao regime novo em/,
    )
  }
})

test('three laws postponed the transition and a fourth ended it', () => {
  assert.deepEqual(deadlineChanges(transitionDeadlines), { postponed: 3, ended: true })
})

test('the method figures come from the build script', () => {
  assert.equal(cristasMethod.articlesDownloaded, 437)
  assert.deepEqual(cristasMethod.officialVsPgdl, { articles: 43, min: 0.935, median: 1 })
  assert.equal(cristasMethod.singleThreshold.same, 31)
  assert.equal(
    cristasMethod.singleThreshold.firstChangers.find(
      (row) => row.diploma === 'Lei n.º 79/2014, de 19/12',
    )?.count,
    15,
  )
})

test('writes small numbers in words', () => {
  assert.equal(formatCountWord(4, { capitalize: true }), 'Quatro')
  assert.equal(formatCountWord(2, { feminine: true }), 'duas')
  assert.equal(formatCountWord(11), 'onze')
  assert.equal(formatCountWord(27), '27')
  assert.equal(formatOrdinalWord(3, { feminine: true }), 'terceira')
  assert.equal(formatOrdinalWord(4, { feminine: true }), 'quarta')
})

test('places each rule on the Cristas scale at each stage', () => {
  const byId = (id: string) => mechanisms.find((mechanism) => mechanism.id === id)!
  // A mora: 2 meses em 2012, de volta aos 3 meses em 2017, 2 meses outra vez com a proposta.
  assert.deepEqual(
    (['antes', 'cristas', 'hoje', 'proposta'] as const).map(
      (stage) => ruleAtStage(byId('mora'), stage).share,
    ),
    [0, 2, 0, 2],
  )
  assert.deepEqual(ruleAtStage(byId('mora'), 'antes'), {
    stage: 'antes',
    share: 0,
    previousShare: null,
    text: 'Mais de 3 meses',
    changed: false,
  })
  assert.equal(ruleAtStage(byId('mora'), 'proposta').previousShare, 0)
  // Uma regra que ficou como em 2012: hoje mostra o texto de 2012 e não conta como mudança.
  const purga = ruleAtStage(byId('purga'), 'hoje')
  assert.equal(purga.text, byId('purga').cristas)
  assert.equal(purga.changed, false)
  assert.equal(purga.share, 2)
  // Se a proposta não mexe, a regra fica onde está hoje, com o texto de hoje.
  const silencio = ruleAtStage(byId('silencio'), 'proposta')
  assert.equal(silencio.share, ruleAtStage(byId('silencio'), 'hoje').share)
  assert.equal(silencio.text, byId('silencio').after)
  assert.equal(silencio.changed, false)
  assert.equal(ruleAtStage(byId('despejo'), 'proposta').share, 3)
  assert.equal(ruleAtStage(byId('denuncia'), 'proposta').share, 1)
  // Nenhum texto fica com o marcador «Sem alteração».
  for (const mechanism of mechanisms) {
    for (const stage of ['antes', 'cristas', 'hoje', 'proposta'] as const) {
      assert.doesNotMatch(
        ruleAtStage(mechanism, stage).text,
        /^sem alteração$/i,
        `${mechanism.id} em ${stage}`,
      )
    }
  }
})

test('describes each stage of the rule comparison', () => {
  assert.equal(
    describeStage(mechanisms, 'antes'),
    'Antes da Lei Cristas: as catorze regras como estavam no NRAU de 2006.',
  )
  assert.equal(
    describeStage(mechanisms, 'cristas'),
    'Em 2012, a Lei Cristas mudou as catorze regras.',
  )
  assert.equal(
    describeStage(mechanisms, 'hoje'),
    'Hoje, três estão como em 2012, quatro caíram em parte e sete caíram.',
  )
  assert.equal(
    describeStage(mechanisms, 'proposta'),
    'Com a proposta do Governo, três voltariam a ser como em 2012, quatro ficariam entre a regra de hoje e a de 2012, três iriam além de 2012 e quatro ficariam como estão.',
  )
})
