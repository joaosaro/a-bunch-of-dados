'use client'

import { useCallback, useState } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { createMortgageEffortPlotOptions, type MortgageMode } from '@/lib/charts/create-mortgage-effort-chart'
import { formatNumber } from '@/lib/charts/format'

import { ModeToggle } from '../preco-das-casas/ModeToggle'
import { effortAt, effortDeedsAt, effortSeries, effortSeriesDeeds, firstIneYear, keyFigures } from './article-data'

const modeOptions: ReadonlyArray<{ label: string; value: MortgageMode }> = [
  { label: 'Prestação / salário', value: 'share' },
  { label: 'Taxa de juro', value: 'rate' },
]
const pct = (value: number | null) => `${formatNumber((value ?? 0) * 100, { maximumFractionDigits: 0 })}%`
const rate = (value: number | null) => `${formatNumber(value ?? 0, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`

export function MortgageEffortChart() {
  const [mode, setMode] = useState<MortgageMode>('share')
  const options = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) => createMortgageEffortPlotOptions(effortSeries, effortSeriesDeeds, firstIneYear, mode, { width, compact }),
    [mode],
  )
  const { paymentPeak, paymentTrough, latest, loan } = keyFigures
  const withPayment = effortSeries.filter((row) => row.paymentShareOfMean !== null)

  return (
    <ChartContainer
      caption={`Prestação mensal de um crédito de ${formatNumber(loan.loanToValue * 100, { maximumFractionDigits: 0 })}% do preço da mesma casa, a ${loan.years} anos, à taxa média dos novos créditos à habitação desse ano, em % do salário médio bruto mensal (14 salários a dividir por 12). 1996–1999: série nacional antiga do BCE (RIR); desde 2000, estatísticas harmonizadas (MIR). Em 2000, a série nova dá taxas cerca de 0,5 pontos percentuais acima da antiga. Antes de 1996 não há série pública. Antes de ${firstIneYear}, a linha cinzenta usa preços anunciados e a tracejada a estimativa de preços de escritura. Fontes: BCE; BIS; Confidencial Imobiliário; INE; DGPJ; Quadros de Pessoal. Consulta: 27 de outubro de 2026.`}
      controls={<ModeToggle label="Ver" onChange={setMode} options={modeOptions} value={mode} />}
      description={
        mode === 'share'
          ? `Em ${paymentPeak.year}, com juros de ${rate(paymentPeak.rate)}, a prestação comia entre ${pct(effortDeedsAt(paymentPeak.year).paymentShareOfMean)} e ${pct(paymentPeak.paymentShareOfMean)} do salário médio. No mínimo, em ${paymentTrough.year}, ${pct(paymentTrough.paymentShareOfMean)}. Em ${latest.year}, ${pct(latest.paymentShareOfMean)}.`
          : `A taxa dos novos créditos à habitação caiu de ${rate(paymentPeak.rate)} em ${paymentPeak.year} para menos de 1% em 2021 e voltou a subir com a inflação.`
      }
      title={
        mode === 'share'
          ? `Nos anos 90, a prestação pesava mais do que em ${latest.year}. Mas de 2021 a ${latest.year} passou de ${pct(effortAt(2021).paymentShareOfMean)} para ${pct(latest.paymentShareOfMean)} do salário`
          : 'Os juros explicam porque é que casas «baratas» eram difíceis de pagar'
      }
    >
      <PlotChart
        aria-description={withPayment
          .map((row) => `${row.year}${row.wageKind === 'estimativa' ? ' (estimativa)' : ''}: juro ${rate(row.rate)}, prestação ${pct(row.paymentShareOfMean)} do salário médio`)
          .join('; ')}
        aria-label="Prestação do crédito à habitação em percentagem do salário médio, de 1996 a 2025"
        minHeight={320}
        options={options}
      />
    </ChartContainer>
  )
}
