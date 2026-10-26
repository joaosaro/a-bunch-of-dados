'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { createWageRatiosStackedPlotOptions } from '@/lib/charts/create-wage-ratios-chart'

import { wageData } from './article-data'

export function WageRatiosChart() {
  const chartOptions = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) =>
      createWageRatiosStackedPlotOptions(wageData, { width, compact }),
    [],
  )

  return (
    <ChartContainer
      caption="Cada barra soma 100%: a parte colorida é a relação observada e a parte clara é a distância até 100%. As duas linhas mostram a evolução anual desde 2002. Cálculos a partir dos ganhos dos Quadros de Pessoal (DGCP/MTSSS) e do SMN (Pordata; Quadros de Pessoal, quadro 21). Consulta: 21 de setembro de 2026."
      description="Barras verticais por ano, separadas em três linhas: SMN face à mediana, mediana face à média e SMN face à média."
      title="Quanto representa cada patamar ao longo do tempo?"
    >
      <PlotChart
        aria-description="Entre 2002 e 2024, o salário mínimo passou de 59,1% para 68,8% da mediana e de 42,6% para 51,8% da média. A mediana passou de 72,1% para 75,3% da média."
        aria-label="Três relações percentuais entre salário mínimo, ganho mediano e ganho médio, de 2002 a 2024"
        minHeight={340}
        options={chartOptions}
      />
    </ChartContainer>
  )
}
