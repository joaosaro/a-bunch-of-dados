'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { formatPointChange } from '@/lib/charts/basket-theme'
import { createSubgroupChangesPlotOptions, prepareSubgroupChanges } from '@/lib/charts/create-subgroup-changes-chart'

import { ecoicopFrom, ecoicopTo, subgroupLabels } from './article-data'
import { subgroupChanges } from './basket-data'

const description = prepareSubgroupChanges(subgroupChanges, subgroupLabels)
  .map((row) => `${row.label} ${formatPointChange(row.change)}`)
  .join('; ')

export function SubgroupChangesChart() {
  const chartOptions = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) =>
      createSubgroupChangesPlotOptions(subgroupChanges, subgroupLabels, ecoicopFrom, ecoicopTo, { width, compact }),
    [],
  )

  return (
    <ChartContainer
      caption={`Os 8 subgrupos que mais ganharam e os 8 que mais perderam peso no IPC entre ${ecoicopFrom} e ${ecoicopTo}, em pontos percentuais (p.p.) do cabaz. Classificação ECOICOP 2 (4 dígitos); os pesos de ${ecoicopFrom} foram reclassificados pelo INE para a nova nomenclatura. Passa o cursor por uma barra para ver o nome oficial e os pesos. Fonte: INE, indicador 0014675. Consulta: 21 de outubro de 2026.`}
      description="Diferença de peso no cabaz, por subgrupo, entre o primeiro e o último ano da série nova do INE."
      title="Mais carros, dentista e férias; menos combustível, gás e comissões bancárias"
    >
      <PlotChart
        aria-description={`Diferença de peso entre ${ecoicopFrom} e ${ecoicopTo}, em pontos percentuais: ${description}.`}
        aria-label={`Subgrupos do cabaz do IPC que mais mudaram de peso entre ${ecoicopFrom} e ${ecoicopTo}`}
        minHeight={500}
        options={chartOptions}
      />
    </ChartContainer>
  )
}
