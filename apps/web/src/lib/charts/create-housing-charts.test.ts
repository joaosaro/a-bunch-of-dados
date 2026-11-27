import assert from 'node:assert/strict'
import test from 'node:test'

import type {
  LongPriceIndexDatum,
  MedianSaleDatum,
  TransactionsYearDatum,
} from '@/lib/housing/types'

import { spreadLabelPositions } from './labels'
import { findLongIndexHighlights, prepareLongPriceIndex } from './create-long-price-index-chart'
import { prepareSalesDumbbell } from './create-sales-dumbbell-chart'
import { completeYears, prepareTransactionSegments } from './create-transactions-chart'

test('keeps well separated labels in place', () => {
  assert.deepEqual(spreadLabelPositions([10, 100, 50], 15), [10, 100, 50])
})

test('pushes overlapping labels apart without reordering them', () => {
  const [a, b] = spreadLabelPositions([100, 104], 15)

  assert.ok(a !== undefined && b !== undefined)
  assert.ok(b - a >= 15 - 1e-9)
  assert.ok(a < 100 && b > 104)
})

const longIndex: LongPriceIndexDatum[] = [
  { quarter: '2000-Q4', date: '2000-10-01', nominal: 97, real: 122, basis: 'oferta' },
  { quarter: '2013-Q2', date: '2013-04-01', nominal: 86, real: 80, basis: 'transacao' },
  { quarter: '2026-Q1', date: '2026-01-01', nominal: 271, real: 204, basis: 'transacao' },
]

test('finds the previous peak, trough and latest point', () => {
  const { previousPeak, trough, latest } = findLongIndexHighlights(
    prepareLongPriceIndex(longIndex, 'real'),
  )

  assert.equal(previousPeak?.quarter, '2000-Q4')
  assert.equal(trough?.quarter, '2013-Q2')
  assert.equal(latest?.value, 204)
})

test('builds dumbbell rows with relative change', () => {
  const sales: MedianSaleDatum[] = [
    {
      quarter: '2016-Q1',
      date: '2016-01-01',
      place: 'Lisboa',
      nominal: 1875,
      real: 2323,
      method: '2018',
      novos: null,
      existentes: null,
    },
    {
      quarter: '2026-Q1',
      date: '2026-01-01',
      place: 'Lisboa',
      nominal: 5082,
      real: 5082,
      method: '2022',
      novos: 6226,
      existentes: 4896,
    },
  ]
  const [row] = prepareSalesDumbbell(sales, 'nominal', '2016-Q1', '2026-Q1')

  assert.equal(row?.place, 'Lisboa')
  assert.ok(Math.abs((row?.change ?? 0) - 1.7104) < 0.0001)
})

test('drops incomplete years from transaction bars', () => {
  const years: TransactionsYearDatum[] = [
    {
      year: 2025,
      quarters: 4,
      total: 10,
      novos: 3,
      existentes: 7,
      valueMillions: 1,
      averageValue: 1,
      foreignShare: null,
      foreignValueShare: null,
    },
    {
      year: 2026,
      quarters: 2,
      total: 5,
      novos: 1,
      existentes: 4,
      valueMillions: 1,
      averageValue: 1,
      foreignShare: null,
      foreignValueShare: null,
    },
  ]

  assert.equal(completeYears(years).length, 1)
  assert.deepEqual(
    prepareTransactionSegments(years).map((segment) => segment.value),
    [7, 3],
  )
})
