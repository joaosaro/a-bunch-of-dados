import { SourceList } from '@/components/article/SourceList'
import type { WarmingLabel } from '@/lib/charts/create-warming-by-month-chart'
import { formatCountWord, formatDecimal, formatInteger, formatList } from '@/lib/format'
import { articleMetadata } from '@/lib/social/metadata'
import {
  degrees,
  monthName,
  signedDecimal,
  viewLabel,
  warmedMore,
  type PeriodChange,
} from '@/lib/temperatura/temperatura'

import styles from '../../page.module.css'
import { AnnualCycleChart } from './AnnualCycleChart'
import {
  figures,
  measurement,
  spiral,
  spiralAxis,
  temperaturaPost,
  temperaturaSources,
} from './article-data'
import { monthlyAnomalies, monthlySeries, normal1991to2020 } from './temperatura-portugal-data'
import { WarmingByMonthChart, type WarmingView } from './WarmingByMonthChart'
import { SeriesUnlockProvider, UnlockingQuiz, UnlockWhenVisible } from './SeriesUnlock'
import { YearSpiralChart } from './YearSpiralChart'

export const metadata = articleMetadata(temperaturaPost)

const f = figures
const { long, normal, cycle, stations, thisYear } = f
/** «+0,9 °C», com o sinal. */
const signedDegrees = (value: number) => `${signedDecimal(value)} °C`
const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
const abs = (value: number) => degrees(Math.abs(value))
const month = (row: { month: number }) => monthName(row.month)

// V2: as duas comparações, com a mesma escala.
const changeText = (rows: readonly PeriodChange[], year: PeriodChange) =>
  `${rows
    .map(
      (row, index) =>
        // Depois do ponto da frase anterior, o primeiro mês leva maiúscula.
        `${index === 0 ? capitalize(monthName(row.month)) : monthName(row.month)}: máximas ${signedDegrees(row.tmax)}, mínimas ${signedDegrees(row.tmin)}`,
    )
    .join('; ')}; ano: máximas ${signedDegrees(year.tmax)}, mínimas ${signedDegrees(year.tmin)}.`

const yearLabels: WarmingLabel[] = [
  { month: 0, series: 'tmax' },
  { month: 0, series: 'tmin' },
]
const views: WarmingView[] = [
  {
    key: 'long',
    label: viewLabel(long.view),
    title: `Entre ${long.from.text} e ${long.to.text}, as máximas subiram mais do que as mínimas em todos os meses`,
    caption: `${long.to.text} tem só ${long.to.years} anos e valores provisórios desde ${f.series.bulletinsStartText}. Fonte: IPMA; cálculo próprio.`,
    ariaDescription: `De ${long.from.text} para ${long.to.text}. ${changeText(long.months, long.year)}`,
    rows: [...long.months, long.year],
    labels: [
      { month: long.largestMax.month, series: 'tmax' },
      { month: long.smallestMin.month, series: 'tmin' },
      ...yearLabels,
    ],
  },
  {
    key: 'normal',
    label: viewLabel(normal.view),
    title: `Entre ${normal.from.text} e ${normal.to.text}, as máximas também subiram mais em todos os meses`,
    // Os dois meses provisórios do período das normais são os primeiros dos boletins.
    caption: `Dois períodos de ${normal.to.years} anos; novembro e dezembro de ${f.series.end.year} são provisórios. Fonte: IPMA; cálculo próprio.`,
    ariaDescription: `De ${normal.from.text} para ${normal.to.text}. ${changeText(normal.months, normal.year)}`,
    rows: [...normal.months, normal.year],
    labels: [{ month: normal.smallestMin.month, series: 'tmin' }, ...yearLabels],
  },
]

// V1: o ano normal.
const rangeMonths = [cycle.widest.month, cycle.narrowest.month]
const cycleDescription = `${normal1991to2020
  .map(
    (row) =>
      `${monthName(row.month)}: máximas ${degrees(row.tmax)}, média ${degrees(row.tmed)}, mínimas ${degrees(row.tmin)}`,
  )
  .join('; ')}.`
const whole = (value: number) => `${formatInteger(value)} °C`

