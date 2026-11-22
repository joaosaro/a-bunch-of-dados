'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { createRealRentPlotOptions } from '@/lib/charts/create-real-rent-chart'
import { formatNumber } from '@/lib/charts/format'

import { lawMarks, rentFigures } from './article-data'
import { realRent, realRentBase, realRentFrom } from './rent-law-data'

const index = (value: number) => formatNumber(value, { maximumFractionDigits: 0 })
const pct = (value: number) => `${formatNumber(Math.abs(value), { maximumFractionDigits: 0 })}%`

export function RealRentChart() {
  const options = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) => createRealRentPlotOptions(realRent, lawMarks, { width, compact }, realRentBase),
    [],
  )
  const { first, trough, last } = rentFigures
  const fall = pct(rentFigures.change(realRentFrom, trough.year))

  return (
    <ChartContainer
      caption={`Renda real = índice de preços das rendas efetivamente pagas pela habitação ÷ índice de preços no consumidor total, ${realRentBase} = 100. Mede quanto subiu o preço de arrendar as casas já arrendadas (contratos antigos e novos) face aos outros preços; não é a renda de quem procura casa hoje. A série começa em ${realRentFrom}: antes, o INE usa outra base (1948 = 100), cuja cobertura não documenta, e deixámos esses anos de fora. De ${rentFigures.flatRun.from} a ${rentFigures.flatRun.to} as rendas sobem exatamente ${formatNumber(rentFigures.flatRun.rate, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}% por ano, o que sugere valores estimados. Fonte: INE, IPC base 2025 (indicador 0014641). Consulta: 14 de novembro de 2026.`}
      description={`Em ${first.year}, a renda real estava em ${index(first.realRent)} (${realRentBase} = 100). Em ${trough.year}, tinha caído para ${index(trough.realRent)}. Em ${last.year}, estava em ${index(last.realRent)}${last.realRent < first.realRent ? `, ainda abaixo de ${first.year}` : ''}.`}
      title={`Entre ${realRentFrom} e ${trough.year}, as rendas perderam ${fall} do valor real. Em ${last.year} ainda estavam abaixo do nível de ${realRentFrom}`}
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
