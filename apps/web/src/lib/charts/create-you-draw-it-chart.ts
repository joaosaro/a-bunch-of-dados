import { area, axisBottom, axisLeft, line, pointer, scaleLinear, select } from 'd3'

import { formatDecimal } from '../format'

export type DrawPoint = { year: number; value: number }

export type YouDrawItOptions = {
  /** A série verdadeira, ano a ano. */
  data: readonly DrawPoint[]
  /**
   * Uma segunda versão dos anos a desenhar, quando a série verdadeira tem incerteza (por exemplo, duas fontes de
   * preços). Ao revelar, aparece uma faixa entre as duas, e um palpite dentro da faixa conta como certo.
   */
  alternative?: readonly DrawPoint[]
  /** Nomes das duas versões, para as etiquetas da revelação. */
  labels?: { data: string; alternative: string }
  /** Anos a partir deste ficam visíveis desde o início; o leitor desenha os anteriores. */
  knownFrom: number
  width: number
  height: number
  yMax: number
  yLabel: string
  /** Palpites já feitos (por exemplo, antes de um redimensionamento). */
  guesses?: ReadonlyMap<number, number>
  revealed?: boolean
  onGuess?: (guesses: ReadonlyMap<number, number>, complete: boolean) => void
}

export type YouDrawItHandle = {
  reveal: () => void
  destroy: () => void
}

const palette = {
  known: 'var(--chart-primary)',
  guess: 'var(--chart-comparison)',
  text: 'var(--chart-text)',
  muted: 'var(--chart-muted)',
  grid: 'var(--chart-grid)',
}

/** Anos que o leitor tem de desenhar. */
export function yearsToDraw(data: readonly DrawPoint[], knownFrom: number) {
  return data.filter((point) => point.year < knownFrom).map((point) => point.year)
}

/**
 * Preenche os anos entre dois pontos do traço, para um movimento rápido do rato não deixar buracos.
 * Devolve um novo mapa de palpites.
 */
export function fillGuesses(
  guesses: ReadonlyMap<number, number>,
  from: DrawPoint | null,
  to: DrawPoint,
) {
  const next = new Map(guesses)
  if (!from || from.year === to.year) {
    next.set(to.year, to.value)
    return next
  }
  const step = from.year < to.year ? 1 : -1
  for (let year = from.year; year !== to.year + step; year += step) {
    const t = (year - from.year) / (to.year - from.year)
    next.set(year, from.value + t * (to.value - from.value))
  }
  return next
}

/**
 * Diferença média entre o palpite e a série verdadeira (positiva quando o palpite fica acima). Com uma segunda versão,
 * mede a distância à faixa entre as duas: um palpite dentro da faixa conta zero.
 */
export function guessError(
  data: readonly DrawPoint[],
  guesses: ReadonlyMap<number, number>,
  alternative: readonly DrawPoint[] = [],
) {
  const pairs = data.filter((point) => guesses.has(point.year))
  if (pairs.length === 0) {
    return null
  }
  return (
    pairs.reduce((sum, point) => {
      const guess = guesses.get(point.year) ?? 0
      const other = alternative.find((row) => row.year === point.year)?.value ?? point.value
      const low = Math.min(point.value, other)
      const high = Math.max(point.value, other)
      return sum + distanceOutside(guess, low, high)
    }, 0) / pairs.length
  )
}

/** Quanto um valor fica fora do intervalo [low, high]: positivo acima, negativo abaixo, 0 lá dentro. */
function distanceOutside(value: number, low: number, high: number) {
  if (value > high) {
    return value - high
  }
  if (value < low) {
    return value - low
  }
  return 0
}

/**
 * Texto do botão que revela a série verdadeira: já revelada, pronta a revelar, ou o leitor ainda não acabou
 * de desenhar (pode revelar na mesma).
 */
export function revealButtonLabel(
  revealed: boolean,
  ready: boolean,
  labels: { revealed: string; reveal: string },
) {
  if (revealed) {
    return labels.revealed
  }
  return ready ? labels.reveal : 'Ainda não acabaste: mostrar na mesma'
}

/**
 * «Desenha tu a linha»: mostra o troço recente e pede ao leitor que desenhe o anterior, antes de revelar a
 * série verdadeira. Não depende de React: desenha num contentor e devolve funções para revelar e limpar.
 */
