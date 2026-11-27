'use client'

import { useCallback, useState } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createSalesDumbbellPlotOptions,
  type SalesBasis,
} from '@/lib/charts/create-sales-dumbbell-chart'

import { salesFromQuarter, salesToQuarter } from './article-data'
import { medianSales } from './housing-data'
import { ModeToggle } from '@/components/article/ModeToggle'

const basisOptions: ReadonlyArray<{ label: string; value: SalesBasis }> = [
  { label: 'Euros correntes', value: 'nominal' },
  { label: 'Sem inflação', value: 'real' },
]

export function SalesDumbbellChart() {
  const [basis, setBasis] = useState<SalesBasis>('nominal')
  const chartOptions = useCallback(
    ({ width }: { width: number }) =>
      createSalesDumbbellPlotOptions(medianSales, basis, salesFromQuarter, salesToQuarter, {
        width,
      }),
    [basis],
  )

  return (
    <ChartContainer
      caption="Valor mediano das vendas de alojamentos familiares nos 12 meses terminados em cada trimestre: círculo vazio no 1.º trim. 2016, círculo cheio no 1.º trim. 2026. Até ao 3.º trim. 2019, Metodologia 2018 do INE; depois, Metodologia 2022. Sem inflação: preços médios dos 12 meses até março de 2026, deflacionados com o IPC do INE. Fonte: INE, Estatísticas de preços da habitação ao nível local. Consulta: 20 de outubro de 2026."
      controls={
        <ModeToggle label="Valores" onChange={setBasis} options={basisOptions} value={basis} />
      }
      description="Preço mediano por m² das casas efetivamente vendidas, com base nas escrituras."
      title="Em dez anos, o Porto triplicou e Coimbra encostou-se à média"
    >
      <PlotChart
        aria-description="Entre os 12 meses até março de 2016 e os 12 meses até março de 2026, o preço mediano de venda passou de 1 875 para 5 082 euros por m² em Lisboa (+171%), de 1 088 para 3 510 no Porto (+223%), de 1 045 para 2 210 em Coimbra (+111%) e de 830 para 2 168 euros no país (+161%)."
        aria-label="Preço mediano de venda por m² em 2016 e 2026, por local"
        minHeight={300}
        options={chartOptions}
      />
    </ChartContainer>
  )
}
