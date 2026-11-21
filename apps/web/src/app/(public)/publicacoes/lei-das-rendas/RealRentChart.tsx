'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { createRealRentPlotOptions } from '@/lib/charts/create-real-rent-chart'
import { formatNumber } from '@/lib/charts/format'

import { lawMarks, rentFigures } from './article-data'
import { continentFrom, realRent } from './rent-law-data'

const index = (value: number) => formatNumber(value, { maximumFractionDigits: 0 })
const pct = (value: number) => `${formatNumber(Math.abs(value), { maximumFractionDigits: 0 })}%`

export function RealRentChart() {
  const options = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) => createRealRentPlotOptions(realRent, lawMarks, continentFrom, { width, compact }),
    [],
  )
  const { peak, trough, last } = rentFigures

  return (
    <ChartContainer
      caption={`Renda real = índice de preços das rendas efetivamente pagas pela habitação ÷ índice de preços no consumidor total, 2025 = 100. Mede quanto subiu o preço de arrendar as casas já arrendadas (contratos antigos e novos) face aos outros preços; não é a renda de quem procura casa hoje. Antes de ${continentFrom}, o INE usa outra base, de cobertura mais restrita: a linha fica a tracejado. De 1978 a 1983 as rendas sobem exatamente 6,7% por ano, o que sugere valores estimados. Fonte: INE, IPC base 2025 (indicador 0014641). Consulta: 14 de novembro de 2026.`}
      description={`Em ${peak.year}, arrendar valia ${index(peak.realRent)} (2025 = 100). Em ${trough.year}, ${index(trough.realRent)}: menos ${pct(rentFigures.change(continentFrom, trough.year))} do que em ${continentFrom}. Em ${last.year}, ${index(last.realRent)}.`}
      title={`Entre ${continentFrom} e ${trough.year}, as rendas perderam ${pct(rentFigures.change(continentFrom, trough.year))} do valor real. Em ${last.year} ainda estavam abaixo do nível de ${continentFrom}`}
    >
      <PlotChart
        aria-description={realRent.map((row) => `${row.year}: ${index(row.realRent)}`).join('; ')}
        aria-label={`Renda real em Portugal, de ${realRent[0]!.year} a ${last.year}, com as principais leis das rendas`}
        minHeight={340}
        options={options}
      />
    </ChartContainer>
  )
}
