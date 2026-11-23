import assert from 'node:assert/strict'
import test from 'node:test'

import {
  formatCompactNumber,
  formatCurrency,
  formatDate,
  formatNumber,
  formatPercent,
} from './format'

test('formats numbers without meaningless precision', () => {
  assert.equal(formatNumber(18_304, {}, 'en-US'), '18,304')
  assert.equal(formatCompactNumber(18_304, 'en-US'), '18.3K')
})

test('formats percentages and currencies for publication', () => {
  assert.equal(formatPercent(0.42, 'en-US'), '42%')
  assert.equal(
    formatCurrency(1_239_482, 'EUR', { notation: 'compact', maximumFractionDigits: 2 }, 'en-US'),
    '€1.24M',
  )
})

test('formats dates with a concise month and year', () => {
  assert.equal(formatDate('2026-09-01T00:00:00Z', undefined, 'en-US'), 'Sep 2026')
})
