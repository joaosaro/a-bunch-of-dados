'use client'

import { useCallback, useMemo, useState } from 'react'

import { ChartContainer } from '@/components/charts/ChartContainer'
import { PlotChart } from '@/components/charts/PlotChart'
import {
  createRentComparePlotOptions,
  prepareRentRanges,
} from '@/lib/charts/create-rent-compare-chart'
import { formatNumber } from '@/lib/format'

import { ModeToggle } from '@/components/article/ModeToggle'
import { housingFigures, rentLatestYear } from './article-data'
import styles from '../../page.module.css'

const places = housingFigures.rentPlaces
const censusYear = 2021
type Year = 'census' | 'latest'
const yearOf = (year: Year) => (year === 'census' ? censusYear : rentLatestYear)
const yearOptions: ReadonlyArray<{ label: string; value: Year }> = [
  { label: String(censusYear), value: 'census' },
  { label: String(rentLatestYear), value: 'latest' },
]

/** Limites em euros inteiros: o de baixo arredondado, o de cima por defeito (299,99 € → 299 €). */
const euros = (value: number, edge: 'low' | 'high' = 'low') =>
  formatNumber(edge === 'high' ? Math.floor(value) : Math.round(value), {
    maximumFractionDigits: 0,
  })
const range = ({ low, high }: { low: number; high: number }) =>
  `${euros(low)}–${euros(high, 'high')} €`
const perM2 = (value: number) =>
  formatNumber(value, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const labels = { stock: 'Quem já arrendava', newLease: 'Contrato novo' }
const placeName = (name: string) => (name === 'Portugal' ? name : `${name} (concelho)`)

export function RentCompare2021() {
  const [year, setYear] = useState<Year>('census')
  const [shown, setShown] = useState<string[]>(places.map((place) => place.name))
  const visible = useMemo(
    () =>
      places
        .filter((place) => shown.includes(place.name))
        .map((place) => ({
          name: place.name,
          ...(place.years[yearOf(year)] ?? place.years[censusYear]!),
          // Os contratos em vigor só se conhecem nos Censos; depois disso são estimados.
          estimatedStock: year === 'latest',
        })),
    [shown, year],
  )
  const options = useCallback(
    ({ width }: { width: number }) =>
      createRentComparePlotOptions(prepareRentRanges(visible, labels), { width }),
    [visible],
  )
  const toggle = (name: string) =>
    setShown((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    )
  const shownYear = yearOf(year)
  const estimated = year === 'latest'
  const stockValue = (place: (typeof visible)[number]) =>
    estimated ? `≈ ${range(place.comparison.stock)} (estimativa)` : range(place.comparison.stock)

  return (
    <ChartContainer
      caption={`Dados do INE: a renda mediana por m² dos contratos assinados em cada ano (Metodologia 2026), por concelho, até ${rentLatestYear}; e a renda mensal de todas as casas arrendadas (residência habitual), que só se conhece nos Censos ${censusYear}. Estimativa: quem já arrendava em ${rentLatestYear}, ou seja, o valor dos Censos atualizado com o índice de rendas do IPC (+${formatNumber(housingFigures.rentsSince2021.stock * 100, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}% desde ${censusYear}), que o INE só publica para o país; em Lisboa e no Porto, onde as rendas subiram mais, deve ficar abaixo do valor real. O contrato novo em €/mês é a mediana por m² multiplicada pela área mais comum das casas arrendadas nos Censos ${censusYear}. Portugal e concelhos de Lisboa e do Porto. O INE publica as rendas e as áreas dos Censos por escalões, por isso os valores são intervalos. Fontes: INE, Censos ${censusYear} (indicadores 0012508 e 0012526), indicadores 0014698 e 0014641. Consulta: 23 e 26 de outubro de 2026.`}
      controls={
        <>
          <ModeToggle label="Ano" onChange={setYear} options={yearOptions} value={year} />
          <div aria-label="Locais no gráfico" className={styles.percentileChips} role="group">
            {places.map((place) => {
              const on = shown.includes(place.name)
              return (
                <button
                  aria-pressed={on}
                  className={`${styles.percentileChip} ${on ? styles.percentileChipOn : ''}`}
                  // Fica sempre pelo menos um local no gráfico.
                  disabled={on && shown.length === 1}
                  key={place.name}
                  onClick={() => toggle(place.name)}
                  type="button"
                >
                  {placeName(place.name)}
                </button>
              )
            })}
          </div>
        </>
      }
      description="Renda por mês: a mediana de quem tinha contrato em vigor e o que custava um contrato novo para a área mais comum. Escolhe o ano e carrega num local para o tirar ou voltar a pôr."
      title={
        year === 'census'
          ? `Em ${censusYear}, um contrato novo custava bem mais do que a renda de quem já arrendava`
          : `Em ${rentLatestYear}, a distância entre um contrato novo e a renda de quem já arrendava é ainda maior`
      }
    >
      <PlotChart
        aria-description={visible
          .map(
            (place) =>
              `${place.name}: quem já arrendava, ${estimated ? 'por estimativa, ' : ''}entre ${euros(place.comparison.stock.low)} e ${euros(place.comparison.stock.high, 'high')} euros por mês; contrato novo, entre ${euros(place.comparison.newLease.low)} e ${euros(place.comparison.newLease.high, 'high')} euros por mês.`,
          )
          .join(' ')}
        aria-label={`Renda mensal em ${shownYear}: contratos em vigor e contratos novos, ${visible.map((place) => place.name).join(', ')}`}
        minHeight={240}
        options={options}
      />
      {estimated ? (
        <ul className={styles.chartLegendRow}>
          <li>
            <span style={{ background: '#466eb6' }} />
            Dados do INE
          </li>
          <li>
            <span
              style={{ background: 'rgba(70, 110, 182, 0.22)', border: '1.5px dashed #466eb6' }}
            />
            Estimativa: quem já arrendava em {rentLatestYear}
          </li>
        </ul>
      ) : null}
      <div className={styles.tableWrap}>
        <table className={styles.dataTable}>
          <caption>Renda por mês em {shownYear}</caption>
          <thead>
            <tr>
              <th scope="col">Local</th>
              <th scope="col">{labels.stock}</th>
              <th scope="col">Contrato novo: €/m² × área mais comum</th>
              <th scope="col">{labels.newLease}</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((place) => (
              <tr key={place.name}>
                <th scope="row">{placeName(place.name)}</th>
                <td>{stockValue(place)}</td>
                <td>
                  {perM2(place.perM2)} € × {place.comparison.area.low} a{' '}
                  {place.comparison.area.high} m²
                </td>
                <td>{range(place.comparison.newLease)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.rentCompareNote}>
        <strong>Nota:</strong> os contratos novos são os declarados às Finanças. Os Censos contam
        todas as rendas, incluindo contratos antigos com rendas baixas, habitação social e
        arrendamentos informais. Por isso, parte da diferença vem de as duas medidas não contarem as
        mesmas casas.
      </p>
    </ChartContainer>
  )
}
