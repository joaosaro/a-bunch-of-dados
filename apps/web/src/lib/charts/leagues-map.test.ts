import assert from 'node:assert/strict'
import test from 'node:test'

import { leagues } from '../../app/(public)/publicacoes/ligas-europeias/leagues-data'
import {
  contextShapes,
  islandShapes,
  leagueShapes,
} from '../../app/(public)/publicacoes/ligas-europeias/map-data'
import {
  balkansLabelPlaces,
  balkansView,
  europeLabelPlaces,
  europeView,
  islandScene,
  placeIn,
  shapePath,
} from './leagues-map'
import { nearestLabel, viewBox, type MapView } from './map-labels'

/** Os anéis de um contorno, com as coordenadas já somadas. */
function rings(path: string) {
  return path
    .split('z')
    .filter(Boolean)
    .map((ring) => {
      const [start, steps] = ring.slice(1).split('l')
      const numbers = (text: string) =>
        [...text.matchAll(/-?\d+/g)].map((match) => Number(match[0]))
      const points = [numbers(start!) as [number, number]]
      const moves = numbers(steps!)
      assert.equal(moves.length % 2, 0)
      for (let index = 0; index < moves.length; index += 2) {
        const [x, y] = points.at(-1)!
        points.push([x + moves[index]!, y + moves[index + 1]!])
      }
      return points
    })
}

function contains(path: string, [x, y]: readonly [number, number]) {
  let inside = false
  for (const ring of rings(path)) {
    ring.forEach(([ax, ay], index) => {
      const [bx, by] = ring.at(index - 1)!
      if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) {
        inside = !inside
      }
    })
  }
  return inside
}

const pointIn = (view: MapView, place: { left: number; top: number }) =>
  [view.x + (place.left / 100) * view.width, view.y + (place.top / 100) * view.height] as const

test('every league has a shape and exactly one number on the maps', () => {
  const codes = leagues.map((league) => league.code).sort()
  assert.deepEqual(Object.keys(leagueShapes).sort(), codes)
  assert.deepEqual(
    [...europeLabelPlaces, ...balkansLabelPlaces].map((label) => label.code).sort(),
    codes,
  )
  assert.ok(contextShapes.length > 0)
})

test('each number, or the start of its line, falls on its own country', () => {
  for (const [view, labels] of [
    [europeView, europeLabelPlaces],
    [balkansView, balkansLabelPlaces],
  ] as const) {
    for (const label of labels) {
      assert.ok(
        contains(shapePath(leagueShapes[label.code]!), pointIn(view, label.anchor ?? label)),
        label.code,
      )
      assert.ok(label.left > 0 && label.left < 100 && label.top > 0 && label.top < 100)
    }
  }
})

test('Crimea is drawn in Ukraine and not in the background', () => {
  const simferopol = pointIn(europeView, placeIn(europeView, [34.1, 45.1]))
  assert.ok(contains(shapePath(leagueShapes.UKR!), simferopol))
  assert.ok(!contains(shapePath(contextShapes), simferopol))
})

test('the Atlantic islands go to their own box, in the colours of Portugal and Spain', () => {
  assert.deepEqual(
    islandScene(islandShapes).map(({ code, name }) => [code, name]),
    [
      ['PRT', 'Açores'],
      ['PRT', 'Madeira'],
      ['ESP', 'Canárias'],
    ],
  )
})

test('a tap at sea picks the nearest country within reach', () => {
  const labels = [
    { code: 'A', left: 10, top: 10 },
    { code: 'B', left: 50, top: 50, anchor: { left: 90, top: 90 } },
  ]
  const size = { width: 300, height: 300 }
  assert.equal(nearestLabel(labels, { x: 40, y: 40 }, size), 'A')
  assert.equal(nearestLabel(labels, { x: 265, y: 270 }, size), 'B')
  assert.equal(nearestLabel(labels, { x: 90, y: 90 }, size), null)
})

test('writes the viewBox of a view', () => {
  assert.equal(viewBox({ x: -1, y: 2, width: 3, height: 4 }), '-1 2 3 4')
})