export function createYouDrawItChart(
  container: HTMLElement,
  options: YouDrawItOptions,
): YouDrawItHandle {
  const {
    data,
    knownFrom,
    width,
    height,
    yMax,
    yLabel,
    onGuess,
    alternative = [],
    labels,
  } = options
  const narrow = width < 560
  const margin = { top: 24, right: narrow ? 16 : 28, bottom: 36, left: narrow ? 40 : 52 }
  const first = data[0]?.year ?? knownFrom
  const last = data.at(-1)?.year ?? knownFrom
  const x = scaleLinear()
    .domain([first, last])
    .range([margin.left, width - margin.right])
  const y = scaleLinear()
    .domain([0, yMax])
    .range([height - margin.bottom, margin.top])
  const toDraw = yearsToDraw(data, knownFrom)
  const known = data.filter((point) => point.year >= knownFrom)
  const anchor = known[0]
  let guesses = new Map(options.guesses ?? [])
  let revealed = options.revealed ?? false
  let previous: DrawPoint | null = null

  const svg = select(container)
    .append('svg')
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('width', width)
    .attr('height', height)
    .style('display', 'block')
    .style('max-width', '100%')
    .style('font-size', '12px')

  svg
    .append('g')
    .attr('transform', `translate(${margin.left},0)`)
    .call(
      axisLeft(y)
        .ticks(5)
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
        .ticks(narrow ? 5 : 9)
        .tickFormat((value) => String(value)),
    )
    .call((g) => g.selectAll('.tick text').attr('fill', palette.muted))
    .call((g) => g.select('.domain').attr('stroke', palette.muted))

  // Zona de desenho, à esquerda do troço conhecido.
  const zoneRight = x(knownFrom)
  svg
    .append('rect')
    .attr('x', margin.left)
    .attr('y', margin.top)
    .attr('width', Math.max(0, zoneRight - margin.left))
    .attr('height', height - margin.top - margin.bottom)
    .attr('fill', palette.guess)
    .attr('fill-opacity', 0.05)
    .attr('stroke', palette.guess)
    .attr('stroke-dasharray', '4,4')
    .attr('stroke-opacity', 0.6)
  const hint = svg
    .append('text')
    .attr('x', (margin.left + zoneRight) / 2)
    .attr('y', margin.top + 22)
    .attr('text-anchor', 'middle')
    .attr('fill', palette.guess)
    .attr('font-weight', 800)
    .text(narrow ? 'Desenha aqui ←' : 'Desenha aqui como achas que era ←')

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
  if (anchor) {
    svg
      .append('circle')
      .attr('cx', x(anchor.year))
      .attr('cy', y(anchor.value))
      .attr('r', 4.5)
      .attr('fill', palette.known)
    svg
      .append('text')
      .attr('x', x(anchor.year) + 6)
      .attr('y', y(anchor.value) - 10)
      .attr('fill', palette.text)
      .attr('font-weight', 700)
      .text(`${anchor.year}: ${formatDecimal(anchor.value)}`)
  }
  const lastKnown = known.at(-1)
  if (lastKnown) {
    svg
      .append('text')
      .attr('x', x(lastKnown.year))
      .attr('y', y(lastKnown.value) - 10)
      .attr('text-anchor', 'end')
      .attr('fill', palette.text)
      .attr('font-weight', 700)
      .text(`${lastKnown.year}: ${formatDecimal(lastKnown.value)}`)
  }

  const bandPath = svg
    .append('path')
    .attr('fill', palette.known)
    .attr('fill-opacity', 0)
    .attr('stroke', 'none')
  // Na revelação, a série dada fica a cinzento e a segunda versão (uma estimativa) a tracejado, na cor do troço conhecido.
  const altPath = svg
    .append('path')
    .attr('fill', 'none')
    .attr('stroke', palette.known)
    .attr('stroke-width', 3)
    .attr('stroke-dasharray', '6,4')
  const altLabel = svg.append('text').attr('fill', palette.known).attr('font-weight', 800)
  const guessPath = svg
    .append('path')
    .attr('fill', 'none')
    .attr('stroke', palette.guess)
    .attr('stroke-width', 2.5)
    .attr('stroke-dasharray', '6,4')
  const truthPath = svg
    .append('path')
    .attr('fill', 'none')
    .attr('stroke', alternative.length ? palette.muted : palette.known)
    .attr('stroke-width', 3)
  const truthLabel = svg
    .append('text')
    .attr('fill', alternative.length ? palette.muted : palette.known)
    .attr('font-weight', 800)
  const guessLabel = svg.append('text').attr('fill', palette.guess).attr('font-weight', 800)

  const guessPoints = () =>
    [...guesses]
      .map(([year, value]) => ({ year, value }))
      .sort((a, b) => a.year - b.year)
      .concat(anchor && guesses.size > 0 ? [anchor] : [])

  const renderGuess = () => {
    const points = guessPoints()
    guessPath.datum(points).attr('d', points.length > 1 ? path : null)
    hint.attr('opacity', guesses.size > 0 ? 0 : 1)
    const firstGuess = points[0]
    if (revealed && firstGuess && guesses.size > 0) {
      guessLabel
        .attr('x', x(firstGuess.year) + 4)
        .attr('y', y(firstGuess.value) + (firstGuess.value > (data[0]?.value ?? 0) ? -10 : 18))
        .text('O teu palpite')
    }
  }

  const renderTruth = (animate: boolean) => {
    const past = data.filter((point) => point.year <= knownFrom)
    truthPath.datum(past).attr('d', path)
    const node = truthPath.node()
    const length = node?.getTotalLength?.() ?? 0
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (animate && length > 0 && !reduced) {
      truthPath
        .attr('stroke-dasharray', `${length} ${length}`)
        .attr('stroke-dashoffset', -length)
        .transition()
        .duration(1200)
        .attr('stroke-dashoffset', 0)
    }
    const peak = past.reduce(
      (best, point) => (point.value > best.value ? point : best),
      past[0] ?? { year: first, value: 0 },
    )
    const altPast = alternative
      .filter((point) => point.year < knownFrom)
      .concat(anchor ? [anchor] : [])
    if (altPast.length > 1) {
      const bandRows = past.flatMap((point) => {
        const other = altPast.find((row) => row.year === point.year)
        return other
          ? [
              {
                year: point.year,
                low: Math.min(point.value, other.value),
                high: Math.max(point.value, other.value),
              },
            ]
          : []
      })
      bandPath
        .datum(bandRows)
        .attr(
          'd',
          area<{ year: number; low: number; high: number }>()
            .x((row) => x(row.year))
            .y0((row) => y(row.low))
            .y1((row) => y(row.high)),
        )
        .transition()
        .duration(animate ? 900 : 0)
        .attr('fill-opacity', 0.16)
      altPath.datum(altPast).attr('d', path)
      const altAtPeak = altPast.find((point) => point.year === peak.year)
      if (altAtPeak) {
        altLabel
          .attr('x', x(altAtPeak.year) + 6)
          .attr('y', y(Math.min(altAtPeak.value, peak.value)) + 58)
          .text(`${labels?.alternative ?? 'Outra versão'}: ${formatDecimal(altAtPeak.value)}`)
      }
    }
    truthLabel
      .attr('x', x(peak.year) + 6)
      .attr('y', y(peak.value) - 10)
      .text(`${labels?.data ?? 'Real'}: ${formatDecimal(peak.value)} anos em ${peak.year}`)
  }

  const overlay = svg
    .append('rect')
    .attr('x', margin.left)
    .attr('y', margin.top)
    .attr('width', Math.max(0, zoneRight - margin.left))
    .attr('height', height - margin.top - margin.bottom)
    .attr('fill', 'transparent')
    .style('cursor', 'crosshair')
    .style('touch-action', 'none')

  const handle = (event: PointerEvent) => {
    if (revealed) {
      return
    }
    const [px, py] = pointer(event, svg.node())
    const year = Math.round(Math.min(knownFrom - 1, Math.max(first, x.invert(px))))
    const value = Math.min(yMax, Math.max(0, y.invert(py)))
    guesses = fillGuesses(guesses, previous, { year, value })
    previous = { year, value }
    renderGuess()
    onGuess?.(
      guesses,
      toDraw.every((drawYear) => guesses.has(drawYear)),
    )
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

  renderGuess()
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
      renderTruth(true)
      renderGuess()
    },
    destroy() {
      truthPath.interrupt()
      bandPath.interrupt()
      svg.remove()
    },
  }
}
