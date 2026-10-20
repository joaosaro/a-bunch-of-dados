import type { BankValuationDatum, HousingPlace, MedianSaleDatum } from './types'

export type PriceMode = 'nominal' | 'real' | 'index'

export type PreparedPricePoint = {
  date: Date
  place: HousingPlace
  value: number
}

/** Variação relativa entre dois valores (0,5 = +50%). */
export function relativeChange(from: number, to: number) {
  return to / from - 1
}

/**
 * Prepara a avaliação bancária para um modo de leitura. No modo índice, cada local
 * é rebaseado a 100 na data de base, para comparar ritmos de subida e não níveis.
 */
export function prepareBankValuations(
  data: readonly BankValuationDatum[],
  mode: PriceMode,
  indexBase = '2019-08-01',
): PreparedPricePoint[] {
  const bases = new Map<HousingPlace, number>()

  if (mode === 'index') {
    for (const datum of data) {
      if (datum.date === indexBase) bases.set(datum.place, datum.nominal)
    }
  }

  return data.flatMap((datum) => {
    if (mode !== 'index') {
      return [{ date: new Date(datum.date), place: datum.place, value: datum[mode] }]
    }

    const base = bases.get(datum.place)

    return base ? [{ date: new Date(datum.date), place: datum.place, value: (datum.nominal / base) * 100 }] : []
  })
}

export type AnnualAverageRow = {
  year: number
  months: number
} & Partial<Record<HousingPlace, number>>

/** Média anual dos valores mensais nominais de avaliação bancária, por local. */
export function annualBankAverages(data: readonly BankValuationDatum[]): AnnualAverageRow[] {
  const sums = new Map<number, { months: Set<string>; values: Map<HousingPlace, number[]> }>()

  for (const datum of data) {
    const year = Number(datum.date.slice(0, 4))
    const entry = sums.get(year) ?? { months: new Set<string>(), values: new Map<HousingPlace, number[]>() }
    entry.months.add(datum.date)
    entry.values.set(datum.place, [...(entry.values.get(datum.place) ?? []), datum.nominal])
    sums.set(year, entry)
  }

  return [...sums].map(([year, entry]) => {
    const row: AnnualAverageRow = { year, months: entry.months.size }

    for (const [place, values] of entry.values) {
      row[place] = Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
    }

    return row
  })
}

export function findMedianSale(
  data: readonly MedianSaleDatum[],
  place: HousingPlace,
  quarter: string,
) {
  return data.find((datum) => datum.place === place && datum.quarter === quarter)
}

export function latestQuarter(data: readonly MedianSaleDatum[]) {
  return data.reduce((latest, datum) => (datum.quarter > latest ? datum.quarter : latest), data[0]?.quarter ?? '')
}

/** "2026-Q1" → "1.º trim. 2026" */
export function formatQuarter(quarter: string, long = false) {
  const [year, number] = quarter.split('-Q')

  return long ? `${number}.º trimestre de ${year}` : `${number}.º trim. ${year}`
}
