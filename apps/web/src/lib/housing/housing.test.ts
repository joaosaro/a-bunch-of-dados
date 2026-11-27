import assert from 'node:assert/strict'
import test from 'node:test'

import { estimateAffordability } from './affordability'
import { formatQuarter, prepareBankValuations, relativeChange } from './series'
import type { BankValuationDatum, MedianSaleDatum } from './types'

const valuations: BankValuationDatum[] = [
  { date: '2019-08-01', place: 'Lisboa', nominal: 3000, real: 3600 },
  { date: '2026-08-01', place: 'Lisboa', nominal: 4771, real: 4771 },
  { date: '2026-08-01', place: 'Porto', nominal: 3333, real: 3333 },
]

const sales: MedianSaleDatum[] = [
  {
    quarter: '2016-Q1',
    date: '2016-01-01',
    place: 'Porto',
    nominal: 1088,
    real: 1348,
    method: '2018',
    novos: null,
    existentes: null,
  },
  {
    quarter: '2026-Q1',
    date: '2026-01-01',
    place: 'Porto',
    nominal: 3510,
    real: 3510,
    method: '2022',
    novos: 3904,
    existentes: 3292,
  },
]

test('rebases each place to 100 on the index date', () => {
  const prepared = prepareBankValuations(valuations, 'index')

  assert.equal(prepared.length, 2)
  assert.equal(prepared[0]?.value, 100)
  assert.ok(Math.abs((prepared[1]?.value ?? 0) - 159.03) < 0.01)
})

test('keeps euro values in nominal and real modes', () => {
  assert.deepEqual(
    prepareBankValuations(valuations, 'real').map((datum) => datum.value),
    [3600, 4771, 3333],
  )
})

test('computes relative change', () => {
  assert.ok(Math.abs(relativeChange(1088, 3510) - 2.226) < 0.001)
})

test('formats quarters in European Portuguese', () => {
  assert.equal(formatQuarter('2026-Q1'), '1.º trim. 2026')
  assert.equal(formatQuarter('2026-Q1', true), '1.º trimestre de 2026')
})

test('estimates price and years of gross salary', () => {
  const result = estimateAffordability(sales, {
    place: 'Porto',
    area: 100,
    monthlyGrossSalary: 1000,
    quarter: '2026-Q1',
    baseQuarter: '2016-Q1',
  })

  assert.equal(result?.price, 351_000)
  assert.equal(result?.basePrice, 108_800)
  assert.ok(Math.abs((result?.yearsOfSalary ?? 0) - 25.07) < 0.01)
})

test('returns no salary ratio without a salary', () => {
  const result = estimateAffordability(sales, {
    place: 'Porto',
    area: 80,
    monthlyGrossSalary: 0,
    quarter: '2026-Q1',
    baseQuarter: '2016-Q1',
  })

  assert.equal(result?.yearsOfSalary, null)
})
