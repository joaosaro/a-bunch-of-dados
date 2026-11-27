'use client'

import { useId, useMemo, useState } from 'react'

import { filterHistory, multipliers, type HistoryLevel } from '@/lib/cabaz/history'
import { formatNumber } from '@/lib/format'

import { priceHistory, priceHistoryYears } from './price-history-data'
import { ModeToggle } from '@/components/article/ModeToggle'
import styles from '../../page.module.css'

type View = 'multiplier' | 'index'

const viewOptions: ReadonlyArray<{ label: string; value: View }> = [
  { label: 'Quanto subiu até 2025', value: 'multiplier' },
  { label: 'Índice (2025 = 100)', value: 'index' },
]

const levels: ReadonlyArray<{ label: string; value: HistoryLevel }> = [
  { label: 'Classes', value: 'classe' },
  { label: 'Grupos', value: 'grupo' },
  { label: 'Subgrupos', value: 'subgrupo' },
  { label: 'Produtos', value: 'produto' },
]

const total = priceHistory.find((row) => row.code === '00')
const totalMultipliers = total ? multipliers(total) : []
const lastYear = priceHistoryYears.at(-1)

const formatIndex = (value: number | null) =>
  value === null
    ? '—'
    : formatNumber(value, {
        minimumFractionDigits: value < 10 ? 3 : 1,
        maximumFractionDigits: value < 10 ? 3 : 1,
      })

const formatMultiplier = (value: number | null) =>
  value === null
    ? '—'
    : `×${formatNumber(value, { minimumFractionDigits: value < 10 ? 2 : 1, maximumFractionDigits: value < 10 ? 2 : 1 })}`

export function PriceHistoryTable() {
  const id = useId()
  const [level, setLevel] = useState<HistoryLevel>('classe')
  const [query, setQuery] = useState('')
  const [view, setView] = useState<View>('multiplier')
  const [sortIndex, setSortIndex] = useState<number | null>(null)
  const rows = useMemo(
    () => filterHistory(priceHistory, { level, query, sortIndex }),
    [level, query, sortIndex],
  )
  const isMultiplier = view === 'multiplier'
  // A última coluna (2025) vale ×1 para todos: só se mostra no modo índice.
  const columns = priceHistoryYears
    .map((year, index) => ({ year, index }))
    .filter(({ year }) => !isMultiplier || year !== lastYear)

  const cell = (values: ReadonlyArray<number | null>, index: number, compare: boolean) => {
    if (!isMultiplier) {
      return formatIndex(values[index] ?? null)
    }
    const value = values[index] ?? null
    const reference = totalMultipliers[index] ?? null
    if (!compare || value === null || reference === null) {
      return formatMultiplier(value)
    }
    const above = value > reference
    return (
      <span className={above ? styles.historyAbove : styles.historyBelow}>
        {formatMultiplier(value)} <span aria-hidden="true">{above ? '▲' : '▼'}</span>
        <span className={styles.srOnly}>{above ? ', acima do total' : ', abaixo do total'}</span>
      </span>
    )
  }

  return (
    <section aria-labelledby={`${id}-title`} className={styles.tableTabs}>
      <div className={styles.historyControls}>
        <h3 id={`${id}-title`}>
          Máquina do tempo: o índice de preços em {priceHistoryYears.join(', ')}
        </h3>
        <div aria-label="Nível de detalhe" className={styles.percentileChips} role="group">
          {levels.map((option) => (
            <button
              aria-pressed={!query && option.value === level}
              className={`${styles.percentileChip} ${!query && option.value === level ? styles.percentileChipOn : ''}`}
              key={option.value}
              onClick={() => {
                setLevel(option.value)
                setQuery('')
              }}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className={styles.explorerControls}>
          <label className={styles.inlineSelect}>
            <span>Procurar</span>
            <input
              onChange={(event) => setQuery(event.target.value)}
              placeholder="pão, gasóleo, rendas…"
              type="search"
              value={query}
            />
          </label>
          <ModeToggle label="Mostrar" onChange={setView} options={viewOptions} value={view} />
        </div>
      </div>
      <div className={`${styles.tableWrap} ${styles.scrollTable}`} tabIndex={0}>
        <table className={styles.dataTable}>
          <caption>
            {isMultiplier
              ? `Quantas vezes o preço médio de ${lastYear} é o de cada ano (▲ subiu mais do que o cabaz todo, ▼ menos). `
              : `Índice anual de preços, ${lastYear} = 100. `}
            {rows.length}{' '}
            {query
              ? 'resultados'
              : levels.find((option) => option.value === level)?.label.toLowerCase()}
            . Fonte: INE, IPC base 2025, séries retropoladas (indicador 0014641).
          </caption>
          <thead>
            <tr>
              <th scope="col">Categoria</th>
              {columns.map(({ year, index }) => (
                <th
                  aria-sort={sortIndex === index ? 'descending' : undefined}
                  key={year}
                  scope="col"
                >
                  {isMultiplier ? (
                    <button
                      className={styles.textButton}
                      onClick={() => setSortIndex(sortIndex === index ? null : index)}
                      type="button"
                    >
                      Desde {year}
                      {sortIndex === index ? ' ↓' : ''}
                    </button>
                  ) : (
                    year
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {total ? (
              <tr className={styles.historyTotal}>
                <th scope="row">Cabaz todo (IPC total)</th>
                {columns.map(({ year, index }) => (
                  <td key={year}>
                    {cell(isMultiplier ? totalMultipliers : total.values, index, false)}
                  </td>
                ))}
              </tr>
            ) : null}
            {rows.map((row) => {
              const values = isMultiplier ? multipliers(row) : row.values
              return (
                <tr key={row.code}>
                  <th scope="row">
                    {row.name} <small className={styles.historyCode}>{row.code}</small>
                  </th>
                  {columns.map(({ year, index }) => (
                    <td key={year}>{cell(values, index, true)}</td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
