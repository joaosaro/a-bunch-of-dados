'use client'

import { useState } from 'react'

import { ModeToggle } from '@/components/article/ModeToggle'
import { TablesTabs, type DataTable } from '@/components/article/TablesTabs'
import { defaultSeries } from '@/lib/temperatura/series-lock'
import { temperatureKeys, type TemperatureKey } from '@/lib/temperatura/temperatura'

import styles from './Temperatura.module.css'

/** O que a tabela de todos os meses mostra: a diferença face ao período de referência (o que a espiral desenha) ou a temperatura. */
export type MonthlyValue = 'anomaly' | 'absolute'
type Choice = `${TemperatureKey}-${MonthlyValue}`

export type MonthlyTable = Omit<DataTable, 'rows' | 'caption'> & {
  /** Os textos dos botões do valor. */
  valueLabels: Record<MonthlyValue, string>
  /** A legenda de cada escolha (série e valor). */
  captions: Record<Choice, string>
  /** As linhas de cada escolha, já formatadas no servidor. */
  rows: Record<Choice, readonly (readonly string[])[]>
}

type TemperaturaTablesProps = {
  tables: readonly DataTable[]
  monthly: MonthlyTable
}

/**
 * As tabelas do separador Dados. A de todos os meses tem dois seletores: a série, como a espiral, e o valor (por
 * omissão, a diferença face ao período de referência, que é o que a espiral desenha).
 */
export function TemperaturaTables({ tables, monthly }: TemperaturaTablesProps) {
  const [key, setKey] = useState<TemperatureKey>(defaultSeries)
  const [value, setValue] = useState<MonthlyValue>('anomaly')
  const { captions, rows, valueLabels, ...rest } = monthly
  const choice: Choice = `${key}-${value}`
  const monthlyTable: DataTable = {
    ...rest,
    caption: captions[choice],
    controls: (
      <div className={styles.tableToggle}>
        <ModeToggle
          label="Escolher a série da tabela"
          onChange={setKey}
          options={temperatureKeys.map((item) => ({ label: item.label, value: item.key }))}
          value={key}
        />
        <ModeToggle
          label="Escolher o valor da tabela"
          onChange={setValue}
          options={(['anomaly', 'absolute'] as const).map((item) => ({
            label: valueLabels[item],
            value: item,
          }))}
          value={value}
        />
      </div>
    ),
    rows: rows[choice],
  }

  return <TablesTabs label="Tabelas com os dados do artigo" tables={[...tables, monthlyTable]} />
}
