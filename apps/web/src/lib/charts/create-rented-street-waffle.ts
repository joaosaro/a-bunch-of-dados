import { select } from 'd3'

import { appendPatternDefs, patternFill, type PatternKind } from './patterns'

export type StreetGroup = { value: number; label: string; kind: PatternKind; color: string }

export type StreetCell = {
  index: number
  column: number
  row: number
  /** Grupo destacado a que a casa pertence, ou `null`. */
  group: number | null
  /** Parte do quadrado preenchida (1 = cheio; 0,7 no terceiro quadrado de 2,7). */
  fill: number
}

/**
 * Como os grupos se distribuem na rua: `rows` põe cada grupo no início de uma linha própria (linhas 0, 2, 4, …), para
 * medidas que não se somam e cabem numa linha; `fill` enche as casas por ordem de leitura a partir do canto, para uma
 * parte de 100 (ou mais) casas que ocupa várias linhas.
 */
export type StreetLayout = 'rows' | 'fill'

/** Índice da primeira casa de cada grupo. */
export function streetStarts(
  groups: ReadonlyArray<{ value: number }>,
  columns: number,
  layout: StreetLayout = 'rows',
): number[] {
  let next = 0
  return groups.map((group, groupIndex) => {
    if (layout === 'rows') {
      return groupIndex * 2 * columns
    }
    const start = next
    next += Math.ceil(group.value)
    return start
  })
}

/**
 * Grelha de `total` casas, `columns` por linha. Cada grupo ocupa tantos quadrados quantos o valor, o último preenchido
 * só em parte (ver `StreetLayout` para o sítio). Os grupos não se somam: cada um é uma medida.
 */
export function layoutStreet(
  groups: ReadonlyArray<{ value: number }>,
  columns: number,
  total: number,
  layout: StreetLayout = 'rows',
): StreetCell[] {
  const highlighted = new Map<number, { group: number; fill: number }>()
  const starts = streetStarts(groups, columns, layout)
  groups.forEach((group, groupIndex) => {
    const whole = Math.floor(group.value)
    const part = Math.round((group.value - whole) * 10) / 10
    for (let offset = 0; offset < Math.ceil(group.value); offset++) {
      highlighted.set(starts[groupIndex]! + offset, {
        group: groupIndex,
        fill: offset < whole ? 1 : part,
      })
    }
  })
  return Array.from({ length: total }, (_, index) => {
    const mark = highlighted.get(index)
    return {
      index,
      column: index % columns,
      row: Math.floor(index / columns),
      group: mark?.group ?? null,
      fill: mark?.fill ?? 0,
    }
  })
}

export type StreetWaffleOptions = {
  groups: readonly StreetGroup[]
  total: number
  width: number
  /** Prefixo das ids dos padrões (únicas na página). */
  idPrefix: string
  /** Começa com os grupos apagados, para os acender ao entrar no ecrã. */
  startHidden: boolean
  /** Casas por linha; por omissão 25 (ecrã estreito) ou 50. */
  columns?: number
  /** Onde ficam os grupos; por omissão, cada um na sua linha. */
  layout?: StreetLayout
}

export type StreetWaffleHandle = { light: () => void; destroy: () => void }

/**
 * Uma rua de casas arrendadas (1000 na parte 2, 100 na parte 3): um quadrado por casa, e os grupos acesos num canto,
 * com padrão próprio além da cor e o rótulo escrito ao lado. Desenhado com D3 porque cada grupo precisa de padrão e de
 * um quadrado preenchido em parte. Não depende de React.
 */
export function createRentedStreetWaffle(
  container: HTMLElement,
  options: StreetWaffleOptions,
): StreetWaffleHandle {
  const { groups, total, width, idPrefix, startHidden, layout = 'rows' } = options
  const narrow = width < 560
  const columns = options.columns ?? (narrow ? 25 : 50)
  const gap = narrow ? 2 : 3
  const pad = narrow ? 12 : 18
  const cell = Math.floor((width - pad * 2 - gap * (columns - 1)) / columns)
  const rows = Math.ceil(total / columns)
  const height = pad * 2 + rows * cell + (rows - 1) * gap
  const cells = layoutStreet(groups, columns, total, layout)
  const at = (value: number) => pad + value * (cell + gap)
  // O rótulo de cada grupo vai na casa a seguir à última acesa.
  const starts = streetStarts(groups, columns, layout)
  const labelCell = (group: StreetGroup, index: number) => starts[index]! + Math.ceil(group.value)

  const svg = select(container)
    .append('svg')
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('width', width)
    .attr('height', height)
    .attr('aria-hidden', 'true')
    .style('display', 'block')
    .style('max-width', '100%')
  const node = svg.node()!
  appendPatternDefs(
    node,
    groups.map((group, index) => ({
      id: `${idPrefix}-${index}`,
      kind: group.kind,
      color: group.color,
    })),
  )

  svg
    .append('g')
    .selectAll('rect')
    .data(cells)
    .join('rect')
    .attr('x', (d) => at(d.column))
    .attr('y', (d) => at(d.row))
    .attr('width', cell)
    .attr('height', cell)
    .attr('rx', 1.5)
    .attr('fill', 'var(--chart-grid)')

  const lit = svg.append('g').attr('opacity', startHidden ? 0 : 1)
  const marked = cells.filter((d) => d.group !== null)
  lit
    .selectAll('rect')
    .data(marked)
    .join('rect')
    .attr('x', (d) => at(d.column))
    .attr('y', (d) => at(d.row))
    .attr('width', (d) => Math.max(1, cell * d.fill))
    .attr('height', cell)
    .attr('rx', 1.5)
    .attr('fill', (d) => patternFill(`${idPrefix}-${d.group}`))
    .attr('stroke', (d) => groups[d.group!]!.color)
    .attr('stroke-width', 1)

  // Rótulos escritos ao lado de cada grupo, com fundo para se lerem por cima das outras casas.
  lit
    .selectAll('text')
    .data(groups)
    .join('text')
    .attr('x', (d, index) => at(labelCell(d, index) % columns) + 4)
    .attr('y', (d, index) => at(Math.floor(labelCell(d, index) / columns)) + cell / 2)
    .attr('dominant-baseline', 'central')
    .attr('font-size', narrow ? 11 : 13)
    .attr('font-weight', 700)
    .attr('fill', 'var(--chart-text)')
    .attr('stroke', 'var(--panel, #fff)')
    .attr('stroke-width', 5)
    .attr('paint-order', 'stroke')
    .text((d) => d.label)

  return {
    light() {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        lit.attr('opacity', 1)
      } else {
        lit.transition().duration(900).attr('opacity', 1)
      }
    },
    destroy() {
      lit.interrupt()
      svg.remove()
    },
  }
}
