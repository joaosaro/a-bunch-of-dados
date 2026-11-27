import assert from 'node:assert/strict'
import test from 'node:test'

import {
  createPercentileTrendsPlotOptions,
  preparePercentileTrends,
  spreadLabels,
  type PercentileDatum,
} from './create-percentile-trends-chart'

const data: PercentileDatum[] = [
  { year: 2001, percentile: 10, nominal: 2789, real: 4655 },
  { year: 2004, percentile: 10, nominal: 3100, real: 4629 },
  { year: 2004, percentile: 90, nominal: 16735, real: 24990 },
  { year: 2025, percentile: 10, nominal: 7340, real: 7340 },
  { year: 2025, percentile: 90, nominal: 29122, real: 29122 },
]

const base = { indexBaseYear: 2004, breaks: [{ afterYear: 2001, label: 'Quebra' }] }

test('keeps only the selected percentiles', () => {
  const prepared = preparePercentileTrends(data, { ...base, basis: 'nominal', selected: [90] })

  assert.deepEqual(
    prepared.map(({ label, value, year }) => ({ label, value, year })),
    [
      { label: 'P90', value: 16735, year: 2004 },
      { label: 'P90', value: 29122, year: 2025 },
    ],
  )
})

test('rebases real values to 100 in the base year and drops earlier years', () => {
  const prepared = preparePercentileTrends(data, { ...base, basis: 'index', selected: [10] })

  assert.deepEqual(
    prepared.map(({ year }) => year),
    [2004, 2025],
  )
  assert.equal(prepared[0]?.value, 100)
  assert.equal(Math.round((prepared[1]?.value ?? 0) * 10) / 10, 158.6)
})

test('splits lines into segments at series breaks', () => {
  const prepared = preparePercentileTrends(data, { ...base, basis: 'real', selected: [10] })

  assert.deepEqual(
    prepared.map(({ segment }) => segment),
    [0, 1, 1],
  )
})

test('spreads end labels that would overlap', () => {
  const spread = spreadLabels([{ value: 911 }, { value: 958 }, { value: 2644 }], 80)

  assert.deepEqual(
    spread.map(({ labelValue }) => labelValue),
    [911, 991, 2644],
  )
})

test('builds plot options without mutating the source data', () => {
  const before = JSON.stringify(data)
  const options = createPercentileTrendsPlotOptions(
    data,
    {
      ...base,
      basis: 'real',
      selected: [10, 90],
      yLabel: { nominal: 'Euros', real: 'Euros de 2024', index: 'Índice' },
    },
    { width: 720 },
  )

  assert.equal(JSON.stringify(data), before)
  assert.ok(Array.isArray(options.marks) && options.marks.length > 0)
})
