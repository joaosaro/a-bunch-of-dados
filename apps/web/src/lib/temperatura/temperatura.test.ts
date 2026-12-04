import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'

import {
  figures,
  spiral,
  spiralAxis,
  temperaturaDownloads,
  temperaturaPost,
} from '../../app/(public)/publicacoes/temperatura-portugal/article-data'
import {
  annualNormal,
  monthlyAnomalies,
  monthlySeries,
  normal1991to2020,
  periodChanges,
  recentMonths,
  stationNormals,
  summary,
} from '../../app/(public)/publicacoes/temperatura-portugal/temperatura-portugal-data'
import { warmingBars, yearPosition } from '../charts/create-warming-by-month-chart'
import { clampRevealYear, radiusOf, spiralModel, visibleCount } from '../charts/year-spiral'
import { formatDecimal, formatList } from '../format'
import {
  changeDomain,
  decadeLabels,
  decadeRows,
  degrees,
  highestMonthly,
  monthName,
  monthsOf,
  periodsOfView,
  seriesTitle,
  untilYearText,
  signedDecimal,
  viewLabel,
  warmedMore,
  yearGrid,
} from './temperatura'

const root = new URL('../../../public', import.meta.url)

/** CSV simples: só os campos entre aspas podem ter vírgulas. */
function csv(name: string) {
  const [head, ...lines] = readFileSync(
    `${root.pathname}/data/temperatura-portugal/${name}`,
    'utf8',
  )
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

test('as diferenças das duas vistas batem com o CSV publicado', () => {
  const rows = csv('diferencas-periodos.csv')
  assert.equal(rows.length, periodChanges.length)
  rows.forEach((row, index) => {
    const data = periodChanges[index]!
    assert.equal(row.vista, data.view)
    assert.equal(row.mes === 'ano' ? 0 : Number(row.mes), data.month)
    assert.equal(Number(row.dif_tmax_c), data.tmax)
    assert.equal(Number(row.dif_tmin_c), data.tmin)
    assert.equal(Number(row.dif_tmed_c), data.tmed)
  })
})

test('o ano normal bate com o CSV publicado', () => {
  const rows = csv('normal-1991-2020-continente.csv')
  assert.equal(rows.length, 12)
  rows.forEach((row, index) => {
    const data = normal1991to2020[index]!
    assert.equal(Number(row.tmax_media_c), data.tmax)
    assert.equal(Number(row.tmed_c), data.tmed)
    assert.equal(Number(row.tmin_media_c), data.tmin)
    assert.equal(Number(row.amplitude_c), data.range)
  })
  assert.equal(
    Math.max(...rows.map((row) => Number(row.maior_diferenca_c))),
    summary.normalMaxMonthlyDiff,
  )
})

test('Bragança, Faro e o ano em curso batem com os CSV publicados', () => {
  const stations = csv('normais-estacoes-1991-2020.csv')
  assert.equal(new Set(stations.map((row) => row.estacao)).size, summary.stationCount)
  for (const station of [figures.stations.north, figures.stations.south]) {
    const row = stations.find((r) => r.estacao === station.station && Number(r.mes) === 8)!
    assert.equal(Number(row.tmax_media_c), station.tmax)
    assert.equal(Number(row.tmin_media_c), station.tmin)
  }
  assert.ok(stationNormals.length > 0)

  const year = csv('temperatura-continente-anual.csv').find(
    (row) => Number(row.ano) === figures.thisYear.year,
  )!
  assert.equal(Number(year.tmed_jan_out_c), figures.thisYear.tmed)
  assert.equal(Number(year.meses), figures.thisYear.months)

  const monthly = csv('temperatura-continente-mensal.csv')
  for (const month of recentMonths) {
    const row = monthly.find((r) => Number(r.ano) === month.year && Number(r.mes) === month.month)!
    assert.equal(Number(row.tmax_media_c), month.tmax)
    assert.equal(Number(row.anomalia_tmax_9120_c), month.anomalyTmax)
    assert.equal(Number(row.anomalia_tmed_9120_c), month.anomalyTmed)
    assert.equal(Number(row.anomalia_tmin_9120_c), month.anomalyTmin)
    assert.equal(row.estado, month.provisional ? 'provisório' : 'definitivo')
  }
})

test('a normal anual do boletim de 2025 bate com o CSV de comparação', () => {
  const rows = csv('boletins-anuais-comparacao.csv').filter((row) => row.ano === '2025')
  const diffs = rows.map(
    (row) =>
      Number(row.normal_anual_implicita_c) -
      annualNormal[row.variavel as keyof typeof annualNormal],
  )
  assert.equal(Number(Math.min(...diffs).toFixed(2)), figures.normalCheck.annual.minDiff)
  assert.equal(Number(Math.max(...diffs).toFixed(2)), figures.normalCheck.annual.maxDiff)
  assert.equal(
    Number(rows.filter((row) => row.variavel === 'tmed').at(-1)!.normal_anual_implicita_c),
    figures.normalCheck.annual.tmed,
  )
})

// Os valores que o rascunho aprovado escreve, tal como a página os formata.
test('os números do texto são os do rascunho', () => {
  const { long, normal, cycle, stations, thisYear } = figures
  assert.equal(viewLabel(long.view), '1931–1960 → 2016–2025')
  assert.equal(viewLabel(normal.view), '1961–1990 → 1991–2020')
  assert.deepEqual([formatDecimal(long.year.tmax), formatDecimal(long.year.tmin)], ['1,9', '0,7'])
  assert.equal(formatDecimal(long.largestMax.tmax), '2,8')
  assert.equal(monthName(long.largestMax.month), 'maio')
  assert.equal(formatDecimal(long.smallestMax[0]!.tmax), '1,2')
  assert.equal(formatList(long.smallestMax.map((row) => monthName(row.month))), 'novembro e março')
  assert.equal(monthName(long.smallestMin.month), 'março')
  assert.equal(signedDecimal(long.smallestMin.tmin), '−0,3')
  assert.deepEqual(
    [signedDecimal(normal.year.tmax), signedDecimal(normal.year.tmin)],
    ['+0,9', '+0,4'],
  )
  assert.equal(monthName(normal.smallestMin.month), 'fevereiro')
  assert.equal(signedDecimal(normal.smallestMin.tmin), '−0,5')
  assert.equal(long.to.years, 10)
  assert.equal(normal.to.years, 30)
  assert.equal(figures.windows.cited.text, '1971–2000')
  assert.deepEqual(
    figures.windows.minAhead.filter((window) => window.years === 30).map((window) => window.text),
    ['1961–1990', '1971–2000'],
  )
  assert.deepEqual(
    [monthName(cycle.widest.month), monthName(cycle.narrowest.month)],
    ['agosto', 'dezembro'],
  )
  assert.deepEqual(
    [formatDecimal(cycle.widest.range), formatDecimal(cycle.narrowest.range)],
    ['14,0', '8,3'],
  )
  assert.deepEqual(
    [cycle.max.min.tmax, cycle.max.max.tmax, cycle.min.min.tmin, cycle.min.max.tmin].map((v) =>
      formatDecimal(v),
    ),
    ['13,4', '29,9', '4,7', '15,9'],
  )
  assert.equal(degrees(cycle.annual.tmed), '15,6 °C')
  assert.deepEqual(
    [stations.north.tmax, stations.south.tmax, stations.north.tmin, stations.south.tmin].map((v) =>
      formatDecimal(v),
    ),
    ['29,6', '29,2', '14,0', '19,9'],
  )
  assert.deepEqual(
    [thisYear.tmed, thisYear.difference, thisYear.normalTmed].map((v) => formatDecimal(v)),
    ['17,9', '1,3', '16,5'],
  )
  assert.equal(figures.last.text, 'outubro de 2026')
  assert.equal(formatList(figures.missingMonths), 'novembro e dezembro')
  assert.equal(figures.series.endText, 'outubro de 2020')
  assert.equal(figures.series.bulletinsStartText, 'novembro de 2020')
})

test('a comparação: resposta, escala comum e barras', () => {
  assert.equal(warmedMore(figures.long.year), 1)
  assert.equal(warmedMore({ tmax: 0.2, tmin: 0.9 }), -1)
  assert.equal(warmedMore({ tmax: 0.41, tmin: 0.44 }), 0)
  assert.deepEqual(changeDomain(periodChanges), [-0.6, 3])
  assert.equal(periodsOfView(figures.long.view).from.years, 30)
  const bars = warmingBars([figures.long.year])
  assert.deepEqual(
    bars.map((bar) => bar.series),
    ['tmax', 'tmin'],
  )
  assert.equal(bars[0]!.x2, yearPosition)
})

test('o resumo não responde à pergunta e os ficheiros existem', () => {
  assert.doesNotMatch(
    `${temperaturaPost.title} ${temperaturaPost.summary}`,
    /mais (os dias|de dia do que)|°C/,
  )
  assert.equal(temperaturaPost.dataPeriod, '1931 – outubro de 2026')
  for (const { href } of temperaturaDownloads) {
    assert.ok(existsSync(`${root.pathname}${href}`), href)
  }
  assert.ok(existsSync(`${root.pathname}${temperaturaPost.image.src}`))
})

test('a série mensal da espiral e da tabela 4 bate com o CSV publicado', () => {
  const rows = csv('temperatura-continente-mensal.csv')
  assert.equal(monthlySeries.length, rows.length)
  assert.equal(monthlySeries.length, 1150)
  rows.forEach((row, index) => {
    const data = monthlySeries[index]!
    assert.deepEqual(
      [data.year, data.month, data.tmax, data.tmed, data.tmin, data.provisional],
      [
        Number(row.ano),
        Number(row.mes),
        Number(row.tmax_media_c),
        Number(row.tmed_c),
        Number(row.tmin_media_c),
        row.estado === 'provisório',
      ],
    )
  })
})

test('a espiral: anomalias face a 1931–1960, escala −4,5 a +7,5 °C com raio de base declarado', () => {
  assert.equal(formatDecimal(highestMonthly(monthlySeries), 2), '33,34')
  assert.deepEqual(
    [spiral.min, spiral.max, spiral.ANOMALY_AXIS_OFFSET, spiralAxis],
    [-4.5, 7.5, 3, -7.5],
  )
  // O círculo 0 fica a 37,5 % do intervalo, não a meio; a 50 % do raio máximo; −4,5 °C a 20 % do raio máximo.
  const scale = { base: spiralAxis, max: spiral.max }
  assert.equal((spiral.reference - spiral.min) / (spiral.max - spiral.min), 0.375)
  assert.equal(radiusOf(spiral.reference, scale), 0.5)
  assert.equal(radiusOf(spiral.min, scale), 0.2)
  // A distância de cada ponto ao círculo 0 é a anomalia, à mesma escala em todos os pontos e nas três séries.
  const zero = radiusOf(spiral.reference, scale)
  for (const key of ['tmax', 'tmed', 'tmin'] as const) {
    const model = spiralModel(monthsOf(monthlyAnomalies, key), { height: 4, scale })
    for (const point of model.points) {
      assert.ok(Math.abs((point.r - zero) * (spiral.max - spiralAxis) - point.value) < 1e-9)
    }
  }
  assert.deepEqual([figures.spiral.anomalies.min, figures.spiral.anomalies.max], [-4.268, 7.258])
  const rows = csv('anomalias-1931-1960-mensal.csv')
  assert.equal(rows.length, monthlyAnomalies.length)
  rows.forEach((row, index) => {
    const data = monthlyAnomalies[index]!
    assert.equal(`${data.year}-${data.month}`, `${row.ano}-${row.mes}`)
    for (const [key, column] of [
      ['tmax', 'anomalia_tmax_c'],
      ['tmed', 'anomalia_tmed_c'],
      ['tmin', 'anomalia_tmin_c'],
    ] as const) {
      assert.ok(Math.abs(data[key] - Number(row[column])) <= 0.0051, `${row.ano}-${row.mes} ${key}`)
    }
    assert.equal(data.provisional, row.estado === 'provisório')
  })
  // A anomalia é o valor menos a média do mesmo mês em 1931–1960 (com a série publicada, a duas casas).
  for (const month of [1, 7]) {
    const base = monthlySeries.filter((row) => row.month === month && row.year <= 1960)
    const mean = base.reduce((sum, row) => sum + row.tmax, 0) / base.length
    const row = monthlySeries.find((item) => item.year === 2000 && item.month === month)!
    const anomaly = monthlyAnomalies.find((item) => item.year === 2000 && item.month === month)!
    assert.ok(Math.abs(row.tmax - mean - anomaly.tmax) < 0.01, `mês ${month}`)
  }
  assert.deepEqual(monthsOf(monthlyAnomalies, 'tmin')[0], {
    year: 1931,
    month: 1,
    value: monthlyAnomalies[0]!.tmin,
    provisional: false,
  })
  const decades = decadeLabels(figures.spiral.decades, 'tmax', {
    firstYear: 1931,
    lastYear: 2026,
    lastMonth: 10,
  })
  assert.equal(decades[0]!.label, '1931–39 −0,5 °C')
  assert.equal(decades[1]!.label, '1940–49 +0,5 °C')
  assert.equal(decades.at(-1)!.label, '2020–out. 2026 +2,2 °C')
  // Uma casa a partir do valor sem arredondar (revisão 7, B1): +1,4498 → +1,4; +0,0456 → 0,0, sem sinal.
  assert.equal(decades[8]!.label, '2010–19 +1,4 °C')
  const minima = decadeLabels(figures.spiral.decades, 'tmin', {
    firstYear: 1931,
    lastYear: 2026,
    lastMonth: 10,
  })
  assert.equal(minima[2]!.label, '1950–59 0,0 °C')
  const all = (['tmax', 'tmed', 'tmin'] as const).flatMap((key) =>
    decadeLabels(figures.spiral.decades, key, { firstYear: 1931, lastYear: 2026, lastMonth: 10 }),
  )
  assert.ok(
    all.every((item) => !/[+−-]0,0 /.test(item.label)),
    'sem «+0,0» nem «−0,0»',
  )
  assert.deepEqual([decades[0]!.from, decades[0]!.years], [1931, 9])
  // A frase depois da espiral: anos 1990 e 2020–2026.
  const nineties = figures.spiral.decades.find((row) => row.decade === spiral.togetherUntil)!
  const last = figures.spiral.decades.at(-1)!
  assert.deepEqual(
    [
      formatDecimal(nineties.tmax),
      formatDecimal(nineties.tmin),
      signedDecimal(last.tmax),
      signedDecimal(last.tmin),
    ],
    ['0,8', '0,7', '+2,2', '+1,0'],
  )
  // A frase da legenda de cada série.
  const extremes = figures.spiral.extremes
  assert.deepEqual(
    [extremes.tmax, extremes.tmed, extremes.tmin].map((item) => [
      signedDecimal(item.min),
      signedDecimal(item.max),
    ]),
    [
      ['−3,9', '+7,3'],
      ['−4,1', '+4,4'],
      ['−4,3', '+4,9'],
    ],
  )
  assert.equal(seriesTitle('tmax'), 'Média das máximas de cada mês')
  assert.equal(seriesTitle('tmed'), 'Temperatura média de cada mês')
  assert.equal(seriesTitle('tmin'), 'Média das mínimas de cada mês')
  assert.equal(`${figures.spiral.first.year}-${figures.spiral.first.month}`, '1931-1')
  assert.equal(figures.last.text, 'outubro de 2026')
})

test('tabela 4: uma linha por ano, 2026 só até outubro, provisórios desde novembro de 2020', () => {
  const grid = yearGrid(monthlySeries, 'tmax')
  assert.equal(grid.length, 96)
  assert.equal(grid[0]!.year, 1931)
  const last = grid.at(-1)!
  assert.equal(last.year, 2026)
  assert.deepEqual(
    last.months.map((cell) => cell !== null),
    [...Array.from({ length: 10 }, () => true), false, false],
  )
  const y2020 = grid.find((row) => row.year === 2020)!
  assert.deepEqual(
    y2020.months.map((cell) => cell!.provisional),
    [...Array.from({ length: 10 }, () => false), true, true],
  )
  assert.equal(grid.flatMap((row) => row.months).filter((cell) => cell?.provisional).length, 72)
})

test('tabela de todos os meses em diferenças: com sinal, provisórios assinalados', () => {
  const grid = yearGrid(monthlyAnomalies, 'tmax')
  assert.equal(grid.length, 96)
  assert.equal(grid.at(-1)!.months.filter((cell) => cell !== null).length, 10)
  assert.equal(signedDecimal(grid[0]!.months[0]!.value, 2), '+0,46')
})

test('barra «Até ao ano»: décadas completas com número, a em curso sem número', () => {
  const period = { firstYear: 1931, lastYear: 2026, lastMonth: 10 }
  const at = (year: number) =>
    decadeRows(figures.spiral.decades, 'tmed', period, year).map((row) => row.label)
  assert.deepEqual(at(1975), [
    '1931–39 −0,4 °C',
    '1940–49 +0,4 °C',
    '1950–59 0,0 °C',
    '1960–69 +0,1 °C',
    '1970–… (em curso)',
  ])
  assert.deepEqual(at(1931), ['1931–… (em curso)'])
  assert.deepEqual(at(1939).at(-1), '1931–39 −0,4 °C')
  assert.equal(at(1979).at(-1), '1970–79 −0,3 °C')
  assert.equal(at(2025).at(-1), '2020–… (em curso)')
  assert.equal(at(2026).at(-1), '2020–out. 2026 +1,6 °C')
  assert.equal(at(2026).length, 10)
  assert.ok(at(2026).every((label) => !label.includes('em curso')))
  assert.equal(untilYearText(1975, period), 'até 1975')
  assert.equal(untilYearText(2026, period), 'até outubro de 2026, provisório')
})

test('barra «Até ao ano»: nunca tira 1931 nem passa de 2026', () => {
  assert.equal(clampRevealYear(1900, 1931, 2026), 1931)
  assert.equal(clampRevealYear(1931, 1931, 2026), 1931)
  assert.equal(clampRevealYear(1975.4, 1931, 2026), 1975)
  assert.equal(clampRevealYear(2100, 1931, 2026), 2026)
  assert.equal(clampRevealYear(Number.NaN, 1931, 2026), 2026)
  const model = spiralModel(monthsOf(monthlyAnomalies, 'tmed'), {
    height: 4,
    scale: { base: spiralAxis, max: spiral.max },
  })
  assert.equal(
    visibleCount(model.points, clampRevealYear(1900, 1931, 2026)),
    12,
    'a volta de 1931 fica',
  )
  assert.equal(visibleCount(model.points, 2026), 1150)
})
