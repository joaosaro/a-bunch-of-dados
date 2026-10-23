'use client'

import { useId, useState } from 'react'

import { basketForBudget, basketInflation } from '@/lib/cabaz/basket'
import { formatCurrency, formatNumber } from '@/lib/charts/format'
import { ecoicopCodes, ecoicopShortNames } from '@/lib/cabaz/types'

import { averageSpending2025, keyFigures, priceChanges } from './article-data'
import { ModeToggle } from '../preco-das-casas/ModeToggle'
import styles from '../../page.module.css'

type Period = 'lastYear' | 'sinceFifteen'

const periodOptions: ReadonlyArray<{ label: string; value: Period }> = [
  { label: 'Em 2025', value: 'lastYear' },
  { label: 'De 2015 a 2025', value: 'sinceFifteen' },
]

/** Pesos de 2025 (‰) só das 13 classes. */
const classWeights = Object.fromEntries(ecoicopCodes.map((code) => [code, averageSpending2025[code] ?? 0])) as Record<string, number>

const defaultBudget = 1000
const budgetLimits = { min: 100, max: 20000, step: 50 }

const pct = (value: number | null) =>
  value === null ? '—' : `${formatNumber(value * 100, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`

export function PersonalInflationCalculator() {
  const id = useId()
  const [period, setPeriod] = useState<Period>('lastYear')
  /** Despesa por classe: é o estado da calculadora; o orçamento é sempre a soma. */
  const [spending, setSpending] = useState<Record<string, number>>(() => basketForBudget(classWeights, defaultBudget))
  /**
   * Último orçamento escrito diretamente. Serve de referência estável à «média» de cada classe e ao fim de cada
   * barra, para a escala não mudar enquanto se arrasta.
   */
  const [reference, setReference] = useState(defaultBudget)
  const [budgetDraft, setBudgetDraft] = useState<string | null>(null)
  const total = Object.values(spending).reduce((sum, value) => sum + value, 0)
  const averageBasket = basketForBudget(classWeights, reference)
  // Mudar o orçamento diretamente reparte o novo valor na proporção atual das classes (ou da média, se tudo for zero).
  const changeBudget = (next: number) => {
    const clamped = Math.min(budgetLimits.max, Math.max(budgetLimits.min, Math.round(next) || budgetLimits.min))
    if (clamped !== total) setSpending((current) => basketForBudget(total > 0 ? current : classWeights, clamped))
    setReference(clamped)
    return clamped
  }
  const changes = priceChanges[period]
  const mine = basketInflation(spending, changes)
  const average = period === 'lastYear' ? keyFigures.averageBasketLastYear : keyFigures.averageBasketSinceFifteen
  const official = period === 'lastYear' ? keyFigures.officialLastYear : keyFigures.officialSinceFifteen

  return (
    <section aria-labelledby={`${id}-title`} className={styles.calculator}>
      <p className={styles.kicker}>Calculadora</p>
      <h3 id={`${id}-title`}>E a tua inflação, qual foi?</h3>
      <p className={styles.calculatorNote}>
        Indica quanto gastas por mês: as barras repartem esse orçamento como o cabaz médio de 2025. Depois arrasta as
        que forem diferentes na tua vida (transportes a zero se não tens carro nem passe, habitação para cima se pagas
        renda): o orçamento passa a ser a soma das barras. Se mudares o orçamento, todas as barras ajustam-se na mesma
        proporção.
      </p>
      <div className={styles.budgetField}>
        <label htmlFor={`${id}-budget`}>Orçamento mensal</label>
        <input
          id={`${id}-budget`}
          inputMode="numeric"
          max={budgetLimits.max}
          min={budgetLimits.min}
          onBlur={() => {
            if (budgetDraft !== null) changeBudget(Number(budgetDraft) || total)
            setBudgetDraft(null)
          }}
          // Aplica-se ao sair do campo ou com Enter, não a cada tecla: ao escrever 1500, não se passa por 150.
          onChange={(event) => setBudgetDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') event.currentTarget.blur()
          }}
          step={budgetLimits.step}
          type="number"
          value={budgetDraft ?? total}
        />
        <span>€</span>
      </div>
      <ModeToggle label="Período" onChange={setPeriod} options={periodOptions} value={period} />
      <div className={styles.basketFields}>
        {ecoicopCodes.map((code) => {
          const value = spending[code] ?? 0
          const average = averageBasket[code] ?? 0

          return (
            <label key={code}>
              <span className={styles.basketFieldName}>
                {ecoicopShortNames[code]}
                <small>
                  preços {pct(changes.get(code) ?? null)} · média {formatCurrency(average)}
                </small>
              </span>
              <input
                aria-valuetext={`${formatCurrency(value)} por mês`}
                max={Math.max(reference, value)}
                min={0}
                onChange={(event) => setSpending((current) => ({ ...current, [code]: Number(event.target.value) }))}
                step={1}
                type="range"
                value={value}
              />
              <output className={value !== average ? styles.basketFieldChanged : undefined}>
                {formatCurrency(value)}
              </output>
            </label>
          )
        })}
      </div>
      <p className={styles.calculatorNote}>
        <button
          className={styles.textButton}
          onClick={() => {
            setSpending(basketForBudget(classWeights, reference))
            setBudgetDraft(null)
          }}
          type="button"
        >
          Repor o cabaz médio
        </button>
      </p>

      <div aria-live="polite" className={styles.calculatorResult}>
        <div>
          <span>A tua inflação</span>
          <strong>{pct(mine)}</strong>
          <small>Com o teu cabaz e a subida de preços de cada classe.</small>
        </div>
        <div>
          <span>Cabaz médio, mesma conta</span>
          <strong>{pct(average)}</strong>
          <small>O ponto de partida da calculadora, para qualquer orçamento.</small>
        </div>
        <div>
          <span>IPC oficial (INE)</span>
          <strong>{pct(official)}</strong>
          <small>A diferença para o cabaz médio vem do método (ver «Como fizemos isto»).</small>
        </div>
      </div>
      <p className={styles.calculatorNote}>
        O resultado depende das proporções, não do total: gastar o dobro em tudo dá a mesma inflação. É uma
        aproximação: mantém o teu cabaz fixo e usa as médias nacionais de cada classe. O INE muda os pesos todos os
        anos e calcula o índice produto a produto.
      </p>
    </section>
  )
}
