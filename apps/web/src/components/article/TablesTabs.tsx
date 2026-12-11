'use client'

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

import styles from '@/app/(public)/page.module.css'

export type DataTable = {
  key: string
  /** Texto do separador. */
  label: string
  caption: ReactNode
  head: readonly string[]
  rows: readonly (readonly ReactNode[])[]
  /** Classe extra da tabela. */
  className?: string
  /** Classe do contentor só desta tabela; substitui `wrapClassName`. */
  wrapClassName?: string
  /** Controlos só desta tabela (por exemplo um seletor de série), por cima dela e fora do deslocamento. */
  controls?: ReactNode
  /** Nota só desta tabela, por baixo dela (antes da nota comum). */
  note?: ReactNode
}

type TablesTabsProps = {
  tables: readonly DataTable[]
  label?: string
  /** Tabelas compridas ficam com scroll próprio; as curtas não precisam. */
  scroll?: boolean
  /** Classe extra do contentor da tabela. */
  wrapClassName?: string
  /** Nota por baixo da tabela ativa. */
  note?: ReactNode
}

const keySteps: Record<string, (index: number, count: number) => number> = {
  ArrowRight: (index, count) => (index + 1) % count,
  ArrowLeft: (index, count) => (index - 1 + count) % count,
  Home: () => 0,
  End: (_, count) => count - 1,
}

/**
 * Separadores com as tabelas de dados de um artigo. As tabelas chegam já calculadas do servidor; aqui só se
 * escolhe qual mostrar. Setas, Home e End mudam de separador (padrão WAI-ARIA de separadores).
 */
export function TablesTabs({
  tables,
  label = 'Tabelas com os dados do artigo',
  scroll = true,
  wrapClassName,
  note,
}: TablesTabsProps) {
  const [active, setActive] = useState(tables[0]?.key)
  const id = useId()
  const tabRefs = useRef(new Map<string, HTMLButtonElement>())
  const activeIndex = Math.max(
    tables.findIndex((table) => table.key === active),
    0,
  )
  const table = tables[activeIndex]

  if (!table) {
    return null
  }

  const panelId = `${id}-${table.key}`
  const wrapClasses = [
    styles.tableWrap,
    scroll ? styles.scrollTable : null,
    table.wrapClassName ?? wrapClassName,
  ]
    .filter(Boolean)
    .join(' ')

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = keySteps[event.key]
    if (!step) {
      return
    }
    event.preventDefault()
    const next = tables[step(activeIndex, tables.length)]
    if (!next) {
      return
    }
    setActive(next.key)
    tabRefs.current.get(next.key)?.focus()
  }

  return (
    <section aria-label={label} className={styles.tableTabs}>
      <div
        aria-label="Escolher tabela"
        className={styles.tabList}
        onKeyDown={onKeyDown}
        role="tablist"
      >
        {tables.map((tab) => {
          const isActive = tab.key === table.key

          return (
            <button
              aria-controls={panelId}
              aria-selected={isActive}
              className={isActive ? styles.activeTab : undefined}
              id={`${id}-tab-${tab.key}`}
              key={tab.key}
              onClick={() => setActive(tab.key)}
              ref={(element) => {
                if (element) {
                  tabRefs.current.set(tab.key, element)
                } else {
                  tabRefs.current.delete(tab.key)
                }
              }}
              role="tab"
              tabIndex={isActive ? 0 : -1}
              type="button"
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      <div
        aria-labelledby={`${id}-tab-${table.key}`}
        className={styles.tabPanel}
        id={panelId}
        role="tabpanel"
      >
        {table.controls}
        <div className={wrapClasses} tabIndex={scroll ? 0 : undefined}>
          <table
            className={
              table.className ? `${styles.dataTable} ${table.className}` : styles.dataTable
            }
          >
            <caption>{table.caption}</caption>
            <thead>
              <tr>
                {table.head.map((cell) => (
                  <th key={cell} scope="col">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {table.note}
        {note}
      </div>
    </section>
  )
}
