'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { createLawChurnPlotOptions } from '@/lib/charts/create-law-churn-chart'
import { formatNumber, formatOrdinalWord } from '@/lib/charts/format'

import { churn, cristas } from './article-data'
import { diplomaVersions } from './rent-law-data'

// A Lei 13/2019 fica só na dica: a etiqueta tocava na da Lei 56/2023.
const labelled = [
  { diploma: 'DL n.º 321-B/90, de 15/10', anchor: 'start' },
  { diploma: 'Lei n.º 6/2006, de 27/02', anchor: 'middle' },
  { diploma: cristas, anchor: 'end' },
  { diploma: 'Lei n.º 79/2014, de 19/12', anchor: 'start' },
  { diploma: 'Lei n.º 56/2023, de 06/10', anchor: 'end' },
] as const
const integer = (value: number) => formatNumber(value, { maximumFractionDigits: 0 })

export function LawChurnChart() {
  const options = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) => createLawChurnPlotOptions(diplomaVersions, cristas, labelled, { width, compact }),
    [],
  )
  const last = diplomaVersions.at(-1)!

  return (
    <ChartContainer
      caption={`Versões de artigos escritas por cada diploma no Código Civil (arts. 1022.º a 1120.º), no RAU e no NRAU: textos novos, reescritos e revogados. Diplomas do mesmo ano empilhados. O texto original do Código Civil de 1966 é o ponto de partida e não conta. Antes de ${churn.from}, as grandes leis das rendas eram diplomas avulsos, fora destes três textos, por isso a contagem começa no RAU. Fonte: versões dos artigos na Procuradoria-Geral Distrital de Lisboa; cálculos nossos. Consulta: 14 de novembro de 2026.`}
      description={`De ${churn.from} a ${last.year}, ${integer(churn.diplomas)} diplomas, retificações incluídas, escreveram ${integer(churn.versions)} versões de artigos. A Lei Cristas foi a ${formatOrdinalWord(churn.cristasRank, { feminine: true })} maior mexida.`}
      title="Duas leis reescreveram o regime de raiz. A Lei Cristas foi a maior revisão desde então"
    >
      <PlotChart
        aria-description={diplomaVersions.map((row) => `${row.diploma}: ${integer(row.total)} ${row.total === 1 ? 'versão' : 'versões'}`).join('; ')}
        aria-label={`Versões de artigos da lei das rendas escritas por cada diploma, de ${churn.from} a ${last.year}`}
        minHeight={300}
        options={options}
      />
    </ChartContainer>
  )
}
