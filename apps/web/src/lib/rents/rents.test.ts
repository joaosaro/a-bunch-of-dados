import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import {
  burden,
  figures,
  leaseShareSeries,
  rentsDownloads,
  medianFlowSeries,
  stockFlowSeries,
  stockShareSeries,
  wageEuroSeries,
} from '../../app/(public)/publicacoes/rendas-evolucao/article-data'
import {
  flowLinkYear,
  flowRises,
  inferenceTests,
  inferredMedians,
  inferredStock,
  localWages,
  medianStock,
  medianTests,
  newLeaseBurden,
  newLeaseRentsByYear,
  recentLeaseRises,
  stockRents,
  wageEstimate,
} from '../../app/(public)/publicacoes/rendas-evolucao/rents-wages-data'
import {
  burdenBars,
  rentPlaces,
  rise,
  riseVerdict,
  signedPct,
  stockAndFlow,
  stockShares,
  wholeShare,
} from './rents'

const root = new URL('../../../public', import.meta.url)

/** CSV simples: só os campos entre aspas podem ter vírgulas. */
function csv(href: string) {
  const [head, ...lines] = readFileSync(`${root.pathname}${href}`, 'utf8').trim().split(/\r?\n/)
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
const data = (name: string) => csv(`/data/rendas-evolucao/${name}`)

test('signedPct e wholeShare arredondam e usam o sinal tipográfico', () => {
  assert.equal(signedPct(1.717), '+172%')
  assert.equal(signedPct(-0.034), '−3%')
  assert.equal(signedPct(0.001), '0%')
  assert.equal(wholeShare(0.6228), '62%')
})

test('só há veredito quando o salário fica fora da margem', () => {
  const base = {
    place: 'Lisboa',
    from: 2001,
    to: 2021,
    realRise: 0.5,
    realRiseLow: 0.2,
    realRiseHigh: 1,
  } as const
  assert.equal(riseVerdict({ ...base, realWageRise: 0.1 }), 'above')
  assert.equal(riseVerdict({ ...base, realWageRise: 0.6 }), 'within')
  assert.equal(riseVerdict({ ...base, realWageRise: 0.2 }), 'within')
  assert.equal(riseVerdict({ ...base, realWageRise: 1.2 }), 'below')
})

const wage = (year: number, mean: number, realMean: number, estimated = false) =>
  ({
    place: 'Braga',
    year,
    mean,
    realMean,
    kind: estimated ? 'estimativa' : 'observado',
  }) as const

test('stockShares reparte os 14 salários por 12 meses e ignora anos sem salário', () => {
  const rents = [
    { place: 'Braga', year: 2001, rent: 100, realRent: 280, kind: 'observado' },
    { place: 'Braga', year: 2002, rent: 150, realRent: 300, kind: 'estimativa' },
  ] as const
  const shares = stockShares(rents, [wage(2001, 1000, 1200)], {
    from: 2001,
    to: 2002,
    paymentsPerYear: 14,
  })
  assert.deepEqual(shares, [{ place: 'Braga', year: 2001, value: 0.2, estimated: false }])
})

test('a parte do salário no gráfico é a dos dados publicados', () => {
  for (const census of stockRents.filter((row) => [2001, 2011, 2021].includes(row.year))) {
    const shown = stockShareSeries.find((p) => p.place === census.place && p.year === census.year)!
    assert.equal(shown.estimated, false)
    assert.ok(Math.abs(shown.value - census.shareOfMean!) < 1e-3, `${census.place} ${census.year}`)
  }
})

test('em euros, a renda a dividir pelo salário dá a parte do salário dos outros separadores', () => {
  for (const share of stockShareSeries) {
    const rent = stockRents.find((r) => r.place === share.place && r.year === share.year)!
    const salary = wageEuroSeries.find((w) => w.place === share.place && w.year === share.year)!
    assert.ok(Math.abs(rent.realRent / salary.euros - share.value) < 1e-9)
  }
  assert.deepEqual(
    [Math.min, Math.max].map((pick) => pick(...wageEuroSeries.map((w) => w.year))),
    [2001, 2025],
  )
})

test('stockAndFlow muda de metodologia no ano de ligação, sem as emendar', () => {
  const lease = (year: number, method: string) =>
    ({ place: 'Faro', year, method, rent: 400, realRent: 500 }) as const
  const series = stockAndFlow(
    [],
    [lease(2019, 'a'), lease(2020, 'a'), lease(2021, 'a'), lease(2020, 'b'), lease(2021, 'b')],
    { from: 2001, link: 2020, old: 'a', current: 'b', basis: 'real' },
  )
  assert.deepEqual(
    [series.old, series.current].map((points) => points.map((point) => point.year)),
    [
      [2019, 2020],
      [2020, 2021],
    ],
  )
  assert.equal(series.current[0]!.euros, 500)
})

test('burdenBars ordena os locais pelo peso no salário mediano e ignora os que não têm mediana', () => {
  const row = (place: 'Faro' | 'Braga' | 'Porto', year: number, median: number | null) => ({
    place,
    year,
    method: 'b',
    rent: 500,
    shareOfMean: 0.3,
    shareOfMedian: median,
  })
  const bars = burdenBars(
    [
      row('Faro', 2021, 0.3),
      row('Faro', 2024, 0.4),
      row('Braga', 2021, 0.4),
      row('Braga', 2024, 0.5),
      row('Porto', 2021, null),
      row('Porto', 2024, 0.9),
    ],
    { method: 'b', from: 2021, to: 2024 },
  )
  assert.deepEqual(
    bars.map((bar) => `${bar.place} ${bar.wage}`),
    ['Braga median', 'Braga mean', 'Faro median', 'Faro mean'],
  )
})

test('os dados da página batem com os CSV publicados', () => {
  const stock = data('stock-renda-media-censos.csv')
  assert.equal(stock.length, stockRents.length)
  stock.forEach((row, index) => {
    const item = stockRents[index]!
    assert.deepEqual(
      [row.local, Number(row.ano), Number(row.renda_media_eur_mes), row.tipo],
      [item.place, item.year, item.rent, item.kind],
    )
  })
  const flow = data('fluxo-renda-mediana-m2-anual.csv')
  assert.equal(flow.length, newLeaseRentsByYear.length)
  flow.forEach((row, index) => {
    const item = newLeaseRentsByYear[index]!
    assert.deepEqual(
      [row.local, Number(row.ano), row.metodologia, Number(row.renda_mediana_eur_m2)],
      [item.place, item.year, item.method, item.median],
    )
  })
  const rises = data('fluxo-contratos-recentes-subida-2001-2021.csv')
  rises.forEach((row, index) => {
    const item = recentLeaseRises[index]!
    assert.deepEqual(
      [
        row.local,
        Number(row.subida_renda_mediana),
        Number(row.subida_minima_pelos_escaloes),
        Number(row.subida_maxima_pelos_escaloes),
        Number(row.subida_ganho_medio),
      ],
      [item.place, item.rise, item.riseLow, item.riseHigh, item.wageRise],
    )
  })
  const weight = data('peso-contrato-novo-70m2.csv')
  assert.equal(weight.length, newLeaseBurden.length)
  weight.forEach((row, index) => {
    const item = newLeaseBurden[index]!
    assert.equal(Number(row.pct_salario_medio_x14_12), item.shareOfMean)
    assert.equal(
      row.pct_salario_mediano_x14_12 === '' ? null : Number(row.pct_salario_mediano_x14_12),
      item.shareOfMedian,
    )
  })
})

test('os CSV novos batem com os dados da página', () => {
  const linked = data('fluxo-subida-2017-2025-encadeada.csv')
  for (const item of flowRises) {
    const options = linked.filter((row) => row.local === item.place)
    const real = options.map((row) => Number(row.subida_real))
    assert.deepEqual([Math.min(...real), Math.max(...real)], [item.realRiseLow, item.realRiseHigh])
    assert.equal(
      Number(options.find((row) => row.ano_de_ligacao === String(flowLinkYear))!.subida_real),
      item.realRise,
    )
  }
})

test('a subida encadeada é a da antiga até 2020 vezes a da atual depois', () => {
  const at = (place: string, year: number, method: string) =>
    newLeaseRentsByYear.find(
      (row) => row.place === place && row.year === year && row.method === method,
    )!.median
  for (const item of flowRises) {
    const before =
      at(item.place, 2020, 'Metodologia 2021') / at(item.place, 2017, 'Metodologia 2021')
    const after =
      at(item.place, 2025, 'Metodologia 2026') / at(item.place, 2020, 'Metodologia 2026')
    assert.ok(Math.abs(before * after - 1 - item.rise) < 1e-4, item.place)
  }
})

test('o salário de 2025 é o de 2024 com a subida nacional, marcado como estimativa, e o erro bate com o teste', () => {
  const growth = wageEstimate.payAfter / wageEstimate.payBefore
  for (const place of rentPlaces) {
    const at = (year: number) => localWages.find((row) => row.place === place && row.year === year)!
    assert.ok(Math.abs(at(2025).mean / at(2024).mean - growth) < 1e-4, place)
    assert.ok(Math.abs(at(2025).median! / at(2024).median! - growth) < 1e-4, place)
    assert.deepEqual([at(2025).kind, at(2025).medianKind], ['estimativa', 'estimativa'])
  }
  const errors = (measure: string) =>
    data('salario-2025-teste-do-metodo.csv')
      .filter((row) => row.salario === measure && row.local !== 'Continente')
      .map((row) => Math.abs(Number(row.erro)))
  assert.equal(Math.max(...errors('médio')), wageEstimate.meanMaxError)
  assert.equal(Math.max(...errors('mediano')), wageEstimate.medianMaxError)
})

test('descontar a inflação não muda quem subiu mais', () => {
  for (const row of recentLeaseRises) {
    assert.equal(row.rise > row.wageRise, row.realRise > row.realWageRise, row.place)
    assert.ok(row.realRiseLow <= row.realRise && row.realRise <= row.realRiseHigh, row.place)
  }
  for (const row of flowRises) {
    assert.ok(row.rise > row.wageRise && row.realRise > row.realWageRise, row.place)
  }
})

test('os números do texto são os do dossier', () => {
  const f = figures
  const whole = (value: number) => Math.round(value)
  // N239, N245, N287, N293; N240, N246, N288, N294
  assert.deepEqual(
    [f.stock.portugal, f.stock.lisbon].map((row) =>
      [row.first.realRent, row.last.realRent, row.newLease, row.latestLease].map(whole),
    ),
    [
      [198, 394, 521, 650],
      [190, 555, 936, 1182],
    ],
  )
  // N192, N27, N45
  assert.equal(signedPct(f.stock.portugal.rent), '+99%')
  assert.equal(wholeShare(f.stock.portugal.wage), '22%')
  assert.equal(signedPct(f.stock.portugal.nominalRent), '+172%')
  assert.equal(signedPct(f.stock.portugal.nominalWage), '+67%')
  // N80, N251, N252
  assert.deepEqual(
    [wholeShare(f.stock.newShare), whole(f.stock.newMean), whole(f.stock.oldMean)],
    ['65%', 487, 223],
  )
  // N269, N270, N273, N281
  assert.deepEqual(
    [
      f.flow.portugal.realRise,
      f.flow.portugal.realWageRise,
      f.flow.braga.realRise,
      f.flow.lisbon.realRise,
    ].map(wholeShare),
    ['70%', '22%', '79%', '44%'],
  )
  // N341, N342, N305, N306
  assert.deepEqual(
    [
      f.burden.first.portugal,
      f.burden.first.lisbon,
      f.burden.portugal.shareOfMean,
      f.burden.lisbon.shareOfMean,
    ].map(wholeShare),
    ['23%', '37%', '33%', '45%'],
  )
  // N383, N384, e o mesmo acerto com a diferença de 2024
  assert.deepEqual(
    [
      f.burden.firstAdjusted.portugal,
      f.burden.firstAdjusted.lisbon,
      f.burden.firstAdjustedLate.portugal,
      f.burden.firstAdjustedLate.lisbon,
    ].map(wholeShare),
    ['24%', '37%', '25%', '37%'],
  )
  // N299–N306
  assert.deepEqual(
    [
      f.burden.lisbon.shareOfMedian!,
      f.burden.porto.shareOfMedian!,
      f.burden.others.low,
      f.burden.others.high,
      f.burden.lisbon.shareOfMean,
    ].map(wholeShare),
    ['61%', '55%', '39%', '47%', '45%'],
  )
})

test('os gráficos têm os seis locais e nenhuma linha mistura metodologias', () => {
  assert.equal(new Set(burden.map((bar) => bar.place)).size, rentPlaces.length)
  for (const place of rentPlaces) {
    for (const basis of ['real', 'nominal'] as const) {
      const ends = (points: readonly { place: string; year: number }[]) => {
        const years = points.filter((p) => p.place === place).map((p) => p.year)
        return [years[0], years.at(-1)]
      }
      const census = stockFlowSeries[basis].stock.filter((p) => p.place === place && !p.estimated)
      assert.deepEqual(
        census.map((p) => p.year),
        [2001, 2011, 2021],
      )
      assert.deepEqual(ends(stockFlowSeries[basis].stock), [2001, 2021])
      assert.deepEqual(ends(stockFlowSeries[basis].old), [2017, 2020])
      assert.deepEqual(ends(stockFlowSeries[basis].current), [2020, 2025])
    }
  }
  assert.equal(rise(100, 172), 0.72)
})

test('a inferência de 2025 bate com o CSV, está arredondada e vem marcada como inferência', () => {
  const rows = data('stock-2025-inferencia.csv')
  assert.equal(rows.length, rentPlaces.length)
  rows.forEach((row, index) => {
    const item = inferredStock[index]!
    assert.deepEqual(
      [row.local, Number(row.renda_media_inferida_eur_mes), Number(row.minimo), Number(row.maximo)],
      [item.place, item.rent, item.low, item.high],
    )
    assert.match(row.estado!, /INFERÊNCIA NOSSA/)
    for (const value of [item.rent, item.low, item.high]) {
      assert.equal(value % 10, 0)
    }
    // A conta: parte nova x renda dos novos + resto x renda dos antigos.
    const blend = item.newShare * item.newRent + (1 - item.newShare) * item.oldRent
    assert.ok(Math.abs(blend - item.exact) < 0.5, item.place)
    // O intervalo inclui o cenário só com o índice e a margem é o maior erro do teste nesse local, ou o do país.
    assert.ok(item.low <= item.indexOnly + 5 && item.indexOnly < item.exact, item.place)
    const worst = (place: string) =>
      Math.max(...inferenceTests.filter((r) => r.place === place).map((r) => Math.abs(r.error)))
    assert.equal(item.margin, Math.max(worst(item.place), worst('Portugal')))
  })
})

test('a renda mediana dos Censos fica dentro do escalão e bate com o CSV', () => {
  const rows = data('stock-renda-mediana-censos.csv')
  assert.equal(rows.length, medianStock.length)
  rows.forEach((row, index) => {
    const item = medianStock[index]!
    assert.deepEqual(
      [row.local, Number(row.ano), Number(row.renda_mediana_interpolada_eur_mes)],
      [item.place, item.year, item.rent],
    )
    assert.ok(item.low <= item.rent && item.rent <= item.high, `${item.place} ${item.year}`)
  })
})

test('a mediana inferida bate com o CSV e a margem é o maior erro do teste, ou o do país', () => {
  const rows = data('stock-2025-mediana-inferencia.csv')
  const worst = (place: string) =>
    Math.max(...medianTests.filter((r) => r.place === place).map((r) => Math.abs(r.error)))
  assert.equal(rows.length, rentPlaces.length)
  rows.forEach((row, index) => {
    const item = inferredMedians[index]!
    assert.deepEqual(
      [
        row.local,
        Number(row.renda_mediana_inferida_eur_mes),
        Number(row.minimo),
        Number(row.maximo),
      ],
      [item.place, item.rent, item.low, item.high],
    )
    assert.match(row.estado!, /INFERÊNCIA NOSSA/)
    assert.equal(item.margin, Math.max(worst(item.place), worst('Portugal')))
    assert.ok(item.low <= item.indexOnly + 5 && item.indexOnly < item.exact, item.place)
  })
})

test('o primeiro gráfico só tem Censos a cheio e a inferência parte do último', () => {
  for (const basis of ['real', 'nominal'] as const) {
    const { stock, inferred } = medianFlowSeries[basis]
    assert.ok(stock.every((point) => !point.estimated && point.euros % 10 === 0))
    for (const point of inferred) {
      const census = stock.find((p) => p.place === point.place && p.year === 2021)!
      assert.deepEqual(point.from, { year: 2021, value: census.euros })
    }
  }
})

test('o teste da inferência parte e chega às rendas dos Censos', () => {
  assert.equal(inferenceTests.length, 12)
  for (const row of inferenceTests) {
    const census = stockRents.find((r) => r.place === row.place && r.year === row.to)!
    assert.ok(Math.abs(census.rent - row.actual) < 0.6, `${row.place} ${row.to}`)
    assert.ok(Math.abs(row.predicted / row.actual - 1 - row.error) < 1e-3)
  }
})

test('a inferência começa no último Censo e fica fora das séries observadas', () => {
  for (const basis of ['real', 'nominal'] as const) {
    const { inferred, stock } = stockFlowSeries[basis]
    for (const point of inferred) {
      const census = stock.find((p) => p.place === point.place && p.year === 2021)!
      assert.deepEqual(point.from, { year: 2021, value: census.euros })
      assert.ok(point.low < point.value && point.value < point.high)
    }
    assert.ok(stock.every((p) => p.year <= 2021))
  }
  assert.ok(stockShareSeries.every((p) => p.year <= 2021))
})

test('o peso dos contratos novos subiu nos seis locais e só 2025 é estimado', () => {
  for (const place of rentPlaces) {
    const [old, current] = [leaseShareSeries.old, leaseShareSeries.current].map((points) =>
      points.filter((point) => point.place === place),
    )
    assert.deepEqual(
      [old![0]!.year, old!.at(-1)!.year, current![0]!.year, current!.at(-1)!.year],
      [2017, 2020, 2020, 2025],
    )
    // Dentro de cada metodologia, e não só entre as duas.
    assert.ok(old!.at(-1)!.value > old![0]!.value, place)
    assert.ok(current!.at(-1)!.value > current![0]!.value, place)
    assert.deepEqual(
      current!.filter((point) => point.estimated).map((point) => point.year),
      [2025],
    )
  }
})

test('todas as descargas existem', () => {
  for (const { href } of rentsDownloads) {
    assert.ok(csv(href).length > 0, href)
  }
})
