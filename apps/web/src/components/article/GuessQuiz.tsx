'use client'

import { useId, useState } from 'react'

import styles from '@/app/(public)/page.module.css'

type GuessQuizProps = {
  question: string
  options: ReadonlyArray<{ label: string; value: number }>
  actual: number
  /** Texto depois da resposta, a seguir a «Acertaste.» ou «Não foi bem isso.». */
  answer: string
}

/** Escolha múltipla: o leitor compromete-se com um palpite antes de ver o valor real. */
export function GuessQuiz({ question, options, actual, answer }: GuessQuizProps) {
  const id = useId()
  const [guess, setGuess] = useState<number | null>(null)
  const closest = options.reduce((best, option) => (Math.abs(option.value - actual) < Math.abs(best.value - actual) ? option : best))

  return (
    <section aria-labelledby={`${id}-title`} className={styles.quizBox}>
      <p className={styles.kicker}>Antes de continuar, adivinha</p>
      <h3 id={`${id}-title`}>{question}</h3>
      <div aria-label="Escolhe uma resposta" className={styles.quizOptions} role="group">
        {options.map((option) => {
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
        {guess === null ? '' : `${guess === closest.value ? 'Acertaste.' : 'Não foi bem isso.'} ${answer}`}
      </p>
    </section>
  )
}
