import Link from 'next/link'

import { AiByline } from '@/components/article/AiByline'
import { GuessQuiz } from '@/components/article/GuessQuiz'
import { HeroCounter } from '@/components/article/HeroCounter'
import { TabNote } from '@/components/article/TabNote'
import { describeRentBands, type RentSplitBar } from '@/lib/charts/create-rent-bands-chart'
import { blueRamp, chartColors } from '@/lib/charts/theme'
import { formatCountWord, formatDecimal, formatInteger, formatPct } from '@/lib/format'
import { bandRangeText, shortBandLabel } from '@/lib/oldrents/oldrents'
import { articleMetadata } from '@/lib/social/metadata'

import { consultedText, figures, oldRentsPost, oldRentsSources } from './article-data'
import {
  amelia,
  bill,
  cutoffYear,
  governmentEstimates,
  planappStudy,
  pressClaims,
  proofPeriod,
  quizDistractors,
  rules,
} from './context-data'
import { OldContractsStreets, type OldStreet, type StreetKeyItem } from './OldContractsStreets'
import local from './OldRents.module.css'
import { RentBandsChart } from './RentBandsChart'
import styles from '../../page.module.css'

export const metadata = articleMetadata(oldRentsPost)

const f = figures
const int = formatInteger
/** Percentagem com uma casa decimal: «16,4%». */
const pct = (value: number) => formatPct(value, 1)
const euros = (value: number) => `${int(value)} euros`
/** Milhares como circulam nas notícias: «130 mil». */
const thousands = (value: number) => `${int(value / 1000)} mil`
/** «130 mil», a partir de um número já em milhares. */
const mil = (value: number) => `${int(value)} mil`
const one = formatCountWord(1, { feminine: true })
const est = governmentEstimates

// Textos que se repetem.
const recentSpan = f.recentSpan
const proofSpan = `${proofPeriod.from} e ${proofPeriod.to}`
const proofSpanDash = `${proofPeriod.from}–${proofPeriod.to}`
/** Anos do período dos pedidos, contados os dois extremos: «dez». */
const proofYearsWord = formatCountWord(proofPeriod.to - proofPeriod.from + 1)
const protectedText = `${rules.protectedAge} ou mais anos ou com deficiência (incapacidade de ${rules.protectedDisabilityPct}% ou mais)`
const [estLow, estHigh] = [est.lusa.from, est.lusa.to]
const estimatesText = `${int(estLow / 1000)} a ${thousands(estHigh)}`

// V1: duas ruas de 100 casas, uma por censo.
const streetTotal = 100
const streetColumns = 10
const street = (year: number, count: number, rented: number, share: number): OldStreet => ({
  key: String(year),
  heading: `Censos ${year}`,
  groups: [
    {
      value: share,
      label: `${formatDecimal(share)} casas`,
      kind: 'solid',
      color: chartColors.primary,
    },
  ],
  count: `${int(count)} de ${int(rented)} casas arrendadas`,
  label: `Censos ${year}: em cada ${streetTotal} casas arrendadas, ${formatDecimal(share)} tinham contrato até ${cutoffYear} (${int(count)} de ${int(rented)}).`,
})
const streets = [
  street(f.firstYear, f.count2011, f.rented2011, f.share2011),
  street(f.lastYear, f.count2021, f.rented2021, f.share2021),
]
const streetLegend: StreetKeyItem[] = [
  {
    label: `Casas com contrato celebrado até ${cutoffYear}`,
    color: chartColors.primary,
    kind: 'solid',
  },
  { label: 'Outras casas arrendadas', color: chartColors.grid, kind: 'base' },
]

