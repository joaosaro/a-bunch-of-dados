import { axisBottom, axisLeft, line, pointer, scaleLinear, select } from 'd3'

import { formatDecimal } from '../format'
import { fillGuesses, type DrawPoint } from './create-you-draw-it-chart'

export type DrawAnnotation = {
  from: number
  to: number
  label: string
  short: string
  beforeReveal: boolean
}

export type CourtDrawItOptions = {
  /** Série verdadeira, ano a ano. */
  data: readonly DrawPoint[]
  /** Último ano visível desde o início; o leitor desenha os seguintes. */
  knownUntil: number
  /** Ano que vem de outra fonte (traço e marca diferentes) e o seu rótulo. */
  otherSource?: { year: number; label: string }
  annotations: readonly DrawAnnotation[]
  width: number
  height: number
  yMax: number
  yLabel: string
  guesses?: ReadonlyMap<number, number>
  revealed?: boolean
  onGuess?: (guesses: ReadonlyMap<number, number>, complete: boolean) => void
  /** Frase para o `aria-live` quando o leitor desenha com o teclado. */
  onKeyboard?: (text: string) => void
  /** Enter: o leitor pede para ver a linha real. */
  onRequestReveal?: () => void
}

export type CourtDrawItHandle = { reveal: () => void; destroy: () => void }

const palette = {
  known: 'var(--chart-primary)',
  guess: 'var(--chart-comparison)',
  text: 'var(--chart-text)',
  muted: 'var(--chart-muted)',
  grid: 'var(--chart-grid)',
  panel: 'var(--panel, #fff)',
}

/** Anos a desenhar: os que vêm depois do último ano conhecido. */
export function yearsAfter(data: readonly DrawPoint[], knownUntil: number) {
  return data.filter((point) => point.year > knownUntil).map((point) => point.year)
}

/** Muda o palpite de um ano com o teclado, sem sair do eixo. */
export function nudgeGuess(
  guesses: ReadonlyMap<number, number>,
  year: number,
  start: number,
  step: number,
  yMax: number,
) {
  const next = new Map(guesses)
  next.set(year, Math.min(yMax, Math.max(0, (guesses.get(year) ?? start) + step)))
  return next
}

/**
 * «Desenha tu a linha» para a duração média das ações de despejo: mostra os primeiros anos e pede ao leitor que desenhe
 * os seguintes, com o rato, o dedo ou o teclado (setas: ano e valor; Enter: revelar). Ao revelar, a série verdadeira
 * aparece com o ano de outra fonte (quadrado vazio e traço pontilhado) e as anotações de recolha de dados.
 * Não depende de React.
 */
