import assert from 'node:assert/strict'
import test from 'node:test'

import { snake } from '../../app/(public)/publicacoes/campeonatos-nacionais/article-data'
import {
  infoMark,
  narrowSnake,
  smoothed,
  snakeCountAt,
  snakeCurve,
  snakeData,
  snakeGeometry,
  snakeScene,
  textWidth,
  wideSnake,
  type SnakeScene,
} from './champions-snake'

const data = snakeData(snake)
const total = data.letters.length
const scenes = [wideSnake, narrowSnake].map((layout) => snakeScene(layout, data))

type Box = { name: string; left: number; right: number; top: number; bottom: number }

const box = (
  name: string,
  text: string,
  { x, y, size, anchor }: { x: number; y: number; size: number; anchor: string },
  bold = false,
): Box => {
  const width = textWidth(text, size, bold)
  const left = x - { start: 0, middle: width / 2, end: width }[anchor]!
  return { name, left, right: left + width, top: y - size * 0.76, bottom: y + size * 0.2 }
}

/** As caixas de todo o texto à volta da fita. */
const boxesOf = ({ decades, periods, arrivals }: SnakeScene): Box[] => [
  ...decades.map((item) => box(item.text, item.text, item)),
  ...periods.map((item) => box(`${item.text} (${item.at})`, item.text, item, item.owner !== null)),
  ...periods
    .filter((item) => item.detail)
    .map((item) =>
      box(`${item.text}, conta`, item.detail!, { ...item, y: item.detailY, size: item.detailSize }),
    ),
  // O nome e o «i» a seguir.
  ...arrivals.map((item) => {
    const name = box(item.text, item.text, item, true)
    return { ...name, right: item.hit.x + item.hit.info + infoMark.size }
  }),
  ...arrivals.map((item) =>
    box(`${item.text}, conta`, item.detail, { ...item, y: item.detailY, size: item.detailSize }),
  ),
]
const inside = ({ x, y }: { x: number; y: number }, area: Box) =>
  x > area.left && x < area.right && y > area.top && y < area.bottom

test('the snake is one line cut into equal seasons', () => {
  for (const { layout, geometry } of scenes) {
    const curve = snakeCurve(layout)
    assert.ok(Math.abs(geometry.unit * total - curve.length) < 1e-6)
    for (let distance = 0; distance < curve.length; distance += 7) {
      const { tx, ty } = curve.at(distance)
      assert.ok(Math.abs(Math.hypot(tx, ty) - 1) < 1e-6)
    }
  }
})

test('it gets thicker with the titles of the top club, and the tail is the thinnest part', () => {
  const flat = (titles: number) => snakeGeometry(wideSnake, Array<number>(total).fill(titles))
  assert.ok(flat(8).halfWidth(40) > flat(6).halfWidth(40))
  assert.ok(flat(6).halfWidth(40) > flat(4).halfWidth(40))
  assert.ok(flat(6).halfWidth(0) < flat(6).halfWidth(3) / 3)
  assert.equal(smoothed([4, 8, 4], 1), 6)
  assert.equal(smoothed([5, 5, 5], 0), 5)
})

test('nothing leaves the drawing, not even in the curves', () => {
  for (const { layout, geometry, arrivals, ...scene } of scenes) {
    for (let position = 0; position <= total; position += 0.1) {
      for (const side of [-1, 1]) {
        const { x, y } = geometry.beside(position, side * geometry.halfWidth(position))
        assert.ok(x > 1 && x < layout.width - 1 && y > 1 && y < layout.height - 1, layout.key)
      }
    }
    for (const area of boxesOf({ layout, geometry, arrivals, ...scene })) {
      const where = `${area.name} (${layout.key})`
      assert.ok(area.left >= 0 && area.right <= layout.width, where)
      assert.ok(area.top >= 0 && area.bottom <= layout.height, where)
    }
  }
})

test('the labels do not touch each other, the snake or the arrows', () => {
  for (const scene of scenes) {
    const { layout, geometry } = scene
    const boxes = boxesOf(scene)
    for (const [index, a] of boxes.entries()) {
      for (const b of boxes.slice(index + 1)) {
        assert.ok(
          a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top,
          `${a.name} sobre ${b.name} (${layout.key})`,
        )
      }
      for (let position = 0; position <= total; position += 0.1) {
        const width = scene.outerWidth(position)
        for (const share of [-1, -0.5, 0, 0.5, 1]) {
          assert.ok(
            !inside(geometry.beside(position, share * width), a),
            `${a.name} sobre a cobra (${layout.key})`,
          )
        }
      }
      for (const arrival of scene.arrivals) {
        assert.ok(
          !arrival.arrow.points.some((point) => inside(point, a)),
          `a seta de ${arrival.text} por cima de ${a.name} (${layout.key})`,
        )
      }
    }
  }
})

test('each arrow ends just outside the snake, at the moment of the arrival, without crossing it', () => {
  for (const { layout, geometry, arrivals, outerWidth } of scenes) {
    assert.equal(arrivals.length, snake.arrivals.length)
    for (const arrival of arrivals) {
      const centre = geometry.beside(arrival.at, 0)
      const distance = Math.hypot(arrival.touch.x - centre.x, arrival.touch.y - centre.y)
      assert.ok(Math.abs(distance - outerWidth(arrival.at) - 5) < 0.01)
      for (const point of arrival.arrow.points) {
        for (let position = 0; position <= total; position += 0.2) {
          const { x, y } = geometry.beside(position, 0)
          const gap = Math.hypot(point.x - x, point.y - y) - outerWidth(position)
          assert.ok(gap > 1, `a seta de ${arrival.text} atravessa a cobra (${layout.key})`)
        }
      }
    }
  }
})

test('a streak is one block with its name, and every other season has its letter', () => {
  const inStreaks = snake.streaks.reduce((sum, { from, to }) => sum + to - from + 1, 0)
  for (const scene of scenes) {
    assert.equal(scene.names.length, snake.streaks.length)
    assert.equal(scene.letters.length, total - inStreaks)
    assert.equal(scene.seasons.length, total)
    const first = snake.streaks[0]!
    assert.equal(scene.joined(first.from), false)
    assert.equal(scene.joined(first.to), true)
  }
})

test('on phones every text is at least 11 px at 360 px wide', () => {
  // A 360 px, o desenho tem 318 px para 320 unidades.
  const scale = 318 / narrowSnake.width
  const { type, letter, name } = narrowSnake
  for (const size of [...Object.values(type), letter.min, name]) {
    assert.ok(size * scale >= 11)
  }
})

test('it grows from nothing to the whole list in about ten seconds', () => {
  assert.equal(snakeCountAt(0, total), 0)
  assert.equal(snakeCountAt(5000, total), total / 2)
  assert.equal(snakeCountAt(10_000, total), total)
  assert.equal(snakeCountAt(60_000, total), total)
})

test('each era, and only an era, has a shadow from its first to its last season', () => {
  const eras = snake.periods.filter((period) => period.owner !== null)
  for (const { layout, halos, geometry, outerWidth } of scenes) {
    assert.deepEqual(
      halos.map(({ from, to, owner }) => ({ from, to, owner })),
      eras.map(({ from, to, owner }) => ({ from, to, owner })),
    )
    for (let position = 0; position <= total; position += 0.1) {
      for (const side of [-1, 1]) {
        const { x } = geometry.beside(position, side * outerWidth(position))
        assert.ok(x > 0 && x < layout.width, `sombra cortada (${layout.key}): ${x}`)
      }
    }
  }
})
