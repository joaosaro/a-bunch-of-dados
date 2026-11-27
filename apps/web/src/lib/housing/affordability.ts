import { paymentsPerYear } from './effort'
import { findMedianSale } from './series'
import type { HousingPlace, MedianSaleDatum } from './types'

export type AffordabilityInput = {
  place: HousingPlace
  area: number
  monthlyGrossSalary: number
  /** Trimestre de referência, por exemplo "2026-Q1". */
  quarter: string
  /** Trimestre de comparação, por exemplo "2016-Q1". */
  baseQuarter: string
}

export type AffordabilityResult = {
  pricePerSquareMetre: number
  price: number
  basePricePerSquareMetre: number
  basePrice: number
  /** Anos de salário bruto (14 pagamentos) necessários para pagar a casa sem crédito nem despesas. */
  yearsOfSalary: number | null
}

/**
 * Estima o preço de uma casa a partir do valor mediano de venda por m². É uma ordem de
 * grandeza, não uma avaliação: ignora localização dentro do concelho, estado e tipologia.
 */
export function estimateAffordability(
  data: readonly MedianSaleDatum[],
  { place, area, monthlyGrossSalary, quarter, baseQuarter }: AffordabilityInput,
): AffordabilityResult | null {
  const current = findMedianSale(data, place, quarter)
  const base = findMedianSale(data, place, baseQuarter)

  if (!current || !base || area <= 0) {
    return null
  }

  const price = current.nominal * area
  const annualSalary = monthlyGrossSalary * paymentsPerYear

  return {
    pricePerSquareMetre: current.nominal,
    price,
    basePricePerSquareMetre: base.nominal,
    basePrice: base.nominal * area,
    yearsOfSalary: annualSalary > 0 ? price / annualSalary : null,
  }
}