// V2: duas ruas de 100 casas; a segunda amplia as casas com senhorio privado da primeira.
/** As casas com senhorio privado, nas duas ruas (a cor que passa de uma para a outra). */
const privateColor = blueRamp[1]
const breakdownStreets: OldStreet[] = [
  {
    key: 'v2-todas',
    heading: `Em cada ${streetTotal} casas com contrato até ${cutoffYear}`,
    groups: [
      {
        value: f.privateShare,
        label: `${formatDecimal(f.privateShare)} casas`,
        kind: 'solid',
        color: privateColor,
      },
    ],
    legend: [
      {
        label: `senhorio privado: ${int(f.privateLandlord)} casas`,
        color: privateColor,
        kind: 'solid',
      },
      {
        label: `senhorio público ou sem fins lucrativos: ${int(f.publicOrNonprofit)} casas (${formatDecimal(f.publicShare)} em ${streetTotal})`,
        color: chartColors.grid,
        kind: 'base',
      },
    ],
    label: `Em cada ${streetTotal} das ${int(f.count2021)} casas com contrato até ${cutoffYear}, ${formatDecimal(f.privateShare)} têm senhorio privado (${int(f.privateLandlord)}) e ${formatDecimal(f.publicShare)} senhorio público ou sem fins lucrativos (${int(f.publicOrNonprofit)}).`,
  },
  {
    key: 'v2-privado',
    heading: `Em cada ${streetTotal} dessas com senhorio privado`,
    groups: [
      {
        value: f.rabcShareOfPrivate,
        label: `até ${formatDecimal(f.rabcShareOfPrivate)} casas`,
        kind: 'hatch',
        color: chartColors.primary,
      },
      { value: streetTotal - f.rabcShareOfPrivate, label: '', kind: 'solid', color: privateColor },
    ],
    legend: [
      {
        label: `inquilinos que pediram o comprovativo de baixo rendimento pelo menos uma vez, ${proofSpanDash}: até ${int(f.rabcPrivate)} (pessoas; as casas são no máximo isto)`,
        color: chartColors.primary,
        kind: 'hatch',
      },
      {
        label: 'sem pedido registado: transitaram ou não, não se sabe',
        color: privateColor,
        kind: 'solid',
      },
    ],
    label: `Das ${int(f.privateLandlord)} casas com senhorio privado, ${int(f.rabcPrivate)} inquilinos pediram o comprovativo de baixo rendimento pelo menos uma vez entre ${proofSpan}. Como são pessoas, as casas com pedido são no máximo ${formatDecimal(f.rabcShareOfPrivate)} em cada ${streetTotal}; nas outras, não há pedido registado e não se sabe se transitaram.`,
  },
]

// V3: a renda em 2021, em quatro grupos de escalões, uma barra de 100% por grupo de contratos.
const rentBar = (
  title: string,
  groups: RentSplitBar['groups'],
  below200: number,
  median: string,
): RentSplitBar => ({
  title,
  groups,
  below: { share: below200, text: `${pct(below200)} abaixo de ${f.thresholds.high} €` },
  medianText: `mediana: ${shortBandLabel(median)}`,
})
const rentBars: RentSplitBar[] = [
  rentBar(`Contratos até ${cutoffYear}`, f.oldGroups, f.below200.old, f.medianOld),
  rentBar(`Contratos de ${recentSpan}`, f.recentGroups, f.below200.recent, f.medianRecent),
]
/** «Quase 4 em cada 5»: 78,9% arredondado a quintos. */
const fifths = Math.round(f.below200.old / 20)

