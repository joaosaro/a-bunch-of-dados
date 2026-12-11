import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'

import {
  chuvaDownloads,
  chuvaPost,
  figures,
} from '../../app/(public)/publicacoes/chuva-portugal/article-data'
import {
  capitals,
  cityNormals,
  mainlandAnnual,
  mainlandCalendar,
  mainlandMonthly,
  summary,
} from '../../app/(public)/publicacoes/chuva-portugal/chuva-portugal-data'
import { formatInteger } from '../format'
import {
  citiesByRainDays,
  crossesZero,
  decadeName,
  driestYears,
  dryRank,
  medianYearToYearChange,
  mm,
  oneIn,
  overlapYears,
  periodMean,
  shareBelow,
  signedWhole,
  slopePerDecade,
  wetRank,
  wholePct,
  yearsBetween,
} from './chuva'

const root = new URL('../../../public', import.meta.url)

/** CSV simples: só os campos entre aspas podem ter vírgulas. */
function csv(name: string) {
  const [head, ...lines] = readFileSync(`${root.pathname}/data/chuva-portugal/${name}`, 'utf8')
    .trim()
    .split(/\r?\n/)
  const cells = (line: string) =>
    [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].map((match) =>
      match[1]!.replace(/^"|"$/g, ''),
    )
  const keys = cells(head!)
  return lines.map((line) => {
    const values = cells(line)
    return Object.fromEntries(keys.map((key, index) => [key, values[index]!]))
  })
}

test('o continente ano a ano bate com o CSV publicado, com as posições', () => {
  const rows = csv('chuva-continente-anual.csv')
  const dry = dryRank(mainlandAnnual)
  const wet = wetRank(mainlandAnnual)
  assert.equal(rows.length, mainlandAnnual.length)
  rows.forEach((row, index) => {
    const data = mainlandAnnual[index]!
    assert.equal(Number(row.ano), data.year)
    assert.equal(Number(row.precipitacao_mm), data.mm)
    assert.equal(Number(row.anomalia_1991_2020_mm), data.anomaly)
    assert.equal(Number(row.percentagem_normal), data.pctNormal)
    assert.equal(row.estado === 'provisório', data.provisional)
    assert.equal(Number(row.posicao_mais_seco_desde_1931), dry.get(data.year))
    assert.equal(Number(row.posicao_mais_chuvoso_desde_1931), wet.get(data.year))
  })
})

test('o continente mês a mês bate com o CSV publicado desde 2000', () => {
  const rows = csv('chuva-continente-mensal.csv').filter((row) => Number(row.ano) >= 2000)
  assert.equal(rows.length, mainlandMonthly.length)
  rows.forEach((row, index) => {
    const data = mainlandMonthly[index]!
    assert.equal(Number(row.ano), data.year)
    assert.equal(Number(row.mes), data.month)
    assert.equal(Number(row.precipitacao_mm), data.mm)
    assert.equal(row.estado === 'provisório', data.provisional)
    const normal = mainlandCalendar.find((item) => item.month === data.month)!.normal
    assert.equal(Number(row.normal_1991_2020_mm), normal)
  })
})

test('as tendências batem com o CSV publicado', () => {
  const rows = csv('tendencias-continente.csv')
  const trends = Object.values(summary.mainland.trends)
  assert.equal(rows.length, trends.length)
  for (const row of rows) {
    const [from, to] = row.periodo!.split('-').map(Number)
    const trend = trends.find((item) => item.from === from && item.to === to)!
    assert.ok(trend, row.periodo)
    assert.equal(Number(row.anos), trend.n)
    assert.equal(Number(row.declive_mm_por_decada), Math.round(trend.slopePerDecade * 10) / 10)
    assert.equal(Number(row.ic95_inferior), Math.round(trend.ci95Low * 10) / 10)
    assert.equal(Number(row.ic95_superior), Math.round(trend.ci95High * 10) / 10)
    assert.equal(Number(row.media_mm), Math.round(trend.mean * 10) / 10)
  }
})

test('as normais das cidades batem com o CSV publicado', () => {
  const rows = csv('normais-1991-2020-cidades.csv')
  assert.equal(rows.length, cityNormals.length)
  for (const row of rows) {
    const month = row.mes === 'ano' ? 0 : Number(row.mes)
    const data = cityNormals.find((item) => item.name === row.cidade && item.month === month)
    assert.ok(data, `${row.cidade} ${row.mes}`)
    assert.equal(Number(row.precipitacao_mm), data.mm)
    assert.equal(Number(row.dias_rr_1mm), data.rainDays)
    assert.equal(Number(row.percentagem_dias_chuva), data.pctRainDays)
  }
})

