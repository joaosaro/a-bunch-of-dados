import assert from 'node:assert/strict'
import test from 'node:test'

import type { CategoryName } from './categories'
import { filterLead, leadChips, leadResultsText } from './lead-filter'

const item = (slug: string, category: CategoryName) => ({ slug, post: { category } })
const items = [
  item('a', 'Habitação'),
  item('b', 'Trabalho'),
  item('c', 'Habitação'),
  item('d', 'Desporto'),
]

test('offers only the categories that have articles, in the site order', () => {
  const chips = leadChips(items)
  assert.deepEqual(
    chips.map((chip) => [chip.category.name, chip.count]),
    [
      ['Habitação', 2],
      ['Trabalho', 1],
      ['Desporto', 1],
    ],
  )
})

test('can also offer the empty categories', () => {
  const chips = leadChips(items, true)
  assert.equal(chips.length, 6)
  assert.equal(chips.find((chip) => chip.category.name === 'Cultura')?.count, 0)
})

test('filters by category and keeps the order', () => {
  assert.deepEqual(
    filterLead(items, 'Habitação').map((entry) => entry.slug),
    ['a', 'c'],
  )
  assert.deepEqual(filterLead(items, 'Cultura'), [])
})

test('"tudo" keeps every article, as a copy', () => {
  const all = filterLead(items, 'tudo')
  assert.deepEqual(all, items)
  assert.notEqual(all, items)
})

test('announces the number of results in Portuguese', () => {
  assert.equal(leadResultsText(4, 'tudo'), 'A mostrar os artigos mais recentes.')
  assert.equal(leadResultsText(0, 'tudo'), 'Nenhum artigo.')
  assert.equal(leadResultsText(3, 'Habitação'), '3 artigos em Habitação.')
  assert.equal(leadResultsText(1, 'Habitação'), '1 artigo em Habitação.')
  assert.equal(leadResultsText(0, 'Cultura'), 'Nenhum artigo em Cultura.')
})
