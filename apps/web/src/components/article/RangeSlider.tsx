import type { ReactNode } from 'react'

import styles from './RangeSlider.module.css'

export type SliderRange = readonly [from: number, to: number]

type RangeSliderProps = {
  /** O que se filtra; os dois controlos chamam-se «<label>, mínimo» e «<label>, máximo». */
  label: string
  /** O que está escolhido, em texto, por cima dos controlos. */
  summary: ReactNode
  /** Os valores possíveis, do menor para o maior. O controlo anda por eles, com o mesmo passo entre todos. */
  stops: readonly number[]
  /** As posições escolhidas em `stops`. */
  value: SliderRange
  onChange: (value: SliderRange) => void
  formatValue: (value: number) => string
  resetLabel: string
}

/** Um intervalo com mínimo e máximo, feito de dois controlos nativos: funciona com rato, toque e teclado. */
export function RangeSlider({
  label,
  summary,
  stops,
  value: [from, to],
  onChange,
  formatValue,
  resetLabel,
}: RangeSliderProps) {
  const last = stops.length - 1
  // O centro do puxador, com 24 px, anda entre 12 px de cada ponta.
  const at = (index: number) => `calc(12px + (100% - 24px) * ${index / last})`
  const input = (name: string, index: number, change: (next: number) => SliderRange) => (
    <input
      aria-label={`${label}, ${name}`}
      aria-valuetext={formatValue(stops[index]!)}
      max={last}
      min={0}
      onChange={(event) => onChange(change(Number(event.target.value)))}
      step={1}
      type="range"
      value={index}
    />
  )

  return (
    <div aria-label={label} className={styles.root} role="group">
      <div className={styles.head}>
        <p aria-live="polite">{summary}</p>
        <button
          className={styles.reset}
          hidden={from === 0 && to === last}
          onClick={() => onChange([0, last])}
          type="button"
        >
          {resetLabel}
        </button>
      </div>
      <div className={styles.track}>
        <span
          className={styles.fill}
          style={{ left: at(from), width: `calc((100% - 24px) * ${(to - from) / last})` }}
        />
        {input('mínimo', from, (next) => [Math.min(next, to - 1), to])}
        {input('máximo', to, (next) => [from, Math.max(next, from + 1)])}
      </div>
    </div>
  )
}
