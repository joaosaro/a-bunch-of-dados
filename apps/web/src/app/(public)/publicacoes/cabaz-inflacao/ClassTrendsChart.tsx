'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { createBasketTrendsPlotOptions } from '@/lib/charts/create-basket-trends-chart'

import { coicopWeights } from './basket-data'

export function ClassTrendsChart() {
  const chartOptions = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) => createBasketTrendsPlotOptions(coicopWeights, { width, compact }),
    [],
  )

  return (
    <ChartContainer
      caption="Peso de cada categoria (classe COICOP) no IPC, em % do total, todos os painéis na mesma escala. Linha interrompida: anos sem quadro de pesos publicado que tenhamos encontrado (2003–2007, 2010 e 2011). Tracejado vertical: novas bases do IPC em 2009 e 2013, com novo inquérito às despesas das famílias. COICOP de 1999. Fontes: INE, documento metodológico e destaques do IPC de 2009 a 2025. Consulta: 21 de outubro de 2026."
      description="Peso de cada categoria por ano, em % do cabaz. Os saltos de 2009 e 2013 são revisões do INE, não mudanças de um ano para o outro; 2025 também usa um inquérito novo."
      title="O cabaz muda aos saltos: a comida saltou em 2021, os transportes caíram até 2014"
    >
      <PlotChart
        aria-description="Doze pequenos gráficos, um por categoria, com o peso no IPC de 2002 a 2025, em % do cabaz. Alimentação: de 20,1% em 2002 a 22,5% em 2025, com mínimo de 17,9% em 2012. Transportes: de 19,1% em 2002 e 20,6% em 2008 para 16,1% em 2009 e 15,0% em 2025. Restaurantes e hotéis caem para 6,1% em 2021 e sobem para 10,4% em 2024. Bens e serviços diversos sobem de 6,3% para 9,9%."
        aria-label="Peso de cada uma das 12 categorias do IPC, de 2002 a 2025"
        minHeight={620}
        options={chartOptions}
      />
    </ChartContainer>
  )
}
