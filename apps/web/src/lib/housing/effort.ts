import type { HousingPlace, LongPriceIndexDatum, PriceBasis } from './types'

/** Ganho mensal bruto de um ano (Quadros de Pessoal). */
export type WageYear = {
  year: number
  mean: number | null
  median: number | null
  kind: 'observado' | 'interpolado' | 'estimativa'
}

/** Taxa de juro média anual dos novos créditos à habitação (%), e quantos meses entram na média. */
export type AnnualRate = { year: number; rate: number; months: number }

export type NewLeaseRent = { quarter: string; place: HousingPlace; median: number }

/** Pressupostos do crédito: a parte financiada do preço e o prazo. */
export type LoanTerms = { loanToValue: number; years: number }

/** Limite de 90% recomendado pelo Banco de Portugal para habitação própria; prazo de 30 anos. */
export const defaultLoan: LoanTerms = { loanToValue: 0.9, years: 30 }

/** Salários por ano: 12 meses mais subsídios de férias e de Natal. */
export const paymentsPerYear = 14

/** Salário mensal equivalente: o ganho anual (14 pagamentos) repartido pelos 12 meses em que se paga a casa. */
export function monthlyEquivalent(monthlyWage: number) {
  return (monthlyWage * paymentsPerYear) / 12
}

/** Prestação mensal constante de um empréstimo (taxa anual em %, juros mensais). */
export function mortgagePayment(principal: number, annualRatePercent: number, years: number) {
  const months = years * 12
  const monthlyRate = annualRatePercent / 100 / 12
  if (monthlyRate === 0) {
    return principal / months
  }
  return (principal * monthlyRate) / (1 - (1 + monthlyRate) ** -months)
}

/** Média anual do índice trimestral, só para anos com os quatro trimestres. */
export function annualIndex(data: readonly LongPriceIndexDatum[]) {
  const byYear = new Map<number, { values: number[]; basis: PriceBasis }>()
  for (const datum of data) {
    const year = Number(datum.quarter.slice(0, 4))
    const entry = byYear.get(year) ?? { values: [], basis: datum.basis }
    entry.values.push(datum.nominal)
    byYear.set(year, entry)
  }

  return [...byYear]
    .filter(([, entry]) => entry.values.length === 4)
    .map(([year, entry]) => ({
      year,
      index: entry.values.reduce((sum, value) => sum + value, 0) / 4,
      basis: entry.basis,
    }))
    .sort((a, b) => a.year - b.year)
}

type AnnualIndexRow = { year: number; index: number; basis: PriceBasis }

/**
 * Estimativa de um índice de preços de escritura antes do índice do INE, a partir do valor médio das escrituras.
 *
 * - Nos anos de `calibration`, em que escrituras e índice coexistem, mede-se quanto o valor médio sobe a mais do que o
 *   índice só porque mudam as casas vendidas (deriva anual).
 * - Nos anos de `bridge`, o índice estimado segue o valor médio das escrituras, descontada essa deriva, até ligar ao
 *   índice no último ano de `bridge`.
 * - Antes de `bridge`, segue o ritmo do índice original, porque não há escrituras comparáveis.
 * Desde o último ano de `bridge`, é igual ao índice.
 */
export function estimateDeedIndex(
  index: readonly AnnualIndexRow[],
  deeds: ReadonlyArray<{ year: number; value: number }>,
  { calibration, bridge }: { calibration: [number, number]; bridge: [number, number] },
): AnnualIndexRow[] {
  const at = <T extends { year: number }>(rows: readonly T[], year: number, label: string) => {
    const row = rows.find((datum) => datum.year === year)
    if (!row) {
      throw new Error(`Sem ${label} para ${year}`)
    }
    return row
  }
  const [c0, c1] = calibration
  const [b0, b1] = bridge
  const drift =
    (at(deeds, c1, 'escrituras').value /
      at(deeds, c0, 'escrituras').value /
      (at(index, c1, 'índice').index / at(index, c0, 'índice').index)) **
      (1 / (c1 - c0)) -
    1
  const linked = at(index, b1, 'índice').index
  const deedLinked = at(deeds, b1, 'escrituras').value
  const bridged = (year: number) =>
    linked * (at(deeds, year, 'escrituras').value / deedLinked) * (1 + drift) ** (b1 - year)
  const start = bridged(b0)
  const indexStart = at(index, b0, 'índice').index
  const indexFor = (row: AnnualIndexRow) => {
    if (row.year >= b1) {
      return row.index
    }
    return row.year >= b0 ? bridged(row.year) : (start * row.index) / indexStart
  }

  return index.map((row) => ({
    ...row,
    index: indexFor(row),
  }))
}

