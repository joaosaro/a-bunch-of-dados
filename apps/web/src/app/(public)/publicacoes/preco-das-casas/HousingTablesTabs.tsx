import type { ReactNode } from 'react'

import { TablesTabs } from '@/components/article/TablesTabs'
import { formatCurrency, formatNumber, formatPercent } from '@/lib/format'
import { annualBankAverages, formatQuarter } from '@/lib/housing/series'
import { housingPlaces } from '@/lib/housing/types'

import { yearsOfMedianEarnings } from './article-data'
import { bankValuations, longPriceIndex, medianSales, transactionsByYear } from './housing-data'

type TableKey = 'index' | 'bank' | 'sales' | 'transactions' | 'salary'

const tabs: ReadonlyArray<{ label: string; value: TableKey }> = [
  { label: 'Índice 1988–2026', value: 'index' },
  { label: 'Avaliação bancária', value: 'bank' },
  { label: 'Preço de venda', value: 'sales' },
  { label: 'Transações', value: 'transactions' },
  { label: 'Anos de salário', value: 'salary' },
]

const euro = (value: number | undefined) => (value === undefined ? '—' : formatCurrency(value))
const decimal = (value: number, digits = 1) =>
  formatNumber(value, { minimumFractionDigits: digits, maximumFractionDigits: digits })

const salesQuarters = [...new Set(medianSales.map((datum) => datum.quarter))]

function renderTable(key: TableKey): { caption: string; head: string[]; rows: ReactNode[][] } {
  switch (key) {
    case 'index': {
      return {
        caption:
          'Índice de preços da habitação em Portugal, 2010 = 100 (BIS; real deflacionado com o IPC do INE)',
        head: ['Trimestre', 'Nominal', 'Real', 'Tipo de preço'],
        rows: [...longPriceIndex]
          .reverse()
          .map((datum) => [
            formatQuarter(datum.quarter),
            decimal(datum.nominal),
            decimal(datum.real),
            datum.basis === 'oferta' ? 'Pedido' : 'Transação',
          ]),
      }
    }
    case 'bank': {
      return {
        caption:
          'Média anual do valor mediano de avaliação bancária, €/m² nominais (INE). 2026: janeiro a agosto',
        head: ['Ano', ...housingPlaces],
        rows: [...annualBankAverages(bankValuations)]
          .reverse()
          .map((row) => [
            row.months < 12 ? `${row.year}*` : String(row.year),
            ...housingPlaces.map((place) => euro(row[place])),
          ]),
      }
    }
    case 'sales': {
      return {
        caption:
          'Valor mediano das vendas nos 12 meses terminados no trimestre, €/m² nominais (INE)',
        head: ['Trimestre', ...housingPlaces],
        rows: [...salesQuarters]
          .reverse()
          .map((quarter) => [
            formatQuarter(quarter),
            ...housingPlaces.map((place) =>
              euro(
                medianSales.find((datum) => datum.quarter === quarter && datum.place === place)
                  ?.nominal,
              ),
            ),
          ]),
      }
    }
    case 'transactions': {
      return {
        caption: 'Transações de alojamentos familiares em Portugal (INE). 2026: 1.º semestre',
        head: [
          'Ano',
          'Casas',
          'Novas',
          'Existentes',
          'Valor (M€)',
          'Valor médio',
          'Comprador com domicílio fiscal no estrangeiro',
        ],
        rows: [...transactionsByYear]
          .reverse()
          .map((datum) => [
            datum.quarters < 4 ? `${datum.year}*` : String(datum.year),
            formatNumber(datum.total, { maximumFractionDigits: 0 }),
            formatNumber(datum.novos, { maximumFractionDigits: 0 }),
            formatNumber(datum.existentes, { maximumFractionDigits: 0 }),
            formatNumber(datum.valueMillions, { maximumFractionDigits: 0 }),
            euro(datum.averageValue),
            datum.foreignShare === null ? '—' : formatPercent(datum.foreignShare),
          ]),
      }
    }
    case 'salary': {
      return {
        caption:
          'Anos de ganho mediano bruto nacional (×14) para pagar 100 m² à avaliação bancária média do ano',
        head: ['Ano', 'Ganho mediano mensal', ...housingPlaces],
        rows: [...yearsOfMedianEarnings]
          .reverse()
          .map((row) => [
            String(row.year),
            euro(row.medianMonthly),
            ...housingPlaces.map((place) => decimal(row[place])),
          ]),
      }
    }
  }
}

export function HousingTablesTabs() {
  const tables = tabs.map((tab) => ({
    key: tab.value,
    label: tab.label,
    ...renderTable(tab.value),
  }))

  return <TablesTabs tables={tables} />
}
