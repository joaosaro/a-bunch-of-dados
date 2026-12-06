import { select, type Selection } from 'd3'

import { chartColors } from './theme'
import {
  cameraAfterKey,
  clampCamera,
  clearOfPoints,
  depthBand,
  depthWidth,
  dragRotation,
  leftmostOnRing,
  monthDirection,
  nearestPoint,
  monthFraction,
  project,
  radiusOf,
  revealMsPerYear,
  clampRevealYear,
  revealedYear,
  ringPoints,
  rightmostOnRing,
  rotateCamera,
  spiralLayout,
  spiralModel,
  toScreen,
  visibleCount,
  yearZ,
  type Camera,
  type RadialScale,
  type DepthBand,
  type SpiralModel,
  type SpiralLayout,
  type SpiralMonth,
} from './year-spiral'

/** Largura que as médias por década precisam à direita da espiral. */
const decadesWidth = 118

/** As médias por década cabem à direita da espiral? Se não, quem monta o gráfico escreve-as por baixo. */
export function decadesFit(
  layout: Pick<SpiralLayout, 'width' | 'centerX' | 'scale' | 'labelRadius'>,
) {
  return layout.width - (layout.centerX + (layout.labelRadius + 0.3) * layout.scale) >= decadesWidth
}

export type YearSpiralSeries = {
  months: readonly SpiralMonth[]
  /** Nome da série na dica: «Média das máximas». */
  valueLabel: string
  /** O valor de um mês na dica (por omissão, `formatValue` do valor desenhado). */
  valueText?: (index: number) => string
  /**
   * Médias por década até um ano (o último desenhado), escritas à direita da espiral à altura de cada década (se
   * couberem). Quem monta decide o texto (por exemplo, a década em curso sem número).
   */
  decades?: (untilYear: number) => ReadonlyArray<{ from: number; years: number; label: string }>
}

export type YearSpiralOptions = YearSpiralSeries & {
  width: number
  camera: Camera
  /** A escala do raio (base no eixo), igual em todas as séries. */
  scale: RadialScale
  /**
   * Círculos de referência no chão, com o valor e o texto. O destacado (a referência, por exemplo 0 = média de um
   * período) é também desenhado como um cilindro transparente, para se ver a toda a altura.
   */
  rings: ReadonlyArray<{ value: number; label: string; emphasis?: boolean }>
  /** Anos marcados na régua vertical. */
  yearTicks: readonly number[]
  formatValue: (value: number) => string
  /** Texto do eixo central (vazio: o centro não tem valor). */
  baseLabel?: string
  /**
   * Na vista de lado, em vez dos valores dos círculos: o nome da referência, por baixo de cada parede do cilindro, e o
   * sentido para fora («mais quente»), dos dois lados.
   */
  wallLabels?: { reference: string; outward: string }
  /** Título das médias por década, por cima delas. */
  decadesTitle?: string
  /** Nome do mês na dica (por extenso). */
  monthName: (month: number) => string
  /** Meses com rótulo à volta, a indicar a direção, com o texto curto: [[1, 'jan'], …]. */
  monthLabels: ReadonlyArray<readonly [number, string]>
  /** Rótulo do último ano, incompleto e provisório. */
  lastLabel: string
  /** A cor de cada volta, pelo ano (por omissão, a cor primária do tema em todas). */
  yearColor?: (year: number) => string
  statusLabel: (provisional: boolean) => string
  /** Até que ano está desenhada a espiral e se a animação de entrada está a correr (por omissão, completa). */
  reveal?: { year: number; playing: boolean }
  onCameraChange?: (camera: Camera) => void
  onRevealChange?: (reveal: { year: number; playing: boolean }) => void
}

export type YearSpiralHandle = {
  setSeries: (series: YearSpiralSeries) => void
  setCamera: (camera: Camera) => void
  /** Desenha a espiral ano a ano desde o primeiro ano (o primeiro fica sempre visível). */
  play: () => void
  /** Mostra a espiral completa, sem animação. */
  showAll: () => void
  /** Desenha até um ano (nunca antes do primeiro) e para a animação, se estiver a correr. */
  setRevealYear: (year: number) => void
  /**
   * Modo 3D no ecrã tátil: o dedo também inclina. Quem monta muda o `touch-action` do contentor para `none` enquanto
   * estiver ligado (senão o browser fica com o arrasto vertical para deslocar a página).
   */
  setFreeTouch: (free: boolean) => void
  destroy: () => void
}

