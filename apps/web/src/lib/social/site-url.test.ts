import assert from 'node:assert/strict'
import { test } from 'node:test'

import { siteUrl } from './site-url'

test('o endereço configurado ganha ao da Vercel', () => {
  const url = siteUrl({
    NEXT_PUBLIC_SITE_URL: 'https://exemplo.pt',
    VERCEL_PROJECT_PRODUCTION_URL: 'projeto.vercel.app',
  })

  assert.equal(url.href, 'https://exemplo.pt/')
})

test('sem configuração, ou com ela vazia, usa o domínio de produção da Vercel', () => {
  for (const configured of [undefined, '']) {
    const url = siteUrl({
      NEXT_PUBLIC_SITE_URL: configured,
      VERCEL_PROJECT_PRODUCTION_URL: 'projeto.vercel.app',
    })

    assert.equal(url.href, 'https://projeto.vercel.app/')
  }
})

test('fora da Vercel usa localhost', () => {
  assert.equal(siteUrl({}).href, 'http://localhost:3000/')
})
