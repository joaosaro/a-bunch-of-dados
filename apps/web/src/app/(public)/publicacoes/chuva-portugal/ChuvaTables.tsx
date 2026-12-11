'use client'

import { useState } from 'react'

import { ModeToggle } from '@/components/article/ModeToggle'
import { TablesTabs, type DataTable } from '@/components/article/TablesTabs'

import local from './Chuva.module.css'

/** O que a tabela mês a mês mostra: a percentagem da normal de cada mês ou os milímetros. */
export type MonthlyMode = 'pct' | 'mm'

export type MonthlyTable = Omit<DataTable, 'rows' | 'caption'> & {
  modeLabels: Record<MonthlyMode, string>
  captions: Record<MonthlyMode, string>
  /** As linhas de cada modo, já formatadas no servidor. */
  rows: Record<MonthlyMode, readonly (readonly string[])[]>
}

/**
 * As tabelas do separador Dados. A do continente mês a mês (a proposta V7 do dossier, em tabela) tem um seletor: em %
 * da normal de cada mês (por omissão) ou em mm.
 */
export function ChuvaTables({
  before,
  monthly,
  after,
}: {
  before: readonly DataTable[]
  monthly: MonthlyTable
  after: readonly DataTable[]
}) {
  const [mode, setMode] = useState<MonthlyMode>('pct')
  const { captions, rows, modeLabels, ...rest } = monthly
  const monthlyTable: DataTable = {
    ...rest,
    caption: captions[mode],
    controls: (
      <ModeToggle
        label="Escolher o valor da tabela"
        onChange={setMode}
        options={(['pct', 'mm'] as const).map((value) => ({ label: modeLabels[value], value }))}
        value={mode}
      />
    ),
    rows: rows[mode],
  }

  return (
    <TablesTabs
      label="Tabelas com os dados do artigo"
      tables={[...before, monthlyTable, ...after].map((table) => ({
        ...table,
        className: table.className ?? local.numbers,
      }))}
    />
  )
}
