import assert from 'node:assert/strict'
import test from 'node:test'

import { sectionId, sectionUrl } from './sections'

test('prefers the id of the section a heading titles', () => {
  assert.equal(
    sectionId({ id: 'method-title', parentElement: { tagName: 'SECTION', id: 'metodo' } }),
    'metodo',
  )
  assert.equal(sectionId({ id: 'casa', parentElement: { tagName: 'DIV', id: 'corpo' } }), 'casa')
  assert.equal(
    sectionId({ id: 'summary-title', parentElement: { tagName: 'SECTION', id: '' } }),
    'summary-title',
  )
})

test('builds a section link from the current page, replacing any previous hash', () => {
  assert.equal(
    sectionUrl('https://example.pt/publicacoes/cabaz-inflacao?ref=x#classes', 'casa'),
    'https://example.pt/publicacoes/cabaz-inflacao?ref=x#casa',
  )
})
