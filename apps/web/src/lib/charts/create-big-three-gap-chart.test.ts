import assert from 'node:assert/strict'
import test from 'node:test'

import { fittingYears } from './create-big-three-gap-chart'

test('the axis keeps the years that fit, starting with the first', () => {
  const years = [1934, 1943, 1959, 1984, 2013, 2025]
  assert.deepEqual(fittingYears(years, 8), years)
  assert.deepEqual(fittingYears(years, 2.8), [1934, 1959, 1984, 2013])
})
