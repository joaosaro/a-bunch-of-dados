'use client'

import { useCallback, useId, useMemo, useState } from 'react'

import { PlotChart } from '@/components/charts/PlotChart'
import { basketInflation, setShare, sharesFromWeights } from '@/lib/cabaz/basket'
import { createBasketDonutPlotOptions } from '@/lib/charts/create-basket-donut-chart'
import { formatCurrency, formatNumber } from '@/lib/format'
import { ecoicopCodes, ecoicopExamples, ecoicopShortNames } from '@/lib/cabaz/types'

import { averageSpending2025, keyFigures, priceChanges } from './article-data'
import { ModeToggle } from '@/components/article/ModeToggle'
import styles from '../../page.module.css'

type Period = 'lastYear' | 'sinceFifteen'

const periodOptions: ReadonlyArray<{ label: string; value: Period }> = [
  { label: 'Em 2025', value: 'lastYear' },
  { label: 'De 2015 a 2025', value: 'sinceFifteen' },
]

/** Fatias do cabaz médio de 2025, só das 13 classes: o ponto de partida. */
const averageShares = sharesFromWeights(
  Object.fromEntries(ecoicopCodes.map((code) => [code, averageSpending2025[code] ?? 0])),
)
/** Ordem das classes na lista e no bolo: os restaurantes logo a seguir à comida e bebida, onde se procuram. */
const order = [
  ...ecoicopCodes.slice(0, 2),
  '11',
  ...ecoicopCodes.slice(2).filter((code) => code !== '11'),
] as const

/** Orçamento de referência: só serve para mostrar euros ao lado das percentagens. */
const defaultBudget = 1000
const budgetLimits = { min: 100, max: 20000 }

/** Fim dos controlos: nenhuma classe média passa de um quarto; 60% chega para uma renda pesada. */
const maxShare = 60

const pct = (value: number | null) =>
  value === null
    ? '—'
    : `${formatNumber(value * 100, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`
/** Fatia do orçamento, sem casas decimais a partir de 10%: «18%», «2,5%». */
const share = (value: number) =>
  `${formatNumber(value * 100, { maximumFractionDigits: value >= 0.1 ? 0 : 1 })}%`
const signedPct = (value: number | null) =>
  value === null ? '—' : `${value > 0 ? '+' : ''}${pct(value)}`

