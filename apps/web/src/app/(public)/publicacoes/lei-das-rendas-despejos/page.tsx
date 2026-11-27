import Link from 'next/link'

import { GuessQuiz } from '@/components/article/GuessQuiz'
import { HeroCounter } from '@/components/article/HeroCounter'
import { TabNote } from '@/components/article/TabNote'
import type { EvictionRoute } from '@/lib/charts/create-eviction-routes-chart'
import type { DrawAnnotation } from '@/lib/charts/create-court-duration-draw-it-chart'
import type { ReasonGap, ReasonYear } from '@/lib/charts/create-reason-shift-chart'
import type { StreetGroup } from '@/lib/charts/create-rented-street-waffle'
import { chartBlue, chartColors } from '@/lib/charts/theme'
import {
  bandLabel,
  describeBands,
  fiveBandLabels,
  fiveBandShares,
  reasonSplit,
  round,
  shareInWords,
} from '@/lib/evictions/evictions'
import { formatCountWord, formatDate, formatDecimal, formatInteger, formatList } from '@/lib/format'
import { articleMetadata } from '@/lib/social/metadata'

import {
  courtSeriesBreak,
  evictionsPost,
  evictionsSources,
  figures,
  legal,
  pressClaims,
} from './article-data'
import { CourtDurationDrawIt } from './CourtDurationDrawIt'
import { CourtMeasuresChart } from './CourtMeasuresChart'
import local from './Despejos.module.css'
import { DurationBandsChart, type BandState } from './DurationBandsChart'
import { EvictionCountsChart } from './EvictionCountsChart'
import { EvictionRoutesChart } from './EvictionRoutesChart'
import {
  counterReasons,
  courtEvictionDuration,
  courtEvictions,
  lastFullYear,
} from './evictions-data'
import { ReasonShiftChart } from './ReasonShiftChart'
import { RentedStreetWaffle } from './RentedStreetWaffle'
import styles from '../../page.module.css'

export const metadata = articleMetadata(evictionsPost)

/** Percentagem arredondada às unidades, metades para cima: «45%». */
const pct = (value: number) => `${formatInteger(round(Math.abs(value), 0))}%`
const pctRange = ([low, high]: readonly [number, number]) => `${pct(low)} a ${pct(high)}`
/** Uma casa decimal, metades para cima: «6,9». */
const dec = (value: number) => formatDecimal(round(value, 1))
const int = (value: number) => formatInteger(value)
const years = (list: readonly number[]) => formatList(list.map(String))
/** Anos seguidos agrupados: «de 2014 a 2019 e de 2022 a 2024». */
function yearRuns(list: readonly number[]) {
  const runs: Array<[number, number]> = []
  for (const year of list) {
    const lastRun = runs.at(-1)
    if (lastRun && year === lastRun[1] + 1) {
      lastRun[1] = year
    } else {
      runs.push([year, year])
    }
  }
  return formatList(runs.map(([from, to]) => (from === to ? `em ${from}` : `de ${from} a ${to}`)))
}

const f = figures
const y = lastFullYear
const [reportFirst, reportLast] = [f.reportYears[0], f.reportYears.at(-1)!]
const reportSpan = `${reportFirst}–${reportLast}`
const monthsYear = 12
const [claimFromYears, claimToYears] = pressClaims.landlordYears
const mora = legal.moraMonths
const firstBand = f.bandEdgesMonths[0]
const counterMonthsRounded = round(f.counterMonths, 0)
const promiseAge = f.articleYear - f.promiseYear
const basStart = formatDate(f.basStart, { month: 'long', year: 'numeric' })
const [court2021, court2025] = f.courtRange2021
const courtAverageText = `${court2021} a ${court2025} meses`
const dgaj2016 = f.dgajCompare[2016]
const dgaj2017 = f.dgajCompare[2017]

const bnaBefore = f.bna(f.bandYears.before)
const bnaPandemic = f.bna(f.bandYears.pandemic)
const bnaRecent = f.bna(f.bandYears.recent)
const bnaLast = f.bna(y)
const common = f.commonActions

// V1: os dois caminhos numa régua comum (os valores de 2014–2017, com e sem oposição, ficam no texto e nos Dados).
const routes: EvictionRoute[] = [
  {
    label: 'Balcão de despejos: do pedido até ao fim, com a saída da casa',
    to: f.counterMonths,
    valueLabel: `${dec(f.counterMonths)} meses (${f.counterDays} dias)`,
    open: false,
  },
  {
    label: 'Tribunal: da entrada do processo até à sentença',
    to: f.courtLast,
    valueLabel: `${f.courtLast} meses`,
    open: true,
  },
]
const routesDomain = Math.ceil((f.courtLast + 3) / 5) * 5

// V2: os quatro estados do gráfico dos escalões.
const bandState = (
  key: string,
  label: string,
  row: typeof bnaBefore,
  lead: string,
  comparison = false,
): BandState => ({
  key,
  label,
  columns: fiveBandShares(row.bands).map((share, index) => ({
    label: fiveBandLabels[index]!,
    share,
  })),
  medianBand: [row.p50Band[0] ?? 0, row.p50Band[1] ?? 0],
  mean: row.meanOfficial ?? 0,
  rulerMax: comparison ? 40 : 24,
  description: describeBands(row, lead),
  comparison,
})
const bandStates: BandState[] = [
  bandState(
    String(f.bandYears.before),
    String(f.bandYears.before),
    bnaBefore,
    String(f.bandYears.before),
  ),
  bandState(
    String(f.bandYears.pandemic),
    String(f.bandYears.pandemic),
    bnaPandemic,
    String(f.bandYears.pandemic),
  ),
  bandState(
    String(f.bandYears.recent),
    String(f.bandYears.recent),
    bnaRecent,
    String(f.bandYears.recent),
  ),
  bandState(
    'comuns',
    `Ações cíveis comuns, ${y} (comparação)`,
    common,
    `Para comparar, todas as ações cíveis comuns, não só despejos, ${y}`,
    true,
  ),
]
const bandsYMax =
  Math.ceil(
    Math.max(...bandStates.flatMap((state) => state.columns.map((column) => column.share))) / 10,
  ) *
    10 +
  10
const beforePandemicWords = shareInWords((f.beforePandemicUpTo3[0] + f.beforePandemicUpTo3[1]) / 2)

