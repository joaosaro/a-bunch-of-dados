'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { formatPointChange } from '@/lib/charts/basket-theme'
import { formatNumber } from '@/lib/charts/format'
import { createBasketDumbbellPlotOptions, prepareBasketDumbbell } from '@/lib/charts/create-basket-dumbbell-chart'

import { firstYear, lastCoicopYear } from './article-data'
import { coicopWeights } from './basket-data'

const rows = prepareBasketDumbbell(coicopWeights, firstYear, lastCoicopYear)
const pct = (value: number) => `${formatNumber(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`
const description = rows
  .map((row) => `${row.label}: ${pct(row.from)} para ${pct(row.to)} (${formatPointChange(row.change)})`)
  .join('; ')

export function ClassDumbbellChart() {
  const chartOptions = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) =>
      createBasketDumbbellPlotOptions(coicopWeights, firstYear, lastCoicopYear, { width, compact }),
    [],
  )

  return (
    <ChartContainer
      caption={`Peso de cada categoria (classe COICOP) no IPC, em % do total: círculo vazio em ${firstYear}, círculo cheio em ${lastCoicopYear}; coral se subiu, azul se desceu. O número à direita é a diferença em pontos percentuais (p.p.). Só compara as pontas: o caminho entre os dois anos está no gráfico da secção 3. COICOP de 1999. Fontes: INE, Documento metodológico IPC 2008; destaque do IPC de fevereiro de 2025. Consulta: 21 de outubro de 2026.`}
      description="Peso de cada categoria no cabaz do IPC, em % da despesa, ordenado pelo peso atual."
      title="Os transportes foram a categoria que mais peso perdeu"
    >
      <PlotChart
        aria-description={`Peso por categoria no IPC, ${firstYear} e ${lastCoicopYear}, em % do cabaz: ${description}.`}
        aria-label={`Peso das 12 categorias do cabaz do IPC em ${firstYear} e ${lastCoicopYear}`}
        minHeight={480}
        options={chartOptions}
      />
    </ChartContainer>
  )
}
