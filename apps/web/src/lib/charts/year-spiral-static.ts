// A espiral de anos vista de lado, completa e sem interação, como dados para um SVG estático: é o que a página mostra
// sem JavaScript. Usa a mesma geometria (`year-spiral.ts`) que o gráfico interativo; sem DOM nem React.

import {
  depthBand,
  leftmostOnRing,
  radiusOf,
  rightmostOnRing,
  sideView,
  spiralLayout,
  spiralModel,
  toScreen,
  yearZ,
  type DepthBand,
  type RadialScale,
  type SpiralMonth,
} from './year-spiral'

export type StaticSpiral = {
  /** O último ano (o da volta tracejada). */
  lastYear: number
  width: number
  height: number
  /** Troços da espiral por ano e por metade (a de trás mais fina), sem o último ano. */
  turns: ReadonlyArray<{ year: number; band: DepthBand; d: string }>
  /** O último ano, tracejado. */
  last: string
  /** O chão visto de lado: um segmento por círculo, à altura do chão. */
  rings: ReadonlyArray<{
    x1: number
    x2: number
    y: number
    emphasis: boolean
    label: string
    labelX: number
  }>
  /** As paredes do cilindro do círculo destacado. */
  walls: ReadonlyArray<{ x: number; y1: number; y2: number }>
  axis: { x: number; y1: number; y2: number }
  ruler: { x: number; y1: number; y2: number }
  yearTicks: ReadonlyArray<{ y: number; label: string }>
  lastLabel: { x: number; y: number }
  floorY: number
}

const fixed = (value: number) => Math.round(value * 10) / 10

export function staticSpiral(
  months: readonly SpiralMonth[],
  options: {
    width: number
    scale: RadialScale
    rings: ReadonlyArray<{ value: number; label: string; emphasis?: boolean }>
    yearTicks: readonly number[]
  },
): StaticSpiral {
  const layout = spiralLayout(options.width)
  const model = spiralModel(months, { height: layout.modelHeight, scale: options.scale })
  const at = (point: { x: number; y: number; z: number }) => toScreen(point, sideView, layout)
  const screen = model.points.map(at)
  const half = model.height / 2
  const floorZ = -half - layout.gap
  const topZ = half + layout.gap
  const lastStart = model.points.findIndex((point) => point.year === model.lastYear)

  const parts = new Map<string, { year: number; band: DepthBand; d: string[] }>()
  for (let index = 0; index + 1 < lastStart; index += 1) {
    const a = screen[index]!
    const b = screen[index + 1]!
    const band = depthBand(
      (a.forward + b.forward) / 2,
      (model.points[index]!.r + model.points[index + 1]!.r) / 2,
    )
    const year = model.points[index + 1]!.year
    const key = `${year}|${band}`
    const part = parts.get(key) ?? { year, band, d: [] }
    parts.set(key, part)
    part.d.push(`M${fixed(a.x)},${fixed(a.y)}L${fixed(b.x)},${fixed(b.y)}`)
  }
  const lastPoints = screen.slice(Math.max(0, lastStart - 1))
  const last = lastPoints
    .map((point, index) => `${index === 0 ? 'M' : 'L'}${fixed(point.x)},${fixed(point.y)}`)
    .join('')

  const floor = at({ x: 0, y: 0, z: floorZ })
  const top = at({ x: 0, y: 0, z: topZ })
  const emphasis = options.rings.find((ring) => ring.emphasis)
  const walls = emphasis
    ? [leftmostOnRing, rightmostOnRing].map((side) => {
        const radius = radiusOf(emphasis.value, options.scale)
        return {
          x: fixed(at(side(radius, floorZ, sideView)).x),
          y1: fixed(floor.y),
          y2: fixed(top.y),
        }
      })
    : []
  const rulerX = at(leftmostOnRing(layout.labelRadius, floorZ, sideView)).x

  return {
    lastYear: model.lastYear,
    width: layout.width,
    height: layout.height,
    turns: [...parts.values()].map((part) => ({ ...part, d: part.d.join('') })),
    last,
    rings: options.rings.map((ring) => {
      const radius = radiusOf(ring.value, options.scale) * layout.scale
      return {
        x1: fixed(layout.centerX - radius),
        x2: fixed(layout.centerX + radius),
        y: fixed(floor.y),
        emphasis: Boolean(ring.emphasis),
        label: ring.label,
        labelX: fixed(layout.centerX + radius),
      }
    }),
    walls,
    axis: { x: fixed(floor.x), y1: fixed(floor.y), y2: fixed(top.y) },
    ruler: { x: fixed(rulerX), y1: fixed(floor.y), y2: fixed(top.y) },
    yearTicks: options.yearTicks.map((year) => ({
      y: fixed(at({ x: 0, y: 0, z: yearZ(model, year) }).y),
      label: String(year),
    })),
    lastLabel: {
      x: fixed(layout.centerX),
      y: fixed(Math.min(...lastPoints.map((point) => point.y)) - 12),
    },
    floorY: fixed(floor.y),
  }
}
