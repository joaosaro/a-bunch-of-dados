'use client'

import { useCallback, useState } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createWageTrendsPlotOptions,
  type WageBasis,
  type WageFrequency,
} from '@/lib/charts/create-wage-trends-chart'

import { wageData } from './article-data'
import styles from '../../page.module.css'

const frequencyOptions: ReadonlyArray<{ label: string; value: WageFrequency }> = [
  { label: 'Mensal', value: 'monthly' },
  { label: 'Anual (14×)', value: 'annual14' },
]

export function WageTrendsChart({ basis }: { basis: WageBasis }) {
  const [frequency, setFrequency] = useState<WageFrequency>('monthly')
  const chartOptions = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) =>
      createWageTrendsPlotOptions(wageData, basis, frequency, { width, compact }),
    [basis, frequency],
  )

  const isReal = basis === 'real'
  const isAnnual = frequency === 'annual14'
  const ariaDescription = isAnnual
    ? isReal
      ? 'Os valores estão anualizados multiplicando o montante mensal por 14. Entre 2002 e 2024, a mediana passou de 12 502 para 16 674 euros e a média de 17 360 para 22 162 euros. '
      : 'Os valores estão anualizados multiplicando o montante mensal por 14. Entre 2002 e 2024, a mediana passou de 8 246 para 16 674 euros e a média de 11 443,60 para 22 157,80 euros. '
    : ''
  const contextDescription = 'Faixas de contexto assinalam a crise financeira de 2008, o período da Troika de 2011 a 2014 e a grande inflação de 2022. '

  return (
    <ChartContainer
      caption={`Ganho mensal bruto de outubro, trabalhadores por conta de outrem a tempo completo, continente: Quadros de Pessoal (DGCP/MTSSS). O SMN, a cinzento, serve apenas de referência: Pordata até 2013 e nota do quadro 21 dos Quadros de Pessoal desde 2014.${isReal ? ' Real: euros de outubro de 2024, deflacionados com o IPC de outubro do continente (INE).' : ''} Consulta: 21 de setembro de 2026.`}
      controls={
        <div className={styles.chartControls}>
          <div aria-label="Periodicidade" className={styles.chartToggle} role="group">
            {frequencyOptions.map((option) => (
              <button
                aria-pressed={frequency === option.value}
                className={frequency === option.value ? styles.activeMode : undefined}
                key={option.value}
                onClick={() => setFrequency(option.value)}
                type="button"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      }
      description={
        isReal
          ? isAnnual
            ? 'Valores mensais multiplicados por 14, depois de descontada a inflação.'
            : 'Depois de descontada a inflação, a mediana cresceu 33,3% e a média 27,7%.'
          : isAnnual
            ? 'Anualização aritmética: cada valor mensal foi multiplicado por 14.'
            : 'A média permanece acima da mediana; o salário mínimo surge como referência.'
      }
      title={isReal ? 'Os mesmos ganhos a preços de 2024' : 'A média está sempre acima da mediana'}
    >
      <PlotChart
        aria-description={
          `${contextDescription}${ariaDescription}${
            isAnnual
              ? 'O salário mínimo aparece como referência.'
              : isReal
                ? 'Entre 2002 e 2024, a preços de outubro de 2024, o ganho mediano aumentou de 893 para 1 191 euros e o ganho médio de 1 240 para 1 583 euros. O salário mínimo aparece como referência.'
                : 'Entre 2002 e 2024, o ganho mediano aumentou de 589 para 1 191 euros e o ganho médio de 817 para 1 583 euros. O salário mínimo aparece como referência.'
          }`
        }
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
