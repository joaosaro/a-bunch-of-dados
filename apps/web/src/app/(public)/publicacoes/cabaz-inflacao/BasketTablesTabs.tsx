'use client'

import { useId, useState, type ReactNode } from 'react'

import { availableYears, weightsForYear } from '@/lib/cabaz/basket'
import { formatPct, formatPointChange, formatShare } from '@/lib/charts/basket-theme'
import { formatNumber } from '@/lib/charts/format'
import { prepareSubgroupChanges } from '@/lib/charts/create-subgroup-changes-chart'
import { coicopCodes, coicopShortNames, ecoicopCodes, ecoicopShortNames } from '@/lib/cabaz/types'

import { ecoicopFrom, ecoicopTo, priceChanges, subgroupLabels } from './article-data'
import { coicopWeights, ecoicopWeights, subgroupChanges } from './basket-data'
import styles from '../../page.module.css'

type TableKey = 'coicop' | 'ecoicop' | 'subgroups' | 'prices'

const tabs: ReadonlyArray<{ label: string; value: TableKey }> = [
  { label: 'Classes 2002–2025', value: 'coicop' },
  { label: 'Classes 2015–2026 (nova)', value: 'ecoicop' },
  { label: 'Subgrupos', value: 'subgroups' },
  { label: 'Preços por classe', value: 'prices' },
]

const pct = (value: number | undefined) =>
  value === undefined ? '—' : `${formatNumber(value * 100, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`

function weightRows(data: typeof coicopWeights, codes: readonly string[]) {
  return [...availableYears(data)].reverse().map((year) => {
    const weights = weightsForYear(data, year)
    return [String(year), ...codes.map((code) => formatShare(weights.get(code) ?? 0))]
  })
}

function renderTable(key: TableKey): { caption: string; head: string[]; rows: ReactNode[][] } {
  switch (key) {
    case 'coicop':
      return {
        caption:
          'Peso de cada categoria no IPC, % do total, COICOP de 1999 (INE, documento metodológico e destaques). Faltam 2003–2007, 2010 e 2011.',
        head: ['Ano', ...coicopCodes.map((code) => coicopShortNames[code])],
        rows: weightRows(coicopWeights, coicopCodes),
      }
    case 'ecoicop':
      return {
        caption: 'Peso de cada categoria no IPC, % do total, ECOICOP 2 (INE, indicador 0014675). Até 2025, pesos reclassificados pelo INE.',
        head: ['Ano', ...ecoicopCodes.map((code) => ecoicopShortNames[code])],
        rows: weightRows(ecoicopWeights, ecoicopCodes),
      }
    case 'subgroups':
      return {
        caption: `Subgrupos ECOICOP 2 com maior variação de peso, ${ecoicopFrom}–${ecoicopTo}, % do total; diferença em pontos percentuais (INE, indicador 0014675)`,
        head: ['Código', 'Subgrupo (designação do INE)', String(ecoicopFrom), String(ecoicopTo), 'Diferença'],
        rows: prepareSubgroupChanges(subgroupChanges, subgroupLabels).map((row) => [
          row.code,
          row.name,
          formatPct(row.from, 2),
          formatPct(row.to, 2),
          formatPointChange(row.change, 2),
        ]),
      }
    case 'prices':
      return {
        caption: 'Variação dos preços por classe ECOICOP 2, a partir dos índices anuais do IPC, base 2025 (INE, indicador 0014641)',
        head: ['Classe', '2025 face a 2024', '2025 face a 2015'],
        rows: [
          ...ecoicopCodes.map((code) => [
            ecoicopShortNames[code],
            pct(priceChanges.lastYear.get(code)),
            pct(priceChanges.sinceFifteen.get(code)),
          ]),
          ['Total (IPC)', pct(priceChanges.lastYear.get('00')), pct(priceChanges.sinceFifteen.get('00'))],
        ],
      }
  }
}

export function BasketTablesTabs() {
  const [active, setActive] = useState<TableKey>('coicop')
  const id = useId()
  const table = renderTable(active)
  const panelId = `${id}-${active}`

  return (
    <section aria-label="Tabelas com os dados do artigo" className={styles.tableTabs}>
      <div aria-label="Escolher tabela" className={styles.tabList} role="tablist">
        {tabs.map((tab) => {
          const isActive = tab.value === active

          return (
            <button
              aria-controls={panelId}
              aria-selected={isActive}
              className={isActive ? styles.activeTab : undefined}
              id={`${id}-tab-${tab.value}`}
              key={tab.value}
              onClick={() => setActive(tab.value)}
              role="tab"
              tabIndex={isActive ? 0 : -1}
              type="button"
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      <div aria-labelledby={`${id}-tab-${active}`} className={styles.tabPanel} id={panelId} role="tabpanel">
        <div className={`${styles.tableWrap} ${styles.scrollTable}`} tabIndex={0}>
          <table className={styles.dataTable}>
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
      </div>
    </section>
  )
}
