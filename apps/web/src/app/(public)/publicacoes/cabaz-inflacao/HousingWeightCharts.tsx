'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { formatPct } from '@/lib/charts/basket-theme'
import {
  createHousingComparisonPlotOptions,
  createTenantsPlotOptions,
  housingParts,
  prepareHousingComparison,
} from '@/lib/charts/create-housing-weight-charts'
import { formatNumber } from '@/lib/charts/format'

import { housingFigures } from './article-data'
import { housingTenure, housingWeights } from './housing-data'
import styles from '../../page.module.css'

const year = housingFigures.comparisonYear
const labels = { household: `Despesa das famílias, ${year}`, cpi: `Cabaz do IPC, ${year}` }
const publishedTotals = { [labels.household]: housingFigures.householdTotal / 10 }
const segments = prepareHousingComparison(housingFigures.household, housingWeights, labels)
const pct = (value: number) => `${formatNumber(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`

export function HousingComparisonChart() {
  const options = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) => createHousingComparisonPlotOptions(segments, { width, compact }, publishedTotals),
    [],
  )

  return (
    <ChartContainer
      caption={`Despesa das famílias: Inquérito às Despesas das Famílias de ${year}, estrutura da despesa de consumo em %, que inclui a renda imputada (o valor de arrendar a casa em que se vive, quando é própria). Cabaz do IPC: ponderadores de ${year} da classe Habitação (ECOICOP 2), só despesa paga em dinheiro. As duas fontes têm métodos diferentes: compare-se a ordem de grandeza. Fontes: Eurostat, hbs_str_t211; INE, indicador 0014675. Consulta: 23 de outubro de 2026.`}
      description="Peso da habitação, em % da despesa, com e sem a renda que se imputa a quem vive em casa própria."
      title="O que fica de fora: a renda de quem vive em casa própria"
    >
      <ul aria-hidden="true" className={styles.chartLegendRow}>
        {Object.entries(housingParts).map(([key, part]) => (
          <li key={key}>
            <span style={{ background: part.color }} />
            {part.label}
          </li>
        ))}
      </ul>
      <PlotChart
        aria-description={segments
          .map((segment) => `${segment.source}, ${housingParts[segment.part].label}: ${formatPct(segment.value)}`)
          .join('; ')}
        aria-label={`Peso da habitação na despesa das famílias e no cabaz do IPC, ${year}`}
        minHeight={200}
        options={options}
      />
    </ChartContainer>
  )
}

export function TenantsChart() {
  const options = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) => createTenantsPlotOptions(housingTenure, { width, compact }),
    [],
  )
  const first = housingTenure[0]
  const last = housingTenure.at(-1)
  const isRecord = last !== undefined && housingTenure.every((row) => (row.tenant ?? 0) <= (last.tenant ?? 0))

  return (
    <ChartContainer
      caption="Percentagem da população a viver em casa arrendada (a preço de mercado, reduzido ou gratuito). Fonte: Eurostat, ilc_lvho02 (EU-SILC, Inquérito às Condições de Vida e Rendimento). Consulta: 23 de outubro de 2026."
      description="Só a renda de quem arrenda entra no cabaz; a maioria vive em casa própria."
      title={`${pct(last?.tenant ?? 0)} da população vivia em casa arrendada em ${last?.year}${
        isRecord ? `, o valor mais alto desde ${first?.year}` : ''
      }`}
    >
      <PlotChart
        aria-description={housingTenure.map((row) => `${row.year}: ${pct(row.tenant ?? 0)}`).join('; ')}
        aria-label={`Percentagem da população em casa arrendada, ${first?.year}–${last?.year}`}
        minHeight={220}
        options={options}
      />
    </ChartContainer>
  )
}

