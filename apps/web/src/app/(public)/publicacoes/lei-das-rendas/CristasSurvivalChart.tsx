'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { createCristasSurvivalPlotOptions } from '@/lib/charts/create-cristas-survival-chart'
import { articleStatusLabels, articleStatuses } from '@/lib/rentlaw/rentlaw'

import { article1083, revocations, survival } from './article-data'
import { cristasArticles } from './rent-law-data'

const percent = (value: number) => `${Math.round(Math.min(value, 1) * 100)}%`

export function CristasSurvivalChart() {
  const options = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) => createCristasSurvivalPlotOptions(cristasArticles, { width, compact }),
    [],
  )

  return (
    <ChartContainer
      caption={`Cada quadrado é um artigo do Código Civil ou do NRAU a que a Lei n.º 31/2012 deu texto novo (não contam as ${revocations.total} revogações). Comparámos, palavra a palavra, o texto de 2012 publicado no Diário da República com o que está em vigor hoje. Na primeira linha, o tom cheio marca os artigos que nenhuma lei voltou a mudar e o tom claro os que mudaram menos de 10%. Uma diferença pequena no texto pode mudar muito uma regra: o art. 1083.º mantém ${percent(article1083.similarity)} do texto, mas as rendas em atraso que permitem pôr fim ao contrato passaram de 2 para 3 meses. Por isso o artigo compara também regra a regra. Passa o rato ou o dedo por um quadrado para ver o artigo; a lista completa está no separador Dados. Fontes: Lei n.º 31/2012, Diário da República, 1.ª série, n.º 157, anexos I e II; texto atual na Procuradoria-Geral Distrital de Lisboa; cálculos nossos. Consulta: 14 de novembro de 2026.`}
      description={`Dos ${survival.total} artigos que a Lei Cristas escreveu, ${survival.untouched} nunca voltaram a ser mudados e ${survival.surviving - survival.untouched} mudaram menos de 10%.`}
      title={`${survival.surviving} dos ${survival.total} artigos da Lei Cristas mantêm pelo menos 90% do texto de 2012`}
    >
      <PlotChart
        aria-description={articleStatuses
          .map((status) => `${articleStatusLabels[status]}: ${survival.byStatus[status]} artigos`)
          .join('; ')}
        aria-label={`Estado atual dos ${survival.total} artigos escritos pela Lei Cristas`}
        minHeight={220}
        options={options}
      />
    </ChartContainer>
  )
}
