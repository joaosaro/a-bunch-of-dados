import assert from 'node:assert/strict'
import test from 'node:test'

import { signedRate } from './create-everyday-prices-chart'
import { formatRate } from '../format'
import { prepareInflationSeries, tickStep } from './create-monthly-inflation-chart'

test('formats rates as Portuguese percentages', () => {
  assert.equal(formatRate(0.0234), '2,3%')
  assert.equal(formatRate(-0.011, 0), '-1%')
})

test('flattens series into dated points', () => {
  const points = prepareInflationSeries([
    {
      key: '00',
      label: 'IPC total',
      role: 'reference',
      points: [{ month: '2026-09', value: 0.036 }],
    },
    {
      key: '007',
      label: 'Energia',
      role: 'focus',
      points: [
        { month: '2026-08', value: 0.05 },
        { month: '2026-09', value: 0.06 },
      ],
    },
  ])

  assert.equal(points.length, 3)
  assert.equal(points[0]?.date.toISOString(), '2026-09-01T00:00:00.000Z')
  assert.equal(points[2]?.role, 'focus')
})

test('keeps axis ticks to about eight round steps', () => {
  assert.equal(tickStep(0.04), 0.01)
  assert.equal(tickStep(0.12), 0.02)
  assert.equal(tickStep(0.4), 0.05)
})

test('signs rates without showing minus zero', () => {
  assert.equal(signedRate(0.889, 0), '+89%')
  assert.equal(signedRate(-0.001, 0), '0%')
  assert.equal(signedRate(-0.008, 1), '-0,8%')
})
