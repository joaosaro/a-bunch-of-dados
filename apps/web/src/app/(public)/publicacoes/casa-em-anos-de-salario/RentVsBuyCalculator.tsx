'use client'

import { useId, useState } from 'react'

import { formatCurrency, formatNumber } from '@/lib/format'
import { defaultLoan, rentVsBuy } from '@/lib/housing/effort'
import { formatQuarter } from '@/lib/housing/series'
import type { HousingPlace } from '@/lib/housing/types'

import { calculatorInputs, latestRentQuarter, latestSaleQuarter, rentArea } from './article-data'
import styles from '../../page.module.css'

const pct = (value: number | null) =>
  value === null ? '—' : `${formatNumber(value * 100, { maximumFractionDigits: 0 })}%`
const [rateYear, rateMonth] = calculatorInputs.rate.month.split('-')
const monthNames = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
]
const rateLabel = `${formatNumber(calculatorInputs.rate.rate, { minimumFractionDigits: 1, maximumFractionDigits: 2 })}% (${monthNames[Number(rateMonth) - 1]} de ${rateYear})`

export function RentVsBuyCalculator() {
  const id = useId()
  const [place, setPlace] = useState<HousingPlace>('Porto')
  const [area, setArea] = useState(rentArea)
  const [salary, setSalary] = useState(1300)
  const inputs = calculatorInputs.places.find((row) => row.place === place)!
  const result = rentVsBuy({
    rentPerM2: inputs.rentPerM2,
    pricePerM2: inputs.pricePerM2,
    area,
    rate: calculatorInputs.rate.rate,
    monthlyWage: salary,
  })
  const cheaper = result.rent > result.payment ? 'comprar' : 'arrendar'

  return (
    <section aria-labelledby={`${id}-title`} className={styles.calculator}>
      <p className={styles.kicker}>Calculadora</p>
      <h3 id={`${id}-title`}>Arrendar ou comprar: quanto do teu salário fica pelo caminho?</h3>
      <div className={styles.calculatorFields}>
        <label>
          <span>Onde?</span>
          <select onChange={(event) => setPlace(event.target.value as HousingPlace)} value={place}>
            {calculatorInputs.places.map((option) => (
              <option key={option.place} value={option.place}>
                {option.place === 'Portugal' ? 'Todo o país' : option.place}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Área: {area} m²</span>
          <input
            max={150}
            min={30}
            onChange={(event) => setArea(Number(event.target.value))}
            step={5}
            type="range"
            value={area}
          />
        </label>
        <label>
          <span>Salário bruto mensal (€)</span>
          <input
            inputMode="numeric"
            min={0}
            onChange={(event) => setSalary(Math.max(0, Number(event.target.value) || 0))}
            step={50}
            type="number"
            value={salary}
          />
        </label>
      </div>

      <div aria-live="polite" className={styles.calculatorResult}>
        <div>
          <span>Arrendar</span>
          <strong>{formatCurrency(result.rent)}</strong>
          <small>
            por mês, {pct(result.rentShare)} do teu salário. Contrato novo a{' '}
            {formatNumber(inputs.rentPerM2, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}{' '}
            €/m².
          </small>
        </div>
        <div>
          <span>Comprar</span>
          <strong>{formatCurrency(result.payment)}</strong>
          <small>
            por mês, {pct(result.paymentShare)} do teu salário. Casa de{' '}
            {formatCurrency(result.price)}, crédito a {defaultLoan.years} anos a {rateLabel}.
          </small>
        </div>
        <div>
          <span>
            Entrada de{' '}
            {formatNumber((1 - defaultLoan.loanToValue) * 100, { maximumFractionDigits: 0 })}%
          </span>
          <strong>{formatCurrency(result.deposit)}</strong>
          <small>
            {result.depositMonths === null
              ? 'Põe o teu salário para ver quantos meses são.'
              : `${formatNumber(result.depositMonths, { maximumFractionDigits: 0 })} meses de salário bruto, sem gastar nada. Por mês, sai mais barato ${cheaper}.`}
          </small>
        </div>
      </div>
      <p className={styles.calculatorNote}>
        É uma ordem de grandeza: usa as medianas do concelho inteiro (rendas: 12 meses até ao{' '}
        {formatQuarter(latestRentQuarter, true)}; vendas: 12 meses até ao{' '}
        {formatQuarter(latestSaleQuarter, true)}) e ignora impostos (IMT e selo), escritura,
        comissões, seguros, condomínio, obras e a diferença entre o salário bruto e o líquido. A
        percentagem divide pelo salário mensal com subsídios repartidos (14 ÷ 12). Fontes: INE; BCE.
      </p>
    </section>
  )
}