test('as capitais batem com o CSV publicado', () => {
  const rows = csv('capitais-europeias.csv')
  assert.equal(rows.length, capitals.length)
  for (const row of rows) {
    const data = capitals.find((item) => item.period === row.periodo && item.name === row.cidade)
    assert.ok(data, `${row.cidade} ${row.periodo}`)
    assert.equal(Number(row.precipitacao_media_anual_mm), data.mm)
    assert.equal(
      row.dias_rr_1mm_media_anual === '' ? null : Number(row.dias_rr_1mm_media_anual),
      data.rainDays,
    )
    assert.equal(
      row.media_mm_nos_dias_de_chuva === '' ? null : Number(row.media_mm_nos_dias_de_chuva),
      data.wetDayMean,
    )
  }
})

test('as contas do artigo repetem as do gerador', () => {
  const recent = yearsBetween(mainlandAnnual, 2000, 2025)
  assert.equal(recent.length, 26)
  assert.equal(
    Math.round(periodMean(mainlandAnnual, 2000, 2025) * 10) / 10,
    summary.mainland.mean2000to2025,
  )
  assert.equal(
    Math.round(periodMean(mainlandAnnual, 1931, 1990) * 10) / 10,
    summary.mainland.periodMeans['1931-1990'],
  )
  assert.equal(
    Math.round(medianYearToYearChange(recent) * 10) / 10,
    summary.mainland.medianYearToYearChange,
  )
  assert.equal(
    Math.round(slopePerDecade(recent) * 1000) / 1000,
    summary.mainland.trends['2000-2025'].slopePerDecade,
  )
  assert.deepEqual(
    driestYears(mainlandAnnual, 10).map((row) => row.year),
    [...summary.mainland.driest10Since1931],
  )
  assert.equal(
    driestYears(mainlandAnnual, 10).filter((row) => row.year >= 2000).length,
    summary.mainland.driest10In2000to2025,
  )
})

test('os números do texto saem arredondados como no rascunho', () => {
  assert.equal(mm(figures.min.mm), '503 mm')
  assert.equal(mm(figures.max.mm), '1\u00a0098 mm')
  assert.equal(mm(figures.medianChange), '184 mm')
  assert.equal(signedWhole(figures.trend.slopePerDecade), '−18')
  assert.equal(signedWhole(figures.from2001.slopePerDecade), '+7')
  assert.equal(wholePct(figures.belowOld), '13%')
  assert.equal(wholePct(figures.belowBefore), '7%')
  assert.equal(Math.round(figures.diffOld), 126)
  // Secção 3 (rascunho v12): um ano normal, 1991–2020.
  assert.equal(mm(figures.normals.lisbon.mm), '794 mm')
  assert.equal(formatInteger(figures.normals.london.mm), '616')
  assert.equal(formatInteger(figures.normals.lisbon.rainDays), '76')
  assert.equal(formatInteger(figures.normals.london.rainDays), '112')
  assert.equal(oneIn(figures.cities.lisbonYear.pctRainDays), '1 em cada 5')
  assert.equal(oneIn(figures.normals.londonPctDays), '1 em cada 3')
  assert.equal(figures.normals.lisbonMmRank, 12)
  assert.equal(figures.normals.lisbonDaysRank, 13)
  assert.equal(figures.normals.moreMmThanLondon, 15)
  assert.deepEqual(
    figures.normals.perRainDayExceptions.map((row) => row.name),
    ['Roma'],
  )
  assert.equal(figures.normalOverlap, 21)
  assert.equal(figures.sinceDrawDown, 6)
  assert.equal(figures.sinceDrawUp, 2)
  assert.equal(decadeName(figures.wettestDecade.key), 'anos 1960')
  assert.deepEqual(
    figures.recentDriest.map((row) => row.year),
    [2005, 2007, 2017, 2004, 2015, 2012],
  )
  assert.equal(figures.cities.dailyEnd, 2010)
})

test('pequenas contas: sobreposição, abaixo de, cruzar o zero, ordem das cidades', () => {
  assert.equal(overlapYears([2000, 2025], [1991, 2020]), 21)
  assert.equal(overlapYears([1931, 1960], [1991, 2020]), 0)
  assert.equal(Math.round(shareBelow(87, 100) * 100), 13)
  assert.equal(crossesZero({ ci95Low: -1, ci95High: 2 }), true)
  assert.equal(crossesZero({ ci95Low: -3, ci95High: -1 }), false)
  assert.deepEqual(
    citiesByRainDays(cityNormals).map((row) => row.name),
    ['Porto', 'Coimbra', 'Bragança', 'Lisboa', 'Beja', 'Faro'],
  )
  assert.equal(signedWhole(0.2), '0')
})

test('o artigo é uma só página (fluxo 4.0), com Dados e Método, e descarrega todos os CSV', () => {
  assert.deepEqual([...chuvaPost.tabs], ['dados', 'metodo'])
  assert.equal(chuvaPost.byline.workflow, '4.0')
  const published = new Set(chuvaDownloads.map((item) => item.href.split('/').at(-1)))
  const onDisk = readdirSync(`${root.pathname}/data/chuva-portugal`).filter((name) =>
    name.endsWith('.csv'),
  )
  assert.equal(onDisk.length, 16)
  for (const name of onDisk) {
    assert.ok(published.has(name), name)
  }
})
