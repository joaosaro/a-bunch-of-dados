import assert from 'node:assert/strict'
import test from 'node:test'

import { clubsTrend, leagues } from '../../app/(public)/publicacoes/ligas-europeias/leagues-data'
import {
  clubsOnTrend,
  layoutPopulationClubs,
  populationAt,
  populationTicks,
  trendLine,
} from './population-clubs'

const items = leagues.map((league) => ({
  code: league.code,
  country: league.country,
  clubs: league.now.clubs,
  people: league.population,
}))

test('every country is placed once, in the band of its clubs, inside the drawing', () => {
  for (const width of [240, 560]) {
    const { bands, rows } = layoutPopulationClubs(items, { width })
    assert.deepEqual(
      bands.map((band) => band.clubs),
      [20, 18, 16, 14, 12, 10, 8],
    )
    assert.equal(bands.flatMap((band) => band.places).length, leagues.length)
    for (const band of bands) {
      for (const place of band.places) {
        const item = items.find((other) => other.code === place.code)!
        assert.equal(item.clubs, band.clubs)
        assert.ok(
          place.left > 0 && place.left < 100 && place.row >= 0 && place.row <= rows - 1,
          item.country,
        )
        assert.ok(Math.abs(place.left - populationAt(item.people) * 100) < 1e-9)
      }
    }
  }
})

test('a doubling of the population is always the same distance', () => {
  const step = populationAt(4e6) - populationAt(2e6)
  assert.ok(Math.abs(populationAt(6e7) - populationAt(3e7) - step) < 1e-9)
  populationTicks.slice(1).forEach((tick, index) => assert.equal(tick, populationTicks[index]! * 2))
})

test('the published trend is the least-squares line of the page data', () => {
  const x = items.map((item) => Math.log2(item.people / 1e6))
  const y = items.map((item) => item.clubs)
  const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length
  const [mx, my] = [mean(x), mean(y)]
  const slope =
    x.reduce((sum, value, index) => sum + (value - mx) * (y[index]! - my), 0) /
    x.reduce((sum, value) => sum + (value - mx) ** 2, 0)
  assert.ok(Math.abs(slope - clubsTrend.perDoubling) < 1e-3)
  assert.ok(Math.abs(my - slope * mx - clubsTrend.intercept) < 1e-3)
  assert.ok(clubsTrend.low > 0)
})

test('the line crosses each band where the regression says', () => {
  const { from, to } = trendLine(items, clubsTrend)
  const people = 11_424_031
  const x = populationAt(people) * 100
  const y = from.y + ((to.y - from.y) * (x - from.x)) / (to.x - from.x)
  // Sete faixas, de 20 a 8 clubes: o centro da faixa de 20 está a meia faixa do topo.
  assert.ok(Math.abs(20 - ((y / 100) * 7 - 0.5) * 2 - clubsOnTrend(clubsTrend, people)) < 1e-9)
})
