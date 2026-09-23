'use client'

import { useId, useState } from 'react'

import { formatCurrency } from '@/lib/charts/format'

import { wageData } from './article-data'
import styles from '../../page.module.css'

type TableMode = 'monthly' | 'annual' | 'realMonthly' | 'realAnnual'

const tabs: ReadonlyArray<{ label: string; value: TableMode }> = [
  { label: 'Mensal', value: 'monthly' },
  { label: 'Anual (14×)', value: 'annual' },
  { label: 'Real mensal', value: 'realMonthly' },
  { label: 'Real anual (14×)', value: 'realAnnual' },
]

function formatValue(value: number | null, annual = false, real = false) {
  if (value === null) return '—'

  return formatCurrency(annual ? value * 14 : value, 'EUR', {
    minimumFractionDigits: real ? 0 : 2,
    maximumFractionDigits: real ? 0 : 2,
  })
}

export function WageTablesTabs() {
  const [mode, setMode] = useState<TableMode>('monthly')
  const id = useId()
  const real = mode === 'realMonthly' || mode === 'realAnnual'
  const annual = mode === 'annual' || mode === 'realAnnual'
  const panelId = `${id}-${mode}`

  return (
    <section className={styles.tableTabs} aria-label="Tabelas de ganhos">
      <div className={styles.tabList} aria-label="Escolher tabela" role="tablist">
        {tabs.map((tab) => {
          const tabId = `${id}-tab-${tab.value}`
          const isActive = tab.value === mode

          return (
            <button
              aria-controls={panelId}
              aria-selected={isActive}
              className={isActive ? styles.activeTab : undefined}
              id={tabId}
              key={tab.value}
              onClick={() => setMode(tab.value)}
              role="tab"
              tabIndex={isActive ? 0 : -1}
              type="button"
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <div aria-labelledby={`${id}-tab-${mode}`} className={styles.tabPanel} id={panelId} role="tabpanel">
        <div className={styles.tableWrap}>
          <table className={`${styles.dataTable} ${styles.wageTable}`}>
            <caption>
              {annual
                ? `Ganhos anualizados a ${real ? 'preços de outubro de 2024' : 'preços publicados'} (mensal × 14)`
                : real
                  ? 'Valores a preços de outubro de 2024'
                  : 'Valores mensais publicados, sem ajustamento à inflação'}
            </caption>
            <thead>
              <tr>
                <th>Ano</th>
                <th>Ganho mediano{annual ? ' anualizado' : ''}</th>
                <th>Ganho médio{annual ? ' anualizado' : ''}</th>
              </tr>
            </thead>
            <tbody>
              {wageData.map((datum) => (
                <tr key={datum.year}>
                  <td>{datum.year}</td>
                  <td>{formatValue(real ? datum.medianReal : datum.median, annual, real)}</td>
                  <td>{formatValue(real ? datum.meanReal : datum.mean, annual, real)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
