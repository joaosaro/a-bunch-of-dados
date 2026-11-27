import assert from 'node:assert/strict'
import test from 'node:test'

import { buildPlaylists, categoryCounts, isNew, sortNewestFirst, type CatalogPost } from './catalog'
import { categories, diePips } from './categories'
import { daysBetween, longDate, parsePostDate, shortDate } from './dates'

const post = (slug: string, date: string, extra: Partial<CatalogPost> = {}): CatalogPost => ({
  slug,
  title: slug,
  category: 'Habitação',
  date,
  ...extra,
})

test('reads the long Portuguese dates used by the articles', () => {
  assert.equal(parsePostDate('23 de novembro de 2026'), '2026-11-23')
  assert.equal(parsePostDate('2 de março de 2027'), '2027-03-02')
  assert.equal(shortDate('2026-11-23'), '23 nov 2026')
  assert.equal(longDate('2026-09-22'), '22 de setembro de 2026')
  assert.throws(() => parsePostDate('23/11/2026'))
  assert.throws(() => parsePostDate('23 de novemro de 2026'))
})

test('sorts newest first and keeps the given order for equal dates', () => {
  const sorted = sortNewestFirst([
    post('a', '28 de julho de 2026'),
    post('b', '23 de novembro de 2026'),
    post('c', '28 de julho de 2026'),
  ])
  assert.deepEqual(
    sorted.map((item) => item.slug),
    ['b', 'a', 'c'],
  )
})

test('marks as new what came out in the week of the newest article', () => {
  const newest = post('n', '23 de novembro de 2026')
  assert.equal(isNew(newest, newest), true)
  assert.equal(isNew(post('x', '21 de novembro de 2026'), newest), true)
  assert.equal(isNew(post('y', '16 de novembro de 2026'), newest), false)
  assert.equal(daysBetween('2026-11-16', '2026-11-23'), 7)
})

test('counts articles per category, including categories still empty', () => {
  const counts = categoryCounts([
    post('a', '1 de janeiro de 2026'),
    post('b', '1 de janeiro de 2026', { category: 'Desporto' }),
  ])
  assert.equal(counts.length, categories.length)
  assert.equal(counts.find((c) => c.slug === 'habitacao')!.count, 1)
  assert.equal(counts.find((c) => c.slug === 'cultura')!.count, 0)
})

test('builds series from the parts and collections from the list, series first', () => {
  const posts = [
    post('p2', '23 de novembro de 2026', { series: { slug: 'rendas', part: 2 } }),
    post('p1', '21 de novembro de 2026', { series: { slug: 'rendas', part: 1 } }),
    post('c', '1 de outubro de 2026'),
  ]
  const playlists = buildPlaylists(posts, { rendas: { title: 'Rendas', description: 'd' } }, [
    { slug: 'col', title: 'Col', description: 'd', postSlugs: ['c', 'p1'] },
  ])
  assert.deepEqual(
    playlists.map((p) => [p.slug, p.kind, p.postSlugs]),
    [
      ['rendas', 'serie', ['p1', 'p2']],
      ['col', 'colecao', ['c', 'p1']],
    ],
  )
})

test('playlists fail loudly on bad editorial data', () => {
  const part = (slug: string, n: number) =>
    post(slug, '1 de outubro de 2026', { series: { slug: 's', part: n } })
  assert.throws(() => buildPlaylists([part('a', 1)], {}, []), /sem título/)
  assert.throws(
    () => buildPlaylists([part('a', 1), part('b', 1)], { s: { title: 't', description: 'd' } }, []),
    /repetida/,
  )
  assert.throws(
    () =>
      buildPlaylists([post('a', '1 de outubro de 2026')], {}, [
        { slug: 'c', title: 't', description: 'd', postSlugs: ['nope'] },
      ]),
    /não existe/,
  )
})

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi! + 0.05) / (lo! + 0.05)
}

test('every category ink reads on its tint and on white', () => {
  for (const category of categories) {
    assert.ok(
      contrast(category.ink, category.tint) >= 4.5,
      `${category.name} sobre a tinta: ${contrast(category.ink, category.tint).toFixed(2)}`,
    )
    assert.ok(contrast(category.ink, '#FFFFFF') >= 4.5, `${category.name} sobre branco`)
  }
})

test('each category has its own die face with that many pips', () => {
  assert.deepEqual(
    categories.map((c) => c.face),
    [1, 2, 3, 4, 5, 6],
  )
  for (const category of categories) {
    assert.equal(diePips[category.face].length, category.face)
  }
})

test('series navigation knows the neighbouring parts, and categories skip the series siblings', async () => {
  const { seriesNav, moreInCategory } = await import('./article-nav')
  const posts = [
    post('p1', '21 de novembro de 2026', { series: { slug: 'rendas', part: 1 } }),
    post('p2', '23 de novembro de 2026', { series: { slug: 'rendas', part: 2 } }),
    post('x', '1 de outubro de 2026'),
    post('y', '5 de outubro de 2026'),
    post('z', '9 de outubro de 2026', { category: 'Desporto' }),
  ]
  const playlists = buildPlaylists(posts, { rendas: { title: 'Rendas', description: 'd' } }, [])
  const nav = seriesNav(posts[1]!, playlists, posts)!
  assert.equal(nav.part, 2)
  assert.equal(nav.previous?.slug, 'p1')
  assert.equal(nav.next, undefined)
  assert.deepEqual(
    nav.parts.map((part) => part.part),
    [1, 2],
  )
  assert.equal(seriesNav(posts[2]!, playlists, posts), undefined)
  assert.deepEqual(
    moreInCategory(posts[1]!, posts).map((p) => p.slug),
    ['y', 'x'],
  )
  assert.deepEqual(
    moreInCategory(posts[2]!, posts).map((p) => p.slug),
    ['p2', 'p1', 'y'],
  )
})

test('a duotone runs from the category ink to its tint', async () => {
  const { duotoneTable } = await import('./duotone')
  const table = duotoneTable('#000000', '#ffffff')
  assert.equal(table.r, '0.000 0.500 1.000')
  assert.equal(duotoneTable('#1F3C6E', '#E5EDFB').b.split(' ')[0], (0x6e / 255).toFixed(3))
})

test('search ignores accents and case, needs every word, and ranks title matches first', async () => {
  const { searchPosts, normalise } = await import('./search')
  const posts = [
    {
      ...post('a', '2 de janeiro de 2026'),
      title: 'Casas e salários',
      summary: 'Rendas em Lisboa',
    },
    { ...post('b', '1 de janeiro de 2026'), title: 'Rendas', summary: 'Casas por todo o país' },
    {
      ...post('c', '1 de janeiro de 2026', { category: 'Desporto' }),
      title: 'Golos',
      summary: 'Mundiais',
    },
  ]
  assert.equal(normalise('Habitação'), 'habitacao')
  assert.deepEqual(
    searchPosts(posts, 'HABITACAO rendas').map((p) => p.slug),
    ['b', 'a'],
  )
  assert.deepEqual(
    searchPosts(posts, 'casas salarios').map((p) => p.slug),
    ['a'],
  )
  assert.deepEqual(
    searchPosts(posts, 'desporto').map((p) => p.slug),
    ['c'],
  )
  assert.deepEqual(searchPosts(posts, 'zzz'), [])
  assert.equal(searchPosts(posts, '   ').length, 3)
  assert.deepEqual(
    searchPosts(posts, 'serie x', (p) => (p.slug === 'c' ? 'Série X' : undefined)).map(
      (p) => p.slug,
    ),
    ['c'],
  )
})