// V3: a série, com o troço conhecido até à Lei Cristas.
const drawData = courtEvictionDuration.map((row) => ({ year: row.year, value: row.months }))
const drawRevised = courtEvictionDuration.filter((row) => row.revised).map((row) => row.year)
const drawAnnotations: DrawAnnotation[] = [
  {
    from: courtSeriesBreak,
    to: courtSeriesBreak,
    label: `${courtSeriesBreak}: nova recolha (Citius)`,
    short: 'Citius',
    beforeReveal: true,
  },
  {
    from: 2014,
    to: 2015,
    label: '2014–2015: reorganização dos tribunais',
    short: 'reorganização',
    beforeReveal: false,
  },
  { from: 2020, to: 2021, label: '2020–2021: pandemia', short: 'pandemia', beforeReveal: false },
]
const drawYMax = Math.ceil(f.courtPeak.months / 6) * 6
// Caixa do V3: as duas medidas oficiais nos anos em que existem as duas.
const measureLabels = { main: 'PORDATA', other: 'DGAJ' }
const measureYears = years(f.courtMeasures.map((row) => row.year))
const trend = f.courtMeasureTrend
const months2 = (value: number) => formatDecimal(value, 2)

// V4
const switchMonth = new Date(`${f.basStart}T12:00:00Z`)
const switchAt =
  switchMonth.getUTCFullYear() -
  0.5 +
  (switchMonth.getUTCMonth() + switchMonth.getUTCDate() / 30) / 12
const courtYears = courtEvictions.map((row) => ({
  year: row.year,
  total: row.total,
  totalMax: row.totalMax,
}))
const tenYears = y - f.requestsPeak.year

// V5
const streetGroups: StreetGroup[] = [
  {
    value: f.per1000.requests,
    label: `${dec(f.per1000.requests)} pedidos no balcão`,
    kind: 'solid',
    color: chartColors.comparison,
  },
  {
    value: f.per1000.vacated,
    label: `${dec(f.per1000.vacated)} desocupações pelo balcão`,
    kind: 'hatch',
    color: chartColors.primary,
  },
  {
    value: f.per1000.court,
    label: `${dec(f.per1000.court)} ações de habitação findas em tribunal`,
    kind: 'dots',
    color: chartBlue,
  },
]
const street = 1000
const below = (value: number) => Math.ceil(value)
const between = (value: number) => `${Math.floor(value)} a ${Math.ceil(value)}`

// V6
const reasonRows: (ReasonYear | ReasonGap)[] = [
  ...f.reportYears.map((year) => ({ label: String(year), ...reasonSplit(counterReasons, year) })),
  { label: `${reportLast + 1}–${y - 2}`, note: 'sem dados comparáveis' },
  ...[y - 1, y].map((year) => ({ label: String(year), ...reasonSplit(counterReasons, year) })),
]

