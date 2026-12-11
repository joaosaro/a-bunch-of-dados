'use client'

import { useState } from 'react'

import styles from './ChartCheckbox.module.css'

type ChartCheckboxProps = {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  /** O que os leitores de ecrã ouvem quando a caixa muda (a seguir ao estado do controlo). */
  announcement: { checked: string; unchecked: string }
}

/**
 * Uma caixa de verificação nativa por baixo de um gráfico, para juntar ou tirar pontos. Usa-se com o teclado (Tab e
 * espaço); a mudança é anunciada numa região `aria-live` (vazia ao carregar, para não ler nada antes de a usarem).
 */
export function ChartCheckbox({ label, checked, onChange, announcement }: ChartCheckboxProps) {
  const [message, setMessage] = useState('')
  return (
    <>
      <label className={styles.root}>
        <input
          checked={checked}
          className={styles.input}
          onChange={(event) => {
            onChange(event.target.checked)
            setMessage(event.target.checked ? announcement.checked : announcement.unchecked)
          }}
          type="checkbox"
        />
        <span>{label}</span>
      </label>
      <p aria-live="polite" className={styles.srOnly} role="status">
        {message}
      </p>
    </>
  )
}
