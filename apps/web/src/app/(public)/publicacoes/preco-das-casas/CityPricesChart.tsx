'use client'

import { useCallback, useState } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { createCityPricesPlotOptions } from '@/lib/charts/create-city-prices-chart'
import type { PriceMode } from '@/lib/housing/series'

import { bankValuations } from './housing-data'
import { ModeToggle } from './ModeToggle'

const modeOptions: ReadonlyArray<{ label: string; value: PriceMode }> = [
  { label: '€/m²', value: 'nominal' },
  { label: '€/m² sem inflação', value: 'real' },
  { label: 'Ritmo desde 2019', value: 'index' },
]

const titles: Record<PriceMode, string> = {
  nominal: 'Lisboa à frente, Porto a fugir de Coimbra',
  real: 'Mesmo a preços de hoje, Lisboa duplicou desde 2011',
  index: 'Desde 2019, quem sobe mais depressa é o país no seu conjunto',
}

const descriptions: Record<PriceMode, string> = {
  nominal: 'Valor mediano de avaliação bancária por m², todos os meses desde janeiro de 2011.',
  real: 'Os mesmos valores convertidos em euros de agosto de 2026 com o IPC do INE.',
  index: 'Cada linha vale 100 em agosto de 2019. Portugal mais do que duplicou; Lisboa subiu 59%.',
}

export function CityPricesChart() {
  const [mode, setMode] = useState<PriceMode>('nominal')
  const chartOptions = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) =>
      createCityPricesPlotOptions(bankValuations, mode, { width, compact }),
    [mode],
  )

  return (
    <ChartContainer
      caption="Valor mediano de avaliação bancária na habitação (apartamentos e moradias), mensal, sem ajustamento sazonal. Portugal a tracejado. A faixa amarela marca o programa da troika (maio de 2011 a maio de 2014). Fonte: INE, Inquérito à avaliação bancária na habitação. Consulta: 20 de outubro de 2026."
      controls={<ModeToggle label="Leitura" onChange={setMode} options={modeOptions} value={mode} />}
      description={descriptions[mode]}
      title={titles[mode]}
    >
      <PlotChart
        aria-description="Entre janeiro de 2011 e agosto de 2026, a avaliação bancária mediana passou de 1 705 para 4 771 euros por m² em Lisboa, de 1 067 para 3 333 no Porto, de 972 para 2 100 em Coimbra e de 877 para 2 254 euros no conjunto do país. Os mínimos foram atingidos entre junho de 2013 (Lisboa) e setembro de 2014 (Porto). Desde agosto de 2019, Portugal subiu 114%, Coimbra 77%, o Porto 74% e Lisboa 59%."
        aria-label="Avaliação bancária mediana por m² em Portugal, Lisboa, Porto e Coimbra, de 2011 a 2026"
        minHeight={380}
        options={chartOptions}
      />
    </ChartContainer>
  )
}
