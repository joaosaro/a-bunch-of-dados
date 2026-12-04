import assert from 'node:assert/strict'
import test from 'node:test'

import {
  countWords,
  estimateReadingMinutes,
  formatReadingTime,
  NON_PROSE_SELECTOR,
  scrollProgress,
} from './reading'

test('counts Portuguese words, hyphenated words and numbers', () => {
  assert.equal(countWords('O salário-mínimo subiu 6,1% em 2025 — não é pouco.'), 10)
  assert.equal(countWords('   '), 0)
})

test('rounds reading time to whole minutes, never below one', () => {
  assert.equal(estimateReadingMinutes(''), 1)
  assert.equal(estimateReadingMinutes('palavra '.repeat(1_000)), 5)
  assert.equal(formatReadingTime(5), '5 min de leitura')
})

test('measures progress through the content, clamped to 0–1', () => {
  assert.equal(scrollProgress(100, 2_000, 1_000), 0)
  assert.equal(scrollProgress(-500, 2_000, 1_000), 0.5)
  assert.equal(scrollProgress(-1_500, 2_000, 1_000), 1)
  assert.equal(scrollProgress(0, 800, 1_000), 1)
})

test('leaves no-JavaScript fallbacks out of the prose', () => {
  assert.ok(
    NON_PROSE_SELECTOR.split(',')
      .map((part) => part.trim())
      .includes('noscript'),
  )
})
