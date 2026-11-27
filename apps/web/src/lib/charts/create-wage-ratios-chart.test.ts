import assert from 'node:assert/strict'
import test from 'node:test'

import { prepareWageRatios } from './create-wage-ratios-chart'

test('calculates the three wage ratios from the aligned period', () => {
  const prepared = prepareWageRatios([
    {
      year: 2001,
      minimum: 334.2,
      median: null,
      mean: null,
      minimumReal: 527,
      medianReal: null,
      meanReal: null,
    },
    {
      year: 2002,
      minimum: 348,
      median: 589,
      mean: 819.7,
      minimumReal: 528,
      medianReal: 893,
      meanReal: 1243,
    },
    {
      year: 2024,
      minimum: 820,
      median: 1191,
      mean: 1582.7,
      minimumReal: 820,
      medianReal: 1191,
      meanReal: 1583,
    },
  ])

  assert.equal(prepared.length, 2)
  assert.equal(prepared[0]?.year, 2002)
  assert.equal(prepared[0]?.minimumAsShareOfMedian.toFixed(3), '0.591')
  assert.equal(prepared[1]?.medianAsShareOfMean.toFixed(3), '0.753')
  assert.equal(prepared[1]?.minimumAsShareOfMean.toFixed(3), '0.518')
})
