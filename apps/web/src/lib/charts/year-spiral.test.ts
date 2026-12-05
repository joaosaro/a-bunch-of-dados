import assert from 'node:assert/strict'
import test from 'node:test'

import {
  angleOfFraction,
  cameraAfterKey,
  clampCamera,
  clearOfPoints,
  depthBand,
  heightToRadius,
  keyStep,
  leftmostOnRing,
  maxTilt,
  maxVerticalExtent,
  monthFraction,
  nearestPoint,
  project,
  radiusOf,
  revealedYear,
  revealMsPerYear,
  rightmostOnRing,
  ringPoints,
  sideView,
  spiralLayout,
  spiralModel,
  toScreen,
  visibleCount,
  yearZ,
  type SpiralMonth,
  dragRotation,
} from './year-spiral'
import { staticSpiral } from './year-spiral-static'

const close = (actual: number, expected: number, message?: string) =>
  assert.ok(Math.abs(actual - expected) < 1e-9, message ?? `${actual} ≠ ${expected}`)

/** Dois anos completos com um valor por mês (10 + mês), o segundo provisório. */
const months: SpiralMonth[] = [2000, 2001].flatMap((year) =>
  Array.from({ length: 12 }, (_, index) => ({
    year,
    month: index + 1,
    value: 10 + index + 1,
    provisional: year === 2001,
  })),
)
const model = spiralModel(months, { height: 4, scale: { base: 0, max: 35 } })
const point = (year: number, month: number) =>
  model.points.find((item) => item.year === year && item.month === month)!

test('escala genérica com base 0 (de 0 a 35): o raio é o valor a partir da base', () => {
  for (const item of model.points) {
    close(Math.hypot(item.x, item.y), item.value / 35)
    close(item.r, item.value / 35)
  }
  const negative = spiralModel([{ year: 2000, month: 1, value: -2, provisional: false }], {
    height: 1,
    scale: { base: 0, max: 35 },
  })
  assert.equal(negative.points[0]!.r, 0, 'um valor abaixo de 0 °C fica no eixo, não do outro lado')
})

test('a altura é ano + (mês − 0,5)/12, com o primeiro ano em baixo e centrada', () => {
  close(monthFraction(1), 0.5 / 12)
  const span = 2
  for (const item of model.points) {
    close(item.z, ((item.year - 2000 + (item.month - 0.5) / 12) / span - 0.5) * 4)
  }
  assert.ok(point(2000, 1).z < point(2000, 12).z)
  assert.ok(point(2000, 12).z < point(2001, 1).z)
  close(yearZ(model, 2001), point(2001, 1).z)
  assert.throws(() => spiralModel([], { height: 1, scale: { base: 0, max: 35 } }))
})

test('vista de lado: janeiro à esquerda, julho à direita, abril e outubro no eixo', () => {
  const january = project(point(2000, 1), sideView)
  const july = project(point(2000, 7), sideView)
  close(january.sx, -point(2000, 1).r)
  close(july.sx, point(2000, 7).r)
  close(project(point(2000, 4), sideView).sx, 0)
  close(project(point(2000, 10), sideView).sx, 0)
  // Sem inclinação, a altura no ecrã é a altura no modelo.
  close(january.up, point(2000, 1).z)
})

test('vistos de cima, os meses andam no sentido dos ponteiros do relógio', () => {
  const top = { yaw: 0, tilt: maxTilt }
  const screenAngle = (month: number) => {
    const projected = project(point(2000, month), top)
    return Math.atan2(projected.up, projected.sx)
  }
  // Janeiro à esquerda; no sentido dos ponteiros, abril fica em cima e outubro em baixo.
  close(Math.abs(screenAngle(1)), Math.abs(angleOfFraction(monthFraction(1)) - 2 * Math.PI))
  assert.ok(project(point(2000, 4), top).up > 0, 'abril em cima')
  assert.ok(project(point(2000, 10), top).up < 0, 'outubro em baixo')
})