export function createCourtDurationDrawIt(
  container: HTMLElement,
  options: CourtDrawItOptions,
): CourtDrawItHandle {
  const { data, knownUntil, width, height, yMax, yLabel, onGuess, onKeyboard, onRequestReveal } =
    options
  const narrow = width < 560
  const margin = { top: 34, right: narrow ? 14 : 24, bottom: 34, left: narrow ? 34 : 44 }
  const first = data[0]?.year ?? knownUntil
  const last = data.at(-1)?.year ?? knownUntil
  const x = scaleLinear()
    .domain([first, last])
    .range([margin.left, width - margin.right])
  const y = scaleLinear()
    .domain([0, yMax])
    .range([height - margin.bottom, margin.top])
  const toDraw = yearsAfter(data, knownUntil)
  const known = data.filter((point) => point.year <= knownUntil)
  const anchor = known.at(-1)
  let guesses = new Map(options.guesses ?? [])
  let revealed = options.revealed ?? false
  let previous: DrawPoint | null = null
  let focusYear = toDraw[0] ?? last

  const svg = select(container)
    .append('svg')
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('width', width)
    .attr('height', height)
    .attr('tabindex', 0)
    .attr('focusable', 'true')
    .style('display', 'block')
    .style('max-width', '100%')
    .style('font-size', '12px')

  svg
    .append('g')
    .attr('transform', `translate(${margin.left},0)`)
    .call(
      axisLeft(y)
        .ticks(4)
        .tickSize(-(width - margin.left - margin.right)),
    )
    .call((g) => g.select('.domain').remove())
    .call((g) => g.selectAll('.tick line').attr('stroke', palette.grid))
    .call((g) => g.selectAll('.tick text').attr('fill', palette.muted))
  svg
    .append('text')
    .attr('x', margin.left)
    .attr('y', 12)
    .attr('fill', palette.muted)
    .text(`↑ ${yLabel}`)
  svg
    .append('g')
    .attr('transform', `translate(0,${height - margin.bottom})`)
    .call(
      axisBottom(x)
        .ticks(narrow ? 4 : 8)
        .tickFormat((value) => String(value)),
    )
    .call((g) => g.selectAll('.tick text').attr('fill', palette.muted))
    .call((g) => g.select('.domain').attr('stroke', palette.muted))

  // Anotações: faixas claras com um rótulo curto, só onde a recolha de dados mudou ou houve a pandemia.
  const notes = svg.append('g')
  const drawNotes = () => {
    notes.selectAll('*').remove()
    options.annotations
      .filter((note) => note.beforeReveal || revealed)
      .forEach((note, index) => {
        const x1 = x(note.from) - 4
        const x2 = x(note.to) + 4
        notes
          .append('rect')
          .attr('x', x1)
          .attr('y', margin.top)
          .attr('width', Math.max(2, x2 - x1))
          .attr('height', height - margin.top - margin.bottom)
          .attr('fill', palette.muted)
          .attr('fill-opacity', 0.1)
        notes
          .append('text')
          .attr('x', (x1 + x2) / 2)
          .attr('y', height - margin.bottom - 8 - (index % 2) * 14)
          .attr('text-anchor', 'middle')
          .attr('fill', palette.muted)
          .attr('font-size', 11)
          .text(narrow ? note.short : note.label)
      })
  }
  drawNotes()

  // Zona de desenho, à direita do troço conhecido.
  const zoneLeft = x(knownUntil)
  const zoneWidth = Math.max(0, width - margin.right - zoneLeft)
  svg
    .append('rect')
    .attr('x', zoneLeft)
    .attr('y', margin.top)
    .attr('width', zoneWidth)
    .attr('height', height - margin.top - margin.bottom)
    .attr('fill', palette.guess)
    .attr('fill-opacity', 0.05)
    .attr('stroke', palette.guess)
    .attr('stroke-dasharray', '4,4')
    .attr('stroke-opacity', 0.6)
  const hint = svg
    .append('text')
    .attr('x', zoneLeft + zoneWidth / 2)
    .attr('y', margin.top + 20)
    .attr('text-anchor', 'middle')
    .attr('fill', palette.guess)
    .attr('font-weight', 800)
    .text(narrow ? '→ Desenha aqui' : '→ Desenha aqui como achas que foi')

  const path = line<DrawPoint>()
    .x((point) => x(point.year))
    .y((point) => y(point.value))

  svg
    .append('path')
    .datum(known)
    .attr('d', path)
    .attr('fill', 'none')
    .attr('stroke', palette.known)
    .attr('stroke-width', 3)
  const peak = known.reduce(
    (best, point) => (point.value > best.value ? point : best),
    known[0] ?? { year: first, value: 0 },
  )
  if (anchor) {
    svg
      .append('circle')
      .attr('cx', x(anchor.year))
      .attr('cy', y(anchor.value))
      .attr('r', 4.5)
      .attr('fill', palette.known)
    svg
      .append('text')
      .attr('x', x(anchor.year) - 6)
      .attr('y', y(anchor.value) + 18)
      .attr('text-anchor', 'end')
      .attr('fill', palette.text)
      .attr('font-weight', 700)
      .text(`${anchor.year}: ${formatDecimal(anchor.value, 0)}`)
  }
  svg
    .append('text')
    .attr('x', x(peak.year))
    .attr('y', y(peak.value) - 10)
    .attr('text-anchor', 'middle')
    .attr('fill', palette.text)
    .attr('font-weight', 700)
    .text(`${peak.year}: ${formatDecimal(peak.value, 0)}`)

  const marks = svg.append('g')
  const truthPath = svg
    .append('path')
    .attr('fill', 'none')
    .attr('stroke', palette.known)
    .attr('stroke-width', 3)
  const otherPath = svg
    .append('path')
    .attr('fill', 'none')
    .attr('stroke', palette.known)
    .attr('stroke-width', 3)
    .attr('stroke-dasharray', '2,3')
  const guessPath = svg
    .append('path')
    .attr('fill', 'none')
    .attr('stroke', palette.guess)
    .attr('stroke-width', 2.5)
    .attr('stroke-dasharray', '6,4')
  const focusRing = svg
    .append('circle')
    .attr('r', 7)
    .attr('fill', 'none')
    .attr('stroke', palette.guess)
    .attr('stroke-width', 2)
    .attr('opacity', 0)
  const labels = svg.append('g')

  const guessPoints = () =>
    [...guesses].map(([year, value]) => ({ year, value })).sort((a, b) => a.year - b.year)

  const renderGuess = () => {
    const points = guessPoints()
    const withAnchor = anchor && points.length > 0 ? [anchor, ...points] : points
    guessPath
      .datum(withAnchor)
      .attr('d', withAnchor.length > 1 ? path : null)
      .attr('stroke', revealed ? palette.muted : palette.guess)
    hint.attr('opacity', guesses.size > 0 || revealed ? 0 : 1)
  }

  const renderMarks = () => {
    marks.selectAll('*').remove()
    labels.selectAll('*').remove()
    if (!revealed) {
      return
    }
    const other = options.otherSource
    const lastPoint = data.at(-1)
    if (lastPoint) {
      marks
        .append('rect')
        .attr('x', x(lastPoint.year) - 4.5)
        .attr('y', y(lastPoint.value) - 4.5)
        .attr('width', 9)
        .attr('height', 9)
        .attr('fill', other ? palette.panel : palette.known)
        .attr('stroke', palette.known)
        .attr('stroke-width', 2)
      labels
        .append('text')
        .attr('x', x(lastPoint.year))
        .attr('y', y(lastPoint.value) - 12)
        .attr('text-anchor', 'end')
        .attr('fill', palette.text)
        .attr('font-weight', 700)
        .text(
          `${lastPoint.year}: ${formatDecimal(lastPoint.value, 0)}${other ? ` (${other.label})` : ''}`,
        )
    }
  }

  const renderTruth = (animate: boolean) => {
    const otherYear = options.otherSource?.year
    const main = data.filter((point) => point.year >= knownUntil && point.year !== otherYear)
    truthPath.datum(main).attr('d', path)
    const otherPoint = data.find((point) => point.year === otherYear)
    const beforeOther = main.at(-1)
    otherPath
      .datum(otherPoint && beforeOther ? [beforeOther, otherPoint] : [])
      .attr('d', otherPoint && beforeOther ? path : null)
    const node = truthPath.node()
    const length = node?.getTotalLength?.() ?? 0
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (animate && length > 0 && !reduced) {
      truthPath
        .attr('stroke-dasharray', `${length} ${length}`)
        .attr('stroke-dashoffset', length)
        .transition()
        .duration(1200)
        .attr('stroke-dashoffset', 0)
    }
    drawNotes()
    renderMarks()
  }

  const showFocus = () => {
    const value = guesses.get(focusYear)
    focusRing
      .attr('cx', x(focusYear))
      .attr('cy', y(value ?? anchor?.value ?? 0))
      .attr('opacity', revealed ? 0 : 1)
  }

  const overlay = svg
    .append('rect')
    .attr('x', zoneLeft)
    .attr('y', margin.top)
    .attr('width', zoneWidth)
    .attr('height', height - margin.top - margin.bottom)
    .attr('fill', 'transparent')
    .style('cursor', 'crosshair')
    .style('touch-action', 'none')

  const notify = () =>
    onGuess?.(
      guesses,
      toDraw.every((year) => guesses.has(year)),
    )

  const handle = (event: PointerEvent) => {
    if (revealed) {
      return
    }
    const [px, py] = pointer(event, svg.node())
    const year = Math.round(Math.max(knownUntil + 1, Math.min(last, x.invert(px))))
    const value = Math.min(yMax, Math.max(0, y.invert(py)))
    guesses = fillGuesses(guesses, previous, { year, value })
    previous = { year, value }
    renderGuess()
    notify()
  }

  overlay
    .on('pointerdown', (event: PointerEvent) => {
      ;(event.target as Element).setPointerCapture?.(event.pointerId)
      previous = null
      handle(event)
    })
    .on('pointermove', (event: PointerEvent) => {
      if (event.buttons > 0 || event.pointerType === 'touch') {
        handle(event)
      }
    })
    .on('pointerup pointercancel', () => {
      previous = null
    })

  // Teclado: setas para os lados mudam o ano; para cima e para baixo, o valor (meio mês; com Shift, dois meses).
  svg.on('keydown', (event: KeyboardEvent) => {
    if (revealed) {
      return
    }
    const index = toDraw.indexOf(focusYear)
    const start = guesses.get(toDraw[index - 1] ?? -1) ?? anchor?.value ?? 0
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      const next =
        toDraw[
          Math.min(toDraw.length - 1, Math.max(0, index + (event.key === 'ArrowRight' ? 1 : -1)))
        ]
      if (next !== undefined) {
        focusYear = next
      }
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      const step = (event.shiftKey ? 2 : 0.5) * (event.key === 'ArrowUp' ? 1 : -1)
      guesses = nudgeGuess(guesses, focusYear, start, step, yMax)
      renderGuess()
      notify()
    } else if (event.key === 'Enter') {
      event.preventDefault()
      onRequestReveal?.()
      return
    } else {
      return
    }
    event.preventDefault()
    showFocus()
    const value = guesses.get(focusYear)
    onKeyboard?.(
      `${focusYear}: ${value === undefined ? 'ainda sem palpite' : `${formatDecimal(value)} meses`}`,
    )
  })
  svg.on('focus', showFocus).on('blur', () => focusRing.attr('opacity', 0))

  renderGuess()
  renderMarks()
  if (revealed) {
    renderTruth(false)
  }

  return {
    reveal() {
      if (revealed) {
        return
      }
      revealed = true
      overlay.style('cursor', 'default')
      focusRing.attr('opacity', 0)
      renderTruth(true)
      renderGuess()
    },
    destroy() {
      truthPath.interrupt()
      svg.remove()
    },
  }
}
