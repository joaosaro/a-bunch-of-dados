import { TablesTabs, type DataTable } from '@/components/article/TablesTabs'
import { formatCurrency } from '@/lib/format'

import { wageData } from './article-data'
import styles from '../../page.module.css'

const modes = [
  { label: 'Mensal', key: 'monthly', annual: false, real: false },
  { label: 'Anual (14×)', key: 'annual', annual: true, real: false },
  { label: 'Real mensal', key: 'realMonthly', annual: false, real: true },
  { label: 'Real anual (14×)', key: 'realAnnual', annual: true, real: true },
] as const

function formatValue(value: number | null, annual = false, real = false) {
  if (value === null) return '—'

  return formatCurrency(annual ? value * 14 : value, 'EUR', {
    minimumFractionDigits: real ? 0 : 2,
    maximumFractionDigits: real ? 0 : 2,
  })
}

const tables: DataTable[] = modes.map(({ label, key, annual, real }) => ({
  key,
  label,
  className: styles.wageTable,
  caption: annual
    ? `Ganhos anualizados a ${real ? 'preços de outubro de 2024' : 'preços publicados'} (mensal × 14)`
    : real
      ? 'Valores a preços de outubro de 2024'
      : 'Valores mensais publicados, sem ajustamento à inflação',
  head: ['Ano', `Ganho mediano${annual ? ' anualizado' : ''}`, `Ganho médio${annual ? ' anualizado' : ''}`],
  rows: wageData.map((datum) => [
    datum.year,
    formatValue(real ? datum.medianReal : datum.median, annual, real),
    formatValue(real ? datum.meanReal : datum.mean, annual, real),
  ]),
}))

export function WageTablesTabs() {
  return <TablesTabs label="Tabelas de ganhos" scroll={false} tables={tables} />
}
