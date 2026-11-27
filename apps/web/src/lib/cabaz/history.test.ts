import assert from 'node:assert/strict'
import test from 'node:test'

import { filterHistory, historyLevel, multipliers, searchKey } from './history'
import type { PriceHistoryRow } from './types'

const rows: PriceHistoryRow[] = [
  { code: '00', name: 'Total', values: [0.8165, 100] },
  { code: '03', name: 'Vestuário e calçado', values: [3.624, 100] },
  { code: '06', name: 'Saúde', values: [1.5337, 100] },
  { code: '061', name: 'Medicamentos', values: [null, 100] },
]

test('names levels by code length', () => {
  assert.equal(historyLevel('00'), 'total')
  assert.equal(historyLevel('061'), 'grupo')
  assert.equal(historyLevel('01113'), 'produto')
})

test('computes multipliers up to the last year', () => {
  const [from, to] = multipliers(rows[0] as PriceHistoryRow)

  assert.ok(Math.abs((from ?? 0) - 122.47) < 0.01)
  assert.equal(to, 1)
  assert.equal(multipliers(rows[3] as PriceHistoryRow)[0], null)
})

test('filters by level, or by name across levels, without the total', () => {
  assert.deepEqual(
    filterHistory(rows, { level: 'classe', query: '', sortIndex: null }).map((row) => row.code),
    ['03', '06'],
  )
  assert.deepEqual(
    filterHistory(rows, { level: 'classe', query: 'saude', sortIndex: null }).map(
      (row) => row.code,
    ),
    ['06'],
  )
  assert.equal(searchKey('Saúde'), 'saude')
})

test('sorts by the biggest increase and leaves missing values last', () => {
  const sorted = filterHistory(rows, { level: 'classe', query: 'e', sortIndex: 0 })

  assert.deepEqual(
    sorted.map((row) => row.code),
    ['06', '03', '061'],
  )
})
