import * as Plot from '@observablehq/plot'

import { days, mm, monthName, monthShort, type CityNormal } from '../chuva/chuva'
import { chartColors } from './theme'
import { tipSize } from './tips'
import type { ChartSize } from './types'

/** Uma anotação direta num ponto (a resposta à pergunta do texto), com um anel à volta. */
export type CalendarNote = { city: string; month: number; text: string }

/** As duas cidades a cor: o contraste do artigo (norte e sul). As outras ficam a cinzento, com o nome na ponta. */
export const highlightColours: Readonly<Record<string, string>> = {
  porto: chartColors.primary,
  faro: chartColors.comparison,
}

/** A dica de um ponto. */
export const calendarTitle = (row: CityNormal) =>
  `${row.name}, ${monthName(row.month)}\n${days(row.rainDays)} dias de chuva\n${mm(row.mm, 1)}`

/**
 * As posições dos nomes na ponta das linhas: ordenadas pelo valor e afastadas, no mínimo, `gap` píxeis (a escala é
 * `pxPerDay`), para dois nomes de linhas quase iguais não se taparem. Devolve o valor onde escrever cada nome.
 */
export function spreadLabels(
  values: readonly { city: string; value: number }[],
  pxPerDay: number,
  gap: number,
): Map<string, number> {
  const minStep = gap / pxPerDay
  const sorted = [...values].sort((a, b) => a.value - b.value)
  const placed = sorted.map((item) => ({ city: item.city, at: item.value }))
  for (let index = 1; index < placed.length; index += 1) {
    placed[index]!.at = Math.max(placed[index]!.at, placed[index - 1]!.at + minStep)
  }
  // Se a subida empurrou o último para cima do que cabe, recentra o grupo em torno dos valores reais.
  const overshoot = placed.at(-1)!.at - sorted.at(-1)!.value
  if (overshoot > 0) {
    for (const item of placed) {
      item.at -= overshoot / 2
    }
  }
  return new Map(placed.map((item) => [item.city, item.at]))
}

/**
 * V5: dias de chuva em cada mês de um ano normal, uma linha por cidade (posição numa escala comum, a leitura mais
 * fácil). Porto e Faro a cor, as outras a cinzento com o nome na ponta; a anotação responde à pergunta do texto.
 */
export function createRainCalendarPlotOptions(
  rows: readonly CityNormal[],
  cityOrder: readonly string[],
  { width }: ChartSize,
  note?: CalendarNote,
): Plot.PlotOptions {
  const narrow = width < 560
  const months = rows.filter((row) => row.month > 0)
  const height = narrow ? 300 : 360
  const margin = { top: 22, right: narrow ? 66 : 84, bottom: 30, left: narrow ? 30 : 38 }
  const top = Math.ceil(Math.max(...months.map((row) => row.rainDays)) / 2) * 2
  const pxPerDay = (height - margin.top - margin.bottom) / top
  const fontSize = narrow ? 10 : 12
  const nameOf = new Map(rows.map((row) => [row.city, row.name]))
  const decembers = months.filter((row) => row.month === 12)
  const labelAt = spreadLabels(
    decembers.map((row) => ({ city: row.city, value: row.rainDays })),
    pxPerDay,
    fontSize + 3,
  )
  const colourOf = (row: CityNormal) => highlightColours[row.city] ?? 'var(--muted)'
  const isHighlight = (row: CityNormal) => row.city in highlightColours
  const ordered = [...cityOrder].sort(
    (a, b) => Number(a in highlightColours) - Number(b in highlightColours),
  )
  const sortedMonths = ordered.flatMap((city) => months.filter((row) => row.city === city))
  const noted = note
    ? months.filter((row) => row.city === note.city && row.month === note.month)
    : []
  const tick = (value: number) =>
    narrow ? monthShort(value).charAt(0).toUpperCase() : monthShort(value)

  return {
    width,
    height,
    marginTop: margin.top,
    marginRight: margin.right,
    marginBottom: margin.bottom,
    marginLeft: margin.left,
    x: {
      domain: [1, 12],
      ticks: Array.from({ length: 12 }, (_, index) => index + 1),
      tickFormat: tick,
      tickSize: 0,
      tickPadding: 8,
      label: null,
    },
    y: { domain: [0, top], label: '↑ dias de chuva', ticks: 5, tickSize: 0 },
    marks: [
      Plot.gridY({ stroke: chartColors.grid, strokeOpacity: 1 }),
      Plot.ruleY([0], { stroke: chartColors.text }),
      Plot.line(sortedMonths, {
        x: 'month',
        y: 'rainDays',
        z: 'city',
        stroke: colourOf,
        strokeWidth: (row: CityNormal) => (isHighlight(row) ? 3 : 1.75),
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      }),
      Plot.dot(months.filter(isHighlight), {
        x: 'month',
        y: 'rainDays',
        r: 3,
        fill: colourOf,
        stroke: 'var(--panel, #fff)',
        strokeWidth: 1.5,
      }),
      Plot.dot(noted, {
        x: 'month',
        y: 'rainDays',
        r: 8,
        stroke: chartColors.text,
        strokeWidth: 2,
      }),
      Plot.text(noted, {
        x: 'month',
        y: 'rainDays',
        text: () => note?.text ?? '',
        dy: -30,
        fontSize,
        fontWeight: 800,
        fill: chartColors.text,
        stroke: 'var(--panel, #fff)',
        strokeWidth: 4,
        paintOrder: 'stroke',
      }),
      // O nome de cada cidade na ponta da linha, no sítio já afastado dos vizinhos.
      ...[true, false].map((highlight) =>
        Plot.text(
          decembers.filter((row) => isHighlight(row) === highlight),
          {
            x: 'month',
            y: (row: CityNormal) => labelAt.get(row.city)!,
            text: (row: CityNormal) => nameOf.get(row.city)!,
            textAnchor: 'start',
            dx: 10,
            fontSize,
            fontWeight: highlight ? 800 : 500,
            fill: highlight ? (row: CityNormal) => colourOf(row) : chartColors.text,
          },
        ),
      ),
      Plot.tip(
        months,
        Plot.pointer({
          x: 'month',
          y: 'rainDays',
          ...tipSize(narrow),
          title: (row: CityNormal) => calendarTitle(row),
        }),
      ),
    ],
  }
}
