import { curveMonotoneX, extent, line, max, scaleBand, scaleLinear } from 'd3'

// Geometry for the small chart on social share cards. Pure data in, SVG path
// strings and pixel positions out, so any renderer (Satori, DOM, canvas) can draw it.

export type SharePoint = { x: number; y: number | null }

export type ShareLineSpec = {
  kind: 'lines'
  caption: string
  series: ReadonlyArray<{ label: string; color: string; values: readonly SharePoint[] }>
  formatValue: (value: number) => string
  /** Texto das duas marcas do eixo; por omissão, o próprio valor (um ano). */
  formatTick?: (x: number) => string
}

export type ShareBarSpec = {
  kind: 'bars'
  caption: string
  values: readonly SharePoint[]
  color: string
  highlightColor: string
  formatValue: (value: number) => string
}

/** O preenchimento de uma forma: liso, riscado ou com pontos. */
export type SharePaint = { kind: 'solid' | 'hatch' | 'dots'; base: string; mark?: string }

/** Um mapa: contornos já projetados, nas unidades de `view`. */
export type ShareMapSpec = {
  kind: 'map'
  caption: string
  view: { x: number; y: number; width: number; height: number }
  shapes: ReadonlyArray<{ path: string; paint: SharePaint }>
}

export type ShareChartSpec = ShareLineSpec | ShareBarSpec | ShareMapSpec

export type ShareTick = { x: number; label: string }

export type ShareLineLayout = {
  kind: 'lines'
  width: number
  height: number
  baseline: number
  series: Array<{
    label: string
    color: string
    path: string
    endX: number
    endY: number
    labelY: number
    value: string
  }>
  ticks: ShareTick[]
}

export type ShareBarLayout = {
  kind: 'bars'
  width: number
  height: number
  baseline: number
  bars: Array<{ x: number; y: number; width: number; height: number; highlight: boolean }>
  peak: { x: number; y: number; label: string }
  ticks: ShareTick[]
}

export type ShareMapLayout = {
  kind: 'map'
  width: number
  height: number
  viewBox: string
  /** Unidades do mapa por píxel, para os traços e os padrões terem o tamanho certo. */
  unit: number
  shapes: ShareMapSpec['shapes']
  ticks: ShareTick[]
}

export type ShareChartLayout = ShareLineLayout | ShareBarLayout | ShareMapLayout

type Size = { width: number; height: number }

const topPadding = 28
const labelGap = 30

function isDefined(point: SharePoint): point is { x: number; y: number } {
  return point.y !== null && Number.isFinite(point.y)
}

function edgeTicks(
  xs: readonly number[],
  toPixel: (x: number) => number,
  format: (x: number) => string = String,
): ShareTick[] {
  const [first, last] = extent(xs)
  if (first === undefined || last === undefined) {
    return []
  }
  return [first, last].map((x) => ({ x: toPixel(x), label: format(x) }))
}

// Pushes end labels apart so they never overlap, keeping them inside the chart.
export function dodgeLabels(
  positions: readonly number[],
  gap: number,
  minY: number,
  maxY: number,
): number[] {
  const order = positions.map((y, index) => ({ y, index })).sort((a, b) => a.y - b.y)

  for (let i = 1; i < order.length; i++) {
    order[i].y = Math.max(order[i].y, order[i - 1].y + gap)
  }
  const overflow = order.length ? order[order.length - 1].y - maxY : 0
  if (overflow > 0) {
    order.forEach((item) => (item.y -= overflow))
  }
  for (let i = order.length - 2; i >= 0; i--) {
    order[i].y = Math.min(order[i].y, order[i + 1].y - gap)
  }
  order.forEach((item) => (item.y = Math.max(item.y, minY)))

  const result = new Array<number>(positions.length)
  order.forEach((item) => (result[item.index] = item.y))
  return result
}

function layoutLines(
  spec: ShareLineSpec,
  { width, height }: Size,
  labelWidth: number,
): ShareLineLayout {
  const all = spec.series.flatMap((series) => series.values.filter(isDefined))
  const [minX = 0, maxX = 1] = extent(all, (point) => point.x)
  const plotRight = width - labelWidth
  const x = scaleLinear().domain([minX, maxX]).range([0, plotRight])
  const y = scaleLinear()
    .domain([0, max(all, (point) => point.y) ?? 1])
    .nice()
    .range([height, topPadding])

  const path = line<{ x: number; y: number }>()
    .x((point) => x(point.x))
    .y((point) => y(point.y))
    .curve(curveMonotoneX)

  const series = spec.series.map((item) => {
    const defined = item.values.filter(isDefined)
    const last = defined[defined.length - 1]
    return {
      label: item.label,
      color: item.color,
      path: path(defined) ?? '',
      endX: x(last.x),
      endY: y(last.y),
      value: spec.formatValue(last.y),
    }
  })

  const labelYs = dodgeLabels(
    series.map((item) => item.endY),
    labelGap,
    labelGap / 2,
    height - labelGap / 2,
  )

  return {
    kind: 'lines',
    width,
    height,
    baseline: height,
    series: series.map((item, index) => ({ ...item, labelY: labelYs[index] })),
    ticks: edgeTicks(
      all.map((point) => point.x),
      x,
      spec.formatTick,
    ),
  }
}

function layoutBars(spec: ShareBarSpec, { width, height }: Size): ShareBarLayout {
  const values = spec.values.filter(isDefined)
  const x = scaleBand<number>()
    .domain(values.map((point) => point.x))
    .range([0, width])
    .paddingInner(0.28)
  const y = scaleLinear()
    .domain([0, max(values, (point) => point.y) ?? 1])
    .range([height, topPadding])

  const peakValue = max(values, (point) => point.y) ?? 0
  const peakIndex = values.findIndex((point) => point.y === peakValue)
  const bars = values.map((point, index) => ({
    x: x(point.x) ?? 0,
    y: y(point.y),
    width: x.bandwidth(),
    height: height - y(point.y),
    highlight: index === peakIndex,
  }))
  const peakBar = bars[peakIndex]

  return {
    kind: 'bars',
    width,
    height,
    baseline: height,
    bars,
    peak: {
      x: peakBar ? peakBar.x + peakBar.width / 2 : 0,
      y: peakBar ? peakBar.y : height,
      label: `${spec.formatValue(peakValue)} em ${values[peakIndex]?.x ?? ''}`,
    },
    ticks: edgeTicks(
      values.map((point) => point.x),
      (value) => (x(value) ?? 0) + x.bandwidth() / 2,
    ),
  }
}

function layoutMap({ view, shapes }: ShareMapSpec, { width, height }: Size): ShareMapLayout {
  return {
    kind: 'map',
    width,
    height,
    viewBox: `${view.x} ${view.y} ${view.width} ${view.height}`,
    unit: Math.max(view.width / width, view.height / height),
    shapes,
    ticks: [],
  }
}

export function layoutShareChart(
  spec: ShareChartSpec,
  size: Size,
  labelWidth = 150,
): ShareChartLayout {
  if (spec.kind === 'map') {
    return layoutMap(spec, size)
  }
  return spec.kind === 'lines' ? layoutLines(spec, size, labelWidth) : layoutBars(spec, size)
}