type Text = Selection<SVGTextElement, unknown, null, undefined>

const palette = {
  line: chartColors.primary,
  text: chartColors.text,
  muted: chartColors.muted,
  surface: 'var(--panel)',
}

/** Radianos por píxel de arrasto. */
const dragSpeed = 0.01
const dragThreshold = 4

const pathOf = (points: ReadonlyArray<{ x: number; y: number }>) =>
  points
    .map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)},${point.y.toFixed(1)}`)
    .join('')

/**
 * Espiral de anos em SVG, com D3 e projeção ortográfica feita à mão. Monta-se dentro de `container`, que deve receber
 * o foco do teclado e ter `touch-action: pan-y`. Rato: arrastar roda (horizontal) e inclina (vertical). Toque: só o
 * arrasto horizontal roda, a não ser no modo 3D (`setFreeTouch`), em que o dedo também inclina. Teclado: setas esquerda/direita rodam, cima/baixo inclinam. Passar o ponteiro (ou tocar
 * sem arrastar) mostra o mês mais perto. Não há rotação automática; a única animação é a de entrada (`play`), que
 * desenha um ano de cada vez, nunca começa vazia e deixa rodar enquanto corre.
 */
export function createYearSpiralChart(
  container: HTMLElement,
  options: YearSpiralOptions,
): YearSpiralHandle {
  const layout = spiralLayout(options.width)
  let series: YearSpiralSeries = options
  let camera = clampCamera(options.camera)
  let model: SpiralModel = buildModel(series.months)
  let cursor: number | null = null
  let frame = 0
  let revealYear = options.reveal?.year ?? model.lastYear
  let playing = options.reveal?.playing ?? false
  let playFrame = 0
  let playStart: number | null = null

  function buildModel(months: readonly SpiralMonth[]) {
    return spiralModel(months, { height: layout.modelHeight, scale: options.scale })
  }

  const root = select(container)
  const svg = root
    .append('svg')
    .attr('aria-hidden', 'true')
    .attr('focusable', 'false')
    .attr('width', layout.width)
    .attr('height', layout.height)
    .attr('viewBox', `0 0 ${layout.width} ${layout.height}`)
    .style('display', 'block')
    .style('max-width', '100%')
    .style('font-size', '12px')

  const halo = (selection: Text) =>
    selection
      .attr('paint-order', 'stroke')
      .attr('stroke', palette.surface)
      .attr('stroke-width', 3)
      .attr('stroke-linejoin', 'round')
  const label = (fill: string = palette.muted, anchor = 'middle') =>
    halo(svg.append('text')).attr('fill', fill).attr('text-anchor', anchor)

  // Referências: círculos no chão, eixo central (0 °C) e régua dos anos.
  const reference = svg
    .append('g')
    .attr('fill', 'none')
    .attr('stroke', palette.muted)
    .attr('stroke-width', 1)
  const ringPaths = options.rings.map((ring) =>
    ring.emphasis
      ? reference
          .append('path')
          .attr('stroke', palette.text)
          .attr('stroke-opacity', 0.85)
          .attr('stroke-width', 1.5)
      : reference.append('path').attr('stroke-opacity', 0.5),
  )
  // O cilindro da referência: o círculo do topo e as duas paredes que se veem de qualquer ângulo.
  const emphasis = options.rings.find((ring) => ring.emphasis)
  const cylinder = emphasis
    ? {
        top: reference
          .append('path')
          .attr('stroke', palette.text)
          .attr('stroke-opacity', 0.55)
          .attr('stroke-dasharray', '4,3'),
        walls: [0, 1].map(() =>
          reference
            .append('line')
            .attr('stroke', palette.text)
            .attr('stroke-opacity', 0.55)
            .attr('stroke-dasharray', '4,3'),
        ),
      }
    : null
  const axis = reference.append('line').attr('stroke-opacity', 0.6).attr('stroke-dasharray', '3,3')
  const ruler = reference.append('line').attr('stroke-opacity', 0.6)
  const rulerTicks = options.yearTicks.map(() =>
    reference.append('line').attr('stroke-opacity', 0.8),
  )

  const lines = svg
    .append('g')
    .attr('fill', 'none')
    .attr('stroke', palette.line)
    .attr('stroke-linejoin', 'round')
  // Uma linha por ano e por metade (frente, lado, trás): a cor é a do ano, a espessura a da metade.
  const turns = lines.append('g')
  const colorOf = options.yearColor ?? (() => palette.line)
  const yearColors = new Map<number, string>()
  const colorFor = (year: number) => {
    let color = yearColors.get(year)
    if (color === undefined) {
      color = colorOf(year)
      yearColors.set(year, color)
    }
    return color
  }
  // O ano mais recente: mais grosso, tracejado (incompleto e provisório) e com um contorno da cor do fundo.
  const lastHalo = lines.append('path').attr('stroke', palette.surface).attr('stroke-width', 6)
  const lastPath = lines
    .append('path')
    .attr('stroke', colorFor(model.lastYear))
    .attr('stroke-width', 2.5)
    .attr('stroke-dasharray', '5,3')
  const lastDot = svg
    .append('circle')
    .attr('r', 4)
    .attr('fill', palette.surface)
    .attr('stroke', colorFor(model.lastYear))
    .attr('stroke-width', 2)

  const ringLabels = options.rings.map((ring) =>
    ring.emphasis
      ? label(palette.text).attr('font-weight', 700).text(ring.label)
      : label().text(ring.label),
  )
  const baseLabel = label().text(options.baseLabel ?? '')
  const wallNames = [0, 1].map(() =>
    label(palette.text)
      .attr('font-weight', 700)
      .text(options.wallLabels?.reference ?? ''),
  )
  const outward = options.wallLabels?.outward
  const wallArrows = [
    label(palette.muted, 'end').text(outward ? `← ${outward}` : ''),
    label(palette.muted, 'start').text(outward ? `${outward} →` : ''),
  ]
  // Médias por década, à direita, fora da espiral: só se houver espaço (ver `decadesFit`).
  const showDecades = decadesFit(layout)
  const decadesGroup = svg.append('g').style('display', showDecades ? 'inline' : 'none')
  const decadesTitle = halo(decadesGroup.append('text'))
    .attr('fill', palette.text)
    .attr('font-weight', 700)
    .text(options.decadesTitle ?? '')
  let decadeLabels: Text[] = []
  const yearLabels = options.yearTicks.map((year) => label(palette.muted, 'end').text(String(year)))
  const monthLabels = options.monthLabels.map(([month, text]) => ({
    month,
    node: label().text(text),
  }))
  // O ano que a animação está a desenhar, ao lado do último ponto desenhado.
  const yearLabel = label(palette.text, 'start').attr('font-weight', 700).style('display', 'none')
  const lastLabel = label(palette.text).attr('font-weight', 700)
  /** O rótulo do topo: o ano que se está a desenhar ou, no fim, o do último ano. */
  function setTopLabel(text: string) {
    if (lastLabel.text() === text) {
      return
    }
    lastLabel.text(text)
    const node = lastLabel.node()
    const measured =
      node && typeof node.getComputedTextLength === 'function' ? node.getComputedTextLength() : 0
    topLabelWidth = measured || text.length * 6.5
  }
  let topLabelWidth = 0

  const marker = svg
    .append('circle')
    .attr('r', 5)
    .attr('fill', palette.text)
    .attr('stroke', palette.surface)
    .attr('stroke-width', 2)
    .style('display', 'none')

  const tooltip = root
    .append('div')
    .attr('aria-hidden', 'true')
    .style('position', 'absolute')
    .style('pointer-events', 'none')
    .style('display', 'none')
    .style('background', palette.surface)
    .style('color', palette.text)
    .style('border', '1px solid color-mix(in srgb, currentColor 18%, transparent)')
    .style('border-radius', '6px')
    .style('box-shadow', '0 4px 14px rgb(0 0 0 / 12%)')
    .style('font-size', '0.82rem')
    .style('line-height', '1.35')
    .style('padding', '6px 9px')
    .style('white-space', 'nowrap')
    .style('z-index', '2')

  let screen: ReturnType<typeof projectAll> = []

  function projectAll() {
    return model.points.map((point) => toScreen(point, camera, layout))
  }

  const at = (point: { x: number; y: number; z: number }) => toScreen(point, camera, layout)

  function render() {
    frame = 0
    screen = projectAll()
    const half = model.height / 2
    const floorZ = -half - layout.gap
    const topZ = half + layout.gap

    for (const [index, ring] of options.rings.entries()) {
      ringPaths[index]!.attr(
        'd',
        pathOf(ringPoints(radiusOf(ring.value, options.scale), floorZ).map(at)),
      )
    }
    if (cylinder && emphasis) {
      const radius = radiusOf(emphasis.value, options.scale)
      cylinder.top.attr('d', pathOf(ringPoints(radius, topZ).map(at)))
      for (const [index, side] of [leftmostOnRing, rightmostOnRing].entries()) {
        const bottom = at(side(radius, floorZ, camera))
        const top = at(side(radius, topZ, camera))
        cylinder.walls[index]!.attr('x1', bottom.x)
          .attr('y1', bottom.y)
          .attr('x2', top.x)
          .attr('y2', top.y)
      }
    }
    const axisBottom = at({ x: 0, y: 0, z: floorZ })
    const axisTop = at({ x: 0, y: 0, z: topZ })
    axis
      .attr('x1', axisBottom.x)
      .attr('y1', axisBottom.y)
      .attr('x2', axisTop.x)
      .attr('y2', axisTop.y)

    // A régua dos anos fica sempre à esquerda do ecrã, fora da espiral, e inclina com a câmara.
    // Vista quase de cima (ou de baixo), os anos ficam todos no mesmo sítio: a régua e as décadas escondem-se.
    const collapsed = Math.abs(Math.cos(camera.tilt)) < 0.3
    const rulerDisplay = collapsed ? 'none' : 'inline'
    ruler.style('display', rulerDisplay)
    for (const node of [...rulerTicks, ...yearLabels]) {
      node.style('display', rulerDisplay)
    }
    decadesGroup.style('display', showDecades && !collapsed ? 'inline' : 'none')
    const rulerBottom = at(leftmostOnRing(layout.labelRadius, floorZ, camera))
    const rulerTop = at(leftmostOnRing(layout.labelRadius, topZ, camera))
    ruler
      .attr('x1', rulerBottom.x)
      .attr('y1', rulerBottom.y)
      .attr('x2', rulerTop.x)
      .attr('y2', rulerTop.y)
    for (const [index, year] of options.yearTicks.entries()) {
      const tick = at(leftmostOnRing(layout.labelRadius, yearZ(model, year), camera))
      rulerTicks[index]!.attr('x1', tick.x - 4)
        .attr('y1', tick.y)
        .attr('x2', tick.x)
        .attr('y2', tick.y)
      yearLabels[index]!.attr('x', tick.x - 6).attr('y', tick.y + 4)
    }

    // Troços da espiral até ao ano desenhado, separados pela metade em que ficam; o último ano à parte.
    const parts = new Map<string, { year: number; band: DepthBand; d: string[] }>()
    const points = model.points
    const count = visibleCount(points, revealYear)
    const complete = count === points.length
    const visible = screen.slice(0, count)
    const lastStart = points.findIndex((point) => point.year === model.lastYear)
    const bandEnd = complete ? lastStart : count
    for (let index = 0; index + 1 < bandEnd; index += 1) {
      const a = screen[index]!
      const b = screen[index + 1]!
      const band = depthBand(
        (a.forward + b.forward) / 2,
        (points[index]!.r + points[index + 1]!.r) / 2,
      )
      // O troço que liga dezembro a janeiro pertence ao ano novo.
      const year = points[index + 1]!.year
      const key = `${year}|${band}`
      let part = parts.get(key)
      if (!part) {
        part = { year, band, d: [] }
        parts.set(key, part)
      }
      part.d.push(`M${a.x.toFixed(1)},${a.y.toFixed(1)}L${b.x.toFixed(1)},${b.y.toFixed(1)}`)
    }
    turns
      .selectAll<SVGPathElement, { year: number; band: DepthBand; d: string[] }>('path')
      .data([...parts.values()], (part) => `${part.year}|${part.band}`)
      .join('path')
      .attr('stroke', (part) => colorFor(part.year))
      .attr('stroke-width', (part) => depthWidth[part.band])
      .attr('d', (part) => part.d.join(''))
    const lastYear = complete ? screen.slice(Math.max(0, lastStart - 1)) : []
    const lastD = complete ? pathOf(lastYear) : ''
    lastHalo.attr('d', lastD)
    lastPath.attr('d', lastD)
    const end = visible.at(-1)!
    lastDot.attr('cx', end.x).attr('cy', end.y)
    // O rótulo do último ano (incompleto e provisório) está sempre no sítio da sua volta, desde o início da animação,
    // para a volta de 2026 nunca parecer um ano acabado. Durante a animação, o ano corrente vai ao lado do traço.
    setTopLabel(options.lastLabel)
    const topYear = screen.slice(lastStart)
    yearLabel
      .style('display', complete ? 'none' : 'inline')
      .attr('x', end.x + 9)
      .attr('y', end.y + 4)
      .text(String(revealYear))

    // Rótulos que nunca ficam por cima das voltas: empurrados para fora da coluna de pontos que lhes passa por baixo.
    const textHalf = (text: string) => text.length * 3.4 + 8
    const below = (x: number, y: number, text: string) =>
      Math.min(
        layout.height - 4,
        clearOfPoints(visible, { x, y, halfWidth: textHalf(text) }, 1, 14),
      )
    const above = (x: number, y: number, text: string) =>
      Math.max(12, clearOfPoints(visible, { x, y, halfWidth: textHalf(text) }, -1, 6))

    // De lado ou pouco inclinada, os círculos estão demasiado achatados para se distinguirem: ficam só os nomes das
    // paredes. A partir de cerca de 45°, cada valor escreve-se em cima da linha do seu círculo, todos na mesma diagonal,
    // em baixo à direita.
    const flattening = Math.abs(Math.sin(camera.tilt))
    const wallsOnly = Boolean(options.wallLabels && emphasis) && flattening < 0.69
    const floorCentre = at({ x: 0, y: 0, z: floorZ })
    for (const [index, ring] of options.rings.entries()) {
      const node = ringLabels[index]!.style('display', wallsOnly ? 'none' : 'inline')
      if (wallsOnly) {
        continue
      }
      // O ponto do círculo cuja direção, desfeito o achatamento, está mais perto dos 45°.
      const offDiagonal = (point: { x: number; y: number }) =>
        Math.abs(
          Math.atan2((point.y - floorCentre.y) / flattening, point.x - floorCentre.x) - Math.PI / 4,
        )
      const spot = ringPoints(radiusOf(ring.value, options.scale), floorZ, 144)
        .map(at)
        .reduce((best, point) => (offDiagonal(point) < offDiagonal(best) ? point : best))
      node.attr('x', spot.x).attr('y', spot.y + 4)
    }
    for (const node of [...wallNames, ...wallArrows]) {
      node.style('display', wallsOnly ? 'inline' : 'none')
    }
    if (wallsOnly && emphasis) {
      const radius = radiusOf(emphasis.value, options.scale)
      for (const [index, side] of [leftmostOnRing, rightmostOnRing].entries()) {
        const foot = at(side(radius, floorZ, camera))
        const y = Math.min(layout.height - 18, below(foot.x, foot.y + 15, wallNames[index]!.text()))
        wallNames[index]!.attr('x', foot.x).attr('y', y)
        wallArrows[index]!.attr('x', foot.x + (index === 0 ? -4 : 4)).attr('y', y + 14)
      }
    }
    baseLabel
      .attr('x', axisBottom.x)
      .attr('y', below(axisBottom.x, axisBottom.y + 15, options.baseLabel ?? ''))

    // Médias por década: à altura do meio de cada década, numa coluna à direita que inclina com a câmara; aparecem
    // à medida que a animação chega a cada década.
    if (showDecades) {
      const decades = series.decades?.(revealYear) ?? []
      if (decadeLabels.length !== decades.length) {
        for (const node of decadeLabels) {
          node.remove()
        }
        decadeLabels = decades.map(() =>
          halo(decadesGroup.append('text')).attr('fill', palette.text),
        )
      }
      const columnX = layout.centerX + (layout.labelRadius + 0.3) * layout.scale
      for (const [index, item] of decades.entries()) {
        // O meio da década: do início do primeiro ano com dados até ao fim do último.
        const z =
          yearZ(model, item.from + item.years / 2) -
          (monthFraction(1) / (model.lastYear - model.firstYear + 1)) * model.height
        const spot = at(rightmostOnRing(layout.labelRadius + 0.3, z, camera))
        decadeLabels[index]!.attr('x', columnX)
          .attr('y', spot.y + 4)
          .text(item.label)
      }
      const top = at(rightmostOnRing(layout.labelRadius + 0.3, topZ, camera))
      decadesTitle.attr('x', columnX).attr('y', top.y - 8)
    }

    // Rótulos dos meses. Quase de lado, ficam todos por cima, e abril e outubro (no eixo) escrevem-se juntos.
    // Inclinada, a metade da frente vai para a base e a de trás para o topo, para não caírem em cima das voltas.
    const nearlySide = Math.abs(Math.sin(camera.tilt)) < 0.3
    const placed = monthLabels.map(({ month, node }) => {
      const direction = monthDirection(month, layout.labelRadius, layout.monthLabelZ)
      const front = project(direction, camera).forward < 0
      const onTop = nearlySide || front === camera.tilt < 0
      const point = at({ ...direction, z: onTop ? layout.monthLabelZ : -layout.monthLabelZ })
      return { month, node, point, onTop, onAxis: Math.abs(point.x - layout.centerX) < 34 }
    })
    const onAxis = placed.filter((item) => item.onAxis)
    for (const item of placed) {
      const shared = nearlySide && item.onAxis
      const first = onAxis[0]
      const text =
        shared && item === first
          ? onAxis
              .map((other) => options.monthLabels.find(([month]) => month === other.month)![1])
              .join(' · ')
          : options.monthLabels.find(([month]) => month === item.month)![1]
      const y = item.onTop
        ? above(item.point.x, item.point.y + 4, text)
        : below(item.point.x, item.point.y + 4, text)
      item.point = { ...item.point, y: y - 4 }
      item.node
        .attr('x', item.point.x)
        .attr('y', y)
        .style('display', shared && item !== first ? 'none' : 'inline')
        .text(text)
    }

    // O rótulo do último ano fica por cima da sua volta e dos rótulos dos meses que lhe ficariam por cima.
    const halfLabel = topLabelWidth / 2 + 4
    const labelX = Math.min(layout.width - halfLabel, Math.max(halfLabel, end.x))
    let labelY = Math.min(...topYear.map((point) => point.y)) - 12
    for (const item of placed) {
      const visible = !(nearlySide && item.onAxis && item !== onAxis[0])
      if (visible && item.onTop && Math.abs(item.point.x - labelX) < halfLabel + 20) {
        labelY = Math.min(labelY, item.point.y - 14)
      }
    }
    lastLabel.attr('x', labelX).attr('y', Math.max(14, labelY))

    if (cursor !== null && cursor >= count) {
      cursor = null
    }
    if (cursor === null) {
      marker.style('display', 'none')
      tooltip.style('display', 'none')
      return
    }
    const point = model.points[cursor]!
    const spot = screen[cursor]!
    marker.style('display', null).attr('cx', spot.x).attr('cy', spot.y)
    tooltip
      .style('display', null)
      .html('')
      .call((box) => {
        box.append('strong').text(`${options.monthName(point.month)} de ${point.year}`)
        box
          .append('div')
          .text(
            `${series.valueLabel}: ${series.valueText ? series.valueText(cursor!) : options.formatValue(point.value)}`,
          )
        box.append('div').text(options.statusLabel(point.provisional))
      })
    const node = tooltip.node()!
    const left = Math.min(
      layout.width - node.offsetWidth - 4,
      Math.max(4, spot.x - node.offsetWidth / 2),
    )
    const top = spot.y - node.offsetHeight - 12 < 0 ? spot.y + 14 : spot.y - node.offsetHeight - 12
    tooltip.style('left', `${left}px`).style('top', `${top}px`)
  }

  function schedule() {
    if (!frame) {
      frame = requestAnimationFrame(render)
    }
  }

  function changeCamera(next: Camera) {
    camera = clampCamera(next)
    options.onCameraChange?.(camera)
    schedule()
  }

  function setCursor(next: number | null) {
    if (next !== cursor) {
      cursor = next
      schedule()
    }
  }

  let drag: { id: number; x: number; y: number; moved: boolean; touch: boolean } | null = null
  let freeTouch = false
  const local = (event: PointerEvent) => {
    const box = container.getBoundingClientRect()
    return { x: event.clientX - box.left, y: event.clientY - box.top }
  }

  function onPointerDown(event: PointerEvent) {
    if (event.button !== 0) {
      return
    }
    drag = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      moved: false,
      touch: event.pointerType === 'touch',
    }
    container.setPointerCapture?.(event.pointerId)
  }

  function onPointerMove(event: PointerEvent) {
    if (drag && drag.id === event.pointerId) {
      const dx = event.clientX - drag.x
      const dy = event.clientY - drag.y
      if (!drag.moved && Math.hypot(dx, dy) < dragThreshold) {
        return
      }
      if (!drag.moved) {
        drag.moved = true
        setCursor(null)
        container.style.cursor = 'grabbing'
      }
      drag.x = event.clientX
      drag.y = event.clientY
      // No ecrã tátil, o arrasto vertical é da página (touch-action: pan-y), a não ser no modo 3D.
      const turn = dragRotation(dx, dy, dragSpeed, { touch: drag.touch, free: freeTouch })
      changeCamera(rotateCamera(camera, turn.yaw, turn.tilt))
      return
    }
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
      const point = local(event)
      setCursor(
        nearestPoint(screen.slice(0, visibleCount(model.points, revealYear)), point.x, point.y),
      )
    }
  }

  function endDrag(event: PointerEvent) {
    if (!drag || drag.id !== event.pointerId) {
      return
    }
    const tapped = !drag.moved && event.type === 'pointerup'
    drag = null
    container.style.cursor = ''
    container.releasePointerCapture?.(event.pointerId)
    if (tapped) {
      const point = local(event)
      setCursor(
        nearestPoint(screen.slice(0, visibleCount(model.points, revealYear)), point.x, point.y, 32),
      )
    }
  }

  function onPointerLeave(event: PointerEvent) {
    if (!drag && event.pointerType === 'mouse') {
      setCursor(null)
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return
    }
    const next = cameraAfterKey(camera, event.key)
    if (next) {
      event.preventDefault()
      changeCamera(next)
    }
  }

  function reportReveal() {
    options.onRevealChange?.({ year: revealYear, playing })
  }

  function tick(now: number) {
    playFrame = 0
    if (!playing) {
      return
    }
    // Ao retomar (por exemplo depois de um redimensionamento), continua do ano em que ia.
    playStart ??= now - (revealYear - model.firstYear) * revealMsPerYear
    const year = revealedYear(now - playStart, model.firstYear, model.lastYear)
    if (year !== revealYear) {
      revealYear = year
      schedule()
    }
    if (year >= model.lastYear) {
      playing = false
    } else {
      playFrame = requestAnimationFrame(tick)
    }
    reportReveal()
  }

  function play() {
    cancelAnimationFrame(playFrame)
    revealYear = model.firstYear
    playing = true
    playStart = null
    schedule()
    reportReveal()
    playFrame = requestAnimationFrame(tick)
  }

  function showAll() {
    cancelAnimationFrame(playFrame)
    playFrame = 0
    playing = false
    revealYear = model.lastYear
    schedule()
    reportReveal()
  }

  function setRevealYear(year: number) {
    cancelAnimationFrame(playFrame)
    playFrame = 0
    playing = false
    revealYear = clampRevealYear(year, model.firstYear, model.lastYear)
    schedule()
    reportReveal()
  }

  container.addEventListener('pointerdown', onPointerDown)
  container.addEventListener('pointermove', onPointerMove)
  container.addEventListener('pointerup', endDrag)
  container.addEventListener('pointercancel', endDrag)
  container.addEventListener('pointerleave', onPointerLeave)
  container.addEventListener('keydown', onKeyDown)

  render()
  if (playing) {
    playFrame = requestAnimationFrame(tick)
  }

  return {
    setSeries(next) {
      series = next
      model = buildModel(next.months)
      if (cursor !== null && cursor >= model.points.length) {
        cursor = null
      }
      schedule()
    },
    setCamera: changeCamera,
    play,
    showAll,
    setRevealYear,
    setFreeTouch(free) {
      freeTouch = free
    },
    destroy() {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(playFrame)
      container.removeEventListener('pointerdown', onPointerDown)
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerup', endDrag)
      container.removeEventListener('pointercancel', endDrag)
      container.removeEventListener('pointerleave', onPointerLeave)
      container.removeEventListener('keydown', onKeyDown)
      container.style.cursor = ''
      svg.remove()
      tooltip.remove()
    },
  }
}
