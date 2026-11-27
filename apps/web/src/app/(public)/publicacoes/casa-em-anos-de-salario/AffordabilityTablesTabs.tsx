import { TablesTabs } from '@/components/article/TablesTabs'
import { formatCurrency, formatNumber } from '@/lib/format'
import { formatQuarter } from '@/lib/housing/series'
import { housingPlaces } from '@/lib/housing/types'

import { newLeaseRents } from './affordability-data'
import { anchorYear, effortSeries, effortSeriesDeeds, rentArea, rentShares } from './article-data'
import styles from '../../page.module.css'

type TableKey = 'effort' | 'rents' | 'shares'

const tabs: ReadonlyArray<{ label: string; value: TableKey }> = [
  { label: 'Anos de salário e prestação', value: 'effort' },
  { label: 'Rendas dos contratos novos', value: 'rents' },
  { label: 'Renda / salário', value: 'shares' },
]

const euro = (value: number | null) => (value === null ? '—' : formatCurrency(value))
const decimal = (value: number | null, digits = 1) =>
  value === null
    ? '—'
    : formatNumber(value, { minimumFractionDigits: digits, maximumFractionDigits: digits })
const pct = (value: number | null) =>
  value === null ? '—' : `${formatNumber(value * 100, { maximumFractionDigits: 1 })}%`
const wageMarks: Record<string, string> = { estimativa: ' (est.)', interpolado: ' (interp.)' }
const wageMark = (kind: string) => wageMarks[kind] ?? ''

const rentQuarters = [...new Set(newLeaseRents.map((row) => row.quarter))]

function renderTable(key: TableKey): { caption: string; head: string[]; rows: string[][] } {
  switch (key) {
    case 'effort': {
      return {
        caption: `A mesma casa (a média vendida em ${anchorYear}, levada a cada ano com o índice de preços do BIS), salários dos Quadros de Pessoal e prestação de um crédito de 90% a 30 anos. Antes de 2008, o índice usa preços anunciados (Confidencial Imobiliário); as duas últimas colunas usam a estimativa de preços de escritura`,
        head: [
          'Ano',
          'Preço da mesma casa',
          'Índice',
          'Salário médio',
          'Salário mediano',
          'Anos (médio)',
          'Anos (mediano)',
          'Juro',
          'Prestação',
          '% salário médio',
          '% salário mediano',
          'Anos (médio), escrituras estimadas',
          '% salário médio, escrituras estimadas',
        ],
        rows: [...effortSeries].reverse().map((row) => {
          const deeds =
            row.year < 2008 ? effortSeriesDeeds.find((datum) => datum.year === row.year) : undefined
          return [
            `${row.year}${row.wageKind === 'estimativa' ? '*' : ''}`,
            euro(row.price),
            row.basis === 'oferta' ? 'Confidencial Imobiliário' : 'INE',
            `${euro(row.meanWage)}${wageMark(row.wageKind)}`,
            euro(row.medianWage),
            decimal(row.yearsOfMeanWage),
            decimal(row.yearsOfMedianWage),
            row.rate === null ? '—' : `${decimal(row.rate, 2)}%`,
            euro(row.payment),
            pct(row.paymentShareOfMean),
            pct(row.paymentShareOfMedian),
            decimal(deeds?.yearsOfMeanWage ?? null),
            pct(deeds?.paymentShareOfMean ?? null),
          ]
        }),
      }
    }
    case 'rents': {
      return {
        caption:
          'Renda mediana por m² dos contratos novos nos 12 meses terminados no trimestre, € (INE, Metodologia 2026)',
        head: ['Trimestre', ...housingPlaces],
        rows: [...rentQuarters]
          .reverse()
          .map((quarter) => [
            formatQuarter(quarter),
            ...housingPlaces.map((place) =>
              decimal(
                newLeaseRents.find((row) => row.quarter === quarter && row.place === place)
                  ?.median ?? null,
                2,
              ),
            ),
          ]),
      }
    }
    case 'shares': {
      return {
        caption: `Renda em % do salário médio: todos os contratos (renda média dos Censos) e contratos novos de ${rentArea} m², Portugal`,
        head: ['Ano', 'Medida', 'Renda por mês', '% do salário médio'],
        rows: [
          ...rentShares.stock.map((row) => [
            String(row.year),
            'Todos os contratos (Censos)',
            euro(row.rent),
            pct(row.share),
          ]),
          ...rentShares.newLease.map((row) => [
            `${row.year}${row.estimate ? '*' : ''}`,
            `Contrato novo, ${rentArea} m²`,
            euro(row.rent),
            pct(row.share),
          ]),
        ].sort((a, b) => b[0]!.localeCompare(a[0]!)),
      }
    }
  }
}

export function AffordabilityTablesTabs() {
  const tables = tabs.map((tab) => ({
    key: tab.value,
    label: tab.label,
    ...renderTable(tab.value),
  }))

  return (
    <TablesTabs
      tables={tables}
      note={
        <p className={styles.sourceNote}>
          * Estimativa: salário de 2025 = 2024 + 5,6%. (interp.): ano sem inquérito, interpolado.
        </p>
      }
    />
  )
}