export default function DespejosPage() {
  return (
    <>
      <HeroCounter
        fractionDigits={0}
        label={`é quanto demora, em média, um procedimento de despejo no balcão, do pedido ao fim (que pode ser a entrega da casa ou outro motivo de extinção do procedimento). Em tribunal, a média foi de ${f.courtLast} meses em ${y}, e só até à sentença. São médias; não encontrámos nenhuma fonte oficial que publique a mediana.`}
        source="Fonte: levantamento do IGFEJ citado pelo DN (29/09/2026); Ministério da Justiça citado pela CNN Portugal (12/05/2026)."
        suffix=" dias"
        value={f.counterDays}
      />

      <nav aria-label="Índice do artigo" className={styles.tableOfContents}>
        <p className={styles.kicker}>Neste artigo</p>
        <ol>
          <li>
            <a href="#quanto-tempo">Quanto tempo demora um despejo?</a>
          </li>
          <li>
            <a href="#media">Porque é que a média engana?</a>
          </li>
          <li>
            <a href="#sempre">Sempre demorou isto?</a>
          </li>
          <li>
            <a href="#quantos">Quantos despejos há, afinal?</a>
          </li>
          <li>
            <a href="#porque">Porque se despeja?</a>
          </li>
          <li>
            <a href="#limites">O que estes números não dizem</a>
          </li>
          <li>
            <a href="#tu">E isto mexe contigo porquê?</a>
          </li>
        </ol>
      </nav>

      <div className={styles.articleBody}>
        <p className={local.seriesNote}>
          Este é o segundo de três artigos sobre a lei das rendas. O primeiro foi sobre{' '}
          <Link href="/publicacoes/lei-das-rendas">o que sobrou da Lei Cristas</Link>. Hoje: quantos
          despejos há e quanto tempo demoram. Por fim, as rendas antigas.
        </p>
        <p>
          Pergunta a um senhorio quanto tempo demora despejar um inquilino que não paga e a resposta
          vem em anos.{' '}
          <a href={evictionsSources.dn2024a.url} rel="noreferrer" target="_blank">
            «Três, quatro e cinco anos»
          </a>
          , disse a Associação Lisbonense de Proprietários ao DN em 2024, sobre os processos em
          tribunal;{' '}
          <a href={evictionsSources.cnn.url} rel="noreferrer" target="_blank">
            «dois ou três anos»
          </a>
          , contaram senhorios à CNN Portugal em maio de 2026.
        </p>
        <p>
          Do outro lado está a promessa da lei. Em {f.promiseYear}, a Lei Cristas criou o
          procedimento especial de despejo e um balcão para despejar sem uma ação em tribunal, para
          que a desocupação da casa fosse, nas palavras da Direção-Geral da Administração da Justiça
          (DGAJ), «célere e eficaz». {formatCountWord(promiseAge, { capitalize: true })} anos
          depois, a promessa voltou: o acordo entre o PSD e o Chega fala em despejo «rápido e
          eficaz» (
          <a href={evictionsSources.rtp.url} rel="noreferrer" target="_blank">
            RTP, 30 de setembro de 2026
          </a>
          ), e a proposta de lei do Governo que está no Parlamento volta a simplificar o
          procedimento, como contámos na{' '}
          <Link href="/publicacoes/lei-das-rendas#agora">parte 1</Link>.
        </p>
        <p>
          Então, é rápido ou impossível? Os números oficiais dizem que nem uma coisa nem outra. Mas
          dizem menos do que parece: são quase todos médias, e cada um mede um percurso diferente.
          Vamos por partes.
        </p>
        <p>
          Para não nos perdermos, vamos acompanhar dois senhorios. São inventados; os tempos que
          lhes aplicamos são os dos dados.
        </p>
        <div className={local.characters}>
          <p className={local.character}>
            <strong>Joaquim</strong>
            <span>
              Tem uma casa arrendada em Sintra. Em {y}, o inquilino deixa de pagar. Ao fim de{' '}
              {formatCountWord(mora)} meses de rendas em atraso, pode pôr fim ao contrato e pedir o
              despejo no balcão.
            </span>
          </p>
          <p className={local.character}>
            <strong>Fernanda</strong>
            <span>
              Tem uma casa em Lisboa e vai pelo outro caminho: uma ação de despejo em tribunal.
            </span>
          </p>
        </div>

        <h2 className={styles.sectionHeading} id="quanto-tempo">
          1. Quanto tempo demora um despejo?
        </h2>
        <p>
          Comecemos pelo caminho da Fernanda. Uma ação de despejo entra no tribunal. Quanto tempo
          demora, em média, até à sentença?
        </p>
      </div>

      <GuessQuiz
        actual={f.courtLast}
        answer={`Cerca de um ano: ${f.courtLast} meses em ${y} e ${f.court2021to2024[0]} em cada ano de 2021 a ${y - 1}, em média. Mas só até à sentença; a entrega da casa vem depois.`}
        options={[
          { label: `${firstBand} meses`, value: firstBand },
          { label: 'Cerca de um ano', value: monthsYear },
          {
            label: `${claimFromYears} a ${claimToYears} anos`,
            value: ((claimFromYears + claimToYears) / 2) * monthsYear,
          },
        ]}
        question={`Quanto tempo demorou, em média, uma ação de despejo nos tribunais de 1.ª instância em ${y}, da entrada à sentença?`}
      />

      <div className={styles.articleBody}>
        <p>
          {formatCountWord(f.courtLast, { capitalize: true })} meses em {y};{' '}
          {formatCountWord(f.court2021to2024[0])} em cada ano de 2021 a {y - 1}. Longe dos{' '}
          {formatCountWord(claimFromYears)} a {formatCountWord(claimToYears)} anos, mas com dois
          cuidados. Primeiro, é uma média: casos de {formatCountWord(claimFromYears)} a{' '}
          {formatCountWord(claimToYears)} anos podem existir, só que a distribuição não é publicada
          e não sabemos quantos são. Segundo, o relógio do tribunal para na sentença da 1.ª
          instância. A Direção-Geral da Política de Justiça (DGPJ) conta da entrada do processo à
          decisão final, mesmo que ainda haja recurso, e não conta a execução, ou seja, a entrega da
          casa. Para a Fernanda, a sentença não é o fim.
        </p>
        <p>
          E o Joaquim? No balcão, o Instituto de Gestão Financeira e Equipamentos da Justiça (IGFEJ)
          dá uma média de {f.counterDays} dias, cerca de {dec(f.counterMonths)} meses, do pedido ao
          fim do procedimento. O fim pode ser a desocupação da casa ou outro motivo de extinção do
          procedimento (por exemplo, uma desistência, que o mesmo levantamento regista à parte). O{' '}
          <a href={evictionsSources.dn2026.url} rel="noreferrer" target="_blank">
            DN, que publicou o número
          </a>
          , fala do novo balcão e não diz a que anos se refere a média nem se conta os pedidos
          recusados; o mesmo artigo conta registos desde {f.bnaStartYear}, mas não diz que a média
          os cubra. Serve de referência para o percurso inteiro, não de previsão para o caso do
          Joaquim.
        </p>
        <p>
          Os dois números não se somam nem se comparam a direito, porque começam e acabam em sítios
          diferentes. Mas, a nosso ver, comparados com a promessa de uma desocupação «célere»,
          nenhum destes dois números é rápido; adiante vemos os troços em que o tempo é bem mais
          curto.
        </p>
      </div>

      <EvictionRoutesChart
        ariaDescription={routes
          .map(
            (route) =>
              `${route.label}: ${route.valueLabel}${route.open ? '; depois ainda falta a entrega da casa, que nenhum número mede' : ''}.`,
          )
          .join(' ')}
        caption={`São médias. No balcão, os ${f.counterDays} dias contam do pedido até à saída da casa ou a outro motivo que encerre o procedimento; a fonte não diz que anos cobrem. Em tribunal, conta-se da entrada do processo até à sentença da 1.ª instância; a entrega da casa vem depois e não entra. Os valores, incluindo os do balcão com e sem oposição do inquilino, estão nas tabelas «Duração no balcão» e «Duração em tribunal» do separador Dados. Fontes: IGFEJ via DN (29/09/2026); Ministério da Justiça via CNN Portugal (12/05/2026).`}
        claim={{
          from: claimFromYears * monthsYear,
          to: claimToYears * monthsYear,
          label: 'o que dizem alguns proprietários (DN, 2024)',
        }}
        claimNote={`A faixa amarela vai de ${formatCountWord(claimFromYears)} a ${formatCountWord(claimToYears)} anos: o que dizem alguns proprietários (DN, 2024). Casos assim podem existir; a distribuição em tribunal não é publicada.`}
        description="Duração média, em meses. A tracejado, o que ainda falta e nenhum número mede."
        domainMax={routesDomain}
        routes={routes}
        title={`Balcão: perto de ${counterMonthsRounded} meses até sair da casa. Tribunal: ${f.courtLast} meses só até à sentença`}
      />

      <div className={styles.articleBody}>
        <p>
          O balcão foi desenhado para ser mais rápido, mas os dados não o provam. Entre{' '}
          {reportFirst} e {reportLast}, quando o inquilino não se opunha, o título de desocupação
          saía em média em {dec(f.noOpposition[0])} a {dec(f.noOpposition[1])} meses; quando se
          opunha, em {dec(f.withOpposition[0])} a {dec(f.withOpposition[1])}. E o título ainda não é
          a entrega da casa.
        </p>
        <p>
          Em 2016 e 2017, a própria DGAJ comparou os dois caminhos, com dados da mesma origem:{' '}
          {dec(dgaj2016.counter)} e {dec(dgaj2017.counter)} meses no balcão até ao título, contra{' '}
          {dec(dgaj2016.court)} e {dec(dgaj2017.court)} meses em tribunal até à decisão. O balcão
          aparece abaixo nos dois anos, por {dec(Math.abs(dgaj2016.difference))} e{' '}
          {dec(Math.abs(dgaj2017.difference))} meses, mas a DGAJ avisa que não conseguiu separar os
          casos com contestação. A série longa do tribunal, a da PORDATA, dá valores mais altos para
          esses anos, e não sabemos qual das duas medidas está mais perto da realidade; voltamos a
          isto mais à frente.
        </p>
        <p>
          E isto só para os pedidos que chegavam ao título: nesses anos, o balcão recusou
          definitivamente entre {pctRange(f.refusedRange)} dos pedidos por falhas formais.
        </p>

        <h2 className={styles.sectionHeading} id="media">
          2. Porque é que a média engana?
        </h2>
        <p>
          Se o tempo médio é de {f.courtLast} meses, isso quer dizer que metade dos despejos em
          tribunal demora mais de um ano? Não necessariamente. Isso seria a mediana, e é aqui que a
          média costuma enganar.
        </p>
        <p>
          Quando a maior parte dos processos acaba depressa e uns poucos se arrastam durante anos,
          os poucos puxam a média para cima. A mediana, o valor que deixa metade dos casos de cada
          lado, quase não se mexe. Para as ações de despejo em tribunal e para o balcão, não
          encontrámos nenhuma fonte oficial que publique mais do que médias. Mas há um pedaço do
          caminho do Joaquim onde conseguimos ver a forma da distribuição.
        </p>
        <p>
          Se o inquilino do Joaquim se opuser ao despejo, o balcão manda o processo para um juiz. A
          DGPJ publica quantos destes processos acabam em cada escalão de duração: até{' '}
          {f.bandEdgesMonths[0]} meses, de {f.bandEdgesMonths[0]} a {f.bandEdgesMonths[1]}, de{' '}
          {f.bandEdgesMonths[1]} a {f.bandEdgesMonths[2]}, e por aí fora. Não dá para saber o valor
          exato da mediana, mas dá para ver a forma da distribuição. Em {reportSpan},{' '}
          {pctRange(f.oppositionRange)} dos pedidos tiveram oposição; com os incidentes, os
          processos de ação especial que o balcão enviava a tribunal foram{' '}
          {pctRange(f.courtActionRange)} dos pedidos, na altura uma minoria. Com o novo balcão, o
          juiz decide sempre a entrada na casa quando não há oposição; no balcão antigo, só era
          chamado se o inquilino não saísse de livre vontade.
        </p>
        <p>
          Antes de veres o gráfico: em {f.bandYears.pandemic}, em plena pandemia, a média destes
          processos foi de {dec(f.bnaMean(f.bandYears.pandemic))} meses. Quantos achas que acabaram
          em {firstBand} meses ou menos?
        </p>
      </div>

      <DurationBandsChart
        caption={`Fase judicial do procedimento especial de despejo: processos de ação especial (oposições e incidentes) que o balcão manda a tribunal, contados da entrada em tribunal até ao fim. Em ${reportSpan} eram ${pctRange(f.courtActionRange)} dos pedidos de despejo, na altura uma minoria. Não inclui o tempo no balcão antes nem a entrega da casa depois. São processos que acabaram em cada ano, não processos que começaram. Os escalões e a média são da DGPJ. Os escalões são largos e só dizem em que intervalo cai a mediana. Os valores aproximados, só na tabela «Escalões e percentis» do separador Dados, tendem a ficar acima dos reais: nas autorizações do BAS, a mediana que calculámos (${dec(f.basAuthorization.p50 ?? 0)} meses) ficou muito acima da média oficial (${dec(f.basAuthorization.meanOfficial ?? 0)}), sinal de que os processos se concentram no início do escalão. Os pormenores estão no Método. Fonte: DGPJ, dados abertos (escalões de duração e durações médias dos processos findos, 1.ª instância); cálculos nossos.`}
        comparisonNote="Não são despejos: todas as ações declarativas comuns, onde estão as ações de despejo."
        initial={String(f.bandYears.pandemic)}
        states={bandStates}
        title={`Antes da pandemia, cerca de ${beforePandemicWords} destes processos acabavam em ${firstBand} meses; em ${f.bandYears.pandemic}, menos de metade`}
        yMax={bandsYMax}
      />

      <div className={styles.articleBody}>
        <p>
          Quase metade. Em {f.bandYears.pandemic}, {formatDecimal(bnaPandemic.shareUpTo3Months)}%
          destes processos acabaram em {firstBand} meses ou menos, mas{' '}
          {shareInWords(bnaPandemic.shareOver1Year)} passou de um ano, e são esses que puxam a média
          para {dec(bnaPandemic.meanOfficial ?? 0)} meses. Em {f.bandYears.before}, antes da
          pandemia, {pct(bnaBefore.shareUpTo3Months)} acabaram em {firstBand} meses ou menos, só{' '}
          {pct(bnaBefore.shareOver1Year)} passaram de um ano e a média foi de{' '}
          {dec(bnaBefore.meanOfficial ?? 0)} meses. Em todos os anos {yearRuns(f.typicalBnaYears)},
          mais de metade acabou em {firstBand} meses ou menos e nunca mais de{' '}
          {pct(Math.ceil(f.typicalMaxOver1Year))} passou de um ano.
        </p>
        <p>
          Em 2020 e 2021, a fatia dos que passaram de um ano foi maior, e a média subiu para{' '}
          {dec(f.bnaMean(2020))} e {dec(f.bnaMean(2021))} meses. Coincide com a pandemia: as leis
          desse tempo suspendiam despejos e entregas de casas, embora não de forma automática,
          porque dependia de o tribunal reconhecer que o inquilino ficaria em situação frágil. Mas
          os dados não medem esse efeito, e há outra explicação possível. Estes números são dos
          processos que acabaram em cada ano. Em 2020 entraram {int(f.bnaEntered(2020))}, contra{' '}
          {int(f.bnaEntered(2019))} em 2019, e em 2021 só {int(f.bnaEntered(2021))}; com poucas
          entradas e entregas suspensas, os que acabam são sobretudo os mais antigos, e a média sobe
          sem que um caso novo tenha de demorar mais. Em {y} a fatia acima de um ano voltou a
          crescer ({pct(bnaLast.shareOver1Year)}), mas esse ano não serve de retrato: os processos
          novos passaram para o novo balcão, e na categoria antiga só ficaram os mais antigos.
        </p>
        <p>
          Com o novo balcão, o Balcão do Arrendatário e do Senhorio (BAS), que abriu em {basStart},
          há mais um caminho. Desde a Lei n.º 56/2023, quando o inquilino não se opõe, o processo
          vai sempre a um juiz para autorizar a entrada na casa. Em {y},{' '}
          {pct(f.basAuthorization.shareUpTo3Months)} dessas autorizações ficaram decididas em{' '}
          {firstBand} meses ou menos, contados da entrada em tribunal. Se o inquilino do Joaquim se
          opuser, {pct(f.basAction.shareUpTo3Months)} destes processos fecharam em {firstBand} meses
          ou menos e {pct(f.basAction.shareUpTo6Months)} em {f.bandEdgesMonths[1]} meses ou menos,
          contados da entrada em tribunal. Com um cuidado: {y} é o primeiro ano com volume nestas
          categorias, e os processos mais demorados ainda não tiveram tempo de acabar. Para o
          Joaquim, isto é só um troço do caminho: antes há o balcão, depois a entrega da casa.
        </p>
        <p>
          E a Fernanda, no tribunal? Para as ações de despejo, a DGPJ não publica escalões: estão
          misturadas com todas as «ações declarativas comuns». Nessas, em {y}, a média foi de{' '}
          {dec(common.meanOfficial ?? 0)} meses, mas só {pct(common.shareOver1Year)} passaram de um
          ano ({pct(common.shareOver2Years)} de dois), e a mediana fica {bandLabel(common.p50Band)}.
          Nas ações comuns, a média fica acima do processo do meio. Se as ações de despejo forem
          parecidas, o mesmo vale para elas; mas a DGPJ não publica a distribuição, e não o podemos
          confirmar.
        </p>

        <h2 className={styles.sectionHeading} id="sempre">
          3. Sempre demorou isto?
        </h2>
        <p>
          Os {f.courtLast} meses de {y} parecem muito ou pouco? Depende do ano com que se compara.
          Antes de veres a série, tenta tu.
        </p>
      </div>

      <CourtDurationDrawIt
        alternative={{
          buttonLabel: 'E se medirmos de outra forma?',
          title: 'Outra medida oficial dá valores mais baixos',
          content: (
            <>
              <p>
                A linha do gráfico é a série da PORDATA, com dados da DGPJ. Para{' '}
                {formatCountWord(f.courtMeasures.length)} anos há uma segunda medida oficial, de uma
                extração feita para a Direção-Geral da Administração da Justiça (DGAJ), e dá
                durações mais curtas.
              </p>
              <CourtMeasuresChart
                ariaLabel={`Duração média das ações de despejo em tribunal em ${measureYears}, nas duas medidas oficiais: PORDATA, círculo cheio, e DGAJ, losango vazio`}
                labels={measureLabels}
                pairs={f.courtMeasures}
              />
              <p>O que conta cada uma:</p>
              <ul>
                <li>
                  <strong>PORDATA (DGPJ):</strong> todas as ações de despejo findas na 1.ª
                  instância, da entrada do processo à decisão final, mesmo que o processo passe por
                  outro tribunal.
                </li>
                <li>
                  <strong>DGAJ:</strong> uma extração do Citius feita pelo IGFEJ para o relatório de
                  2018 da DGAJ sobre o Balcão Nacional do Arrendamento. Só conta despejos de prédio
                  urbano (habitação e profissão liberal), sem comércio ou indústria nem prédios
                  rústicos, da entrada à decisão final. A DGAJ deixou de fora 2014 e 2015, por causa
                  dos problemas no Citius com a reorganização dos tribunais, e avisa que estes dados
                  não estão consolidados.
                </li>
              </ul>
              <p>
                Entre {trend.from.year} e {trend.to.year}, a série da PORDATA desce de{' '}
                {int(trend.from.main)} para {int(trend.to.main)} meses: menos{' '}
                {formatDecimal(Math.abs(trend.main), 0)}. A da DGAJ fica praticamente igual:{' '}
                {months2(trend.from.other)} meses em {trend.from.year}, {months2(trend.to.other)} em{' '}
                {trend.to.year}. Não se sabe qual das duas está mais perto da realidade. Foi com
                esta medida que a DGAJ comparou o balcão com o tribunal em{' '}
                {years(Object.keys(f.dgajCompare).map(Number))}.
              </p>
              <p>
                <strong>O que fica:</strong> o nível e o tamanho da descida dependem da medida. As
                duas são médias de processos que já acabaram, e nenhuma inclui a entrega da casa.
              </p>
              <table className={local.alternativeTable}>
                <caption>
                  Os {formatCountWord(f.courtMeasures.length)} anos com as duas medidas, em meses
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Ano</th>
                    <th scope="col">PORDATA (DGPJ)</th>
                    <th scope="col">DGAJ</th>
                  </tr>
                </thead>
                <tbody>
                  {f.courtMeasures.map((row) => (
                    <tr key={row.year}>
                      <th scope="row">{row.year}</th>
                      <td>{int(row.main)}</td>
                      <td>{months2(row.other)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className={local.alternativeSources}>
                Fontes: PORDATA, com dados da DGPJ; DGAJ, Relatório 2018 do Balcão Nacional do
                Arrendamento (dados do IGFEJ, não consolidados).
              </p>
            </>
          ),
        }}
        annotations={drawAnnotations}
        caption={`Duração média, em meses, das ações de despejo que terminaram em cada ano nos tribunais de 1.ª instância, da entrada do processo à decisão final. Não inclui a entrega da casa. O valor de ${y} vem do Ministério da Justiça, em meses inteiros (quadrado vazio e traço pontilhado). As faixas cinzentas marcam mudanças na recolha de dados e a pandemia, não causas; 2014 e 2015 devem ser lidos com cuidado. A PORDATA reviu os valores de ${years(drawRevised)}. Há outra medida oficial, com valores mais baixos: explicamos a diferença na caixa «E se medirmos de outra forma?». A série completa está na tabela «Duração em tribunal» do separador Dados. Fontes: PORDATA, com dados da DGPJ (${courtEvictionDuration[0]!.year}–${y - 1}); Ministério da Justiça via CNN Portugal (${y}).`}
        data={drawData}
        description={`Série da PORDATA, com dados da DGPJ (${y}: Ministério da Justiça). Mostramos a linha real até ${f.promiseYear}, o ano da Lei Cristas. Arrasta o rato ou o dedo na zona tracejada e desenha como achas que a duração média mudou de ${f.promiseYear + 1} a ${y}; depois carrega em «Mostrar a linha real».`}
        knownUntil={f.promiseYear}
        otherSource={{ year: y, label: 'MJ' }}
        title={`A duração média caiu de ${f.courtPeak.months} meses em ${f.courtPeak.year} para ${f.courtAt(2019)} em 2019; em ${y}, estava em ${f.courtLast}`}
        yMax={drawYMax}
      />

      <div className={styles.articleBody}>
        <p>
          Nos anos 1990, uma ação de despejo demorava em média {f.court1990s[0]} a {f.court1990s[1]}{' '}
          meses; em {f.courtPeak.year} chegou aos {f.courtPeak.months}. Depois caiu:{' '}
          {f.courtAt(2016)} meses em 2016, {f.courtAt(2019)} em 2019. Em 2020, o ano da pandemia,
          foram {f.courtAt(2020)} meses; de 2021 a {y - 1}, {f.court2021to2024[0]}; em {y},{' '}
          {f.courtLast}, segundo o Ministério da Justiça, que dá o valor em meses inteiros, por isso
          a passagem de {f.court2021to2024[0]} para {f.courtLast} pode ser só arredondamento.
        </p>
        <p>
          Os números de 2014 e 2015 devem ser lidos com cuidado: a DGAJ deixou-os de fora das suas
          contas por causa dos problemas no sistema informático dos tribunais na reorganização de
          2014. E há uma segunda medida oficial, com valores mais baixos e uma descida muito menor:
          explicamos a diferença na caixa «E se medirmos de outra forma?», junto ao gráfico. O
          tamanho da queda depende da série que se escolhe.
        </p>
        <p>
          Nas ações que terminaram em 2019, a duração média foi de {f.courtAt(2019)} meses; nas de{' '}
          {y}, de {f.courtLast}. A Fernanda não pode contar com nenhum dos dois: são médias de
          processos que já acabaram, não uma previsão para um caso novo. As descidas e subidas
          coincidem com mudanças da lei, com a reorganização dos tribunais e com a pandemia, mas os
          dados não permitem dizer qual pesou o quê.
        </p>

        <h2 className={styles.sectionHeading} id="quantos">
          4. Quantos despejos há, afinal?
        </h2>
        <p>
          <a href={evictionsSources.idealista.url} rel="noreferrer" target="_blank">
            O idealista noticiou
          </a>{' '}
          um aumento de mais de {pressClaims.idealistaRisePct}% nos títulos de desocupação de{' '}
          {pressClaims.idealistaYear} face a {pressClaims.idealistaYear - 1}.{' '}
          <a href={evictionsSources.dn2024a.url} rel="noreferrer" target="_blank">
            «Pedidos de despejo aumentam {pressClaims.dnRisePct}%»
          </a>
          , escreveu o DN/Dinheiro Vivo em 2024. Cada notícia compara um ano com o anterior. Com a
          série toda, a história muda.
        </p>
      </div>

      <GuessQuiz
        actual={f.requests(y)}
        answer={`Quase metade a menos: ${int(f.requests(y))}, menos ${pct(f.requestsVsPeak)} do que em ${f.requestsPeak.year}. Face a ${y - 1}, foram mais ${formatDecimal(f.requestsVsLastYear)}%.`}
        options={[
          { label: 'Quase o dobro', value: f.requestsPeak.value * 2 },
          { label: 'Mais ou menos os mesmos', value: f.requestsPeak.value },
          { label: 'Quase metade a menos', value: f.requestsPeak.value / 2 },
        ]}
        question={`Em ${f.requestsPeak.year} entraram ${int(f.requestsPeak.value)} pedidos de despejo no balcão, o máximo dos anos com dados. E em ${y}?`}
      />

      <EvictionCountsChart
        breakAt={courtSeriesBreak}
        caption={`Pedidos = requerimentos de procedimento especial de despejo no Balcão Nacional do Arrendamento (BNA) até 15 de fevereiro de 2024 e no Balcão do Arrendatário e do Senhorio (BAS) depois; incluem arrendamentos não habitacionais. Ações findas = ações de despejo que terminaram nos tribunais de 1.ª instância, de habitação, comércio e prédios rústicos. Em ${courtSeriesBreak} a DGPJ mudou a forma de recolher os dados: os valores de antes e de depois não são exatamente comparáveis. Em ${y}, o Ministério da Justiça dá ${int(f.courtEndedMj)} ações findas, mais ${formatDecimal(f.courtEndedMjGap)}% do que os dados abertos. Os valores estão nas tabelas «Balcão: pedidos e resultados» e «Tribunais: ações findas» do separador Dados. Fontes: DGAJ, Relatório 2018 do BNA; Ministério da Justiça, DGAJ e IGFEJ citados pelo Público, Jornal de Negócios e DN; DGPJ, dados abertos.`}
        counter={f.requestSeries}
        counterDescription={`Pedidos por ano: ${f.requestSeries.map((row) => `${row.year}: ${row.value === null ? 'sem dados' : int(row.value)}${row.alternative ? ` (ou ${int(row.alternative)})` : ''}`).join('; ')}.`}
        counterLabelled={[f.requestsPeak.year, y]}
        counterTitle={`Balcão: pedidos de despejo, ${f.requestSeries[0]!.year}–${y}`}
        court={courtYears}
        courtDescription={`Ações de despejo findas: ${courtYears.map((row) => `${row.year}: ${row.total === row.totalMax ? int(row.total) : `${int(row.total)} a ${int(row.totalMax)}`}`).join('; ')}.`}
        courtLabelled={[courtSeriesBreak - 1, y]}
        courtTitle={`Tribunais: ações de despejo findas na 1.ª instância, ${courtYears[0]!.year}–${y}`}
        description={`No balcão, ${int(f.requests(y))} pedidos em ${y}, contra ${int(f.requestsPeak.value)} em ${f.requestsPeak.year}. Nos tribunais, cerca de ${int(f.courtEnded2025About)} ações de despejo findas em ${y}, contra ${int(f.courtEnded2006)} em ${courtSeriesBreak - 1}.`}
        switchAt={switchAt}
        title={`Há menos pedidos de despejo do que há ${formatCountWord(tenYears)} anos, e muito menos ações em tribunal do que antes de ${courtSeriesBreak}`}
      />

      <div className={styles.articleBody}>
        <p>
          Em {y} entraram {int(f.requests(y))} pedidos de despejo no balcão: {pct(f.requestsVsPeak)}{' '}
          abaixo de {f.requestsPeak.year}, o ano mais alto dos que têm dados,{' '}
          {pct(f.requestsVs2019[1])} a {pct(f.requestsVs2019[0])} abaixo de 2019 e só{' '}
          {formatDecimal(f.requestsVsLastYear)}% acima de {y - 1}. Faltam anos à série (
          {years(f.missingRequestYears)}) e, de 2019 em diante, os números vêm de jornais que citam
          o Ministério da Justiça, a DGAJ ou o IGFEJ; para {y}, outra fonte dá{' '}
          {int(f.requestsAlt(y))}.
        </p>
        <p>
          O que subiu foram as desocupações pelo balcão: {int(f.vacated(y))} em {y}, mais{' '}
          {formatDecimal(f.vacatedChange)}% do que em {y - 1}. Mas partiram de um valor baixo, o de{' '}
          {y - 1}, ano em que o novo balcão começou a funcionar, e as desocupações de {y} ficaram{' '}
          {pct(f.vacatedVsTitlesPeak)} abaixo dos títulos de desocupação de {f.titlesPeak.year}, o
          ano com mais títulos dos que têm dados. Com o BAS, o caso sem oposição passou a ir sempre
          a um juiz (antes, só se o inquilino não saísse de livre vontade), por isso as
          «desocupações» de agora e os «títulos» de antes podem não medir a mesma coisa.
        </p>
        <p>
          Nos tribunais, o retrato é parecido. Antes de {courtSeriesBreak} terminavam perto de{' '}
          {int(f.courtEndedBeforeBreak)} ações de despejo por ano; em {y}, cerca de{' '}
          {int(f.courtEnded2025About)}. A conta atravessa uma mudança na recolha dos dados, por isso
          vale a ordem de grandeza, não o número exato. Desde 2013, os casos sem oposição podem ir
          ao balcão; e, segundo{' '}
          <a href={evictionsSources.dn2024b.url} rel="noreferrer" target="_blank">
            as associações de proprietários
          </a>
          , muitos senhorios optam por ir direto a tribunal. Por isso, as duas contagens não se
          somam, e menos ações em tribunal não quer dizer menos despejos. Desde 2021, as ações
          findas andam entre cerca de {int(f.courtEndedSince2021[0])} e{' '}
          {int(f.courtEndedSince2021[1])} por ano. As ações pendentes, as que ficam por decidir no
          fim do ano, estavam em {int(f.pending(2021))} em 2021, desceram para{' '}
          {int(f.pending(2022))} em 2022 e têm subido desde então, até {int(f.pending(y))} em {y},
          mais {pct(f.pendingChange)} do que em 2022.
        </p>
        <p>
          E muitos pedidos nunca chegam a título. Entre {reportFirst} e {reportLast}, o balcão
          emitiu, em cada ano, títulos de desocupação em número igual a {pctRange(f.titlesRange)}{' '}
          dos pedidos que entraram; os recusados definitivamente, como vimos, foram{' '}
          {pctRange(f.refusedRange)}. O inquilino opôs-se em {pctRange(f.oppositionRange)} dos
          pedidos. Quantas casas foram de facto entregues, o balcão não sabe: quem executa o despejo
          não é obrigado a comunicar a entrega.
        </p>
        <p>É muito ou pouco? Imagina uma rua com {int(street)} casas arrendadas.</p>
      </div>

      <RentedStreetWaffle
        caption={`Cada quadrado é uma casa arrendada. Os grupos não se somam: medem coisas diferentes (pedidos, desocupações, ações acabadas). Casas arrendadas: ${int(f.rented)} alojamentos de residência habitual arrendados ou subarrendados, segundo os Censos 2021; os despejos são de ${y}. Os pedidos no balcão incluem arrendamentos não habitacionais (cerca de um quarto em ${reportSpan}). Os valores estão na tabela «Escala» do separador Dados. Fontes: INE, Censos 2021; IGFEJ via DN; DGPJ, dados abertos; cálculos nossos.`}
        description={`Por cada ${int(street)} casas arrendadas, houve em ${y} ${dec(f.per1000.requests)} pedidos de despejo no balcão, ${dec(f.per1000.vacated)} desocupações pelo balcão e ${dec(f.per1000.court)} ações de despejo de habitação acabadas em tribunal.`}
        groups={streetGroups}
        title={`Em ${int(street)} casas arrendadas, menos de ${below(f.per1000.requests)} pedidos de despejo por ano`}
        total={street}
      />

      <div className={styles.articleBody}>
        <p>
          Nessa rua, num ano, há menos de {below(f.per1000.requests)} pedidos de despejo no balcão,{' '}
          {between(f.per1000.vacated)} desocupações pelo balcão e {between(f.per1000.court)} ações
          de despejo de habitação acabadas em tribunal. E os pedidos ainda incluem arrendamentos que
          não são de habitação, cerca de um quarto em {reportSpan}; só com casas, seriam menos. A
          conta usa as {int(f.rented)} casas arrendadas dos Censos 2021, o número mais recente que
          há.
        </p>

        <h2 className={styles.sectionHeading} id="porque">
          5. Porque se despeja?
        </h2>
        <p>
          Pensa na Ana, também inventada. Tem um contrato de um ano e paga a renda a tempo. No fim
          do contrato, o senhorio diz-lhe que não o quer renovar. Se a Ana não sair, o senhorio
          também pode pedir o despejo no balcão. Quantos pedidos achas que são como o dela?
        </p>
      </div>

      <ReasonShiftChart
        ariaDescription={reasonRows
          .map((row) =>
            'note' in row
              ? `${row.label}: ${row.note}`
              : `${row.label}: falta de pagamento ${formatDecimal(row.nonPayment)}%, oposição à renovação ${formatDecimal(row.nonRenewal)}%, outros motivos ${formatDecimal(row.other)}%`,
          )
          .join('; ')}
        caption={`Motivo invocado pelo senhorio nos pedidos de despejo entrados no balcão. A falta de pagamento inclui os atrasos longos e os atrasos curtos repetidos (Código Civil, art. 1083.º, n.º 3 e n.º 4). Até meados de 2017 bastavam ${formatCountWord(legal.moraMonthsBefore2017)} meses de rendas em atraso; desde a Lei n.º 43/2017, são ${formatCountWord(legal.moraMonths)}. ${reportLast + 1}–${y - 2} fica de fora: faltam anos, e a fonte de 2023 usa uma categoria mais larga («resolução por incumprimento do contrato»), que não se compara. Os valores estão na tabela «Motivos dos pedidos» do separador Dados. Fontes: DGAJ, Relatório 2018 do BNA; IGFEJ via DN (29/09/2026).`}
        description={`Em ${f.reasonYears.first}, ${pct(f.reasonsFirst.nonPayment)} dos pedidos no balcão eram por falta de pagamento e ${formatDecimal(f.reasonsFirst.nonRenewal)}% por oposição do senhorio à renovação. Em ${y}, ${pct(f.reasonsLast.nonPayment)} e ${pct(f.reasonsLast.nonRenewal)}.`}
        rows={reasonRows}
        sourceNote={`${reportSpan}: percentagens da DGAJ. ${y - 1}–${y}: contagens do IGFEJ na imprensa, divididas pelos pedidos do ano.`}
        title={`Entre ${reportSpan} e ${y - 1}–${y}, a falta de pagamento passou de 9 em cada 10 pedidos de despejo para menos de 2 em cada 3; a oposição à renovação, de ${pct(f.nonRenewalRange.report[0])} a ${pct(f.nonRenewalRange.report[1])} para 1 em cada 4`}
      />

      <div className={styles.articleBody}>
        <p>
          Mais de {shareInWords(f.reasonsLast.nonRenewal)} pedidos, em {y}, é como o da Ana.
        </p>
        <p>
          Em {f.reasonYears.first}, a falta de pagamento era o fundamento de{' '}
          {pct(f.reasonsFirst.nonPayment)} dos pedidos de despejo no balcão e a oposição do senhorio
          à renovação de {formatDecimal(f.reasonsFirst.nonRenewal)}%. Em {y}, eram{' '}
          {pct(f.reasonsLast.nonPayment)} e {pct(f.reasonsLast.nonRenewal)}. Nos tribunais vê-se o
          mesmo sentido: nas ações de despejo de habitação, as que não eram por falta de pagamento
          passaram de {pct(f.courtOtherReason[2007])} em 2007 para {pct(f.courtOtherReason[2025])}{' '}
          em {y}.
        </p>
        <p>
          A mudança coincide com as leis de 2017 e 2019 e com a pandemia. Em 2017, a lei voltou a
          exigir {formatCountWord(legal.moraMonths)} meses de rendas em atraso para pôr fim ao
          contrato (antes eram {formatCountWord(legal.moraMonthsBefore2017)}), e em 2019 mudou os
          prazos dos contratos e da renovação. Os dados não permitem dizer que foram elas a causar a
          mudança. A subida do prazo de mora de {formatCountWord(legal.moraMonthsBefore2017)} para{' '}
          {formatCountWord(legal.moraMonths)} meses, por si só, deixa de fora alguns atrasos que
          antes davam direito a pedir o despejo.
        </p>

        <aside aria-labelledby="limites-title" className={styles.scopeAside} id="limites">
          <h2 id="limites-title">O que estes números não dizem</h2>
          <ul>
            <li>
              <strong>Não há mediana do despejo.</strong> Para o balcão e para as ações de despejo
              em tribunal, não encontrámos nenhuma fonte oficial que publique a mediana: só médias.
            </li>
            <li>
              <strong>Não calculamos medianas exatas.</strong> Os escalões de duração da DGPJ só
              dizem em que intervalo cai a mediana, e só para os processos de ação especial
              (oposições e incidentes) que o balcão leva a tribunal (em {reportSpan}, uma minoria
              dos pedidos). Por isso usamos percentagens (quantos acabam em {firstBand} meses,
              quantos passam de um ano), que vêm diretamente dos dados.
            </li>
            <li>
              <strong>Os tempos são de processos que acabaram.</strong> Uma média de processos
              findos num ano não é uma previsão para um caso que começa nesse ano; num ano com
              poucas entradas, os que acabam são sobretudo os mais antigos.
            </li>
            <li>
              <strong>Os dois tempos medem percursos diferentes.</strong> Os {f.counterDays} dias do
              balcão vão do pedido à desocupação ou a outro fim do procedimento; não se sabe que
              anos cobrem nem se contam os pedidos recusados. Os {courtAverageText} do tribunal
              acabam na sentença, antes da entrega da casa.
            </li>
            <li>
              <strong>Há duas medidas oficiais da duração em tribunal</strong>, e dão valores
              diferentes para os mesmos anos (por exemplo, {f.courtAt(2016)} ou{' '}
              {formatInteger(round(f.dgaj.find((row) => row.year === 2016)!.months, 0))} meses em
              2016). Usamos a série longa, da PORDATA.
            </li>
            <li>
              <strong>Não se sabe quantos despejos se concretizam.</strong> O balcão nem sempre
              recebe a comunicação da entrega da casa. O DN somou registos do balcão e escreveu «
              {pressClaims.dnThousandsPerYear} mil despejos por ano»; esses registos não são
              despejos concretizados e a soma pode contar o mesmo caso duas vezes.
            </li>
            <li>
              <strong>À série do balcão faltam anos</strong> ({years(f.missingRequestYears)}), e de
              2019 em diante os números vêm da imprensa.
            </li>
            <li>
              <strong>As fontes nem sempre batem certo.</strong> Em {y}, {int(f.requests(y))} ou{' '}
              {int(f.requestsAlt(y))} pedidos no balcão; {int(f.courtEndedMj)} ações findas em
              tribunal, segundo o Ministério da Justiça, ou {int(f.courtEnded2025[0])} a{' '}
              {int(f.courtEnded2025[1])}, segundo os dados abertos.
            </li>
            <li>
              <strong>Não se pode atribuir as subidas e descidas às leis nem à pandemia.</strong>{' '}
              Coincidem no tempo; os dados não isolam nenhum efeito.
            </li>
            <li>
              <strong>O arrendamento informal fica de fora.</strong> As associações de inquilinos
              dizem que há um mercado ilegal e contratos em falta, e que esses casos não entram
              nestes números; não há dados sobre isso.
            </li>
          </ul>
        </aside>

        <h2 className={styles.sectionHeading} id="tu">
          6. E isto mexe contigo porquê?
        </h2>
        <p>
          Porque a lei pode mudar outra vez, e a promessa é a mesma de {f.promiseYear}: despejar
          mais depressa. A nosso ver, para saber se uma lei nova encurta os despejos, é preciso
          medir o tempo até à entrega da casa, e não só a média: também a mediana e a cauda dos
          casos mais longos. Hoje, nas fontes oficiais que encontrámos, só há médias, e só uma delas
          chega à desocupação, misturada com outros finais.
        </p>
        <p>
          Para o Joaquim, o número que interessa é o dia em que volta a ter a chave, e nenhuma fonte
          o isola: os {f.counterDays} dias do balcão vão até à desocupação ou a outro fim do
          procedimento. Para a Fernanda, os {f.courtLast} meses são só até à sentença. Para a Ana, o
          despejo não vem de uma dívida: vem do fim do contrato, como{' '}
          {shareInWords(f.reasonsLast.nonRenewal)} pedidos no balcão. E para quem ouve dizer que
          despejar é impossível: em {y}, o balcão registou {int(f.vacated(y))} desocupações.
        </p>

        <aside aria-labelledby="parte-tres-title" className={styles.scopeAside}>
          <h2 id="parte-tres-title">Continua na parte 3</h2>
          <p>
            Na <Link href="/publicacoes/lei-das-rendas">parte 1</Link> vimos o que sobrou da Lei
            Cristas; aqui, quantos despejos há e quanto demoram. Na parte 3, as rendas antigas:
            quantos contratos anteriores a 1990, como o da D. Amélia, ainda existem e quanto pagam.
          </p>
        </aside>

        <section aria-labelledby="summary-title" className={styles.summaryBox}>
          <h2 id="summary-title">Em resumo</h2>
          <ul>
            <li>
              Despejar demora, em média, cerca de {counterMonthsRounded} meses pelo balcão (
              {f.counterDays} dias, do pedido ao fim do procedimento) e cerca de um ano em tribunal
              ({courtAverageText}, só até à sentença). São médias e medem percursos diferentes; não
              encontrámos nenhuma fonte oficial que publique a mediana.
            </li>
            <li>
              Numa parte do caminho, os processos de ação especial (oposições e incidentes) que o
              balcão envia a tribunal (em {reportSpan}, uma minoria dos pedidos), mais de metade
              acaba em {firstBand} meses ou menos na maioria dos anos; em 2020 e 2021, a fatia dos
              que passam de um ano foi maior, e os dados não dizem porquê.
            </li>
            <li>
              Há cerca de {int(Math.round(f.requests(y) / 100) * 100)} pedidos de despejo por ano no
              balcão e outras tantas ações nos tribunais: menos do que em {f.requestsPeak.year} no
              balcão e muito menos do que antes de {courtSeriesBreak} nos tribunais, menos de{' '}
              {below(f.per1000.requests)} pedidos por cada {int(street)} casas arrendadas.
            </li>
          </ul>
        </section>

        <TabNote slug={evictionsPost.slug} tab="metodo">
          Que números usámos, o que mede cada um, como lemos os escalões de duração e o que os dados
          não permitem dizer.
        </TabNote>
      </div>

      <section aria-labelledby="sources-title" className={styles.sources}>
        <h2 id="sources-title">Fontes</h2>
        <ul>
          {Object.values(evictionsSources).map((source) => (
            <li key={source.url}>
              <a href={source.url} rel="noreferrer" target="_blank">
                {source.label}
              </a>
            </li>
          ))}
          <li>
            A Lei Cristas, o acordo PSD–Chega e a Proposta de Lei n.º 103/XVII:{' '}
            <Link href="/publicacoes/lei-das-rendas">parte 1 desta série</Link>.
          </li>
        </ul>
        <p>Dados consultados a 23 de novembro de 2026.</p>
        <p>
          Este artigo foi escrito e programado maioritariamente por {evictionsPost.byline.ai} (IA).
          A orientação e a revisão são de {evictionsPost.byline.editor}. Não é aconselhamento
          jurídico e pode ter erros: se encontrares algum, diz-nos.{' '}
          <Link href="/sobre#como-fazemos">Saber mais sobre como são feitos os artigos</Link>.
        </p>
      </section>
    </>
  )
}
