export type HousingPlace = 'Portugal' | 'Lisboa' | 'Porto' | 'Coimbra'

export const housingPlaces: readonly HousingPlace[] = ['Portugal', 'Lisboa', 'Porto', 'Coimbra']

/** Preços pedidos (Confidencial Imobiliário) até 2007; preços de transação (INE) desde 2008. */
export type PriceBasis = 'oferta' | 'transacao'

export type LongPriceIndexDatum = {
  quarter: string
  date: string
  nominal: number
  real: number
  basis: PriceBasis
}

export type BankValuationDatum = {
  date: string
  place: HousingPlace
  nominal: number
  real: number
}

export type MedianSaleDatum = {
  quarter: string
  date: string
  place: HousingPlace
  nominal: number
  real: number
  method: '2018' | '2022'
  novos: number | null
  existentes: number | null
}

export type TransactionsYearDatum = {
  year: number
  quarters: number
  total: number
  novos: number
  existentes: number
  valueMillions: number
  averageValue: number
  foreignShare: number | null
  foreignValueShare: number | null
}
