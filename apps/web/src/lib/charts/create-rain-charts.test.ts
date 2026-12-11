import assert from 'node:assert/strict'
import test from 'node:test'

import { figures } from '../../app/(public)/publicacoes/chuva-portugal/article-data'
import {
  capitalsRain,
  longRainDecades,
  longRainText,
  longRainYears,
  pctFigures,
  rainCalendar,
  rainYearBars,
  trendGroups,
} from '../../app/(public)/publicacoes/chuva-portugal/chart-text'
import {
  barHalfWidth,
  chartKey,
  createPctDecadeBarsPlotOptions,
  createPctYearBarsPlotOptions,
  decadeLabelY,
  decadeNote,
  decadeTick,
  liftedValueLabels,
  longestRunBelow,
  pct,
  pctYearTitle,
  textWidth,
} from './create-annual-rain-chart'
import {
  cityNote,
  cityTitle,
  createCapitalsRainPlotOptions,
  placeLabels,
  visibleCities,
  capitalsWideFrom,
} from './create-capitals-rain-chart'
import { createRainCalendarPlotOptions, spreadLabels } from './create-rain-calendar-chart'
import {
  createTrendWindowsPlotOptions,
  trendDomain,
  trendRows,
  trendTicks,
} from './create-trend-windows-chart'

test('V1: 2000–2025 em % de um ano normal, de 0% a 150%, com a linha dos 100%', () => {
  assert.equal(rainYearBars.rows.length, 26)
  assert.equal(rainYearBars.yMax, 150)
  assert.ok(rainYearBars.rows.every((row) => row.pct < rainYearBars.yMax))
  assert.equal(rainYearBars.normalLabel, 'Ano normal (1991–2020) = 100%')
  const y2005 = rainYearBars.rows.find((row) => row.year === 2005)!
  const y2014 = rainYearBars.rows.find((row) => row.year === 2014)!
  assert.equal(pct(101.49), '101%')
  assert.equal(pct(y2005.pct), '61%')
  assert.equal(pct(y2014.pct), '134%')
  assert.equal(pctYearTitle(y2005), '61% de um ano normal em 2005\n503 mm\ndefinitivo')
  // O rótulo da normal fica no fim da maior sequência de anos abaixo de 100% (2019–2024).
  assert.deepEqual(longestRunBelow(rainYearBars.rows, 100), { length: 6, end: 2024 })
  for (const width of [360, 1100]) {
    const options = createPctYearBarsPlotOptions({ ...rainYearBars, idPrefix: 't' }, { width })
    assert.deepEqual(options.y?.domain, [0, 150])
  }
})

test('V1: a reta tem sempre a faixa, e a chave diz o declive e a margem (N78), igual no telemóvel', () => {
  const trend = rainYearBars.trend!
  assert.equal(trend.points.length, 26)
  assert.ok(trend.points.every((point) => point.low < point.fit && point.fit < point.high))
  assert.equal(trend.label, 'tendência: −2% por década (entre −15% e +11%)')
  assert.equal(trend.short, trend.label)
  assert.deepEqual(
    chartKey(false, 'normal', false, trend).map((line) => line.glyph),
    ['trend'],
  )
  assert.deepEqual(
    chartKey(true, 'normal', false, trend).map((line) => line.glyph),
    ['normal', 'trend'],
  )
})

test('V1: no telemóvel sai o 61% (tocaria nas barras vizinhas); o 134% fica', () => {
  const labels = liftedValueLabels(rainYearBars.rows, [2005, 2014], 10, (row) =>
    textWidth(pct(row.pct), 11),
  )
  assert.equal(labels.find((row) => row.year === 2005)!.lifted, true)
  assert.equal(labels.find((row) => row.year === 2014)!.lifted, false)
})

