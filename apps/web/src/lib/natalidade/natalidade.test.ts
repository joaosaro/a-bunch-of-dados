import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import {
  figures,
  natalidadeDownloads,
  natalidadePost,
} from '../../app/(public)/publicacoes/natalidade/article-data'
import {
  annualSeries,
  counterfactuals,
  decomposition,
  europeTfr2024,
  fertilityCurves,
  foreignMothers,
  foreignMothersRelation,
  populationRevision,
  tfrRevision,
  womenByCitizenship,
} from '../../app/(public)/publicacoes/natalidade/natalidade-data'
import {
  birthsDriver,
  birthsTfrRows,
  decompositionBetween,
  effectsSum,
  firstYearAlwaysBelow,
  pctChange,
  round,
  type DecompositionRow,
  type SeriesYear,
} from './natalidade'

/** Lê um CSV publicado (com campos entre aspas) e devolve as linhas como objetos. */
function csv(name: string): Record<string, string>[] {
  const text = readFileSync(
    new URL(`../../../public/data/natalidade/${name}`, import.meta.url),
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

/** Valor do CSV: vazio vira nulo. */
const num = (value: string | undefined) =>
  value === undefined || value === '' ? null : Number(value)

test('rounds half up on the written decimal and measures changes in %', () => {
  assert.equal(round(4.894, 1), 4.9)
  assert.equal(round(6.85, 1), 6.9)
  assert.equal(round(-9.29, 0), -9)
  assert.equal(round(1.005, 2), 1.01)
  assert.equal(round(pctChange(100, 110), 1), 10)
})

test('finds the first year from which the ISF stays below the threshold', () => {
  const rows = [
    { year: 2000, tfrIne: 2.5 },
    { year: 2001, tfrIne: 2.0 },
    { year: 2002, tfrIne: 2.2 },
    { year: 2003, tfrIne: 1.9 },
    { year: 2004, tfrIne: 1.8 },
  ] as SeriesYear[]
  assert.equal(firstYearAlwaysBelow(rows, 2.1), 2003)
})

test('names what drives a change in births', () => {
  const base = {
    change: 0,
    womenEffect: 0,
    ageStructureEffect: 0,
    ratesEffect: 0,
  } as DecompositionRow
  assert.equal(
    birthsDriver({ ...base, womenEffect: 5, ageStructureEffect: 2, ratesEffect: -4 }),
    'women',
  )
  assert.equal(
    birthsDriver({ ...base, womenEffect: -5, ageStructureEffect: 2, ratesEffect: 9 }),
    'rates',
  )
  assert.equal(
    birthsDriver({ ...base, womenEffect: 5, ageStructureEffect: 2, ratesEffect: 4 }),
    'mixed',
  )
})

test('the annual series published as CSV is the series on the page', () => {
  const rows = csv('nascimentos-isf-1960-2025.csv')
  assert.equal(rows.length, annualSeries.length)
  rows.forEach((row, index) => {
    const item = annualSeries[index]!
    assert.equal(Number(row.ano), item.year)
    assert.equal(num(row.nados_vivos), item.births)
    assert.equal(num(row.taxa_bruta_natalidade_por_mil), item.crudeBirthRate)
    assert.equal(num(row.isf_eurostat), item.tfrEurostat)
    assert.equal(num(row.isf_ine), item.tfrIne)
    assert.equal(num(row.idade_media_mae), item.meanAgeMother)
    assert.equal(num(row.idade_media_mae_1o_filho), item.meanAgeFirstChild)
    assert.equal(num(row.mulheres_15_49_media_anual), item.women15to49)
    assert.equal(num(row.mulheres_15_49_1_janeiro), item.women15to49Jan)
    assert.equal(row.base_populacao, item.populationBasis)
  })
  // Uma linha por ano, sem buracos, de 1960 ao último ano.
  assert.deepEqual(
    annualSeries.map((row) => row.year),
    Array.from({ length: annualSeries.length }, (_, index) => annualSeries[0]!.year + index),
  )
})

test('the ISF revision and the population revision match their CSVs', () => {
  const revision = csv('isf-revisao-2021-2025.csv')
  assert.equal(revision.length, tfrRevision.length)
  revision.forEach((row, index) => {
    const item = tfrRevision[index]!
    assert.equal(Number(row.ano), item.year)
    assert.equal(num(row.isf_antes_da_revisao), item.before)
    assert.equal(num(row.isf_antes_da_revisao_alternativo), item.beforeAlt)
    assert.equal(num(row.isf_ine_revisto), item.revisedIne)
    assert.equal(num(row.isf_eurostat), item.eurostat)
    assert.equal(num(row.isf_calculado_eurostat_pjan), item.computed)
  })
  const population = csv('populacao-revisao-2021-2024.csv')
  population.forEach((row, index) => {
    const item = populationRevision[index]!
    assert.equal(row.data, item.date)
    assert.equal(Number(row.populacao_antes_da_revisao), item.before)
    assert.equal(Number(row.populacao_revista), item.revised)
    assert.equal(Number(row.diferenca), item.revised - item.before)
  })
})

test('the decomposition adds up to the change and matches its CSV', () => {
  const rows = csv('decomposicao-nascimentos.csv')
  assert.equal(rows.length, decomposition.length)
  rows.forEach((row, index) => {
    const item = decomposition[index]!
    assert.equal(Number(row.ano_inicial), item.from)
    assert.equal(Number(row.ano_final), item.to)
    assert.equal(Number(row.variacao), item.change)
    assert.equal(Number(row.efeito_numero_mulheres_15_49), item.womenEffect)
    assert.equal(Number(row.efeito_estrutura_etaria), item.ageStructureEffect)
    assert.equal(Number(row.efeito_taxas_fecundidade), item.ratesEffect)
    assert.equal(row.mesma_serie_populacao === 'sim', item.sameSeries)
    // Os três efeitos somam a variação (cada um está arredondado às unidades).
    assert.ok(Math.abs(effectsSum(item) - item.change) <= 1.5, `${item.from}→${item.to}`)
    assert.equal(item.birthsTo - item.birthsFrom, item.change)
  })
  const counter = csv('contrafactuais-nascimentos.csv')
  counter.forEach((row, index) => {
    const item = counterfactuals[index]!
    assert.equal(Number(row.mulheres_de), item.womenYear)
    assert.equal(Number(row.taxas_de), item.ratesYear)
    assert.equal(Number(row.nascimentos_hipoteticos), item.births)
    assert.equal(Number(row.nascimentos_observados_ano_mulheres), item.actual)
  })
})

test('the V3 periods are all inside one population series and show the observed births', () => {
  for (const [from, to] of figures.decompositionPeriods) {
    const row = decompositionBetween(decomposition, from, to)
    assert.equal(row.sameSeries, true, `${from}→${to}`)
  }
  const main = figures.decomposition.main
  // Os nascimentos observados (não os reconstruídos) são os da série, nos períodos desde 1990.
  assert.equal(main.birthsFrom, annualSeries.find((row) => row.year === main.from)!.births)
  assert.equal(main.birthsTo, annualSeries.find((row) => row.year === main.to)!.births)
})

test('curves, mothers, women and EU rows match their CSVs', () => {
  const curves = csv('taxas-fecundidade-idade.csv')
  assert.equal(curves.length, fertilityCurves.length)
  curves.forEach((row, index) => {
    const item = fertilityCurves[index]!
    assert.equal(Number(row.ano), item.year)
    assert.equal(Number(row.idade), item.age)
    assert.equal(Number(row.nascimentos_por_mil_mulheres), item.rate)
  })
  const mothers = csv('nascimentos-nacionalidade-mae-2007-2024.csv')
  assert.equal(mothers.length, foreignMothers.length)
  mothers.forEach((row, index) => {
    const item = foreignMothers[index]!
    assert.equal(Number(row.ano), item.year)
    assert.equal(Number(row.nados_vivos), item.births)
    assert.equal(Number(row.mae_nacionalidade_portuguesa), item.motherPortuguese)
    assert.equal(Number(row.mae_nacionalidade_estrangeira), item.motherForeign)
    assert.equal(Number(row.pct_mae_estrangeira), item.motherForeignShare)
    assert.equal(num(row.mae_nascida_no_estrangeiro), item.motherBornAbroad)
    assert.equal(num(row.pct_mae_nascida_no_estrangeiro), item.motherBornAbroadShare)
    // A nacionalidade desconhecida fica de fora: a soma nunca passa do total e falha por menos de 0,1%.
    const known = item.motherPortuguese + item.motherForeign
    assert.ok(known <= item.births && item.births - known < item.births / 1000, `${item.year}`)
  })
  const women = csv('mulheres-15-49-nacionalidade-2011-2025.csv')
  women.forEach((row, index) => {
    const item = womenByCitizenship[index]!
    assert.equal(Number(row.ano_1_janeiro), item.year)
    assert.equal(Number(row.mulheres_15_49), item.total)
    assert.equal(Number(row.portuguesas), item.portuguese)
    assert.equal(Number(row.estrangeiras), item.foreign)
    assert.equal(item.portuguese + item.foreign, item.total)
  })
  const europe = csv('isf-ue-2024.csv')
  assert.deepEqual(
    europe.map((row) => [row.pais, Number(row.isf_2024)]),
    europeTfr2024.map((row) => [row.geo, row.tfr]),
  )
  // As mulheres de 15 a 49 anos a 1 de janeiro são as mesmas na série anual e na tabela por nacionalidade.
  for (const item of womenByCitizenship.filter((row) => row.year >= 2022)) {
    assert.equal(annualSeries.find((row) => row.year === item.year)!.women15to49Jan, item.total)
  }
})

test('the key numbers of the text are the values of the published CSVs', () => {
  const series = csv('nascimentos-isf-1960-2025.csv')
  const row = (year: number) => series.find((item) => Number(item.ano) === year)!
  const f = figures
  const y = f.years
  assert.deepEqual([y.first, y.base, y.last, y.age, y.min], [1960, 2022, 2025, 2024, 2021])
  assert.equal(f.births.last, Number(row(y.last).nados_vivos))
  assert.equal(f.births.base, Number(row(y.base).nados_vivos))
  assert.equal(f.births.first, Number(row(y.first).nados_vivos))
  assert.equal(f.births.min, 79_582)
  assert.equal(f.births.changeBaseToLast, 4093)
  assert.equal(round(f.births.pctBaseToLast, 1), 4.9)
  assert.equal(round(f.births.pctSinceMin, 1), 10.3)
  assert.equal(round(f.births.pctVsPreCovid, 1), 1.4)
  assert.equal(round(f.births.pctFirstToAge, 0), -60)
  assert.equal(f.tfr.base, Number(row(y.base).isf_ine))
  assert.equal(f.tfr.age, Number(row(y.age).isf_ine))
  assert.equal(f.tfr.last, Number(row(y.last).isf_ine))
  assert.equal(f.tfr.first, 3.14)
  assert.equal(f.tfr.preCovid, 1.43)
  assert.equal(f.tfr.lastVsAge, 0.03)
  assert.deepEqual(f.tfr.range, [1.27, 1.34])
  assert.deepEqual([f.tfr.min.year, f.tfr.min.tfrIne], [2013, 1.21])
  assert.equal(f.tfr.belowReplacementSince, 1982)
  assert.deepEqual([f.ages.min, f.ages.max, f.ages.count], [15, 49, 35])
  assert.deepEqual([f.women.janBase, f.women.janLast], [2_273_692, 2_419_100])
  assert.equal(round(f.women.pctJan, 1), 6.4)
  // A decomposição principal e o contrafactual.
  const main = f.decomposition.main
  assert.deepEqual(
    [main.womenEffect, main.ageStructureEffect, main.ratesEffect, main.change],
    [3565, 2003, -4596, 971],
  )
  const cf = f.decomposition.counterfactual
  assert.deepEqual([cf.births, cf.actual, cf.gap], [89_394, 84_642, 4752])
  assert.deepEqual(f.firstChildAge.range, [30.2, 30.4])
  // Revisão.
  const rev = f.revision
  assert.deepEqual(
    [
      rev.before2023.before,
      rev.before2023.revisedIne,
      rev.before2024.before,
      rev.before2024.revisedIne,
      rev.before2021.before,
    ],
    [1.44, 1.32, 1.4, 1.27, 1.35],
  )
  assert.equal(rev.newRise, 0.02)
  assert.deepEqual(
    [round(rev.pop2023Diff / 1000, 0), round(rev.pop2024Diff / 1000, 0), round(rev.pop2024Pct, 1)],
    [565, 638, 5.9],
  )
  // Mães.
  const m = f.mothers
  assert.deepEqual([m.last.motherForeignShare, m.transition.motherForeignShare], [26.2, 13.6])
  assert.equal(m.last.motherBornAbroadShare, 33)
  assert.equal(m.portugueseBornAbroad, 5807)
  assert.deepEqual([m.change.portuguese, m.change.foreign], [-7170, 8141])
  assert.deepEqual([m.womenBase.foreign, m.womenLast.foreign], [229_681, 462_913])
  assert.deepEqual([m.womenBase.foreignShare, m.womenLast.foreignShare], [10.1, 19.1])
  assert.equal(m.portugueseWomenDrop, 87_824)
})

test('the words the text uses for ratios and falls hold for the data', () => {
  const f = figures
  // «quase o dobro» (a parte de mães estrangeiras, 2021 → 2024).
  assert.ok(f.mothers.foreignRatioVsTransition > 1.8 && f.mothers.foreignRatioVsTransition < 2)
  // «Nascem quase 60% menos bebés do que em 1960» (1960→2025: −59%; com 2024 seria −60%).
  assert.ok(f.births.pctFirstToLast < -58 && f.births.pctFirstToLast > -60)
  // «Os bebés a mais vêm de haver mais mulheres; as taxas puxaram para baixo».
  assert.equal(f.decomposition.mainDriver, 'women')
  assert.ok(f.decomposition.main.ratesEffect < 0 && f.decomposition.main.change > 0)
  // Os títulos de V3: 2013→2019 sobem as taxas; 2000→2013 desce sobretudo pelas taxas.
  const [, recoveryPeriod, fallPeriod] = f.decompositionPeriods
  const recovery = decompositionBetween(decomposition, ...recoveryPeriod!)
  const fall = decompositionBetween(decomposition, ...fallPeriod!)
  assert.equal(birthsDriver(recovery), 'rates')
  assert.ok(recovery.ratesEffect > 0)
  assert.ok(
    Math.abs(fall.ratesEffect) > Math.abs(fall.womenEffect) + Math.abs(fall.ageStructureEffect),
  )
  // «A revisão quase apagou a recuperação»: a subida antiga é bem maior do que a revista.
  assert.ok(f.revision.before2023.before! - f.revision.before2021.before! > 3 * f.revision.newRise)
  // O 1,43 de 2019 é da série definitiva, e 2021 é o ano de transição.
  assert.equal(
    annualSeries.find((row) => row.year === f.years.preCovid)!.populationBasis,
    'definitiva',
  )
  // «O adiamento já não explica a descida»: a idade ao 1.º filho está parada (variação de 0,2) desde 2020.
  assert.ok(f.firstChildAge.range[1] - f.firstChildAge.range[0] < 0.5)
  // O Eurostat difere até 0,02 do INE fora do ano de transição; o adiamento anterior era de cerca de 0,2 anos por ano.
  assert.equal(f.eurostatGap, 0.02)
  assert.equal(round(f.postponement.perYear, 1), 0.2)
  // A reconstrução de 1960 está perto do observado.
  assert.deepEqual([f.rebuilt.rebuilt, f.rebuilt.observed], [213_844, 213_895])
})

test('the short and long chart rows keep every year of the range and the population basis', () => {
  const short = birthsTfrRows(annualSeries, 2011, 2025)
  assert.equal(short.length, 15)
  assert.deepEqual(
    short.filter((row) => row.basis === 'transição').map((row) => row.year),
    [2021],
  )
  assert.equal(birthsTfrRows(annualSeries, 1960, 2025).length, annualSeries.length)
})

test('the article metadata is complete and the downloads point at published files', () => {
  assert.equal(natalidadePost.category, 'Sociedade')
  assert.equal(natalidadePost.dataPeriod, '1960–2025')
  assert.deepEqual(natalidadePost.tabs, ['dados', 'metodo'])
  assert.match(natalidadePost.summary, /4,9% mais bebés/)
  assert.match(natalidadePost.summary, /1,34 em 2022, 1,27 em 2024/)
  for (const download of natalidadeDownloads) {
    const name = download.href.split('/').at(-1)!
    assert.doesNotThrow(() => csv(name), download.href)
  }
  assert.equal(natalidadeDownloads.length, 10)
})

test('the comparison view labels and note match the relation CSV', () => {
  const rows = csv('relacao-maes-estrangeiras-2011-2024.csv')
  const row = (year: number) => rows.find((item) => Number(item.ano) === year)!
  const f = figures
  // Os dados da página são as linhas do CSV, e a relação é a parte dos bebés a dividir pela das mulheres.
  assert.equal(rows.length, foreignMothersRelation.length)
  for (const item of foreignMothersRelation) {
    assert.equal(item.birthsShare, Number(row(item.year).pct_bebes_mae_estrangeira))
    assert.equal(item.womenShare, Number(row(item.year).pct_estrangeiras_mulheres_15_49))
    assert.equal(item.ratio, Number(row(item.year).relacao))
    assert.equal(item.ageAdjustedRatio, Number(row(item.year).relacao_ajustada_idade))
    assert.equal(item.populationBasis, row(item.year).base_populacao)
    // As partes estão arredondadas a uma casa; a relação vem dos valores sem arredondar.
    assert.ok(Math.abs(item.birthsShare / item.womenShare - item.ratio) < 0.1, `${item.year}`)
  }
  // Rótulos da relação, em pares dentro de cada série: 2011 e 2019 (1,7× e 1,8×); 2022 e 2024 (1,4× e 1,4×).
  assert.deepEqual([...f.relation.years], [2011, 2019, 2022, 2024])
  assert.deepEqual(
    f.relation.years.map((year) => round(f.relation.of(year).ratio, 1)),
    [1.7, 1.8, 1.4, 1.4],
  )
  // A nota: mais bebés do que com as taxas das portuguesas, +47%, +48%, +12% e +21% (relação ajustada − 1).
  assert.deepEqual(
    f.relation.years.map((year) => round((f.relation.adjusted(year) - 1) * 100, 0)),
    [47, 48, 12, 21],
  )
  // «Dentro de cada série mexe pouco»: a relação varia menos de 0,3 em cada série.
  for (const basis of ['definitiva', 'nova'] as const) {
    const ratios = foreignMothersRelation
      .filter((item) => item.populationBasis === basis)
      .map((item) => item.ratio)
    assert.ok(Math.max(...ratios) - Math.min(...ratios) < 0.3, basis)
  }
  // O ajuste à idade tira peso à relação em todos os anos (mas continua acima de 1).
  for (const item of foreignMothersRelation) {
    assert.ok(item.ageAdjustedRatio < item.ratio && item.ageAdjustedRatio > 1, `${item.year}`)
  }
  assert.equal(f.relation.of(2021).populationBasis, 'transição')
  // O ano de transição é o de 2021 e as outras linhas são das bases definitiva ou nova.
  assert.deepEqual(
    [...new Set(foreignMothersRelation.map((item) => item.populationBasis))].sort(),
    ['definitiva', 'nova', 'transição'],
  )
  // A parte dos bebés de 2024 é a da vista «Percentagem».
  assert.equal(f.relation.of(f.years.age).birthsShare, f.mothers.last.motherForeignShare)
})
