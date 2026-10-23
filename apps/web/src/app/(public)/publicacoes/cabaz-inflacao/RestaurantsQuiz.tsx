'use client'

import { useState } from 'react'

import { formatPct, formatShare } from '@/lib/charts/basket-theme'

import styles from '../../page.module.css'

type RestaurantsQuizProps = {
  before: number
  actual: number
  after: number
}

/** Opções em % do cabaz. */
const guesses = [11, 9, 7.5, 6]

export function RestaurantsQuiz({ before, actual, after }: RestaurantsQuizProps) {
  const [guess, setGuess] = useState<number | null>(null)
  const actualPct = actual / 10
  const closest = guesses.reduce((best, option) => (Math.abs(option - actualPct) < Math.abs(best - actualPct) ? option : best))

  return (
    <section aria-labelledby="quiz-title" className={styles.quizBox}>
      <p className={styles.kicker}>Antes de continuar, adivinha</p>
      <h3 id="quiz-title">
        Em 2020, restaurantes e hotéis valiam {formatShare(before)} do cabaz. Quanto passaram a valer em 2021?
      </h3>
      <div aria-label="Escolhe uma resposta" className={styles.quizOptions} role="group">
        {guesses.map((option) => {
          const state =
            guess === null ? undefined : option === closest ? styles.quizRight : option === guess ? styles.quizWrong : undefined

          return (
            <button
              aria-pressed={guess === option}
              className={state}
              disabled={guess !== null}
              key={option}
              onClick={() => setGuess(option)}
              type="button"
            >
              {formatPct(option, option % 1 ? 1 : 0)}{guess !== null && option === closest ? ' ✓' : ''}
            </button>
          )
        })}
      </div>
      <p aria-live="polite" className={styles.quizAnswer}>
        {guess === null
          ? ''
          : `${guess === closest ? 'Acertaste.' : 'Não foi bem isso.'} Caíram para ${formatShare(actual)}, o efeito da pandemia nos pesos. Em 2024 já iam em ${formatShare(after)}.`}
      </p>
    </section>
  )
}