// V7: a espiral de anos, em diferenças face a 1931–1960.
const reference = long.from.text
const firstMonth = `${monthName(f.spiral.first.month)} de ${f.spiral.first.year}`
const spiralYears = [f.spiral.first.year, ...spiral.middleYears, thisYear.year]
const monthlyTableName = `«Todos os meses desde ${f.firstYear}»`
const signedWhole = (value: number) => signedDecimal(Math.round(value), 0)
/** Os rótulos dos círculos: só −2, a média e +2, +4 (com todos, ficam colados); a unidade vai no último. */
function ringLabel(ring: number) {
  if (ring === spiral.reference) {
    return 'média'
  }
  if (!spiral.labelledRings.includes(ring)) {
    return ''
  }
  return ring === spiral.labelledRings.at(-1) ? `${signedWhole(ring)} °C` : signedWhole(ring)
}
const spiralRings = spiral.rings.map((ring) => ({
  value: ring,
  label: ringLabel(ring),
  emphasis: ring === spiral.reference,
}))
const ringStep = spiral.rings[1]! - spiral.rings[0]!
const lastDecade = f.spiral.decades.at(-1)!
const together = f.spiral.decades.find((row) => row.decade === spiral.togetherUntil)!
const spiralDescription = `Espiral com uma volta por ano, de ${firstMonth}, em baixo, a ${f.last.text}, em cima. Cada volta tem um ponto por mês; a distância a um círculo de referência é a diferença entre a temperatura do mês e a média desse mês em ${reference}. Vista de lado, as voltas são traços; nas décadas recentes estendem-se para lá do círculo de referência. De mês para mês, os valores variam muito. Mostra a temperatura média; depois de responderes à pergunta seguinte, também as máximas e as mínimas. Os valores exatos estão no separador Dados, na tabela ${monthlyTableName}, e no CSV.`
const spiralWallLabels = { reference: `média ${reference}`, outward: 'mais quente' }
/** A frase da legenda que muda com a série: o intervalo dos meses. */
const seriesRange = {
  tmax: 'Nas máximas',
  tmed: 'Na temperatura média',
  tmin: 'Nas mínimas',
} as const
/** A legenda: «A mesma escala nas três séries» só depois de desbloquear (antes, só se vê a média). */
const spiralCaption = (key: keyof typeof seriesRange, unlocked: boolean) =>
  `Cada volta é um ano, de ${f.firstYear} (em baixo) a ${thisYear.year} (em cima); cada ponto, a temperatura de um mês comparada com a média desse mês em ${reference}. O centro não é ${degrees(spiral.reference, 0)}. O círculo mais grosso é a média de ${reference} de cada mês: para fora, mais quente; para dentro, mais frio. Círculos de ${ringStep} em ${ringStep} °C. ${seriesRange[key]}, os meses vão de ${signedDecimal(f.spiral.extremes[key].min)} a ${signedDecimal(f.spiral.extremes[key].max)} °C.${unlocked ? ' A mesma escala nas três séries.' : ''} A tendência lê-se nas médias por década, não num mês. Na vista inicial, de lado, só se leem janeiro e julho, e as paredes a tracejado marcam a média; os valores dos círculos aparecem ao inclinar bastante. A metade de trás de cada volta é mais fina, só para dar profundidade. Provisório desde ${f.series.bulletinsStartText}; ${thisYear.year} só até ${f.last.name}. Valores exatos no separador Dados (${monthlyTableName}) ou no CSV. Fonte: IPMA; cálculo próprio.`
const captionsFor = (unlocked: boolean) => ({
  tmax: spiralCaption('tmax', unlocked),
  tmed: spiralCaption('tmed', unlocked),
  tmin: spiralCaption('tmin', unlocked),
})
const spiralCaptions = { locked: captionsFor(false), unlocked: captionsFor(true) }

