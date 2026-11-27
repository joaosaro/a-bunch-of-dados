'use client'

import { useCallback, useState } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createTransactionsPlotOptions,
  type TransactionsMeasure,
} from '@/lib/charts/create-transactions-chart'

import { transactionsByYear } from './housing-data'
import { ModeToggle } from '@/components/article/ModeToggle'

const measureOptions: ReadonlyArray<{ label: string; value: TransactionsMeasure }> = [
  { label: 'Número de casas', value: 'count' },
  { label: 'Dinheiro gasto', value: 'value' },
]

export function TransactionsChart() {
  const [measure, setMeasure] = useState<TransactionsMeasure>('count')
  const chartOptions = useCallback(
    ({ width }: { width: number }) =>
      createTransactionsPlotOptions(transactionsByYear, measure, { width }),
    [measure],
  )
  const isCount = measure === 'count'

  return (
    <ChartContainer
      caption="Transações de alojamentos familiares em Portugal, por ano. Só anos completos: 2026 fica de fora (no 1.º semestre houve 77 887 vendas). Valores nominais. Fonte: INE, Estatísticas de preços da habitação. Consulta: 20 de outubro de 2026."
      controls={
        <ModeToggle label="Medida" onChange={setMeasure} options={measureOptions} value={measure} />
      }
      description={
        isCount
          ? 'Casas novas e existentes vendidas em cada ano. As novas eram 41% em 2009 e 20% em 2025.'
          : 'Valor total das vendas, em milhões de euros correntes. Em 2025, cada casa custou em média 242 399 euros.'
      }
      title={
        isCount
          ? '2025 bateu o recorde de casas vendidas desde 2009'
          : 'E nunca se gastou tanto: 41,2 mil milhões de euros'
      }
    >
      <PlotChart
        aria-description="Número de transações por ano: 100 092 em 2009, mínimo de 62 585 em 2012, 154 865 em 2019, 167 900 em 2022, 136 499 em 2023 e máximo de 169 812 em 2025. Valor total: 12 277 milhões de euros em 2009, mínimo de 6 620 milhões em 2012 e máximo de 41 162 milhões em 2025."
        aria-label={
          isCount
            ? 'Número de casas vendidas por ano em Portugal, de 2009 a 2025'
            : 'Valor das casas vendidas por ano em Portugal, de 2009 a 2025'
        }
        minHeight={340}
        options={chartOptions}
      />
    </ChartContainer>
  )
}
