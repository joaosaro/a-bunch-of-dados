import { formatCountWord, formatDecimal, formatList } from '@/lib/format'
import { articleTabMetadata } from '@/lib/social/metadata'

import styles from '../../../page.module.css'
import { consultedText, figures, normalUsedSince, temperaturaPost } from '../article-data'
import { annualNormal } from '../temperatura-portugal-data'

export const metadata = articleTabMetadata(temperaturaPost, 'metodo')

const f = figures
const { long, normal, cycle, normalCheck, windows, thisYear, series } = f
const two = (value: number) => formatDecimal(value, 2)
/** O intervalo mais longo, entre os exemplos de mínimas à frente. */
const longestShortWindow = Math.max(...windows.minAhead.map((window) => window.years))
const examples = windows.minAhead.filter((window) => window.years === longestShortWindow)
/** A última década da espiral, incompleta. */
const lastDecade = f.spiral.decades.at(-1)!

export default function TemperaturaMetodoPage() {
  return (
    <div className={styles.articleBody}>
      <section aria-labelledby="method-title" className={styles.methodBox} id="metodo">
        <h2 id="method-title">Como fizemos isto</h2>
        <ul>
          <li>
            <strong>Fontes.</strong> Os números vêm do IPMA. Até {series.endText}, da série mensal
            «Portugal Continental», feita com dados de cerca de {series.stations} estações, cujas
            séries o IPMA diz ter tratado, validado e homogeneizado. Depois, do valor do continente
            em cada boletim mensal, até {f.last.text}: valores provisórios, transcritos dos PDF.
            Batem certo com a série nos testes que fizemos, mas o IPMA não diz se estão
            homogeneizados nem como combina as estações. A altura, o abrigo e o horário descritos
            são os de hoje; não verificámos como se media em {f.firstYear}.
          </li>
          <li>
            <strong>A normal.</strong> É a média de {cycle.years.first} a {cycle.years.last}, o
            período que o IPMA usa desde {normalUsedSince}. Calculámo-la a partir da série. Mês a
            mês, difere menos de {two(Math.ceil(normalCheck.monthly * 100) / 100)} °C da dos
            boletins mensais. No ano, o boletim anual de {normalUsedSince} implica uma normal{' '}
            {two(normalCheck.annual.minDiff)} a {two(normalCheck.annual.maxDiff)} °C mais alta (na
            temperatura média, cerca de {two(normalCheck.annual.tmed)} °C, contra os nossos{' '}
            {two(annualNormal.tmed)} °C). A temperatura média é a meia soma das médias das máximas e
            das mínimas.
          </li>
          <li>
            <strong>Comparações.</strong> Comparamos médias de períodos. Como {long.to.text} tem só{' '}
            {long.to.years} anos, mostramos também {normal.from.text} contra {normal.to.text}. As
            máximas sobem mais nesses períodos e nas tendências longas (declives calculados por
            nós). Em alguns intervalos de {longestShortWindow} anos ou menos, por exemplo{' '}
            {formatList(examples.map((window) => window.text))}, as mínimas subiram um pouco mais
            depressa. {thisYear.year} só se compara com os mesmos {formatCountWord(thisYear.months)}{' '}
            meses. As diferenças são calculadas antes de arredondar. A espiral usa como referência a
            média de cada mês em {figures.long.from.text}, não a normal de{' '}
            {figures.cycle.years.text}; as médias por década são médias simples dos meses, e{' '}
            {lastDecade.decade}–{figures.thisYear.year} tem só {lastDecade.months} meses. Bragança e
            Faro: normais das estações publicadas pelo IPMA, com falhas preenchidas por um modelo.
          </li>
          <li>
            <strong>O que não dizemos.</strong> Estes números mostram quanto aqueceu, não porquê.
            Extremos diários e ondas de calor ficam de fora.
          </li>
          <li>
            <strong>Código:</strong> <code>scripts/build-temperatura-portugal.py</code>. Fontes
            consultadas a {consultedText}.
          </li>
        </ul>
      </section>
    </div>
  )
}