/**
 * Preço da mesma casa em cada ano: o valor de um ano de referência levado para trás (e para a frente) com o
 * índice de preços. Como o índice compara casas semelhantes, isto mede o preço, não a mudança no tipo de casas vendidas.
 */
export function constantQualityPrices(
  index: ReadonlyArray<{ year: number; index: number; basis: PriceBasis }>,
  anchor: { year: number; value: number },
) {
  const base = index.find((row) => row.year === anchor.year)
  if (!base) {
    throw new Error(`Sem índice para o ano de referência ${anchor.year}`)
  }
  return index.map((row) => ({
    year: row.year,
    price: (anchor.value * row.index) / base.index,
    basis: row.basis,
  }))
}

export type EffortYear = {
  year: number
  price: number
  basis: PriceBasis
  meanWage: number
  medianWage: number | null
  wageKind: WageYear['kind']
  /** Anos de salário bruto (14 pagamentos) para pagar a casa sem crédito e sem gastar em mais nada. */
  yearsOfMeanWage: number
  yearsOfMedianWage: number | null
  rate: number | null
  payment: number | null
  /** Prestação em percentagem do salário mensal equivalente (0,5 = 50%). */
  paymentShareOfMean: number | null
  paymentShareOfMedian: number | null
}

/** Junta preços, salários e juros por ano. Só entram anos com preço e salário médio. */
export function buildEffortSeries(
  prices: ReadonlyArray<{ year: number; price: number; basis: PriceBasis }>,
  wages: readonly WageYear[],
  rates: readonly AnnualRate[],
  loan: LoanTerms = defaultLoan,
): EffortYear[] {
  return prices.flatMap(({ year, price, basis }) => {
    const wage = wages.find((row) => row.year === year)
    if (!wage?.mean) {
      return []
    }
    const rate = rates.find((row) => row.year === year && row.months === 12)?.rate ?? null
    const payment =
      rate === null ? null : mortgagePayment(price * loan.loanToValue, rate, loan.years)
    const share = (monthly: number | null) =>
      payment === null || !monthly ? null : payment / monthlyEquivalent(monthly)

    return [
      {
        year,
        price,
        basis,
        meanWage: wage.mean,
        medianWage: wage.median,
        wageKind: wage.kind,
        yearsOfMeanWage: price / (wage.mean * paymentsPerYear),
        yearsOfMedianWage: wage.median ? price / (wage.median * paymentsPerYear) : null,
        rate,
        payment,
        paymentShareOfMean: share(wage.mean),
        paymentShareOfMedian: share(wage.median),
      },
    ]
  })
}

/** Maior subida relativa de uma série dentro de uma janela de `span` anos (para «nunca subiu tão depressa»). */
export function fastestRise(rows: ReadonlyArray<{ year: number; value: number }>, span: number) {
  let best: { from: number; to: number; change: number } | null = null
  for (const start of rows) {
    const end = rows.find((row) => row.year === start.year + span)
    if (!end) {
      continue
    }
    const change = end.value / start.value - 1
    if (!best || change > best.change) {
      best = { from: start.year, to: end.year, change }
    }
  }
  return best
}

export type RentVsBuy = {
  rent: number
  price: number
  deposit: number
  payment: number
  /** Em percentagem do salário mensal equivalente (0,4 = 40%). */
  rentShare: number | null
  paymentShare: number | null
  /** Meses de salário bruto (14 por ano) para juntar a entrada. */
  depositMonths: number | null
}

/** Arrendar ou comprar a mesma área: renda de um contrato novo contra a prestação e a entrada de uma compra. */
export function rentVsBuy(
  {
    rentPerM2,
    pricePerM2,
    area,
    rate,
    monthlyWage,
  }: {
    rentPerM2: number
    pricePerM2: number
    area: number
    rate: number
    monthlyWage: number | null
  },
  loan: LoanTerms = defaultLoan,
): RentVsBuy {
  const rent = rentPerM2 * area
  const price = pricePerM2 * area
  const payment = mortgagePayment(price * loan.loanToValue, rate, loan.years)
  const deposit = price * (1 - loan.loanToValue)
  const monthly = monthlyWage && monthlyWage > 0 ? monthlyEquivalent(monthlyWage) : null

  return {
    rent,
    price,
    deposit,
    payment,
    rentShare: monthly ? rent / monthly : null,
    paymentShare: monthly ? payment / monthly : null,
    depositMonths: monthlyWage && monthlyWage > 0 ? deposit / monthlyWage : null,
  }
}