test('a projeção é ortogonal: rodar não muda a distância ao eixo nem a altura', () => {
  for (const yaw of [0.3, 1.2, -2.5]) {
    const camera = { yaw, tilt: 0 }
    for (const item of model.points) {
      const projected = project(item, camera)
      close(Math.hypot(projected.sx, projected.forward), item.r)
      close(projected.up, item.z)
    }
  }
})

test('a câmara roda e inclina, sem passar da vista de cima nem de baixo', () => {
  assert.deepEqual(clampCamera({ yaw: 0, tilt: 3 }), { yaw: 0, tilt: maxTilt })
  assert.deepEqual(clampCamera({ yaw: 0, tilt: -3 }), { yaw: 0, tilt: -maxTilt })
  close(clampCamera({ yaw: 2 * Math.PI + 0.5, tilt: 0 }).yaw, 0.5)
  close(cameraAfterKey(sideView, 'ArrowRight')!.yaw, keyStep.yaw)
  close(cameraAfterKey(sideView, 'ArrowLeft')!.yaw, -keyStep.yaw)
  close(cameraAfterKey(sideView, 'ArrowUp')!.tilt, keyStep.tilt)
  close(cameraAfterKey(sideView, 'ArrowDown')!.tilt, -keyStep.tilt)
  assert.equal(cameraAfterKey(sideView, 'Enter'), null)
})

test('a figura tem altura para qualquer inclinação, com a proporção fixa', () => {
  close(maxVerticalExtent(3, 2), 5)
  for (const width of [320, 326, 680, 1200]) {
    const layout = spiralLayout(width)
    assert.equal(layout.modelHeight, heightToRadius, 'proporção altura/raio fixa')
    // Os rótulos dos meses e a régua (no raio dos rótulos) cabem na largura.
    assert.ok(layout.centerX - layout.labelRadius * layout.scale >= 30, `largura ${width}`)
    for (let tilt = -maxTilt; tilt <= maxTilt; tilt += Math.PI / 36) {
      for (const z of [-layout.monthLabelZ, layout.monthLabelZ]) {
        for (const ring of ringPoints(layout.labelRadius, z, 24)) {
          const screen = toScreen(ring, { yaw: 0.4, tilt }, layout)
          assert.ok(screen.y >= 0 && screen.y <= layout.height, `inclinação ${tilt}`)
        }
      }
    }
  }
  // A 360 px de ecrã, cada ano tem pelo menos 4 px de altura na vista de lado.
  const phone = spiralLayout(326)
  assert.ok((phone.modelHeight * phone.scale) / 96 >= 4)
})

test('as referências ficam à direita (valores dos círculos) e à esquerda (régua dos anos)', () => {
  const camera = { yaw: 1.1, tilt: 0.4 }
  close(project(rightmostOnRing(0.5, 0, camera), camera).sx, 0.5)
  close(project(leftmostOnRing(0.5, 0, camera), camera).sx, -0.5)
})

test('profundidade e ponto mais perto', () => {
  assert.equal(depthBand(-0.9, 1), 'near')
  assert.equal(depthBand(0.9, 1), 'far')
  assert.equal(depthBand(0, 1), 'middle')
  assert.equal(depthBand(0, 0), 'middle')
  const screen = [
    { x: 0, y: 0, depth: 0 },
    { x: 10, y: 0, depth: 0.5 },
    { x: 10, y: 0, depth: -0.5 },
  ]
  assert.equal(nearestPoint(screen, 1, 0), 0)
  assert.equal(nearestPoint(screen, 10, 0), 2, 'entre dois pontos sobrepostos, o da frente')
  assert.equal(nearestPoint(screen, 100, 100), null)
})

