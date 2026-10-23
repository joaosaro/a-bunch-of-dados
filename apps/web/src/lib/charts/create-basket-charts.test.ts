import assert from 'node:assert/strict'
import test from 'node:test'

import type { ClassWeight, SubgroupChange } from '@/lib/cabaz/types'

import { formatPermilleChange, formatPointChange, formatShare } from './basket-theme'
import { prepareBasketDumbbell } from './create-basket-dumbbell-chart'
import { prepareBasketTrends } from './create-basket-trends-chart'
import { countSelected, prepareBasketWaffle } from './create-basket-waffle-chart'
import { prepareSubgroupChanges } from './create-subgroup-changes-chart'

const weights: ClassWeight[] = [
  { year: 2002, code: '01', weight: 200.8 },
  { year: 2002, code: '07', weight: 191.3 },
  { year: 2002, code: '11', weight: 607.9 },
  { year: 2005, code: '01', weight: 210 },
  { year: 2005, code: '07', weight: 190 },
  { year: 2005, code: '11', weight: 600 },
]

test('formats permille changes with a sign', () => {
  assert.equal(formatPermilleChange(24.4), '+24,4')
  assert.equal(formatPermilleChange(-41.5), '−41,5')
  assert.equal(formatPermilleChange(0), '0,0')
})

test('formats shares in percent and differences in percentage points', () => {
  assert.equal(formatShare(225.2), '22,5%')
  assert.equal(formatPointChange(-4.15), '−4,2 p.p.')
  assert.equal(formatPointChange(2.44), '+2,4 p.p.')
})

test('sorts dumbbell rows by the latest weight and names them', () => {
  const rows = prepareBasketDumbbell(weights, 2002, 2005)

  assert.deepEqual(rows.map((row) => row.label), ['Restaurantes e hotéis', 'Alimentação', 'Transportes'])
})

test('stacks the chosen classes in click order before the rest', () => {
  const cells = prepareBasketWaffle(weights, [2002, 2005], ['07', '01'])
  const first2002 = cells.filter((cell) => cell.year === 2002)

  assert.equal(cells.length, 200)
  assert.equal(first2002[0]?.code, '07')
  assert.equal(first2002[19]?.code, '01')
  assert.equal(first2002[19]?.rank, 1)
  assert.equal(countSelected(cells, 2002), 39)
})

test('keeps the cell count of a class whatever the selection', () => {
  const alone = prepareBasketWaffle(weights, [2002], ['01'])
  const together = prepareBasketWaffle(weights, [2002], ['07', '01'])
  const of01 = (cells: typeof alone) => cells.filter((cell) => cell.code === '01').length

  assert.equal(of01(alone), of01(together))
  assert.equal(countSelected(prepareBasketWaffle(weights, [2002], []), 2002), 0)
})

test('fills missing years with null so the line breaks', () => {
  const points = prepareBasketTrends(weights, 2).filter((point) => point.code === '01')

  assert.deepEqual(points.map((point) => point.year), [2002, 2003, 2004, 2005])
  assert.deepEqual(points.map((point) => point.weight), [200.8, null, null, 210])
})

test('sorts subgroup changes from gains to losses', () => {
  const data: SubgroupChange[] = [
    { code: '0722', name: 'Combustível', from: 42.6, to: 29.8 },
    { code: '1120', name: 'Serviços de alojamento', from: 7.1, to: 25.9 },
  ]
  const rows = prepareSubgroupChanges(data, { '0722': 'Combustíveis' })

  assert.deepEqual(rows.map((row) => row.label), ['Serviços de alojamento', 'Combustíveis'])
})
