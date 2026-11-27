import assert from 'node:assert/strict'
import test from 'node:test'

import {
  createPercentileRatioPlotOptions,
  formatRatio,
  percentileRatios,
  prepareRatioSeries,
} from './create-percentile-ratio-chart'
import type { PercentileDatum } from './create-percentile-trends-chart'

const data: PercentileDatum[] = [
  { year: 2000, percentile: 10, nominal: 100, real: 200 },
  { year: 2000, percentile: 90, nominal: 500, real: 1000 },
  { year: 2004, percentile: 10, nominal: 200, real: 240 },
  { year: 2004, percentile: 90, nominal: 800, real: 960 },
  { year: 2005, percentile: 90, nominal: 900, real: 1000 },
]

test('computes P90/P10 from nominal values, skipping incomplete years', () => {
  assert.deepEqual(percentileRatios(data), [
    { year: 2000, value: 5 },
    { year: 2004, value: 4 },
  ])
})

test('splits a series into segments at its breaks', () => {
  const prepared = prepareRatioSeries([{ label: 'A', color: 'red', data, breaks: [2001] }])

  assert.deepEqual(
    prepared.map(({ year, segment }) => ({ year, segment })),
    [
      { year: 2000, segment: 0 },
      { year: 2004, segment: 1 },
    ],
  )
})

test('formats ratios with two decimals in Portuguese', () => {
  assert.equal(formatRatio(2.9), '2,90')
})

test('builds plot options without mutating the source data', () => {
  const before = JSON.stringify(data)
  const options = createPercentileRatioPlotOptions(
    [{ label: 'A', color: 'red', data }],
    [{ series: 'A', year: 2004, label: 'Nota' }],
    { width: 720 },
  )

  assert.equal(JSON.stringify(data), before)
  assert.ok(Array.isArray(options.marks) && options.marks.length > 0)
})
