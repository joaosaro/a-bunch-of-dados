'use client'

import { useCallback, useState } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { cellCounts, createBasketWafflePlotOptions } from '@/lib/charts/create-basket-waffle-chart'
import { coicopCodes, coicopShortNames, type CoicopCode } from '@/lib/cabaz/types'

import { firstYear, lastCoicopYear } from './article-data'
import { coicopWeights } from './basket-data'
import styles from '../../page.module.css'

const years = [firstYear, lastCoicopYear] as const
const counts = Object.fromEntries(years.map((year) => [year, cellCounts(coicopWeights, year)])) as Record<number, Map<string, number>>
const count = (year: number, code: string) => counts[year]?.get(code) ?? 0
const sum = (year: number, codes: readonly string[]) => codes.reduce((total, code) => total + count(year, code), 0)

function chartTitle(selected: readonly CoicopCode[]) {
  const [before, after] = years.map((year) => sum(year, selected))
  if (selected.length === 0) return 'Se o cabaz fossem 100 euros'
  const who = selected.length === 1 ? coicopShortNames[selected[0] as CoicopCode].toLowerCase() : `estas ${selected.length} classes juntas`
  return `Se o cabaz fossem 100 euros: ${who} ${before === after ? `ficou nos ${after}` : `passou de ${before} para ${after}`}`
}

export function BasketWaffle() {
  const [selected, setSelected] = useState<CoicopCode[]>(['01'])
  const chartOptions = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) =>
      createBasketWafflePlotOptions(coicopWeights, years, selected, { width, compact }),
    [selected],
  )
  const toggle = (code: CoicopCode) =>
    setSelected((current) => (current.includes(code) ? current.filter((item) => item !== code) : [...current, code]))
  const [before, after] = years.map((year) => sum(year, selected))
  const list = selected.map((code) => `${coicopShortNames[code]} ${count(years[0], code)} → ${count(years[1], code)}`)

  return (
    <ChartContainer
      caption={`Cada quadrado vale 1 euro de cada 100 gastos no cabaz do IPC (pesos por classe arredondados pelo método dos maiores restos). As classes escolhidas acumulam-se pela ordem dos cliques, alternando dois tons de coral. COICOP de 1999, 12 classes. Fontes: INE, Documento metodológico IPC 2008 (2002) e destaque do IPC de fevereiro de 2025 (2025). Consulta: 21 de outubro de 2026.`}
      controls={
        <div className={styles.explorerControls}>
          <div aria-label="Juntar classes ao gráfico" className={styles.percentileChips} role="group">
            {coicopCodes.map((code) => {
              const on = selected.includes(code)
              return (
                <button
                  aria-pressed={on}
                  className={`${styles.percentileChip} ${on ? styles.percentileChipOn : ''}`}
                  key={code}
                  onClick={() => toggle(code)}
                  type="button"
                >
                  {on ? `${selected.indexOf(code) + 1}. ` : '+ '}
                  {coicopShortNames[code]}
                </button>
              )
            })}
          </div>
          <button className={styles.textButton} disabled={selected.length === 0} onClick={() => setSelected([])} type="button">
            Limpar
          </button>
        </div>
      }
      description="Carrega numa classe para encher os quadrados dela; carrega noutra para a juntar. Volta a carregar para tirar."
      title={chartTitle(selected)}
    >
      <PlotChart
        aria-description={
          selected.length === 0
            ? 'Nenhuma classe escolhida.'
            : `Em cada 100 euros do cabaz: ${list.join('; ')}. Juntas: ${before} em ${years[0]} e ${after} em ${years[1]}.`
        }
        aria-label={`Gráfico de quadrados: peso das classes escolhidas no cabaz do IPC em ${years[0]} e ${years[1]}`}
        minHeight={260}
        options={chartOptions}
      />
      <p aria-live="polite" className={styles.waffleLegend}>
        {selected.length === 0
          ? 'Escolhe uma classe acima para começar.'
          : `${list.join(' · ')}${selected.length > 1 ? ` · Juntas: ${before} → ${after}` : ''} (euros em cada 100, ${years[0]} → ${years[1]})`}
      </p>
    </ChartContainer>
  )
}
