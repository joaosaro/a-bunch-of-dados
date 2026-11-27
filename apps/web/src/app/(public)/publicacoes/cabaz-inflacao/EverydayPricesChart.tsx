'use client'

import { useCallback, useMemo, useState } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { annualChange, everydayChanges } from '@/lib/cabaz/everyday'
import {
  createEverydayPricesPlotOptions,
  signedRate,
} from '@/lib/charts/create-everyday-prices-chart'

import { everydayItems } from './price-examples'
import { productIndices } from './everyday-prices-data'
import { ModeToggle } from '@/components/article/ModeToggle'
import styles from '../../page.module.css'

type StartYear = '2015' | '2020' | '2022' | '2024'

const endYear = productIndices.end
const startOptions: ReadonlyArray<{ label: string; value: StartYear }> = [
  { label: 'Desde 2015', value: '2015' },
  { label: 'Desde 2020', value: '2020' },
  { label: 'Desde 2022', value: '2022' },
  { label: 'Só o último ano', value: '2024' },
]

const signed = (value: number) => signedRate(value, 1)

export function EverydayPricesChart() {
  const [start, setStart] = useState<StartYear>('2015')
  const from = Number(start)
  const rows = useMemo(() => everydayChanges(productIndices, everydayItems, from, endYear), [from])
  const total = annualChange(productIndices, '00', from, endYear) ?? 0
  const options = useCallback(
    ({ width }: { width: number }) => createEverydayPricesPlotOptions(rows, total, { width }),
    [rows, total],
  )
  const top = rows[0]
  const bottom = rows.at(-1)
  const above = rows.filter((row) => row.change > total).length

  return (
    <ChartContainer
      caption={`Variação do preço médio entre ${from} e ${endYear}, a partir dos índices anuais do IPC (médias do ano, Portugal). Cada barra é uma categoria do INE com um nome simplificado: passa o cursor para ver o nome oficial. Linha tracejada: o cabaz todo (IPC total). Fonte: INE, IPC base 2025, indicador 0014641. Consulta: 23 de outubro de 2026.`}
      controls={
        <ModeToggle
          label="Ano de partida"
          onChange={setStart}
          options={startOptions}
          value={start}
        />
      }
      description={`${above} das ${rows.length} coisas da lista subiram mais do que o cabaz todo (${signed(total)}).`}
      title={
        top && bottom
          ? `Desde ${from}: ${top.label.toLowerCase()} ${signed(top.change)}, ${bottom.label.toLowerCase()} ${signed(bottom.change)}`
          : 'O que mais subiu'
      }
    >
      <PlotChart
        aria-description={`Variação de preço entre ${from} e ${endYear}: ${rows.map((row) => `${row.label} ${signed(row.change)}`).join('; ')}. Cabaz todo: ${signed(total)}.`}
        aria-label={`Variação do preço de ${rows.length} coisas do dia a dia entre ${from} e ${endYear}`}
        minHeight={rows.length * 25 + 74}
        options={options}
      />
      <details className={styles.percentileTableDetails}>
        <summary>Ver os valores em tabela</summary>
        <div className={styles.tableWrap}>
          <table className={styles.dataTable}>
            <caption>
              Variação do preço médio, {from}–{endYear}. Cabaz todo: {signed(total)}.
            </caption>
            <thead>
              <tr>
                <th scope="col">O quê</th>
                <th scope="col">Variação</th>
                <th scope="col">Categoria oficial do INE</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.code}>
                  <td>{row.label}</td>
                  <td>{signed(row.change)}</td>
                  <td>{row.officialName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </ChartContainer>
  )
}
