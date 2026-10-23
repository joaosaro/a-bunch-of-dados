import assert from 'node:assert/strict'
import test from 'node:test'

import { addMonths, childrenOf, formatMonth, monthOffset, parentOf, priceChangeBetween, yearOnYear, type MonthlyIndexSet } from './monthly'

const months = (count: number, first: number, step: number) => Array.from({ length: count }, (_, i) => first + i * step)

const set: MonthlyIndexSet = {
  start: '2024-01',
  end: '2026-01',
  items: {
    '00': { name: 'Total', weight: 1000, values: months(25, 100, 0.5) },
    '01': { name: 'Alimentação', weight: 224, values: [null, ...months(24, 100, 1)] },
    '011': { name: 'Produtos alimentares', weight: 211.7, values: months(25, 100, 1) },
    '013': { name: 'Sem dados', weight: 0, values: Array(25).fill(null) },
  },
}

test('counts months across years', () => {
  assert.equal(monthOffset('2024-01', '2026-01'), 24)
  assert.equal(addMonths('2025-11', 3), '2026-02')
  assert.equal(addMonths('2026-01', -1), '2025-12')
})

test('computes price change between two months', () => {
  assert.ok(Math.abs((priceChangeBetween(set, '00', '2024-01', '2025-01') ?? 0) - 0.06) < 1e-12)
  assert.equal(priceChangeBetween(set, '01', '2024-01', '2025-01'), null)
})

test('computes year-on-year rates only where both months exist', () => {
  const rates = yearOnYear(set, '01')

  assert.equal(rates[0]?.month, '2025-02')
  assert.ok(Math.abs((rates[0]?.value ?? 0) - 0.12) < 1e-12)
  assert.equal(yearOnYear(set, '00', '2026-01').length, 1)
})

test('lists children with data and finds parents', () => {
  assert.deepEqual(childrenOf(set, '00'), ['01'])
  assert.deepEqual(childrenOf(set, '01'), ['011'])
  assert.equal(parentOf('011'), '01')
  assert.equal(parentOf('01'), '00')
  assert.equal(parentOf('00'), null)
})

test('formats months in European Portuguese', () => {
  assert.equal(formatMonth('2026-09'), 'set. 2026')
  assert.equal(formatMonth('2026-09', true), 'setembro de 2026')
})
