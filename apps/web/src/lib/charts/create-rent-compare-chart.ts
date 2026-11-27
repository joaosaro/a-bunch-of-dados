import * as Plot from '@observablehq/plot'

import type { RentComparison } from '@/lib/cabaz/rent-2021'

import { changeColors, chartColors } from './theme'
import { formatNumber } from '../format'
import type { ChartSize } from './types'

export type RentRange = {
  key: 'stock' | 'newLease'
  place: string
  label: string
  low: number
  high: number
  color: string
  /** Valor calculado por nós, não publicado pelo INE: barra tracejada e rótulo com «≈ … (estimativa)». */
  estimated: boolean
}

const euros = (value: number) => formatNumber(value, { maximumFractionDigits: 0 })

/** As duas faixas de renda mensal de cada local, na mesma escala em euros. */
export function prepareRentRanges(
  places: ReadonlyArray<{ name: string; comparison: RentComparison; estimatedStock?: boolean }>,
  labels: { stock: string; newLease: string },
): RentRange[] {
  return places.flatMap(({ name, comparison, estimatedStock = false }) => [
    {
      key: 'stock' as const,
      place: name,
      label: labels.stock,
      ...comparison.stock,
      color: changeColors.down,
      estimated: estimatedStock,
    },
    {
      key: 'newLease' as const,
      place: name,
      label: labels.newLease,
      ...comparison.newLease,
      color: changeColors.up,
      estimated: false,
    },
  ])
}

/** Linha reservada ao título de cada medida, por cima das barras dos locais. */
const titleLane = ' '
const laneHeight = 30

/**
 * Uma linha por medida (quem já arrendava, contrato novo), com uma barra fina por local, juntas e na mesma
 * escala. O nome do local e o intervalo vão à direita da barra, ou à esquerda quando não cabem. As estimativas
 * ficam tracejadas.
 */
export function createRentComparePlotOptions(
  ranges: readonly RentRange[],
  { width }: ChartSize,
): Plot.PlotOptions {
  const narrow = width < 560
  const places = [...new Set(ranges.map((range) => range.place))]
  const xMax = Math.ceil((Math.max(0, ...ranges.map((range) => range.high)) + 60) / 100) * 100
  const rows = [...new Map(ranges.map((range) => [range.key, range.label]))].map(
    ([key, label]) => ({ key, label }),
  )
  const estimateNote = narrow ? ' (est.)' : ' (estimativa)'
  const text = (range: RentRange) =>
    `${range.place} · ${range.estimated ? '≈' : ''}${euros(Math.round(range.low))}–${euros(Math.floor(range.high))} €${range.estimated ? estimateNote : ''}`
  // Se o rótulo (cerca de 6,5 px por carácter) não couber depois da barra, vai antes dela.
  const fitsRight = (range: RentRange) =>
    (range.high / xMax) * width + 6 + text(range).length * 6.5 < width
  const label = {
    fy: 'key',
    y: 'place',
    text,
    fill: chartColors.text,
    fontSize: 12,
    fontWeight: 700,
  } as const
  const bar = {
    x1: 'low',
    x2: 'high',
    y: 'place',
    fy: 'key',
    fill: (range: RentRange) => range.color,
    rx: 3,
  } as const

  return {
    width,
    height: rows.length * (places.length + 1) * laneHeight + 40,
    marginTop: 4,
    marginBottom: 36,
    marginLeft: 8,
    marginRight: 8,
    x: {
      domain: [0, xMax],
      label: 'Renda por mês (€)',
      tickFormat: (value: number) => euros(value),
      ticks: narrow ? 4 : 7,
      grid: true,
    },
    y: { domain: [titleLane, ...places], axis: null, padding: 0.22 },
    fy: { domain: rows.map((row) => row.key), axis: null, padding: 0.06 },
    marks: [
      Plot.text(rows, {
        fy: 'key',
        y: () => titleLane,
        x: 0,
        text: 'label',
        textAnchor: 'start',
        fill: chartColors.text,
        fontWeight: 800,
        fontSize: 13,
      }),
      Plot.barX(
        ranges.filter((range) => !range.estimated),
        bar,
      ),
      // Estimativas: claras e com contorno tracejado, para não se confundirem com os dados do INE.
      Plot.barX(
        ranges.filter((range) => range.estimated),
        {
          ...bar,
          fillOpacity: 0.22,
          stroke: (range: RentRange) => range.color,
          strokeWidth: 1.5,
          strokeDasharray: '4 3',
        },
      ),
      Plot.text(ranges.filter(fitsRight), { ...label, x: 'high', dx: 6, textAnchor: 'start' }),
      Plot.text(
        ranges.filter((range) => !fitsRight(range)),
        { ...label, x: 'low', dx: -6, textAnchor: 'end' },
      ),
    ],
  }
}