export default function RendasAntigasPage() {
  return (
    <>
      <HeroCounter
        fractionDigits={0}
        label={`casas arrendadas tinham, nos Censos ${f.lastYear}, um contrato celebrado em ${cutoffYear} ou antes. Quantas continuam fora do regime novo, nenhuma estatística oficial diz.`}
        source={`Fonte: INE, Censos ${f.lastYear}.`}
        value={f.count2021}
      />

      <nav aria-label="Índice do artigo" className={styles.tableOfContents}>
        <p className={styles.kicker}>Neste artigo</p>
        <ol>
          <li>
            <a href="#quantos">Quantos são?</a>
          </li>
          <li>
            <a href="#congeladas">São todos rendas congeladas?</a>
          </li>
          <li>
            <a href="#quanto-pagam">Quanto pagam?</a>
          </li>
          <li>
            <a href="#tu">E porque é que isto te interessa?</a>
          </li>
        </ol>
      </nav>

      <div className={styles.articleBody}>
        <p className={local.seriesNote}>
          Este é o último de três artigos sobre a lei das rendas. O primeiro foi sobre{' '}
          <Link href="/publicacoes/lei-das-rendas">o que sobrou da Lei Cristas</Link>; o segundo,
          sobre{' '}
          <Link href="/publicacoes/lei-das-rendas-despejos">
            quantos despejos há e quanto demoram
          </Link>
          . Hoje: as rendas antigas.
        </p>
        <p>
          Em {pressClaims.lusa.when}, a{' '}
          <a href={oldRentsSources.lusa2023.url} rel="noreferrer" target="_blank">
            Lusa
          </a>{' '}
          contava «{pressClaims.lusa.quotedCount} contratos de arrendamento habitacional anteriores
          a {cutoffYear}» entre as rendas «que se encontram congeladas», fora do Novo Regime do
          Arrendamento Urbano (NRAU), o regime novo, de {rules.nrau.year}. Em {pressClaims.dn.when},
          uma legenda do{' '}
          <a href={oldRentsSources.dn.url} rel="noreferrer" target="_blank">
            DN
          </a>{' '}
          arriscava: «Existirão cerca de {mil(pressClaims.dn.thousands)} arrendamentos habitacionais
          com rendas congeladas». Os números mudam, a ideia fica: contrato anterior a {cutoffYear}{' '}
          seria renda congelada.
        </p>
        <p>
          O número de partida é oficial, mas conta datas, não regimes: os Censos perguntam pela
          época do contrato em vigor, «independentemente das posteriores atualizações do valor da
          renda».
        </p>
        <p>
          Voltamos à D. Amélia, a inquilina inventada das partes anteriores. Arrenda a mesma casa em{' '}
          {amelia.city} desde {amelia.contractYear}. Em {amelia.replyMonth}, respondeu à senhoria, a{' '}
          {amelia.landlord}, a invocar baixo rendimento, e o contrato nunca passou ao regime novo.
          Quantas casas estão como a dela?
        </p>

        <h2 className={styles.sectionHeading} id="quantos">
          1. Quantos são?
        </h2>
        <p>Que parte das casas arrendadas tinha, em {f.lastYear}, um contrato destes?</p>
        <p>
          Cerca de {one} em cada {formatCountWord(f.oneInN2021)}. Nos Censos {f.lastYear},{' '}
          {int(f.count2021)} casas arrendadas (as que são a residência habitual de quem lá vive)
          tinham contrato de {cutoffYear} ou anterior: {pct(f.share2021)}. Dez anos antes, nos
          Censos {f.firstYear}, eram {pct(f.share2011)}, mais de {one} em cada{' '}
          {formatCountWord(f.oneInN2011)}.
        </p>
      </div>

      <OldContractsStreets
        caption={`Casas arrendadas = alojamentos familiares clássicos arrendados de residência habitual. Conta-se a data do contrato em vigor, não o regime legal. Cada rua tem ${streetTotal} casas, mas a de ${f.lastYear} representa mais casas do que a de ${f.firstYear}: o total de casas arrendadas cresceu ${pct(f.rentedGrowthPct)}. A descida não tem uma causa medida: o INE não diz porque deixaram de ser declarados estes contratos. Fontes: INE, Censos ${f.firstYear} (indicador 0006333) e Censos ${f.lastYear} (indicador 0012508); cálculos nossos. Os valores estão na tabela «Contratos até ${cutoffYear}, ${f.firstYear} e ${f.lastYear}» do separador Dados.`}
        columns={streetColumns}
        description={`Em ${f.firstYear}, ${int(f.count2011)} das ${int(f.rented2011)} casas arrendadas tinham contrato celebrado até ${cutoffYear} (${pct(f.share2011)}). Em ${f.lastYear}, ${int(f.count2021)} das ${int(f.rented2021)} (${pct(f.share2021)}).`}
        legend={streetLegend}
        streets={streets}
        title={`Em ${f.firstYear}, ${f.per100.y2011} em cada ${streetTotal} casas arrendadas tinham contrato até ${cutoffYear}. Em ${f.lastYear}, ${f.per100.y2021}`}
        total={streetTotal}
      />

      <div className={styles.articleBody}>
        <p>
          Em dez anos, deixaram de aparecer nos Censos {int(f.lost)} destes contratos,{' '}
          {pct(f.lostPct)} a menos. No mesmo tempo, o total de casas arrendadas cresceu{' '}
          {pct(f.rentedGrowthPct)}. Por isso o peso dos contratos antigos caiu para menos de metade.
        </p>
        <p>
          Porquê, os dados não dizem. O INE não separa quem morreu, quem foi para um lar, quem
          comprou a casa, quem acabou o contrato ou quem fez um contrato novo com o mesmo senhorio.
          As duas contagens são comparáveis: a mesma pergunta, as mesmas definições e o mesmo corte
          em {cutoffYear} (pormenores no Método).
        </p>
        <p>
          Mas {f.lastYear} é a última contagem. Quantos contratos destes existem hoje, nenhuma
          estatística oficial diz. Em {est.month} de {est.year}, o Governo deu duas estimativas que
          não batem uma com a outra. A {est.minister.day} de {est.month}, o ministro das
          Infraestruturas e Habitação, {est.minister.name}, disse no Parlamento que seriam cerca de{' '}
          {thousands(est.minister.value)}, segundo o{' '}
          <a href={oldRentsSources.negocios.url} rel="noreferrer" target="_blank">
            Jornal de Negócios
          </a>
          . E, a {est.lusa.day} de {est.month}, o Governo, em respostas à{' '}
          <a href={oldRentsSources.lusa2026.url} rel="noreferrer" target="_blank">
            Lusa
          </a>
          , deu outra: o universo deve rondar «{est.lusa.quote}». Nenhuma diz como foi feita.
        </p>
        <p>
          Na nossa história, a D. Amélia ficou. Em {f.lastYear}, seria uma das {int(f.count2021)}.
        </p>

        <h2 className={styles.sectionHeading} id="congeladas">
          2. São todos rendas congeladas?
        </h2>
        <p>
          Primeira pista: nem todos têm um senhorio como a {amelia.landlord}. Segundo um estudo da
          PlanAPP de {planappStudy.when}, com o INE e a Autoridade Tributária (AT),{' '}
          {int(f.publicOrNonprofit)} destas casas ({pct(f.publicShare)}) são de entidades públicas
          ou sem fins lucrativos; {int(f.privateLandlord)} têm senhorio privado.
        </p>
        <p>
          Segunda pista: um contrato que passou ao regime novo mantém a data antiga nos Censos.
          Quantos passaram, nenhum número oficial diz.
        </p>
        <p>
          Terceira pista: há papéis. Desde {rules.proofFromYear}, quando o senhorio queria passar um
          destes contratos para o NRAU, o inquilino podia invocar baixo rendimento, com um
          comprovativo das Finanças pedido todos os anos. Com ele, a passagem ficava adiada; desde a{' '}
          {rules.noTransitionLaw}, o contrato já não transita. «Baixo rendimento» é o nome da lei,
          não um retrato de pobreza: segundo a PlanAPP, o limiar inclui a larga maioria dos
          rendimentos dos agregados portugueses.
        </p>
        <p>
          Os inquilinos com {protectedText} também não transitam e invocam essa condição sem
          comprovativo. Quantos são, os dados das Finanças não contam.
        </p>
        <p>Então, quantos pediram o comprovativo?</p>
      </div>

      <GuessQuiz
        actual={f.rabcShareOfPrivate}
        answer={`Menos de um em cada cinco: no máximo ${pct(f.rabcShareOfPrivate)}. Foram ${int(f.rabcPrivate)} inquilinos. Como uma casa pode ter mais de um inquilino, as casas com pedido não passam de ${int(f.rabcPrivate)}, ${pct(f.rabcShareOfPrivate)} das ${int(f.privateLandlord)}.`}
        options={[
          { label: 'Quase todos', value: quizDistractors.proof.almostAll },
          { label: 'Cerca de metade', value: quizDistractors.proof.half },
          { label: 'Menos de um em cada cinco', value: Math.round(f.rabcShareOfPrivate) },
        ]}
        question={`Dos ${int(f.privateLandlord)} contratos até ${cutoffYear} com senhorio privado, que parte tem inquilinos que pediram às Finanças, pelo menos uma vez entre ${proofSpan}, o comprovativo de baixo rendimento?`}
      />

      <OldContractsStreets
        caption={`Os ${int(f.count2021)} e os ${int(f.privateLandlord)} são casas; os ${int(f.rabcPrivate)} são pessoas que pediram o comprovativo às Finanças pelo menos uma vez entre ${proofSpan} e estavam nos Censos ${f.lastYear} com contrato anterior a ${cutoffYear} e senhorio privado. Uma casa pode ter mais de um inquilino, por isso as casas com pedido são, no máximo, ${pct(f.rabcShareOfPrivate)}. Quem está protegido por ter ${rules.protectedAge} ou mais anos ou deficiência não aparece nestes dados. Não pedir o comprovativo não quer dizer que o contrato tenha passado ao regime novo: ninguém contou quantos passaram. Fonte: PlanAPP, «Contratos de arrendamento anteriores ao Regime de Arrendamento Urbano», ${planappStudy.when}, com dados do INE e da AT. Os valores estão na tabela «Estudo da PlanAPP» do separador Dados.`}
        columns={streetColumns}
        description={`Das ${int(f.count2021)} casas com contrato até ${cutoffYear}, ${int(f.privateLandlord)} têm senhorio privado. Dos inquilinos dessas casas, ${int(f.rabcPrivate)} pediram às Finanças, pelo menos uma vez entre ${proofSpan}, o comprovativo de baixo rendimento.`}
        streets={breakdownStreets}
        title="A maioria das casas antigas de senhorio privado não tem pedido de comprovativo"
        total={streetTotal}
        zoom
      />

      <div className={styles.articleBody}>
        <p>
          Menos de um em cada cinco: {int(f.rabcPrivate)} inquilinos com senhorio privado pediram o
          comprovativo pelo menos uma vez entre {proofSpan}, uma soma de {proofYearsWord} anos e não
          um retrato de hoje. Como uma casa pode ter mais de um inquilino, as casas com pedido são
          no máximo {pct(f.rabcShareOfPrivate)} das {int(f.privateLandlord)}.
        </p>
        <p>
          E os outros já pagam renda de mercado? Não necessariamente: a transição dependia de o
          senhorio a iniciar, avisa a PlanAPP. Nem «congelada» é a palavra certa: desde{' '}
          {rules.noTransitionYear}, a lei diz expressamente que o senhorio pode atualizar estas
          rendas todos os anos pelo coeficiente de atualização, calculado a partir da inflação.
        </p>
        <p>
          A D. Amélia tem o perfil dos {int(f.rabcPrivate)}. Segundo o estudo, dos{' '}
          {int(f.rabcTotal)} que pediram o comprovativo (os {int(f.rabcPrivate)} e mais{' '}
          {int(f.rabcPublic)} com senhorio público), {pct(f.rabcOver70)} têm mais de{' '}
          {planappStudy.overAge} anos. É o retrato de quem pediu, não de todos os contratos antigos.
        </p>

        <h2 className={styles.sectionHeading} id="quanto-pagam">
          3. Quanto pagam?
        </h2>
        <p>As rendas antigas têm fama de baixas. Quão baixas? Antes do gráfico, um palpite.</p>
      </div>

      <GuessQuiz
        actual={f.below200.old}
        answer={`Quase ${formatCountWord(fifths)} em cada cinco: ${pct(f.below200.old)}. Nos contratos celebrados entre ${recentSpan.replace('–', ' e ')}, ${pct(f.below200.recent)}.`}
        options={[
          { label: 'Cerca de um quarto', value: quizDistractors.rent.quarter },
          { label: 'Cerca de metade', value: quizDistractors.rent.half },
          {
            label: `Quase ${formatCountWord(fifths)} em cada cinco`,
            value: Math.round(f.below200.old),
          },
        ]}
        question={`Em ${f.lastYear}, que parte dos contratos de arrendamento celebrados até ${cutoffYear} tinha uma renda abaixo de ${euros(f.thresholds.high)} por mês?`}
      />

      <RentBandsChart
        ariaDescription={describeRentBands(rentBars)}
        bandHeading="Renda mensal"
        bars={rentBars}
        caption={`Renda mensal declarada nos Censos ${f.lastYear}, em euros de ${f.lastYear}, com os ${f.oldBands.length} escalões do INE juntados em ${formatCountWord(f.oldGroups.length)} grupos. Percentagem dos contratos de cada grupo; o triângulo marca o meio dos contratos (a mediana) e o escalão onde cai. Inclui os contratos com senhorio público ou sem fins lucrativos (o INE não separa o senhorio neste quadro), por isso não se pode dizer quanto das rendas baixas é renda social. Fonte: INE, Censos ${f.lastYear} (indicador 0012508); cálculos nossos. Os valores dos ${f.oldBands.length} escalões estão na tabela «Renda em ${f.lastYear}» do separador Dados.`}
        description={`Em ${f.lastYear}, ${pct(f.below200.old)} dos contratos até ${cutoffYear} pagavam menos de ${euros(f.thresholds.high)} por mês e ${pct(f.below100.old)} menos de ${euros(f.thresholds.low)}. Nos contratos de ${recentSpan}, ${pct(f.below200.recent)} e ${pct(f.below100.recent)}.`}
        title={`Quase ${fifths} em cada 5 contratos até ${cutoffYear} pagavam menos de ${euros(f.thresholds.high)} por mês. Nos de ${recentSpan}, 1 em cada ${f.recentOneInN}`}
      />

      <div className={styles.articleBody}>
        <p>
          Quase {formatCountWord(fifths)} em cada cinco: {pct(f.below200.old)} dos contratos até{' '}
          {cutoffYear} pagavam menos de {euros(f.thresholds.high)} por mês; nos contratos de{' '}
          {recentSpan.replace('–', ' a ')}, {pct(f.below200.recent)}. Abaixo de{' '}
          {euros(f.thresholds.low)}, ficava quase metade dos antigos ({pct(f.below100.old)}) e menos
          de {Math.ceil(f.below100.recent)} em cada {streetTotal} dos recentes (
          {pct(f.below100.recent)}). O contrato do meio, a mediana, pagava entre{' '}
          {bandRangeText(f.medianOld)} nos antigos e entre {bandRangeText(f.medianRecent)} nos
          recentes.
        </p>
        <p>
          Três cuidados. São rendas declaradas por quem respondeu aos Censos, em euros de{' '}
          {f.lastYear}, e o INE só publica escalões, por isso não há uma renda média publicada para
          todos estes contratos. As rendas baixas incluem as casas de senhorios públicos ou sem fins
          lucrativos, e não se pode dizer quanto delas é renda social. E não dá para saber se estas
          rendas subiram desde {f.firstYear}: os euros de {f.firstYear} não são os de {f.lastYear},
          e em dez anos saíram {pct(f.lostPct)} dos contratos, não ao acaso.
        </p>
        <p>
          E a D. Amélia? Não lhe damos uma renda: é inventada, e para o grupo dela só há uma média.
          Os {int(f.rabcPrivate)} que pediram o comprovativo pagavam, em média,{' '}
          {formatDecimal(f.averageRent, 2)} euros por mês, numa estimativa da PlanAPP feita a partir
          dos escalões dos Censos.
        </p>

        <h2 className={styles.sectionHeading} id="tu">
          4. E porque é que isto te interessa?
        </h2>
        <p>
          Porque o número volta sempre que se discutem as rendas antigas. Voltou quando o Governo
          aprovou, em {pressClaims.compensation.when}, uma{' '}
          <a href={oldRentsSources.compensation.url} rel="noreferrer" target="_blank">
            compensação aos senhorios
          </a>{' '}
          de rendas anteriores a {cutoffYear}. E volta agora com a proposta de lei em que o Governo
          pede ao Parlamento autorização para alterar o NRAU: foi aprovada na generalidade a{' '}
          {bill.approvedOn} e, a {bill.statusAsOf}, está na comissão, na fase de especialidade.
          {/* EDITOR: confirmar o estado da Proposta de Lei n.º 103/XVII à data de publicação; se tiver mudado, esta frase muda (bill em context-data.ts). */}
        </p>
        <p>
          Quando leres que há {mil(pressClaims.eco.thousands)}, {mil(f.privateThousands)} ou{' '}
          {mil(pressClaims.dn.thousands)} rendas congeladas, lembra-te do que esse número conta:
          casas com contrato celebrado até {cutoffYear}, em {f.lastYear}. Lá dentro há casas de
          senhorios públicos, contratos que já podem ter passado ao regime novo,{' '}
          {int(f.rabcPrivate)} inquilinos que pediram o comprovativo de baixo rendimento e um número
          desconhecido de inquilinos protegidos pela idade ou pela deficiência. Qualquer política
          para estes contratos, para inquilinos como a D. Amélia ou para senhorias como a{' '}
          {amelia.landlord}, parte de um número que não encontrámos publicado: quantos continuam, de
          facto, fora do regime novo. E as estimativas do Governo, de quantos contratos anteriores a{' '}
          {cutoffYear} existem hoje, não dizem como foram feitas.
        </p>

        <aside aria-labelledby="serie-title" className={styles.scopeAside}>
          <h2 id="serie-title">A série acaba aqui</h2>
          <p>
            Este foi o último de três artigos sobre a lei das rendas. Na{' '}
            <Link href="/publicacoes/lei-das-rendas">parte 1</Link> vimos o que sobrou da Lei
            Cristas; na <Link href="/publicacoes/lei-das-rendas-despejos">parte 2</Link>, quantos
            despejos há e quanto demoram; aqui, quantos contratos como o da D. Amélia ainda existiam
            e quanto pagavam. A história dela acaba onde acabam os dados: em {f.lastYear}, seria um
            dos {int(f.count2021)} contratos antigos e uma das {int(f.rabcPrivate)} pessoas que
            pediram o comprovativo de baixo rendimento. Depois disso, nenhuma estatística oficial a
            acompanha; há só estimativas do Governo de quantos contratos anteriores a {cutoffYear}{' '}
            existem hoje, sem método publicado.
          </p>
        </aside>

        <section aria-labelledby="summary-title" className={local.summary}>
          <h2 className={local.summaryTitle} id="summary-title">
            Em resumo
          </h2>
          <ul className={local.summaryCards}>
            <li className={local.summaryCard}>
              <p aria-hidden="true" className={local.summaryNumber}>
                {int(f.count2021)}
              </p>
              <p className={local.summaryText}>
                Nos Censos {f.lastYear}, {int(f.count2021)} casas arrendadas tinham contrato
                celebrado até {cutoffYear}: {pct(f.share2021)} das casas arrendadas, contra{' '}
                {pct(f.share2011)} em {f.firstYear}. Não há contagem oficial mais recente; em{' '}
                {est.year}, o Governo deu duas estimativas, cerca de {thousands(est.minister.value)}{' '}
                e {estimatesText}, sem dizer como as fez.
              </p>
            </li>
            <li className={local.summaryCard}>
              <p aria-hidden="true" className={local.summaryNumber}>
                {int(f.rabcPrivate)}
              </p>
              <p className={local.summaryText}>
                Os Censos contam a data do contrato, não o regime. {int(f.publicOrNonprofit)} destas
                casas são de senhorios públicos ou sem fins lucrativos, e {int(f.rabcPrivate)}{' '}
                inquilinos com senhorio privado pediram às Finanças, entre {proofSpan}, o
                comprovativo de baixo rendimento. Quem está protegido pela idade ou pela deficiência
                não aparece nestes dados.
              </p>
            </li>
            <li className={local.summaryCard}>
              <p aria-hidden="true" className={local.summaryNumber}>
                {pct(f.below200.old)}
              </p>
              <p className={local.summaryText}>
                Em {f.lastYear}, {pct(f.below200.old)} dos contratos até {cutoffYear} pagavam menos
                de {euros(f.thresholds.high)} por mês, contra {pct(f.below200.recent)} dos contratos
                de {recentSpan}; o contrato do meio pagava entre {bandRangeText(f.medianOld)},
                contra {bandRangeText(f.medianRecent, 'a')}.
              </p>
            </li>
          </ul>
        </section>

        <TabNote slug={oldRentsPost.slug} tab="metodo">
          Como contámos os contratos até {cutoffYear}, porque comparamos {f.firstYear} com{' '}
          {f.lastYear} só na contagem e o que os dados não permitem dizer.
        </TabNote>
      </div>

      <section aria-labelledby="sources-title" className={styles.sources}>
        <h2 id="sources-title">Fontes</h2>
        <ul>
          {Object.values(oldRentsSources).map((source, index) => (
            <li key={`${source.url}-${index}`}>
              <a href={source.url} rel="noreferrer" target="_blank">
                {source.label}
              </a>
            </li>
          ))}
          <li>
            A Lei Cristas e a Proposta de Lei n.º {bill.number}:{' '}
            <Link href="/publicacoes/lei-das-rendas">parte 1 desta série</Link>.
          </li>
        </ul>
        <p>Dados consultados a {consultedText}.</p>
        <AiByline byline={oldRentsPost.byline!} notLegalAdvice />
      </section>
    </>
  )
}
