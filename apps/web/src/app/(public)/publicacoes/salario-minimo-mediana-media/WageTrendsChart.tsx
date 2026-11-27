'use client'

import { useCallback, useState } from 'react'

import { ModeToggle } from '@/components/article/ModeToggle'
import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createWageTrendsPlotOptions,
  type WageBasis,
  type WageFrequency,
} from '@/lib/charts/create-wage-trends-chart'

import { wageData } from './article-data'

/** Os textos do gráfico em cada combinação de preços (nominais ou reais) e frequência (mensal ou anual). */
const chartCopy: Record<WageBasis, Record<WageFrequency, { description: string; aria: string }>> = {
  nominal: {
    monthly: {
      description: 'A média permanece acima da mediana; o salário mínimo surge como referência.',
      aria: 'Entre 2002 e 2024, o ganho mediano aumentou de 589 para 1 191 euros e o ganho médio de 820 para 1 583 euros. O salário mínimo aparece como referência.',
    },
    annual14: {
      description: 'Anualização aritmética: cada valor mensal foi multiplicado por 14.',
      aria: 'Os valores estão anualizados multiplicando o montante mensal por 14. Entre 2002 e 2024, a mediana passou de 8 246 para 16 674 euros e a média de 11 443,60 para 22 157,80 euros. O salário mínimo aparece como referência.',
    },
  },
  real: {
    monthly: {
      description: 'Depois de descontada a inflação, a mediana cresceu 33,3% e a média 27,3%.',
      aria: 'Entre 2002 e 2024, a preços de outubro de 2024, o ganho mediano aumentou de 893 para 1 191 euros e o ganho médio de 1 240 para 1 583 euros. O salário mínimo aparece como referência.',
    },
    annual14: {
      description: 'Valores mensais multiplicados por 14, depois de descontada a inflação.',
      aria: 'Os valores estão anualizados multiplicando o montante mensal por 14. Entre 2002 e 2024, a mediana passou de 12 502 para 16 674 euros e a média de 17 360 para 22 162 euros. O salário mínimo aparece como referência.',
    },
  },
}

const frequencyOptions: ReadonlyArray<{ label: string; value: WageFrequency }> = [
  { label: 'Mensal', value: 'monthly' },
  { label: 'Anual (14×)', value: 'annual14' },
]

export function WageTrendsChart({ basis }: { basis: WageBasis }) {
  const [frequency, setFrequency] = useState<WageFrequency>('monthly')
  const chartOptions = useCallback(
    ({ width }: { width: number }) =>
      createWageTrendsPlotOptions(wageData, basis, frequency, { width }),
    [basis, frequency],
  )

  const isReal = basis === 'real'
  const copy = chartCopy[basis][frequency]
  const contextDescription =
    'Faixas de contexto assinalam a crise financeira de 2008, o período da Troika de 2011 a 2014 e a grande inflação de 2022. '

  return (
    <ChartContainer
      caption={`Ganho mensal bruto de outubro, trabalhadores por conta de outrem a tempo completo, continente: Quadros de Pessoal (DGCP/MTSSS). O SMN, a cinzento, serve apenas de referência: Pordata até 2013 e nota do quadro 21 dos Quadros de Pessoal desde 2014.${isReal ? ' Real: euros de outubro de 2024, deflacionados com o IPC de outubro do continente (INE).' : ''} Consulta: 9 de novembro de 2026.`}
      controls={
        <ModeToggle
          label="Periodicidade"
          onChange={setFrequency}
          options={frequencyOptions}
          value={frequency}
        />
      }
      description={copy.description}
      title={isReal ? 'Os mesmos ganhos a preços de 2024' : 'A média está sempre acima da mediana'}
    >
      <PlotChart
        aria-description={`${contextDescription}${copy.aria}`}
        aria-label={
          isReal
            ? 'Evolução real dos ganhos mediano e médio entre 2002 e 2024, com o salário mínimo como referência'
            : 'Evolução nominal dos ganhos mediano e médio entre 2002 e 2024, com o salário mínimo como referência'
        }
        minHeight={360}
        options={chartOptions}
      />
    </ChartContainer>
  )
}