export function PersonalInflationCalculator() {
  const id = useId()
  const [period, setPeriod] = useState<Period>('lastYear')
  const [shares, setShares] = useState<Record<string, number>>(averageShares)
  const [budget, setBudget] = useState(defaultBudget)
  const [budgetDraft, setBudgetDraft] = useState<string | null>(null)
  const euros = (value: number) => formatCurrency(value * budget)
  /** Classe a ser ajustada: a fatia dela sai do bolo. */
  const [active, setActive] = useState<string | null>(null)
  const changes = priceChanges[period]
  const mine = basketInflation(shares, changes)
  const average =
    period === 'lastYear' ? keyFigures.averageBasketLastYear : keyFigures.averageBasketSinceFifteen
  const official =
    period === 'lastYear' ? keyFigures.officialLastYear : keyFigures.officialSinceFifteen
  const changed = ecoicopCodes.some(
    (code) => Math.abs((shares[code] ?? 0) - (averageShares[code] ?? 0)) > 0.0005,
  )

  const slices = useMemo(
    () =>
      order.map((code) => ({
        code,
        label: ecoicopShortNames[code],
        share: shares[code] ?? 0,
        change: changes.get(code) ?? null,
      })),
    [changes, shares],
  )
  const options = useCallback(
    ({ width }: { width: number }) =>
      createBasketDonutPlotOptions(
        slices,
        { width },
        {
          active,
          budget,
          centre: {
            label: 'A tua inflação',
            value: pct(mine),
            note: `cabaz médio: ${pct(average)}`,
          },
        },
      ),
    [active, average, budget, mine, slices],
  )

  return (
    <section aria-labelledby={`${id}-title`} className={styles.calculator}>
      <p className={styles.kicker}>Calculadora</p>
      <h3 id={`${id}-title`}>E a tua inflação, qual foi?</h3>
      <p className={styles.calculatorNote}>
        O bolo começa no cabaz médio. Mexe nas classes que forem diferentes na tua vida (transportes
        a zero se não tens carro nem passe, habitação para cima se pagas renda): as outras
        ajustam-se para o total dar sempre 100%. Passa o rato ou toca numa fatia para ver a classe.
      </p>
      <div className={styles.budgetField}>
        <label htmlFor={`${id}-budget`}>Orçamento mensal</label>
        <input
          id={`${id}-budget`}
          inputMode="numeric"
          max={budgetLimits.max}
          min={budgetLimits.min}
          onBlur={() => {
            if (budgetDraft !== null) {
              const next = Math.round(Number(budgetDraft))
              if (next > 0) {
                setBudget(Math.min(budgetLimits.max, Math.max(budgetLimits.min, next)))
              }
            }
            setBudgetDraft(null)
          }}
          // Aplica-se ao sair do campo ou com Enter, não a cada tecla: ao escrever 1500, não se passa por 150.
          onChange={(event) => setBudgetDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.currentTarget.blur()
            }
          }}
          step={50}
          type="number"
          value={budgetDraft ?? budget}
        />
        <span>€</span>
        <small>
          Só para veres as fatias em euros: a inflação depende das percentagens, não do total.
        </small>
      </div>
      <ModeToggle label="Período" onChange={setPeriod} options={periodOptions} value={period} />

      <div className={styles.shareCalculator}>
        <div className={styles.shareDonut}>
          <PlotChart
            aria-description={`A tua inflação: ${pct(mine)}. Cabaz médio: ${pct(average)}. IPC oficial: ${pct(official)}.`}
            aria-label="Bolo do teu cabaz: uma fatia por classe, com a cor da subida de preços"
            minHeight={300}
            options={options}
          />
          <p aria-live="polite" className={styles.srOnly}>
            A tua inflação: {pct(mine)}.
          </p>
          <p className={styles.shareDonutLegend}>
            <span className={styles.shareDonutScale} aria-hidden="true" />
            Cor da fatia: quanto mudaram os preços da classe, de azul (desceram) a coral escuro
            (subiram mais).
          </p>
        </div>

        <div className={styles.basketFields}>
          {order.map((code) => {
            const value = shares[code] ?? 0
            const base = averageShares[code] ?? 0

            return (
              <label key={code}>
                <span className={styles.basketFieldName}>
                  {ecoicopShortNames[code]}
                  <small className={styles.basketFieldExamples}>{ecoicopExamples[code]}</small>
                  <small>
                    preços {signedPct(changes.get(code) ?? null)} · média {share(base)}
                  </small>
                </span>
                <input
                  aria-valuetext={`${share(value)} do orçamento, ${euros(value)} por mês`}
                  max={maxShare}
                  min={0}
                  onBlur={() => setActive(null)}
                  onChange={(event) =>
                    setShares((current) =>
                      setShare(current, code, Number(event.target.value) / 100, averageShares),
                    )
                  }
                  onFocus={() => setActive(code)}
                  onPointerDown={() => setActive(code)}
                  step={0.5}
                  type="range"
                  value={Math.round(value * 1000) / 10}
                />
                <output
                  className={
                    Math.abs(value - base) > 0.0005 ? styles.basketFieldChanged : undefined
                  }
                >
                  {share(value)}
                  <small>{euros(value)}</small>
                </output>
              </label>
            )
          })}
        </div>
      </div>

      <p className={styles.calculatorNote}>
        <button
          className={styles.textButton}
          disabled={!changed}
          onClick={() => setShares(averageShares)}
          type="button"
        >
          Repor o cabaz médio
        </button>
      </p>
      <p className={styles.calculatorNote}>
        IPC oficial do INE no mesmo período: {pct(official)}; a diferença para o cabaz médio vem do
        método (ver «Como fizemos isto»). É uma aproximação: mantém o teu cabaz fixo e usa as médias
        nacionais de cada classe.
      </p>
    </section>
  )
}