test('texto (v9): % arredondadas uma só vez a partir dos mm', () => {
  assert.equal(pct(pctFigures.medianChange), '22%')
  assert.deepEqual(
    pctFigures.noOverlap.map((period) => pct(period.pct)),
    ['102%', '99%', '100%'],
  )
  assert.equal(pct(pctFigures.meanRecent), '99%')
  assert.equal(pct(Math.abs(pctFigures.recent.fitted)), '6%')
})

test('barras: no máximo 24 px de largura, sempre com espaço entre elas', () => {
  assert.equal(barHalfWidth(10) * 2 * 10, 7.6)
  assert.equal(barHalfWidth(100) * 2 * 100, 24)
})

test('V2 «Décadas»: uma barra por década, as incompletas riscadas e com nota (N83)', () => {
  const decades = longRainDecades.decades
  assert.equal(decades.length, 10)
  assert.deepEqual(
    decades.map((row) => decadeTick(row, false)),
    ['1931–39', '1940', '1950', '1960', '1970', '1980', '1990', '2000', '2010', '2020–25'],
  )
  assert.deepEqual(
    decades.map((row) => decadeTick(row, true)),
    ['30', '40', '50', '60', '70', '80', '90', '00', '10', '20'],
  )
  // Os valores perto dos 100% assentam por cima da linha tracejada, não em cima dela.
  assert.equal(decadeLabelY(97.4), 100)
  assert.equal(decadeLabelY(101.5), 101.5)
  assert.equal(decadeLabelY(115.2), 115.2)
  assert.equal(decadeNote(decades[0]!, longRainDecades.notes), 'incompleta')
  assert.equal(decadeNote(decades.at(-1)!, longRainDecades.notes), 'incompleta · provisório')
  // Cada % é arredondada uma só vez, a partir dos mm (revisão 4, R5): os anos 2010 têm 101,49% → «101%».
  assert.deepEqual(
    decades.map((row) => pct(row.pct)),
    ['115%', '111%', '113%', '132%', '115%', '105%', '101%', '97%', '101%', '98%'],
  )
  const d2010 = decades.find((row) => row.decade === 2010)!
  assert.ok(Math.abs(d2010.pct - 101.49) < 0.01)
  const d1990 = decades.find((row) => row.decade === 1990)!
  assert.ok(Math.abs(d1990.pct - 100.52) < 0.01)
  const options = createPctDecadeBarsPlotOptions(
    { ...longRainDecades, idPrefix: 't' },
    { width: 360 },
  )
  assert.deepEqual(options.y?.domain, [0, 140])
  assert.equal(longRainText.title, 'Desde os anos 1980, nenhuma década voltou aos níveis de antes')
})

test('V2 «Anos»: 1931–2025 em %, com a reta e a faixa (N84) e os dez mais secos (N85)', () => {
  assert.equal(longRainYears.rows.length, 95)
  assert.equal(longRainYears.marked.length, 10)
  // Sem arredondar duas vezes: estes anos davam um ponto a mais se partissem do valor publicado a uma casa.
  const yearPct = (year: number) => pct(longRainYears.rows.find((row) => row.year === year)!.pct)
  assert.deepEqual([1933, 1934, 1961, 1977].map(yearPct), ['90%', '105%', '125%', '145%'])
  assert.deepEqual(
    [...longRainYears.marked],
    [2005, 2007, 2017, 2004, 1944, 1938, 2015, 1998, 1980, 2012],
  )
  assert.equal(longRainYears.trend!.label, 'tendência: −2,4% por década (entre −4,3% e −0,5%)')
  assert.equal(longRainYears.trend!.short, 'tendência: −2,4%/década (−4,3% a −0,5%)')
  assert.equal(
    longRainText.years.subtitle,
    'Seis dos dez anos mais secos desde 1931 são deste século',
  )
  assert.ok(longRainText.years.caption.includes('2017 e 2004 têm ambos 66%; a ordem vem dos mm.'))
  // O ano mais chuvoso (1963) passa de 184%: o eixo vai até 200%, para nenhuma barra ser cortada.
  assert.ok(longRainYears.rows.every((row) => row.pct <= longRainYears.yMax))
  const options = createPctYearBarsPlotOptions({ ...longRainYears, idPrefix: 't' }, { width: 360 })
  assert.deepEqual(options.y?.domain, [0, 200])
  assert.equal(figures.trendPct.long.ci95High < 0, true)
})

