import styles from '@/app/(public)/page.module.css'

type ModeToggleProps<T extends string> = {
  label: string
  options: ReadonlyArray<{ label: string; value: T }>
  value: T
  onChange: (value: T) => void
}

export function ModeToggle<T extends string>({
  label,
  options,
  value,
  onChange,
}: ModeToggleProps<T>) {
  return (
    <div className={styles.chartControls}>
      <div aria-label={label} className={styles.chartToggle} role="group">
        {options.map((option) => (
          <button
            aria-pressed={value === option.value}
            className={value === option.value ? styles.activeMode : undefined}
            key={option.value}
            onClick={() => onChange(option.value)}
            type="button"
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
