'use client'

import { useState } from 'react'

import { formatCurrency, formatNumber } from '@/lib/charts/format'

import styles from '../../page.module.css'

type GuessPortoQuizProps = {
  from: number
  to: number
}

const guesses = [
  { label: '+60%', value: 0.6 },
  { label: '+120%', value: 1.2 },
  { label: '+220%', value: 2.2 },
  { label: '+400%', value: 4 },
]

export function GuessPortoQuiz({ from, to }: GuessPortoQuizProps) {
  const [guess, setGuess] = useState<number | null>(null)
  const actual = to / from - 1
  const closest = guesses.reduce((best, option) =>
    Math.abs(option.value - actual) < Math.abs(best.value - actual) ? option : best,
  )

  return (
    <section aria-labelledby="quiz-title" className={styles.quizBox}>
      <p className={styles.kicker}>Antes de continuar, adivinha</p>
      <h3 id="quiz-title">
        Em 2016, um m² no Porto vendia-se por {formatCurrency(from)}. Quanto subiu em dez anos?
      </h3>
      <div className={styles.quizOptions} role="group" aria-label="Escolhe uma resposta">
        {guesses.map((option) => {
          const state =
            guess === null ? undefined : option === closest ? styles.quizRight : option.value === guess ? styles.quizWrong : undefined

          return (
            <button
              aria-pressed={guess === option.value}
              className={state}
              disabled={guess !== null}
              key={option.label}
              onClick={() => setGuess(option.value)}
              type="button"
            >
              {option.label}
              {guess !== null && option === closest ? ' ✓' : ''}
            </button>
          )
        })}
      </div>
      <p aria-live="polite" className={styles.quizAnswer}>
        {guess === null
          ? ''
          : `${guess === closest.value ? 'Acertaste.' : 'Não foi bem isso.'} Subiu ${formatNumber(actual * 100, {
              maximumFractionDigits: 0,
            })}%: hoje o m² vende-se por ${formatCurrency(to)}. Mais do que triplicou.`}
      </p>
    </section>
  )
}
