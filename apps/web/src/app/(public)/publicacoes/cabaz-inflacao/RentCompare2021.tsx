'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { createRentComparePlotOptions, prepareRentRanges } from '@/lib/charts/create-rent-compare-chart'
import { formatNumber } from '@/lib/charts/format'

import { housingFigures } from './article-data'
import styles from '../../page.module.css'

const { rentComparison: comparison, newLease2021 } = housingFigures
/** Limites em euros inteiros: o de baixo arredondado, o de cima por defeito (299,99 € → 299 €). */
const euros = (value: number, edge: 'low' | 'high' = 'low') =>
  formatNumber(edge === 'high' ? Math.floor(value) : Math.round(value), { maximumFractionDigits: 0 })
const perM2 = formatNumber(newLease2021.median, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const ranges = comparison
  ? prepareRentRanges(comparison, { stock: 'Quem já arrendava', newLease: 'Quem assinou contrato em 2021' })
  : []

export function RentCompare2021() {
  const options = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) => createRentComparePlotOptions(ranges, { width, compact }),
    [],
  )
  if (!comparison) return null
  const { stock, area, newLease } = comparison

  return (
    <ChartContainer
      caption={`Quem já arrendava: renda mensal mediana de todas as casas arrendadas (residência habitual), Censos 2021. Contrato novo: renda mediana dos contratos assinados em 2021 (${perM2} €/m², Metodologia 2026) multiplicada pela área mais comum das casas arrendadas nos Censos 2021 (${area.low} a ${area.high} m²). O INE publica as rendas e as áreas dos Censos por escalões, por isso os valores são intervalos. Fontes: INE, Censos 2021 (indicadores 0012508 e 0012526) e indicador 0014698. Consulta: 23 de outubro de 2026.`}
      description="Renda por mês em 2021: a mediana de quem tinha contrato em vigor e o que custava um contrato novo para a área mais comum."
      title="Em 2021, um contrato novo custava bem mais do que a renda de quem já arrendava"
    >
      <div className={styles.rentCompareCards}>
        <div className={styles.rentCompareStock}>
          <span>Quem já arrendava</span>
          <strong>
            {euros(stock.low)}–{euros(stock.high, 'high')} €
          </strong>
          <small>por mês: renda mediana de todos os contratos em vigor, antigos e recentes.</small>
        </div>
        <div className={styles.rentCompareNew}>
          <span>Quem assinou contrato em 2021</span>
          <strong>
            {euros(newLease.low)}–{euros(newLease.high, 'high')} €
          </strong>
          <small>
            por mês: {perM2} €/m² × {area.low} a {area.high} m², a área mais comum das casas arrendadas.
          </small>
        </div>
      </div>
      <p className={styles.rentCompareNote}>
        Valores para o país inteiro. Em Lisboa, por exemplo, as rendas são bastante mais altas, tanto nos contratos em
        vigor como nos novos.
      </p>
      <PlotChart
        aria-description={`Quem já arrendava: entre ${euros(stock.low)} e ${euros(stock.high, 'high')} euros por mês. Quem assinou contrato em 2021: entre ${euros(newLease.low)} e ${euros(newLease.high, 'high')} euros por mês.`}
        aria-label="Renda mensal em 2021: contratos em vigor e contratos novos"
        minHeight={150}
        options={options}
      />
    </ChartContainer>
  )
}
