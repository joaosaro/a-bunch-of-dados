import assert from 'node:assert/strict'
import test from 'node:test'

import { bracketBounds, compareRents2021, medianBracket } from './rent-2021'

test('reads the bounds of census brackets', () => {
  assert.deepEqual(bracketBounds('De 200 a 299,99 euros'), { low: 200, high: 299.99 })
  assert.deepEqual(bracketBounds('60 m² - 79 m²'), { low: 60, high: 79 })
  assert.deepEqual(bracketBounds('Menos de 30 m²'), { low: 0, high: 30 })
  assert.deepEqual(bracketBounds('200 m² ou mais'), { low: 200, high: Infinity })
})

test('finds the median bracket whatever the order of the rows', () => {
  const median = medianBracket([
    { bracket: '80 m² - 99 m²', count: 30 },
    { bracket: 'Menos de 30 m²', count: 10 },
    { bracket: '60 m² - 79 m²', count: 40 },
    { bracket: '60 m² - 79 m²', count: 5 },
  ])

  assert.equal(median?.label, '60 m² - 79 m²')
  assert.equal(medianBracket([]), null)
})

test('converts the new-lease rent per m² to euros per month for the median area', () => {
  const comparison = compareRents2021(
    [
      { bracket: 'De 100 a 149,99 euros', count: 40 },
      { bracket: 'De 200 a 299,99 euros', count: 60 },
    ],
    [{ bracket: '60 m² - 79 m²', count: 10 }],
    6.31,
  )

  assert.deepEqual(comparison?.stock, { low: 200, high: 299.99 })
  assert.ok(Math.abs((comparison?.newLease.low ?? 0) - 378.6) < 1e-9)
  assert.ok(Math.abs((comparison?.newLease.high ?? 0) - 498.49) < 1e-9)
})
