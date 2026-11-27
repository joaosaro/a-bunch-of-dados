'use client'

import { useCallback, useState } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { formatNumber, formatShare } from '@/lib/format'
import { cellCounts, createBasketWafflePlotOptions } from '@/lib/charts/create-basket-waffle-chart'
import { weightsForYear } from '@/lib/cabaz/basket'
import { coicopCodes, coicopShortNames, type CoicopCode } from '@/lib/cabaz/types'

import { ModeToggle } from '@/components/article/ModeToggle'
import { basketBudgets, firstYear, lastCoicopYear } from './article-data'
import { coicopWeights } from './basket-data'
import styles from '../../page.module.css'

type Mode = 'per100' | 'budget'

const years = [firstYear, lastCoicopYear] as const

const counts = Object.fromEntries(
  years.map((year) => [year, cellCounts(coicopWeights, year)]),
) as Record<number, Map<string, number>>
const weights = Object.fromEntries(
  years.map((year) => [year, weightsForYear(coicopWeights, year)]),
) as Record<number, Map<string, number>>
const count = (year: number, code: string) => counts[year]?.get(code) ?? 0
/** Peso conjunto das classes num ano, em ‰. */
const permille = (year: number, codes: readonly string[]) =>
  codes.reduce((total, code) => total + (weights[year]?.get(code) ?? 0), 0)

/** Em cada 100 €, os quadrados (somam sempre 100); no cabaz de 1000 €, a fatia do orçamento desse ano. */
function euros(mode: Mode, year: number, codes: readonly string[]) {
  if (mode === 'per100') {
    return codes.reduce((total, code) => total + count(year, code), 0)
  }
  return Math.round((permille(year, codes) / 1000) * (basketBudgets[year] ?? 0))
}

const money = (value: number) => `${formatNumber(value)} €`
const budget = (year: number) => money(basketBudgets[year] ?? 0)
/** Quanto vale cada quadrado no cabaz de 1000 € e no equivalente: «6,43 €». */
const cellValue = (year: number) =>
  `${formatNumber((basketBudgets[year] ?? 0) / 100, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`

const modeOptions: ReadonlyArray<{ label: string; value: Mode }> = [
  { label: 'Em cada 100 €', value: 'per100' },
  { label: `Cabaz de ${budget(lastCoicopYear)}`, value: 'budget' },
]

function chartTitle(mode: Mode, selected: readonly CoicopCode[]) {
  const intro =
    mode === 'per100'
      ? 'Se o cabaz fossem 100 euros'
      : `Num cabaz de ${budget(lastCoicopYear)} (${budget(firstYear)} em ${firstYear})`
  if (selected.length === 0) {
    return intro
  }
  const unit = mode === 'per100' ? String : money
  const [before, after] = years.map((year) => unit(euros(mode, year, selected)))
  const who =
    selected.length === 1
      ? coicopShortNames[selected[0] as CoicopCode].toLowerCase()
      : `estas ${selected.length} classes juntas`
  return `${intro}: ${who} ${before === after ? `ficou nos ${after}` : `passou de ${before} para ${after}`}`
}

/** «129 € (20,1%) → 225 € (22,5%)». */
function change(mode: Mode, codes: readonly string[]) {
  return years
    .map((year) => `${money(euros(mode, year, codes))} (${formatShare(permille(year, codes))})`)
    .join(' → ')
}

export function BasketWaffle() {
  const [mode, setMode] = useState<Mode>('per100')
  const [selected, setSelected] = useState<CoicopCode[]>(['01'])
  const chartOptions = useCallback(
    ({ width }: { width: number }) =>
      createBasketWafflePlotOptions(
        coicopWeights,
        years,
        selected,
        { width },
        mode === 'budget'
          ? (year) => `${year}: ${money(euros(mode, year, selected))} em ${budget(year)}`
          : undefined,
      ),
    [mode, selected],
  )
  const toggle = (code: CoicopCode) =>
    setSelected((current) =>
      current.includes(code) ? current.filter((item) => item !== code) : [...current, code],
    )
  const list = selected.map((code) => `${coicopShortNames[code]} ${change(mode, [code])}`)
  const together = selected.length > 1 ? ` · Juntas: ${change(mode, selected)}` : ''
  const note =
    mode === 'per100'
      ? `euros em cada 100 e peso no cabaz, ${years[0]} → ${years[1]}`
      : `${years[0]} → ${years[1]}; ${budget(years[0])} em ${years[0]} compravam o mesmo que ${budget(years[1])} em ${years[1]}`

  return (
    <ChartContainer
      caption={`Cada quadrado vale 1% do cabaz do IPC: 1 euro em cada 100 ou, no cabaz de ${budget(years[1])}, ${cellValue(years[1])} em ${years[1]} e ${cellValue(years[0])} em ${years[0]}. Os ${budget(years[0])} de ${years[0]} são o equivalente a ${budget(years[1])} de ${years[1]}, descontada a inflação medida pelo IPC total (INE, indicador 0014641). Quadrados arredondados pelo método dos maiores restos; as percentagens usam os pesos exatos. As classes escolhidas acumulam-se pela ordem dos cliques, alternando dois tons de coral. COICOP de 1999, 12 classes. Fontes: INE, Documento metodológico IPC 2008 (2002) e destaque do IPC de fevereiro de 2025 (2025). Consulta: 21 de outubro de 2026.`}
      controls={
        <>
          <ModeToggle label="Ver o cabaz" onChange={setMode} options={modeOptions} value={mode} />
          <div className={styles.explorerControls}>
            <div
              aria-label="Juntar classes ao gráfico"
              className={styles.percentileChips}
              role="group"
            >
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
            <button
              className={styles.textButton}
              disabled={selected.length === 0}
              onClick={() => setSelected([])}
              type="button"
            >
              Limpar
            </button>
          </div>
        </>
      }
      description="Escolhe entre 100 euros ou um cabaz de 1000 euros de hoje. Carrega numa classe para encher os quadrados dela; carrega noutra para a juntar. Volta a carregar para tirar."
      title={chartTitle(mode, selected)}
    >
      <PlotChart
        aria-description={
          selected.length === 0
            ? 'Nenhuma classe escolhida.'
            : `${list.join('; ')}${together.replace(' · ', '; ')} (${note}).`
        }
        aria-label={`Gráfico de quadrados: peso das classes escolhidas no cabaz do IPC em ${years[0]} e ${years[1]}`}
        minHeight={260}
        options={chartOptions}
      />
      <p aria-live="polite" className={styles.waffleLegend}>
        {selected.length === 0
          ? 'Escolhe uma classe acima para começar.'
          : `${list.join(' · ')}${together} (${note})`}
      </p>
    </ChartContainer>
  )
}
