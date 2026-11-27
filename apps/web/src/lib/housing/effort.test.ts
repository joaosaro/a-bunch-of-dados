import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import { longPriceIndex } from '../../app/(public)/publicacoes/preco-das-casas/housing-data'
import {
  confidencialIndex,
  deedValues,
  mortgageRates,
  wages,
} from '../../app/(public)/publicacoes/casa-em-anos-de-salario/affordability-data'
import {
  annualIndex,
  buildEffortSeries,
  constantQualityPrices,
  estimateDeedIndex,
  fastestRise,
  monthlyEquivalent,
  mortgagePayment,
  rentVsBuy,
} from './effort'

const close = (actual: number | null | undefined, expected: number, tolerance = 0.01) =>
  assert.ok(
    actual !== null && actual !== undefined && Math.abs(actual - expected) <= tolerance,
    `${actual} ≉ ${expected}`,
  )

test('computes a constant monthly mortgage payment', () => {
  // 100 000 € a 3% durante 30 anos: 421,60 € por mês (fórmula das tabelas de amortização).
  close(mortgagePayment(100_000, 3, 30), 421.6)
  close(mortgagePayment(120_000, 0, 10), 1000)
})

test('spreads 14 wage payments over 12 months', () => {
  close(monthlyEquivalent(1200), 1400)
})

test('keeps only complete years in the annual index', () => {
  const index = annualIndex([
    { quarter: '2025-Q1', date: '2025-01-01', nominal: 100, real: 100, basis: 'transacao' },
    { quarter: '2025-Q2', date: '2025-04-01', nominal: 102, real: 100, basis: 'transacao' },
    { quarter: '2025-Q3', date: '2025-07-01', nominal: 104, real: 100, basis: 'transacao' },
    { quarter: '2025-Q4', date: '2025-10-01', nominal: 106, real: 100, basis: 'transacao' },
    { quarter: '2026-Q1', date: '2026-01-01', nominal: 110, real: 100, basis: 'transacao' },
  ])
  assert.deepEqual(index, [{ year: 2025, index: 103, basis: 'transacao' }])
})

test('moves the anchor price with the index', () => {
  const prices = constantQualityPrices(
    [
      { year: 2013, index: 50, basis: 'transacao' },
      { year: 2024, index: 100, basis: 'transacao' },
    ],
    { year: 2024, value: 200_000 },
  )
  assert.deepEqual(
    prices.map((row) => row.price),
    [100_000, 200_000],
  )
})

test('estimates a deed index that follows deeds in the bridge and the index before it', () => {
  const index = [2000, 2004, 2006, 2008, 2009, 2014].map((year, i) => ({
    year,
    index: [80, 90, 95, 100, 100, 100][i]!,
    basis: 'transacao' as const,
  }))
  const deeds = [
    { year: 2004, value: 80 },
    { year: 2006, value: 90 },
    { year: 2008, value: 100 },
    { year: 2009, value: 100 },
    { year: 2014, value: 100 },
  ]
  // Sem deriva (escrituras e índice parados em 2009–2014): em 2004 vale 80 em vez de 90; 2000 desce na mesma proporção.
  const estimated = estimateDeedIndex(index, deeds, {
    calibration: [2009, 2014],
    bridge: [2004, 2008],
  })
  assert.deepEqual(
    estimated.map((row) => Math.round(row.index * 100) / 100),
    [71.11, 80, 90, 100, 100, 100],
  )
})

test('finds the fastest rise over a window', () => {
  const rows = [10, 9, 8, 12, 16].map((value, offset) => ({ year: 2000 + offset, value }))
  assert.deepEqual(fastestRise(rows, 2), { from: 2002, to: 2004, change: 1 })
})

test('compares renting and buying the same area', () => {
  const result = rentVsBuy({
    rentPerM2: 10,
    pricePerM2: 2000,
    area: 70,
    rate: 3,
    monthlyWage: 1200,
  })
  close(result.rent, 700)
  close(result.deposit, 14_000)
  close(result.payment, mortgagePayment(126_000, 3, 30))
  close(result.rentShare, 0.5)
  close(result.depositMonths, 14_000 / 1200)
  assert.equal(
    rentVsBuy({ rentPerM2: 10, pricePerM2: 2000, area: 70, rate: 3, monthlyWage: 0 }).rentShare,
    null,
  )
})

test('matches the downloadable CSV built by the Python script', () => {
  const csv = readFileSync(
    new URL(
      '../../../public/data/casa-em-anos-de-salario/esforco-anual-1988-2025.csv',
      import.meta.url,
    ),
    'utf8',
  )
  const [header, ...lines] = csv.trim().split('\n')
  const columns = header!.split(',')
  const rows = lines.map((line) =>
    Object.fromEntries(
      line
        .split(',')
        .slice(0, columns.length - 1)
        .map((value, i) => [columns[i], value]),
    ),
  )
  const anchor = { year: 2024, value: 216_428 }
  const series = buildEffortSeries(
    constantQualityPrices(annualIndex(longPriceIndex), anchor),
    wages,
    mortgageRates,
  )
  const confidencial = buildEffortSeries(
    constantQualityPrices(annualIndex(confidencialIndex), anchor),
    wages,
    mortgageRates,
  )
  const deeds = buildEffortSeries(
    constantQualityPrices(
      estimateDeedIndex(annualIndex(longPriceIndex), deedValues, {
        calibration: [2009, 2014],
        bridge: [2004, 2008],
      }),
      anchor,
    ),
    wages,
    mortgageRates,
  )

  assert.equal(series.length, rows.length)
  for (const row of rows) {
    const year = series.find((datum) => datum.year === Number(row.ano))
    assert.ok(year, `ano ${row.ano}`)
    close(year.price, Number(row.preco_mesma_casa_eur), 0.5)
    close(year.yearsOfMeanWage, Number(row.anos_salario_medio), 0.005)
    if (row.prestacao_pct_salario_medio) {
      close(year.paymentShareOfMean, Number(row.prestacao_pct_salario_medio), 0.0005)
    } else {
      assert.equal(year.paymentShareOfMean, null)
    }
    const other = confidencial.find((datum) => datum.year === Number(row.ano))
    if (row.anos_salario_medio_confidencial) {
      close(other?.yearsOfMeanWage, Number(row.anos_salario_medio_confidencial), 0.005)
    }
    if (row.prestacao_pct_salario_medio_confidencial) {
      close(other?.paymentShareOfMean, Number(row.prestacao_pct_salario_medio_confidencial), 0.0005)
    }
    const estimated = deeds.find((datum) => datum.year === Number(row.ano))
    close(estimated?.yearsOfMeanWage, Number(row.anos_salario_medio_escrituras_estimadas), 0.005)
    if (row.prestacao_pct_salario_medio_escrituras_estimadas) {
      close(
        estimated?.paymentShareOfMean,
        Number(row.prestacao_pct_salario_medio_escrituras_estimadas),
        0.0005,
      )
    }
  }
})
