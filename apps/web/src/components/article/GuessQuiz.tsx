'use client'

import { useId, useState } from 'react'

import styles from '@/app/(public)/page.module.css'

export type GuessQuizProps = {
  question: string
  options: ReadonlyArray<{ label: string; value: number }>
  actual: number
  /** Texto depois da resposta, a seguir a «Acertaste.» ou «Não foi bem isso.». */
  answer: string
  /** Chamado quando o leitor responde (por exemplo, para desbloquear o resto do artigo). */
  onAnswer?: (value: number) => void
}

/** Escolha múltipla: o leitor compromete-se com um palpite antes de ver o valor real. */
/** A cor de uma opção depois de responder: a certa a verde, a escolhida errada a vermelho; antes de responder, nenhuma. */
function optionState(isClosest: boolean, isGuess: boolean, answered: boolean) {
  if (!answered) {
    return undefined
  }
  if (isClosest) {
    return styles.quizRight
  }
  return isGuess ? styles.quizWrong : undefined
}

export function GuessQuiz({ question, options, actual, answer, onAnswer }: GuessQuizProps) {
  const id = useId()
  const [guess, setGuess] = useState<number | null>(null)
  const closest = options.reduce((best, option) =>
    Math.abs(option.value - actual) < Math.abs(best.value - actual) ? option : best,
  )

  return (
    <section aria-labelledby={`${id}-title`} className={styles.quizBox}>
      <p className={styles.kicker}>Antes de continuar, adivinha</p>
      <h3 id={`${id}-title`}>{question}</h3>
      <div aria-label="Escolhe uma resposta" className={styles.quizOptions} role="group">
        {options.map((option) => {
          const state = optionState(option === closest, option.value === guess, guess !== null)
          return (
            <button
              aria-pressed={guess === option.value}
              className={state}
              disabled={guess !== null}
              key={option.label}
              onClick={() => {
                setGuess(option.value)
                onAnswer?.(option.value)
              }}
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
          : `${guess === closest.value ? 'Acertaste.' : 'Não foi bem isso.'} ${answer}`}
      </p>
    </section>
  )
}
