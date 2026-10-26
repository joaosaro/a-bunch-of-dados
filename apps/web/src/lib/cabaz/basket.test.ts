import assert from 'node:assert/strict'
import test from 'node:test'

import { allocateCells, basketForBudget, basketInflation, classChanges, classPriceChanges, setShare, sharesFromWeights } from './basket'
import type { ClassIndex, ClassWeight } from './types'

const weights: ClassWeight[] = [
  { year: 2002, code: '01', weight: 200.8 },
  { year: 2002, code: '07', weight: 191.3 },
  { year: 2025, code: '01', weight: 225.2 },
  { year: 2025, code: '07', weight: 149.8 },
  { year: 2025, code: '13', weight: 10 },
]

test('compares weights only for classes present in both years', () => {
  const changes = classChanges(weights, 2002, 2025)

  assert.deepEqual(changes.map((row) => row.code), ['01', '07'])
  assert.ok(Math.abs((changes[1]?.change ?? 0) + 41.5) < 1e-9)
})

test('allocates exactly the requested number of cells', () => {
  const cells = allocateCells([
    { code: 'a', weight: 333 },
    { code: 'b', weight: 333 },
    { code: 'c', weight: 334 },
  ])

  assert.equal(cells.length, 100)
  assert.deepEqual(
    ['a', 'b', 'c'].map((code) => cells.filter((cell) => cell === code).length),
    [33, 33, 34],
  )
})

test('gives leftover cells to the largest remainders', () => {
  const cells = allocateCells([
    { code: 'a', weight: 225.2 },
    { code: 'b', weight: 774.8 },
  ])

  assert.equal(cells.filter((cell) => cell === 'a').length, 23)
})

test('returns no cells for an empty basket', () => {
  assert.deepEqual(allocateCells([{ code: 'a', weight: 0 }]), [])
})

const indices: ClassIndex[] = [
  { year: 2024, code: '01', index: 97.242 },
  { year: 2024, code: '03', index: 101.112 },
  { year: 2025, code: '01', index: 100 },
  { year: 2025, code: '03', index: 100 },
]

test('computes price changes per class', () => {
  const changes = classPriceChanges(indices, 2024, 2025)

  assert.ok(Math.abs((changes.get('01') ?? 0) - 0.02836) < 1e-5)
  assert.ok((changes.get('03') ?? 0) < 0)
})

test('weights personal inflation by spending and ignores empty classes', () => {
  const changes = new Map([
    ['01', 0.04],
    ['03', -0.02],
  ])

  assert.ok(Math.abs((basketInflation({ '01': 300, '03': 100, '99': 50 }, changes) ?? 0) - 0.025) < 1e-12)
  assert.equal(basketInflation({ '01': 0 }, changes), null)
})

test('splits a monthly budget in proportion to the weights', () => {
  assert.deepEqual(basketForBudget({ '01': 224, '07': 151.3, '04': 624.7 }, 1500), { '01': 336, '07': 227, '04': 937 })
  assert.deepEqual(basketForBudget({ '01': 0 }, 1000), { '01': 0 })
})

test('rescales a custom basket to a new budget keeping the shares', () => {
  assert.deepEqual(basketForBudget({ '01': 300, '07': 0, '04': 100 }, 2000), { '01': 1500, '07': 0, '04': 500 })
})

test('splits a budget into whole euros that add up to the budget', () => {
  const weights = { a: 333.3, b: 333.3, c: 333.7 }

  for (const budget of [300, 1000, 1550, 6000]) {
    const basket = basketForBudget(weights, budget)
    assert.equal(Object.values(basket).reduce((sum, value) => sum + value, 0), budget)
  }
})

test('turns weights into shares that add up to one', () => {
  assert.deepEqual(sharesFromWeights({ '01': 250, '07': 750 }), { '01': 0.25, '07': 0.75 })
})

test('moves one share and rescales the others in proportion', () => {
  const shares = setShare({ '01': 0.2, '04': 0.1, '07': 0.7 }, '04', 0.5, {})

  assert.ok(Math.abs((shares['04'] ?? 0) - 0.5) < 1e-12)
  assert.ok(Math.abs((shares['01'] ?? 0) - 0.5 * (0.2 / 0.9)) < 1e-12)
  assert.ok(Math.abs(Object.values(shares).reduce((sum, value) => sum + value, 0) - 1) < 1e-12)
})

test('refills the other shares from the fallback when they are all zero', () => {
  const shares = setShare({ '01': 0, '04': 1, '07': 0 }, '04', 0.6, { '01': 1, '04': 1, '07': 3 })

  assert.ok(Math.abs((shares['01'] ?? 0) - 0.1) < 1e-12)
  assert.ok(Math.abs((shares['07'] ?? 0) - 0.3) < 1e-12)
})
