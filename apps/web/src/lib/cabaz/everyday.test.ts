import assert from 'node:assert/strict'
import test from 'node:test'

import { annualChange, annualIndexAt, everydayChanges, type AnnualIndexSet } from './everyday'

const set: AnnualIndexSet = {
  start: 2015,
  end: 2017,
  items: {
    '00': { name: 'Total', values: [80, 90, 100] },
    '01113': { name: 'Pão e produtos de padaria', values: [50, 75, 100] },
    '03121': { name: 'Vestuário de uso masculino', values: [110, 105, 100] },
    '08392': { name: 'Streaming', values: [null, 90, 100] },
  },
}

test('reads indices and computes changes between years', () => {
  assert.equal(annualIndexAt(set, '01113', 2016), 75)
  assert.equal(annualChange(set, '01113', 2015, 2017), 1)
  assert.equal(annualChange(set, '08392', 2015, 2017), null)
})

test('sorts everyday items from the biggest rise to the biggest fall and skips missing data', () => {
  const rows = everydayChanges(
    set,
    [
      { code: '03121', label: 'Roupa de homem' },
      { code: '01113', label: 'Pão' },
      { code: '08392', label: 'Streaming' },
    ],
    2015,
    2017,
  )

  assert.deepEqual(
    rows.map((row) => row.label),
    ['Pão', 'Roupa de homem'],
  )
  assert.equal(rows[0]?.officialName, 'Pão e produtos de padaria')
  assert.ok((rows[1]?.change ?? 0) < 0)
})
