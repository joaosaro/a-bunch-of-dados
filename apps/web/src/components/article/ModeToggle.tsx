import styles from '@/app/(public)/page.module.css'

type ModeToggleProps<T extends string> = {
  label: string
  options: ReadonlyArray<{ label: string; value: T }>
  value: T
  onChange: (value: T) => void
  /** Opções visíveis mas ainda indisponíveis (`aria-disabled`), com o porquê em `disabledDescription`. */
  disabledValues?: readonly T[]
  /** Id do texto que explica porque estão indisponíveis. */
  disabledDescription?: string
}

export function ModeToggle<T extends string>({
  label,
  options,
  value,
  onChange,
  disabledValues = [],
  disabledDescription,
}: ModeToggleProps<T>) {
  return (
    <div className={styles.chartControls}>
      <div aria-label={label} className={styles.chartToggle} role="group">
        {options.map((option) => {
          const disabled = disabledValues.includes(option.value)
          return (
            <button
              aria-describedby={disabled ? disabledDescription : undefined}
              aria-disabled={disabled || undefined}
              aria-pressed={value === option.value}
              className={value === option.value ? styles.activeMode : undefined}
              key={option.value}
              onClick={() => {
                if (!disabled) {
                  onChange(option.value)
                }
              }}
              type="button"
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
