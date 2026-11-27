import { TablesTabs, type DataTable } from '@/components/article/TablesTabs'
import { formatCurrency } from '@/lib/format'

import { wageData } from './article-data'
import styles from '../../page.module.css'

const modes = [
  {
    label: 'Mensal',
    key: 'monthly',
    annual: false,
    real: false,
    caption: 'Valores mensais publicados, sem ajustamento à inflação',
  },
  {
    label: 'Anual (14×)',
    key: 'annual',
    annual: true,
    real: false,
    caption: 'Ganhos anualizados a preços publicados (mensal × 14)',
  },
  {
    label: 'Real mensal',
    key: 'realMonthly',
    annual: false,
    real: true,
    caption: 'Valores a preços de outubro de 2024',
  },
  {
    label: 'Real anual (14×)',
    key: 'realAnnual',
    annual: true,
    real: true,
    caption: 'Ganhos anualizados a preços de outubro de 2024 (mensal × 14)',
  },
] as const

function formatValue(value: number | null, annual = false, real = false) {
  if (value === null) {
    return '—'
  }

  return formatCurrency(annual ? value * 14 : value, 'EUR', {
    minimumFractionDigits: real ? 0 : 2,
    maximumFractionDigits: real ? 0 : 2,
  })
}

const tables: DataTable[] = modes.map(({ label, key, annual, real, caption }) => ({
  key,
  label,
  className: styles.wageTable,
  caption,
  head: [
    'Ano',
    `Ganho mediano${annual ? ' anualizado' : ''}`,
    `Ganho médio${annual ? ' anualizado' : ''}`,
  ],
  rows: wageData.map((datum) => [
    datum.year,
    formatValue(real ? datum.medianReal : datum.median, annual, real),
    formatValue(real ? datum.meanReal : datum.mean, annual, real),
  ]),
}))

export function WageTablesTabs() {
  return <TablesTabs label="Tabelas de ganhos" scroll={false} tables={tables} />
}