test('V3: onze janelas em dois grupos, numa só escala com o zero dentro', () => {
  const rows = trendRows(trendGroups)
  assert.equal(rows.filter((row) => row.kind === 'window').length, 11)
  assert.equal(rows.filter((row) => row.kind === 'group').length, 2)
  const windows = rows.flatMap((row) => (row.kind === 'window' ? [row] : []))
  assert.equal(windows.filter((row) => row.crosses).length, 9)
  const domain = trendDomain(windows.map((row) => row.trend))
  assert.ok(domain[0] <= -544 && domain[1] >= 255 && domain[0] < 0 && domain[1] > 0)
  assert.ok(trendTicks(domain, false).includes(0))
  for (const width of [360, 900]) {
    const options = createTrendWindowsPlotOptions(trendGroups, { width })
    assert.deepEqual(options.x?.domain, domain)
    assert.ok((options.height ?? 0) > 400)
  }
})

test('V4: 1991–2020, duas camadas, eixos a partir de zero e nomes sem colisões', () => {
  const portugal = capitalsRain.rows.filter((row) => row.layer === 'portugal')
  const europe = capitalsRain.rows.filter((row) => row.layer === 'europe')
  assert.equal(portugal.length, 20)
  // Todas as capitais com `use` entram sozinhas (Roma incluída), Dublin não.
  assert.equal(europe.length, 11)
  assert.ok(europe.some((row) => row.key === 'roma'))
  assert.ok(!europe.some((row) => row.key === 'dublin'))
  assert.ok(!portugal.some((row) => row.key === 'leiria' || row.key === 'viana-do-castelo'))
  const lisbon = capitalsRain.rows.find((row) => row.key === 'lisboa')!
  const london = capitalsRain.rows.find((row) => row.key === 'londres')!
  assert.equal(cityNote(lisbon), 'Lisboa: 794 mm em 76 dias')
  assert.equal(cityNote(london), 'Londres: 616 mm em 112 dias')
  assert.equal(
    cityTitle(lisbon),
    'Lisboa\nEstação: Lisboa, Geofisico\nFonte: normal do IPMA\n794 mm por ano\n76 dias de chuva\n10,5 mm por dia de chuva',
  )
  // Vista por omissão: Lisboa e as 11 capitais; com a caixa, mais as 19 outras cidades portuguesas.
  assert.equal(visibleCities(capitalsRain, false).length, 12)
  assert.equal(visibleCities(capitalsRain, true).length, 31)
  assert.deepEqual(
    visibleCities(capitalsRain, false)
      .filter((row) => row.layer === 'portugal')
      .map((row) => row.key),
    ['lisboa'],
  )
  // Os eixos não mudam com a caixa: os pontos não saltam.
  for (const width of [328, 360, 560, 720, 900]) {
    for (const showOthers of [false, true]) {
      const options = createCapitalsRainPlotOptions(capitalsRain, { width }, showOthers)
      assert.deepEqual(options.x?.domain, [0, 150])
      assert.deepEqual(options.y?.domain, [0, 1500])
    }
  }
  // Uma etiqueta que não cabe fica de fora em vez de tapar outra.
  const placed = placeLabels({
    points: [
      { key: 'a', x: 50, y: 50, r: 5 },
      { key: 'b', x: 60, y: 50, r: 5 },
    ],
    labels: [
      { key: 'a', text: 'Aaaa', bold: false },
      { key: 'b', text: 'Bbbb', bold: false },
    ],
    bounds: { left: 0, right: 90, top: 42, bottom: 58 },
    reserved: [],
    fontSize: 12,
  })
  assert.equal(placed.length, 1)
})

