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
 * Grelha de `total` casas, `columns` por linha. Cada grupo ocupa o início de uma linha própria (linhas 0, 2, 4, …), com
 * tantos quadrados quantos o valor, o último preenchido só em parte. Os grupos não se somam: cada um é uma medida.
 */
export function layoutStreet(
  groups: ReadonlyArray<{ value: number }>,
  columns: number,
  total: number,
): StreetCell[] {
  const highlighted = new Map<number, { group: number; fill: number }>()
  groups.forEach((group, groupIndex) => {
    const whole = Math.floor(group.value)
    const part = Math.round((group.value - whole) * 10) / 10
    for (let column = 0; column < Math.ceil(group.value); column++) {
      highlighted.set(groupIndex * 2 * columns + column, {
        group: groupIndex,
        fill: column < whole ? 1 : part,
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
}

export type StreetWaffleHandle = { light: () => void; destroy: () => void }

/**
 * Uma rua com 1000 casas arrendadas: um quadrado por casa, e os grupos (pedidos, desocupações, ações) acesos num canto,
 * com padrão próprio além da cor e o rótulo escrito ao lado. Desenhado com D3 porque cada grupo precisa de padrão e de
 * um quadrado preenchido em parte. Não depende de React.
 */
export function createRentedStreetWaffle(
  container: HTMLElement,
  options: StreetWaffleOptions,
): StreetWaffleHandle {
  const { groups, total, width, idPrefix, startHidden } = options
  const narrow = width < 560
  const columns = narrow ? 25 : 50
  const gap = narrow ? 2 : 3
  const pad = narrow ? 12 : 18
  const cell = Math.floor((width - pad * 2 - gap * (columns - 1)) / columns)
  const rows = Math.ceil(total / columns)
  const height = pad * 2 + rows * cell + (rows - 1) * gap
  const cells = layoutStreet(groups, columns, total)
  const at = (value: number) => pad + value * (cell + gap)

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
    .attr('x', (d) => at(Math.ceil(d.value)) + 4)
    .attr('y', (_, index) => at(index * 2) + cell / 2)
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
