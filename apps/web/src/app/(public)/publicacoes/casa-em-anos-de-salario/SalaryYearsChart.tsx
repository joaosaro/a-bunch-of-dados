'use client'

import { useCallback, useState } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createSalaryYearsPlotOptions,
  type SalaryYearsMode,
} from '@/lib/charts/create-salary-years-chart'
import { formatNumber, formatDecimal } from '@/lib/format'

import { ModeToggle } from '@/components/article/ModeToggle'
import {
  effortAt,
  effortSeries,
  effortSeriesDeeds,
  firstIneYear,
  keyFigures,
  lastFullYear,
  rangeAt,
} from './article-data'

const modeOptions: ReadonlyArray<{ label: string; value: SalaryYearsMode }> = [
  { label: 'Salário médio', value: 'mean' },
  { label: 'Médio e mediano', value: 'median' },
]
const years = (value: number | null) => formatDecimal(value ?? 0)

export function SalaryYearsChart() {
  const [mode, setMode] = useState<SalaryYearsMode>('median')
  const options = useCallback(
    ({ width }: { width: number }) =>
      createSalaryYearsPlotOptions(effortSeries, effortSeriesDeeds, firstIneYear, mode, { width }),
    [mode],
  )
  const { medianFirst, medianTrough, latest, estimate } = keyFigures

  return (
    <ChartContainer
      caption={`Anos de ganho bruto (14 pagamentos) para pagar a casa média vendida em ${lastFullYear}, levada a cada ano com o índice de preços. Antes de ${firstIneYear}, a linha cinzenta usa preços anunciados (Confidencial Imobiliário, ligada ao INE pelo BIS) e a tracejada é a nossa estimativa de preços de escritura; a faixa entre as duas é a incerteza. A linha do salário mediano usa os preços anunciados. O ganho mediano dos Quadros de Pessoal só existe desde 2002. ${estimate.year}: estimativa, com o salário médio de ${lastFullYear} aumentado 5,6%, a subida da remuneração média que o INE mediu nesse ano. Fontes: BIS; Confidencial Imobiliário; INE; DGPJ; Quadros de Pessoal; PORDATA. Consulta: 27 de outubro de 2026.`}
      controls={
        <ModeToggle label="Salário" onChange={setMode} options={modeOptions} value={mode} />
      }
      description={
        mode === 'median'
          ? `Para quem ganha o salário mediano, a mesma casa custava ${years(latest.yearsOfMedianWage)} anos em ${latest.year}, mais do que em ${medianFirst.year} (${years(rangeAt(medianFirst.year, (row) => row.yearsOfMedianWage).low)} a ${years(medianFirst.yearsOfMedianWage)}) e muito mais do que em ${medianTrough.year} (${years(medianTrough.yearsOfMedianWage)}).`
          : `Com o salário médio, a casa voltou a custar tanto como no fim dos anos 80, que andou entre ${years(keyFigures.peakDeeds.yearsOfMeanWage)} e ${years(keyFigures.peak.yearsOfMeanWage)} anos. Em ${estimate.year}, a estimativa já passa os ${formatNumber(Math.floor(estimate.yearsOfMeanWage), { maximumFractionDigits: 0 })} anos.`
      }
      title={
        mode === 'median'
          ? `Com o salário mediano, a casa nunca custou tanto desde que há dados (${medianFirst.year})`
          : `No fim dos anos 80, a casa já custava tantos anos de salário como em ${latest.year}`
      }
    >
      <PlotChart
        aria-description={`Anos de salário médio para pagar a mesma casa (antes de ${firstIneYear}, com preços anunciados; a estimativa de preços de escritura dá valores até ${formatNumber(keyFigures.deedGap * 100, { maximumFractionDigits: 0 })}% mais baixos): ${effortSeries
          .filter((row) =>
            [1988, 1989, 1996, 2002, 2008, 2013, 2019, 2024, 2025].includes(row.year),
          )
          .map(
            (row) =>
              `${row.year}${row.wageKind === 'estimativa' ? ' (estimativa)' : ''}, ${years(row.yearsOfMeanWage)}`,
          )
          .join(
            '; ',
          )}. Com o salário mediano: 2002, ${years(effortAt(2002).yearsOfMedianWage)}; 2013, ${years(effortAt(2013).yearsOfMedianWage)}; ${lastFullYear}, ${years(latest.yearsOfMedianWage)}.`}
        aria-label="Anos de salário para pagar a mesma casa, de 1988 a 2025"
        minHeight={340}
        options={options}
      />
    </ChartContainer>
  )
}