export default function TemperaturaPortugalPage() {
  return (
    <SeriesUnlockProvider>
      <div className={styles.articleBody}>
        <p>Desde {f.firstYear}, cada ano desenha uma volta. Repara no que acontece às de cima.</p>
      </div>

      <YearSpiralChart
        absolute={monthlySeries}
        anomalies={monthlyAnomalies}
        ariaDescription={spiralDescription}
        captions={spiralCaptions}
        completeText={`Espiral completa, de ${f.firstYear} a ${f.last.text}`}
        decades={f.spiral.decades}
        decadesTitle="Diferença média por década"
        hint={{
          base: 'Arrasta para rodar e inclinar (num ecrã tátil, toca primeiro em «Explorar em 3D» e depois em «Concluir 3D» para voltar a deslocar a página); os botões «Inclinar mais» e «Inclinar menos» fazem o mesmo, e as setas também, com o gráfico em foco. Passa o ponteiro ou toca num ponto para ver o mês. A barra «Até ao ano» mostra a espiral até ao ano que escolheres; com a barra em foco, as setas mudam um ano.',
          locked:
            'As máximas e as mínimas ficam disponíveis depois de responderes à pergunta abaixo.',
          unlocked: 'O seletor «Máxima / Média / Mínima» troca de série para comparar.',
          replay: `«Repetir» volta a desenhar desde ${f.firstYear}; mexer na barra para a animação.`,
        }}
        lastLabel={`${thisYear.year}: janeiro a ${f.last.name}, provisório`}
        lockedNote="Disponível depois de responderes à pergunta abaixo"
        referencePeriod={reference}
        rings={spiralRings}
        scale={{ base: spiralAxis, max: spiral.max }}
        title={`As voltas recentes saem do círculo de ${reference}`}
        unlockedText="Já podes ver as máximas e as mínimas na espiral"
        untilLabel="Até ao ano"
        yearTicks={spiralYears}
        wallLabels={spiralWallLabels}
      />

      <div className={styles.articleBody}>
        <p>
          As voltas recentes saem do círculo: entre {lastDecade.decade} e {f.last.text}, a
          temperatura média dos meses ficou {degrees(lastDecade.tmed)} acima da de {reference}.
        </p>
        <p>
          Só que esta espiral mistura o dia e a noite: a temperatura média fica a meio entre a
          máxima de cada dia e a mínima. Aqui, «dia» (ou «tarde») quer dizer a máxima e «noite», a
          mínima. Separando as duas, qual subiu mais?
        </p>
      </div>

      <UnlockingQuiz
        actual={warmedMore(long.year)}
        answer="Mais os dias. Vê o gráfico a seguir."
        options={[
          { label: 'Mais as noites', value: -1 },
          { label: 'Por igual', value: 0 },
          { label: 'Mais os dias', value: 1 },
        ]}
        question={`Entre ${long.from.text} e ${long.to.text}, o que aqueceu mais no continente?`}
      />

      <div className={styles.articleBody}>
        <p>
          De tarde, o calor aperta. Uma noite quente que não deixa dormir fica na memória. E, se o
          clima aquece, porque não aqueceria tudo ao mesmo ritmo?
        </p>

        <h2 className={styles.sectionHeading} id="o-que-dizem-os-dados">
          O que dizem os dados?
        </h2>
      </div>

      <UnlockWhenVisible>
        <WarmingByMonthChart
          description="Subida da média das máximas e da média das mínimas no continente, por mês, entre dois períodos."
          domain={f.domain}
          toggleLabel="Escolher a comparação"
          views={views}
        />
      </UnlockWhenVisible>

      <div className={styles.articleBody}>
        <p>
          Entre {long.from.text} e a última década, {long.to.text}, a média das máximas subiu{' '}
          {degrees(long.year.tmax)} e a das mínimas {degrees(long.year.tmin)}. Em todos os meses, as
          mínimas ficaram atrás das máximas e, em {month(long.smallestMin)}, até desceram{' '}
          {abs(long.smallestMin.tmin)}.
        </p>
        <p>
          Na espiral, até aos anos {together.decade} as máximas e as mínimas sobem e descem quase
          juntas (nessa década, {formatDecimal(together.tmax)} e {degrees(together.tmin)} acima da
          média de {reference}). Depois separam-se: entre {lastDecade.decade} e {f.last.text},{' '}
          {signedDegrees(lastDecade.tmax)} nas máximas e {signedDegrees(lastDecade.tmin)} nas
          mínimas.
        </p>
        <p>
          {formatCountWord(long.to.years, { capitalize: true })} anos são pouco, e há valores
          provisórios desde {f.series.bulletinsStartText}. Mas entre dois períodos de{' '}
          {normal.to.years} anos, {normal.from.text} e {normal.to.text}, o padrão repete-se:{' '}
          {signedDegrees(normal.year.tmax)} nas máximas, {signedDegrees(normal.year.tmin)} nas
          mínimas. Não é uma regra: em alguns intervalos de {f.windows.cited.years} anos ou menos,
          como {f.windows.cited.text}, as mínimas subiram um pouco mais depressa (cálculo nosso). E
          estes números mostram quanto aqueceu, não porquê.
        </p>

        <h2 className={styles.sectionHeading} id="de-onde-vem-os-numeros">
          De onde vêm estes números?
        </h2>
        <p>
          O valor do continente é calculado pelo Instituto Português do Mar e da Atmosfera (IPMA). A
          série histórica usa cerca de {f.series.stations} estações; as páginas que consultámos não
          dizem como são combinadas.
        </p>
        <p>
          Hoje, nas estações automáticas do IPMA, a temperatura do ar é medida a{' '}
          {formatDecimal(measurement.heightMetres)} metros do chão, num abrigo que protege o sensor
          do sol e da chuva. De cada dia, das {measurement.dayStartUtc} às {measurement.dayEndUtc}{' '}
          horas UTC, a hora universal (na hora de verão, da {measurement.summerClockHour}h à{' '}
          {measurement.summerClockHour}h), guardam-se a máxima e a mínima; a média das duas não é a
          leitura de um termómetro. Não verificámos como se media em {f.firstYear}.
        </p>

        <h2 className={styles.sectionHeading} id="um-ano-normal">
          Como é um ano normal?
        </h2>
        <p>
          Um ano normal é a média de {cycle.years.first} a {cycle.years.last}. Mês a mês, quanto
          separa a tarde da noite?
        </p>
      </div>

      <AnnualCycleChart
        ariaDescription={cycleDescription}
        caption="Valor do continente, calculado pelo IPMA; não é a temperatura de um lugar. Fonte: IPMA, série Portugal Continental e boletins climatológicos; cálculo próprio."
        description={`Média das máximas, temperatura média e média das mínimas no continente, por mês, normal ${cycle.years.first}–${cycle.years.last}.`}
        rangeMonths={rangeMonths}
        rows={normal1991to2020}
        title={`Em ${month(cycle.widest)}, a mínima fica ${whole(cycle.widest.range)} abaixo da máxima; em ${month(cycle.narrowest)}, ${whole(cycle.narrowest.range)}`}
      />

      <div className={styles.articleBody}>
        <p>
          Em {month(cycle.widest)}, cerca de {whole(cycle.widest.range)}; em{' '}
          {month(cycle.narrowest)}, {whole(cycle.narrowest.range)}.
        </p>
        <p>
          Mas ninguém mora na média do continente. Num {stations.month} normal, as tardes de
          Bragança e de Faro quase empatam ({degrees(stations.north.tmax)} e{' '}
          {degrees(stations.south.tmax)} de média das máximas), mas as noites não:{' '}
          {degrees(stations.north.tmin)} contra {degrees(stations.south.tmin)}.
        </p>

        <h2 className={styles.sectionHeading} id="dias-ou-noites">
          Então, dias ou noites?
        </h2>
        <p>
          Os dias. Entre {long.from.text} e {long.to.text}, e também entre {normal.from.text} e{' '}
          {normal.to.text}, a média das máximas subiu mais do que a das mínimas.
        </p>
        <p>
          E {thisYear.year}? De janeiro a {f.last.name}, a temperatura média foi{' '}
          {degrees(thisYear.tmed)}, a mais alta desde {f.firstYear} nesses{' '}
          {formatCountWord(thisYear.months)} meses: mais {degrees(thisYear.difference)} do que o
          normal do mesmo período, {degrees(thisYear.normalTmed)}. São valores provisórios, e faltam{' '}
          {formatList(f.missingMonths)}.
        </p>
      </div>

      <SourceList byline={temperaturaPost.byline} sources={temperaturaSources} />
    </SeriesUnlockProvider>
  )
}
