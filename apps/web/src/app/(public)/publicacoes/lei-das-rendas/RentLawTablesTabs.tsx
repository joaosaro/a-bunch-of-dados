'use client'

import { useId, useState } from 'react'

import { formatNumber } from '@/lib/charts/format'
import { articleStatusLabels } from '@/lib/rentlaw/rentlaw'

import {
  coefficients,
  cristasArticles,
  cristasRevocations,
  diplomas,
  diplomaVersions,
  mechanisms,
  realRent,
  realRentBase,
} from './rent-law-data'
import local from './LeiRendas.module.css'
import styles from '../../page.module.css'

type TableKey = 'articles' | 'mechanisms' | 'diplomas' | 'versions' | 'rent' | 'coefficients' | 'revocations'

const tabs: ReadonlyArray<{ label: string; value: TableKey }> = [
  { label: 'Artigos da Lei Cristas', value: 'articles' },
  { label: 'Regras, 2006–2026', value: 'mechanisms' },
  { label: 'Linha do tempo', value: 'diplomas' },
  { label: 'Versões por diploma', value: 'versions' },
  { label: 'Renda real', value: 'rent' },
  { label: 'Coeficientes', value: 'coefficients' },
  { label: 'Revogados em 2012', value: 'revocations' },
]

const decimal = (value: number | null, digits = 1) =>
  value === null ? '—' : formatNumber(value, { minimumFractionDigits: digits, maximumFractionDigits: digits })
const integer = (value: number) => formatNumber(value, { maximumFractionDigits: 0 })
const shortDiploma = (value: string | null) => (value ? value.replace(/, de \d{2}\/\d{2}$/, '') : '—')
// Até quando há coeficientes separados por regime, e desde quando há renda livre.
const lastSplitYear = Math.max(...coefficients.filter((row) => row.conditioned !== null).map((row) => row.year))
const firstFreeYear = Math.min(...coefficients.filter((row) => row.free !== null).map((row) => row.year))
const ptDate = (value: string) => new Intl.DateTimeFormat('pt-PT', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${value}T12:00:00Z`))

function renderTable(key: TableKey): { caption: string; head: string[]; rows: string[][] } {
  switch (key) {
    case 'articles':
      return {
        caption: `Os ${cristasArticles.length} artigos do Código Civil e do NRAU a que a Lei n.º 31/2012 deu texto novo: semelhança, palavra a palavra, entre o texto de 2012 (Diário da República) e o de hoje, e as leis que o mudaram depois`,
        head: ['Diploma', 'Artigo', 'Epígrafe', 'Estado hoje', 'Texto de 2012 que se mantém', 'Primeira alteração', 'Última alteração', 'Versão de 2012 no PGDL'],
        rows: cristasArticles.map((row) => [
          row.host,
          row.article,
          row.heading,
          articleStatusLabels[row.status],
          `${integer(Math.min(row.similarity, 1) * 100)}%`,
          shortDiploma(row.firstChangedBy),
          shortDiploma(row.lastChangedBy),
          row.pgdlHas2012 ? 'Sim' : 'Não',
        ]),
      }
    case 'mechanisms':
      return {
        caption: `As ${mechanisms.length} regras da Lei Cristas: antes (NRAU de 2006), em 2012, depois, hoje e na Proposta de Lei n.º 103/XVII (em discussão)`,
        head: ['Regra', 'Artigo', 'Antes (2006)', 'Lei Cristas (2012)', 'Depois', 'Hoje', 'Estado', 'Proposta do Governo'],
        rows: mechanisms.map((row) => [row.name, row.article, row.before, row.cristas, row.after, row.today, row.status, `${row.pl103} (${row.pl103Status})`]),
      }
    case 'diplomas':
      return {
        caption: `Os diplomas da linha do tempo, de ${diplomas[0]!.date.slice(0, 4)} a ${diplomas.at(-1)!.date.slice(0, 4)}, com a fonte de cada linha`,
        head: ['Data', 'Diploma', 'Nome', 'O que mudou', 'Fonte'],
        rows: diplomas.map((row) => [ptDate(row.date), row.diploma, row.name, row.summary, row.source]),
      }
    case 'versions':
      return {
        caption: `Versões de artigos escritas por cada diploma no Código Civil (arts. 1022.º–1120.º), no RAU e no NRAU, desde ${diplomaVersions[0]!.year}, retificações incluídas`,
        head: ['Ano', 'Diploma', 'Versões de artigos', 'Das quais revogações'],
        rows: [...diplomaVersions].reverse().map((row) => [String(row.year), row.diploma, integer(row.total), integer(row.revocations)]),
      }
    case 'rent':
      return {
        caption: `IPC total e IPC das rendas efetivamente pagas pela habitação (INE, base 2025) e renda real (rendas ÷ total, ${realRentBase} = 100), de ${realRent[0]!.year} a ${realRent.at(-1)!.year}. Antes de ${realRent[0]!.year}, o INE usa outra base (1948 = 100), cuja cobertura não documenta, e esses anos ficam de fora.`,
        head: ['Ano', 'IPC total', 'IPC rendas', 'Renda real'],
        rows: [...realRent].reverse().map((row) => [String(row.year), decimal(row.cpi, 3), decimal(row.rentCpi, 3), decimal(row.realRent)]),
      }
    case 'revocations':
      return {
        caption: `Os ${cristasRevocations.length} artigos inteiros que a Lei n.º 31/2012 revogou (art. 13.º) e se uma lei posterior os repôs`,
        head: ['Diploma', 'Artigo', 'Epígrafe', 'Continua revogado', 'Versão atual'],
        rows: cristasRevocations.map((row) => [row.host, row.article, row.heading, row.stillRevoked ? 'Sim' : 'Não', shortDiploma(row.lastChangedBy)]),
      }
    case 'coefficients':
      return {
        caption: `Coeficientes anuais de atualização das rendas e diploma que os fixou. Até ${lastSplitYear}, valores separados para renda condicionada e não habitacional e, a partir de ${firstFreeYear}, também para renda livre`,
        head: ['Ano', 'Renda livre', 'Renda condicionada', 'Não habitacional', 'Diploma'],
        rows: [...coefficients].reverse().map((row) => [String(row.year), decimal(row.free, 4), decimal(row.conditioned, 4), decimal(row.nonHousing, 4), row.diploma]),
      }
  }
}

export function RentLawTablesTabs() {
  const [active, setActive] = useState<TableKey>('articles')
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
        <div className={`${styles.tableWrap} ${styles.scrollTable} ${local.captionFit}`} tabIndex={0}>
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
