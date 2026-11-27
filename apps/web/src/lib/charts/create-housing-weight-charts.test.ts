import assert from 'node:assert/strict'
import test from 'node:test'

import type { ClassWeight } from '@/lib/cabaz/types'

import { prepareHousingComparison } from './create-housing-weight-charts'

const cpi: ClassWeight[] = [
  { year: 2015, code: '041', weight: 40.5 },
  { year: 2015, code: '043', weight: 1.6 },
  { year: 2015, code: '044', weight: 12.9 },
  { year: 2015, code: '045', weight: 41.5 },
]

test('stacks household spending and the CPI weights for the same year', () => {
  const segments = prepareHousingComparison(
    { year: 2015, imputedRent: 200, actualRent: 26, energy: 63, water: 20, maintenance: 11 },
    cpi,
    { household: 'Despesa', cpi: 'IPC' },
  )
  const household = segments.filter((segment) => segment.source === 'Despesa')
  const basket = segments.filter((segment) => segment.source === 'IPC')

  assert.deepEqual(
    household.map((segment) => segment.part),
    ['imputedRent', 'actualRent', 'energy', 'other'],
  )
  assert.ok(Math.abs((household.at(-1)?.end ?? 0) - 32) < 1e-9)
  assert.ok(Math.abs((basket.at(-1)?.end ?? 0) - 9.65) < 1e-9)
  assert.equal(
    basket.some((segment) => segment.part === 'imputedRent'),
    false,
  )
})
