import assert from 'node:assert/strict'
import test from 'node:test'

import { prepareWageTrends, type WageDatum } from './create-wage-trends-chart'

const datum: WageDatum = {
  year: 2024,
  minimum: 820,
  median: 1191,
  mean: 1582.7,
  minimumReal: 820,
  medianReal: 1191,
  meanReal: 1583,
}

test('prepares the three nominal measures', () => {
  const prepared = prepareWageTrends([datum], 'nominal')

  assert.deepEqual(
    prepared.map(({ measure, value }) => ({ measure, value })),
    [
      { measure: 'Salário mínimo', value: 820 },
      { measure: 'Ganho mediano', value: 1191 },
      { measure: 'Ganho médio', value: 1582.7 },
    ],
  )
})

test('omits unavailable values without mutating the source', () => {
  const source: WageDatum = { ...datum, median: null }
  const prepared = prepareWageTrends([source], 'nominal')

  assert.equal(prepared.length, 2)
  assert.equal(source.median, null)
})

test('annualizes monthly values with fourteen payments', () => {
  const prepared = prepareWageTrends([datum], 'nominal', 'annual14')

  assert.equal(prepared[0]?.value, 11_480)
  assert.equal(prepared[2]?.value, 22_157.8)
})
