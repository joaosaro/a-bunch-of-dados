import assert from 'node:assert/strict'
import test from 'node:test'

import {
  annualGroupInflation,
  createInflationGapPlotOptions,
  cumulativeGroupInflation,
  cumulativeInflationGap,
  formatInflation,
  groupAdjustedGrowth,
  type GroupInflationDatum,
  withGroupsAverage,
} from './create-group-inflation-chart'

const data: GroupInflationDatum[] = [
  { year: 2003, group: 'q1', index: 100 },
  { year: 2004, group: 'q1', index: 103 },
  { year: 2005, group: 'q1', index: 150 },
  { year: 2003, group: 'q5', index: 200 },
  { year: 2004, group: 'q5', index: 202 },
  { year: 2005, group: 'q5', index: 290 },
  { year: 2003, group: 'media', index: 50 },
  { year: 2005, group: 'media', index: 74 },
]

test('computes cumulative inflation per group regardless of the index base', () => {
  const cumulative = cumulativeGroupInflation(data, 2003, 2005)

  assert.deepEqual(
    cumulative.map(({ group, value }) => ({ group, value: Math.round(value * 10) / 10 })),
    [
      { group: 'q1', value: 50 },
      { group: 'q5', value: 45 },
      { group: 'media', value: 48 },
    ],
  )
})

test('computes year-on-year inflation, newest first, leaving gaps undefined', () => {
  const annual = annualGroupInflation(data, 2003, 2005)

  assert.deepEqual(
    annual.map(({ year }) => year),
    [2005, 2004],
  )
  assert.equal(Math.round((annual[1]?.values.q1 ?? 0) * 10) / 10, 3)
  assert.equal(annual[1]?.values.media, undefined)
})

test('deflates each percentile with its own group index for the income year', () => {
  const [growth] = groupAdjustedGrowth(
    [
      { year: 2004, percentile: 10, nominal: 100, real: 150 },
      { year: 2006, percentile: 10, nominal: 200, real: 240 },
    ],
    data,
    [{ percentile: 10, group: 'q1' }],
    2004,
    2006,
  )

  assert.equal(Math.round(growth?.nominal ?? 0), 100)
  assert.equal(Math.round(growth?.realAverage ?? 0), 60)
  // Survey 2004 → income 2003 (index 100); survey 2006 → income 2005 (index 150).
  assert.equal(Math.round((growth?.realGroup ?? 0) * 10) / 10, 33.3)
})

test('chains the simple mean of the five quintiles into a groups average', () => {
  const quintiles = (['q1', 'q2', 'q3', 'q4', 'q5'] as const).flatMap((group, i) => [
    { year: 2003, group, index: 100 + i * 10 },
    // q1 rises 10%, the others 0%: the mean change is 2%.
    { year: 2004, group, index: (100 + i * 10) * (group === 'q1' ? 1.1 : 1) },
  ])
  const withAverage = withGroupsAverage([...quintiles, { year: 2003, group: 'media', index: 50 }])
  const average = withAverage.filter((datum) => datum.group === 'grupos')

  assert.deepEqual(
    average.map(({ year }) => year),
    [2003, 2004],
  )
  assert.equal(Math.round((average[1]!.index / average[0]!.index - 1) * 1000) / 10, 2)
  assert.equal(withAverage.filter((datum) => datum.group === 'media').length, 1)
})

test('never prints a negative zero', () => {
  assert.equal(formatInflation(-0.04), '0,0%')
  assert.equal(formatInflation(-0.06), '-0,1%')
})

test('measures the cumulative gap between the bottom and top quintiles in points', () => {
  const gap = cumulativeInflationGap(data, { fromYear: 2003, toYear: 2005 })

  // q1: +3% then +50%; q5: +1% then +45%.
  assert.deepEqual(
    gap.map(({ year, value }) => ({ year, value: Math.round(value * 10) / 10 })),
    [
      { year: 2003, value: 0 },
      { year: 2004, value: 2 },
      { year: 2005, value: 5 },
    ],
  )
})

test('builds plot options without mutating the source data', () => {
  const before = JSON.stringify(data)
  const options = createInflationGapPlotOptions(
    data,
    { fromYear: 2003, toYear: 2005 },
    { width: 720 },
  )

  assert.equal(JSON.stringify(data), before)
  assert.ok(Array.isArray(options.marks) && options.marks.length > 0)
})
