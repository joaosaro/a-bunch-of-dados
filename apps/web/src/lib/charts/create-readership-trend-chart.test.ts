import assert from 'node:assert/strict'
import test from 'node:test'

import { prepareReadershipTrend } from './create-readership-trend-chart'

test('prepares serializable monthly data without mutating the source', () => {
  const source = [{ month: '2026-01-01', readers: 21_400 }]
  const prepared = prepareReadershipTrend(source)

  assert.deepEqual(source, [{ month: '2026-01-01', readers: 21_400 }])
  assert.equal(prepared[0]?.date.toISOString(), '2026-01-01T00:00:00.000Z')
})