test('os rótulos saem da coluna de pontos que lhes passa por baixo', () => {
  const points = [
    { x: 100, y: 50 },
    { x: 104, y: 80 },
    { x: 300, y: 500 },
  ]
  assert.equal(clearOfPoints(points, { x: 100, y: 60, halfWidth: 10 }, 1, 14), 94)
  assert.equal(clearOfPoints(points, { x: 100, y: 60, halfWidth: 10 }, -1, 6), 44)
  assert.equal(
    clearOfPoints(points, { x: 100, y: 120, halfWidth: 10 }, 1, 14),
    120,
    'já está livre',
  )
  assert.equal(clearOfPoints(points, { x: 200, y: 60, halfWidth: 10 }, 1), 60, 'coluna vazia')
})

test('escala do artigo: eixo em −7,5 (−4,5 menos 3), raio máximo em +7,5 °C', () => {
  const scale = { base: -7.5, max: 7.5 }
  close(radiusOf(-7.5, scale), 0)
  close(radiusOf(-4.5, scale), 0.2)
  close(radiusOf(0, scale), 0.5)
  close(radiusOf(7.5, scale), 1)
  close(radiusOf(-8, scale), 0)
  const anomalies = spiralModel(
    [
      { year: 2000, month: 1, value: -2, provisional: false },
      { year: 2000, month: 7, value: 4, provisional: false },
    ],
    { height: 1, scale },
  )
  close(anomalies.points[0]!.r, 5.5 / 15)
  close(project(anomalies.points[1]!, sideView).sx, 11.5 / 15, 'julho à direita, a 11,5 °C do eixo')
})

test('animação de entrada: nunca vazia, um ano de cada vez, até ao último', () => {
  assert.equal(revealedYear(-100, 1931, 2026), 1931)
  assert.equal(revealedYear(0, 1931, 2026), 1931)
  assert.equal(revealedYear(revealMsPerYear * 10, 1931, 2026), 1941)
  assert.equal(revealedYear(revealMsPerYear * 95, 1931, 2026), 2026)
  assert.equal(revealedYear(1e9, 1931, 2026), 2026)
  assert.equal(visibleCount(months, 1999), 0)
  assert.equal(visibleCount(months, 2000), 12)
  assert.equal(visibleCount(months, 2001), 24)
})

test('sem JavaScript: a espiral estática, de lado, completa, com o último ano tracejado à parte', () => {
  const view = staticSpiral(months, {
    width: 640,
    scale: { base: 0, max: 35 },
    rings: [
      { value: 10, label: '10' },
      { value: 20, label: '20', emphasis: true },
    ],
    yearTicks: [2000, 2001],
  })
  assert.equal(view.width, 640)
  assert.ok(view.height > 0)
  assert.ok(view.last.startsWith('M'), 'o último ano tem caminho próprio')
  assert.ok(view.turns.length > 0)
  assert.deepEqual(
    [...new Set(view.turns.map((turn) => turn.year))],
    [2000],
    'só o primeiro ano fora do último',
  )
  assert.equal(view.walls.length, 2, 'cilindro do círculo destacado')
  const ring = view.rings.find((item) => item.emphasis)!
  assert.ok(
    Math.abs(ring.x2 - 320 - (20 / 35) * spiralLayout(640).scale) < 0.1,
    'raio do círculo na escala (arredondado a 0,1 px)',
  )
  assert.ok(view.yearTicks[0]!.y > view.yearTicks[1]!.y, 'o primeiro ano em baixo')
})

test('dragRotation: no ecrã tátil só inclina no modo 3D; o rato inclina sempre', () => {
  assert.deepEqual(dragRotation(10, 20, 0.01, { touch: false, free: false }), {
    yaw: 0.1,
    tilt: 0.2,
  })
  assert.deepEqual(dragRotation(10, 20, 0.01, { touch: true, free: false }), { yaw: 0.1, tilt: 0 })
  assert.deepEqual(dragRotation(10, 20, 0.01, { touch: true, free: true }), { yaw: 0.1, tilt: 0.2 })
})