/** Os nomes colocados por V4 numa largura e numa vista (caixa desmarcada ou marcada). */
function v4Labels(width: number, showOthers: boolean) {
  const options = createCapitalsRainPlotOptions(capitalsRain, { width }, showOthers)
  const texts = (options.marks ?? []).flatMap((mark) => {
    const data = (mark as { data?: unknown }).data
    return Array.isArray(data) &&
      data.every((item) => item && typeof item === 'object' && 'box' in item && 'key' in item)
      ? (data as {
          key: string
          box: { left: number; right: number; top: number; bottom: number }
        }[])
      : []
  })
  return texts
}

const v4Expected = {
  narrow: {
    base: ['lisboa', 'londres', 'amesterdao', 'madrid'],
    withOthers: ['lisboa', 'londres', 'amesterdao', 'madrid', 'braga', 'faro', 'horta'],
  },
  wide: {
    base: ['lisboa', 'londres', 'paris', 'berlim', 'amesterdao', 'madrid', 'roma'],
    withOthers: [
      'lisboa',
      'londres',
      'paris',
      'berlim',
      'amesterdao',
      'madrid',
      'roma',
      'braga',
      'faro',
      'horta',
      'ponta-delgada',
      'funchal',
      'porto',
    ],
  },
}

test('V4: nos dois estados da caixa, os nomes pedidos cabem de 328 a 900 px, sem sobreposição nem sair do gráfico', () => {
  for (const showOthers of [false, true]) {
    const state = showOthers ? 'withOthers' : 'base'
    for (const width of [328, 360, 400, 480, 559, 560, 640, 720, 800, 900]) {
      const labels = v4Labels(width, showOthers)
      const keys = labels.map((label) => label.key)
      const expected = width < capitalsWideFrom ? v4Expected.narrow[state] : v4Expected.wide[state]
      assert.deepEqual(
        [...keys].sort(),
        [...expected].sort(),
        `nomes ${state} a ${width} px: ${keys.join()}`,
      )
      labels.forEach((a, i) => {
        assert.ok(
          a.box.left >= 0 && a.box.right <= width,
          `${a.key} sai do gráfico a ${width} px (${state})`,
        )
        labels.slice(i + 1).forEach((b) => {
          const touch =
            a.box.left < b.box.right &&
            b.box.left < a.box.right &&
            a.box.top < b.box.bottom &&
            b.box.top < a.box.bottom
          assert.ok(!touch, `${a.key} e ${b.key} sobrepõem-se a ${width} px (${state})`)
        })
      })
    }
  }
})

test('V5: uma linha por cidade e mês, nomes afastados na ponta e a anotação de Faro em julho', () => {
  const months = rainCalendar.rows.filter((row) => row.month > 0)
  assert.equal(months.length, rainCalendar.cityOrder.length * 12)
  // A anotação direta responde à pergunta do texto: os dias de chuva em Faro em julho.
  assert.deepEqual(rainCalendar.note, { city: 'faro', month: 7, text: '0,2 dias' })
  for (const width of [360, 800]) {
    const options = createRainCalendarPlotOptions(rainCalendar.rows, rainCalendar.cityOrder, {
      width,
    })
    assert.deepEqual(options.x?.domain, [1, 12])
    assert.equal((options.y?.domain as number[])[0], 0)
  }
  // Dois valores quase iguais ficam, no mínimo, 15 px afastados.
  const spread = spreadLabels(
    [
      { city: 'a', value: 8 },
      { city: 'b', value: 8.1 },
      { city: 'c', value: 14 },
    ],
    20,
    15,
  )
  assert.ok(spread.get('b')! - spread.get('a')! >= 0.75 - 1e-9)
  assert.ok(spread.get('c')! - spread.get('b')! >= 0.75 - 1e-9)
})
