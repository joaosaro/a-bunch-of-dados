import assert from 'node:assert/strict'
import test from 'node:test'

import { tipSize } from './tips'

test('narrow tips use smaller type and wrap early, so they fit beside a point in the middle', () => {
  const narrow = tipSize(true)
  assert.ok(narrow.fontSize * narrow.lineWidth <= 120)
  assert.ok(tipSize(false).lineWidth > narrow.lineWidth)
})
