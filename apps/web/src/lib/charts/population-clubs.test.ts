import assert from 'node:assert/strict'
import test from 'node:test'

import { leagues } from '../../app/(public)/publicacoes/ligas-europeias/leagues-data'
import { layoutPopulationClubs, populationAt } from './population-clubs'

const items = leagues.map((league) => ({
  code: league.code,
  country: league.country,
  clubs: league.now.clubs,
  people: league.population,
}))

test('every country is placed once, in the band of its clubs, inside the drawing', () => {
  for (const width of [240, 560]) {
    const bands = layoutPopulationClubs(items, width)
    assert.deepEqual(
      bands.map((band) => band.clubs),
      [20, 18, 16, 14, 12, 10, 8],
    )
    assert.equal(bands.flatMap((band) => band.places).length, leagues.length)
    for (const band of bands) {
      for (const place of band.places) {
        const item = items.find((other) => other.code === place.code)!
        assert.equal(item.clubs, band.clubs)
        assert.ok(place.left > 0 && place.left < 100 && place.row < band.rows, item.country)
        assert.ok(Math.abs(place.left - populationAt(item.people) * 100) < 1e-9)
      }
    }
  }
})

test('a doubling of the population is always the same distance', () => {
  const step = populationAt(4e6) - populationAt(2e6)
  assert.ok(Math.abs(populationAt(6e7) - populationAt(3e7) - step) < 1e-9)
})
