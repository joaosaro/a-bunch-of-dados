'use client'

import { useCallback } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import { createRentByPlacePlotOptions } from '@/lib/charts/create-rent-by-place-chart'
import { createRentSharesPlotOptions } from '@/lib/charts/create-rent-effort-charts'
import { formatCurrency, formatNumber } from '@/lib/charts/format'

import { rentArea, rentByPlace, rentShares } from './article-data'
import local from './CasaSalarios.module.css'
import styles from '../../page.module.css'

const pct = (value: number | null) => `${formatNumber((value ?? 0) * 100, { maximumFractionDigits: 0 })}%`
const placeName = (place: string) => (place === 'Portugal' ? 'Portugal' : `${place} (concelho)`)

export function RentSharesChart() {
  const options = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) => createRentSharesPlotOptions(rentShares.stock, rentShares.newLease, { width, compact }),
    [],
  )
  const census2021 = rentShares.stock.at(-1)!
  const lease2021 = rentShares.newLease.find((row) => row.year === 2021)!
  const leaseLatest = rentShares.newLease.filter((row) => !row.estimate).at(-1)!

  return (
    <ChartContainer
      caption={`Todos os contratos: renda média mensal das casas arrendadas nos Censos de 2001, 2011 e 2021 (inclui contratos antigos, rendas antigas congeladas e habitação social). Contratos novos: renda mediana por m² dos contratos assinados nos 12 meses até dezembro (INE, Metodologia 2026), vezes ${rentArea} m², a área mais comum das casas arrendadas nos Censos 2021 (60 a 79 m²). Ambos em % do salário médio bruto mensal (14 salários a dividir por 12). 2001: salário interpolado. Ponto vazio: 2025, com salário estimado. Fontes: INE; Quadros de Pessoal. Consulta: 27 de outubro de 2026.`}
      description={`Em 2021, quem já arrendava pagava, em média, ${pct(census2021.share)} do salário médio. Um contrato novo de ${rentArea} m² custava ${pct(lease2021.share)}. Em ${leaseLatest.year}, ${pct(leaseLatest.share)}.`}
      title="Quem chega ao arrendamento paga uma fatia muito maior do salário do que quem já lá estava"
    >
      <PlotChart
        aria-description={`Todos os contratos: ${rentShares.stock.map((row) => `${row.year}, ${pct(row.share)}`).join('; ')}. Contratos novos de ${rentArea} m²: ${rentShares.newLease.map((row) => `${row.year}${row.estimate ? ' (estimativa)' : ''}, ${pct(row.share)}`).join('; ')}.`}
        aria-label="Renda em percentagem do salário médio: todos os contratos e contratos novos"
        minHeight={300}
        options={options}
      />
      <ul className={local.legend}>
        <li>
          <span aria-hidden="true" className={local.square} />
          Todos os contratos (Censos)
        </li>
        <li>
          <span aria-hidden="true" className={local.circle} />
          Contratos novos
        </li>
      </ul>
    </ChartContainer>
  )
}

const rentYears = [...new Set(rentByPlace.map((row) => row.year))]
const rentPlaces = [...new Set(rentByPlace.map((row) => row.place))]

export function RentByPlaceChart() {
  const options = useCallback(
    ({ width, compact }: { width: number; compact: boolean }) => createRentByPlacePlotOptions(rentByPlace, { width, compact }),
    [],
  )
  const first = rentYears[0]!
  const last = rentYears.at(-1)!
  const at = (place: string, year: number) => rentByPlace.find((row) => row.place === place && row.year === year)!

  return (
    <ChartContainer
      caption={`Renda mediana por m² dos contratos novos assinados nos 12 meses até dezembro (INE, Metodologia 2026), vezes ${rentArea} m², a dividir pelo salário mediano bruto mensal (Quadros de Pessoal, 14 salários a dividir por 12). O salário é o mediano nacional para todos os locais, porque não há uma série municipal comparável. Lisboa, Porto e Coimbra são os concelhos. Fontes: INE; Quadros de Pessoal. Consulta: 27 de outubro de 2026.`}
      description={`Renda mediana de um contrato novo de ${rentArea} m² em % do salário mediano. A linha tracejada marca metade do salário.`}
      title={`Em Lisboa, um contrato novo já leva ${pct(at('Lisboa', last).share)} de um salário mediano`}
    >
      <PlotChart
        aria-description={rentPlaces
          .map((place) => `${place}: ${pct(at(place, first).share)} em ${first} e ${pct(at(place, last).share)} em ${last}`)
          .join('; ')}
        aria-label={`Renda mediana de um contrato novo em percentagem do salário mediano, ${first}–${last}, por local`}
        minHeight={320}
        options={options}
      />
      <div className={styles.tableWrap}>
        <table className={styles.dataTable}>
          <caption>
            Renda de {rentArea} m² num contrato novo e % do salário mediano
          </caption>
          <thead>
            <tr>
              <th scope="col">Ano</th>
              {rentPlaces.map((place) => (
                <th key={place} scope="col">
                  {placeName(place)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...rentYears].reverse().map((year) => (
              <tr key={year}>
                <th scope="row">{year}</th>
                {rentPlaces.map((place) => (
                  <td key={place}>
                    {formatCurrency(at(place, year).rent)} · {pct(at(place, year).share)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ChartContainer>
  )
}
