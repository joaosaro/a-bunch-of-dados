'use client'

import { useId, useState } from 'react'

import { formatCurrency, formatNumber } from '@/lib/format'
import { estimateAffordability } from '@/lib/housing/affordability'
import { formatQuarter } from '@/lib/housing/series'
import { housingPlaces, type HousingPlace } from '@/lib/housing/types'

import { salesFromQuarter, salesToQuarter } from './article-data'
import { medianSales } from './housing-data'
import styles from '../../page.module.css'

export function AffordabilityCalculator() {
  const id = useId()
  const [place, setPlace] = useState<HousingPlace>('Lisboa')
  const [area, setArea] = useState(90)
  const [salary, setSalary] = useState(1300)
  const result = estimateAffordability(medianSales, {
    place,
    area,
    monthlyGrossSalary: salary,
    quarter: salesToQuarter,
    baseQuarter: salesFromQuarter,
  })

  return (
    <section aria-labelledby={`${id}-title`} className={styles.calculator}>
      <p className={styles.kicker}>Calculadora</p>
      <h3 id={`${id}-title`}>Quantos anos de salário custa a tua casa?</h3>
      <div className={styles.calculatorFields}>
        <label>
          <span>Onde?</span>
          <select onChange={(event) => setPlace(event.target.value as HousingPlace)} value={place}>
            {housingPlaces.map((option) => (
              <option key={option} value={option}>
                {option === 'Portugal' ? 'Todo o país' : option}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Área: {area} m²</span>
          <input
            max={200}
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

      {result ? (
        <div aria-live="polite" className={styles.calculatorResult}>
          <div>
            <span>Preço estimado hoje</span>
            <strong>{formatCurrency(result.price)}</strong>
            <small>
              {formatCurrency(result.pricePerSquareMetre)}/m² × {area} m²,{' '}
              {formatQuarter(salesToQuarter)}
            </small>
          </div>
          <div>
            <span>A mesma casa em 2016</span>
            <strong>{formatCurrency(result.basePrice)}</strong>
            <small>
              {formatCurrency(result.basePricePerSquareMetre)}/m², {formatQuarter(salesFromQuarter)}
            </small>
          </div>
          <div>
            <span>Anos de salário bruto</span>
            <strong>
              {result.yearsOfSalary === null
                ? '—'
                : formatNumber(result.yearsOfSalary, { maximumFractionDigits: 1 })}
            </strong>
            <small>Com 14 salários por ano, sem gastar um cêntimo em mais nada.</small>
          </div>
        </div>
      ) : null}
      <p className={styles.calculatorNote}>
        É uma ordem de grandeza, não uma avaliação: usa o preço mediano do concelho inteiro e ignora
        bairro, estado da casa, impostos, comissões e juros do crédito. Fonte: INE, valor mediano
        das vendas de alojamentos familiares nos últimos 12 meses (€/m²). Consulta: 20 de outubro de
        2026.
      </p>
    </section>
  )
}
