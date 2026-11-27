'use client'

import { useCallback, useState } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createLongPriceIndexPlotOptions,
  type LongIndexBasis,
} from '@/lib/charts/create-long-price-index-chart'

import { longPriceIndex } from './housing-data'
import { ModeToggle } from '@/components/article/ModeToggle'

const basisOptions: ReadonlyArray<{ label: string; value: LongIndexBasis }> = [
  { label: 'Sem inflação (real)', value: 'real' },
  { label: 'Euros correntes (nominal)', value: 'nominal' },
]

export function LongPriceIndexChart() {
  const [basis, setBasis] = useState<LongIndexBasis>('real')
  const chartOptions = useCallback(
    ({ width }: { width: number }) =>
      createLongPriceIndexPlotOptions(longPriceIndex, basis, { width }),
    [basis],
  )
  const isReal = basis === 'real'

  return (
    <ChartContainer
      caption="Índice trimestral, 2010 = 100, sem ajustamento sazonal. Até ao 4.º trim. 2007, preços pedidos em anúncios (Confidencial Imobiliário); desde 2008, preços de transação (INE). Real: deflacionado com o IPC do INE. Fontes: BIS; INE. Consulta: 20 de outubro de 2026."
      controls={
        <ModeToggle label="Valores" onChange={setBasis} options={basisOptions} value={basis} />
      }
      description={
        isReal
          ? 'Mesmo descontando a inflação, o índice está 67% acima do pico de 2000 e vale 2,5 vezes o mínimo de 2013.'
          : 'Em euros correntes, os preços mais do que triplicaram desde o mínimo de 2013.'
      }
      title={
        isReal
          ? 'Desde 1988, a casa nunca foi tão cara — mesmo sem inflação'
          : 'Em euros de cada ano, a subida parece ainda maior'
      }
    >
      <PlotChart
        aria-description={
          isReal
            ? 'Índice real de preços da habitação em Portugal, 2010 = 100. Começa em 98 no 1.º trimestre de 1988, atinge 122 no 4.º trimestre de 2000, cai até 80 no 2.º trimestre de 2013 e sobe até 204 no 1.º trimestre de 2026. Até 2007 a série usa preços pedidos; desde 2008, preços de transação.'
            : 'Índice nominal de preços da habitação em Portugal, 2010 = 100. Começa em 36 no 1.º trimestre de 1988, cai até 86 no 2.º trimestre de 2013 e sobe até 271 no 1.º trimestre de 2026.'
        }
        aria-label={`Índice ${isReal ? 'real' : 'nominal'} de preços da habitação em Portugal, de 1988 a 2026`}
        minHeight={340}
        options={chartOptions}
      />
    </ChartContainer>
  )
}
