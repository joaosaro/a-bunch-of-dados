import Link from 'next/link'

import { HeroCounter } from '@/components/article/HeroCounter'
import { SourceList } from '@/components/article/SourceList'
import { formatInteger, formatPct } from '@/lib/format'
import { rentPlaces, signedPct, wholeShare } from '@/lib/rents/rents'
import { articleMetadata } from '@/lib/social/metadata'

import styles from '../../page.module.css'
import { affordabilityPost } from '../casa-em-anos-de-salario/article-data'
import {
  burden,
  census,
  consultedText,
  correctedText,
  figures,
  flow,
  leaseShareSeries,
  medianFlowSeries,
  press,
  pressUrl,
  realYear,
  rentsPost,
  rentsSources,
  stockFlowSeries,
  stockShareSeries,
  wageEuroSeries,
  weight,
  methodChangedIn,
} from './article-data'
import { burdenText, rentWageText, stockFlowText } from './chart-text'
import { RentBurdenChart, RentWageChart, StockFlowChart } from './RentCharts'

export const metadata = articleMetadata(rentsPost)

const f = figures
const euros = (value: number) => `${formatInteger(value)} euros`
/** O topo do eixo de G1, em euros por mês: cabe a maior renda nova, nas duas vistas. */
const stockFlowTop = 1300
/** O mesmo com o salário ao lado. */
const valuesTop = 2700
const inferredYears = [census.last + 1, flow.last] as const
/** O que cada separador do gráfico da secção 2 desenha. */
const rentWageViews = {
  stock: { share: stockShareSeries, years: [census.first, census.last] },
  leases: { ...leaseShareSeries, years: [flow.first, flow.last] },
  values: {
    ...stockFlowSeries.real,
    wage: wageEuroSeries,
    years: [census.first, flow.last],
    top: valuesTop,
  },
} as const

const sections = [
  { id: 'duas-rendas', title: 'Duas rendas diferentes' },
  { id: 'renda-e-salario', title: 'Quanto do salário leva a renda?' },
  { id: 'salario-mediano', title: 'E para quem ganha o salário mediano?' },
  { id: 'resposta', title: 'Então, as rendas sobem mais do que os salários?' },
] as const
const heading = (index: number) => {
  const section = sections[index]!
  return (
    <h2 className={styles.sectionHeading} id={section.id}>
      {index + 1}. {section.title}
    </h2>
  )
}

/** O artigo: stock contra fluxo, depois cada um ao lado do salário, sempre em valores reais. */
export default function RendasEvolucaoPage() {
  const { stock, median } = f
  const { portugal } = f.flow

  return (
    <>
      <nav aria-label="Índice do artigo" className={styles.tableOfContents}>
        <p className={styles.kicker}>Neste artigo</p>
        <ol>
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>{section.title}</a>
            </li>
          ))}
        </ol>
      </nav>

      <div className={styles.articleBody}>
        {heading(0)}
        <p>
          «As rendas sobem sempre muito mais do que os salários.» Os números parecem dar razão à
          frase: em {press.date},{' '}
          <a href={pressUrl} rel="noreferrer" target="_blank">
            o ECO escrevia
          </a>{' '}
          que, desde {press.since}, a «mediana das rendas escalou acima do crescimento dos
          salários». Mas quanto, e é assim em todas as cidades?
        </p>
        <p>
          Primeiro, uma distinção. <strong>Todos os contratos</strong> são as rendas que se pagam
          num dado momento, das casas arrendadas há décadas às arrendadas ontem (os economistas
          chamam-lhe <em>stock</em>). <strong>Contratos novos</strong> são só os assinados em cada
          ano e declarados às Finanças, não os preços dos anúncios (o <em>fluxo</em>).
        </p>
        <p>
          Os valores deste artigo estão em euros de {realYear}, descontada a inflação. Que distância
          vai de uma renda à outra?
        </p>
      </div>
      <StockFlowChart
        area={f.burden.area}
        inferredYears={inferredYears}
        places={rentPlaces}
        series={medianFlowSeries}
        text={stockFlowText}
        top={stockFlowTop}
        years={[census.first, flow.last]}
      />
      <div className={styles.articleBody}>
        <p>
          As duas rendas são medianas, o valor do meio: metade dos contratos paga menos, metade paga
          mais. Em {census.last}, o último ano com dados para as duas, a de todos os contratos
          andava pelos {euros(median.census.portugal)} no país, e um contrato novo de{' '}
          {f.burden.area} m² custava {formatInteger(stock.portugal.newLease)}. Em Lisboa,{' '}
          {formatInteger(median.census.lisbon)} e {formatInteger(stock.lisbon.newLease)}.
        </p>
        <p>
          Os dois valores só se comparam por aproximação. A mediana de todos os contratos é por
          casa, e fomos nós que a calculámos, porque os Censos só perguntam o escalão da renda. A
          dos novos é a mediana por m², multiplicada por {f.burden.area}.
        </p>
        <p>
          Em {flow.last}, o contrato novo já ia em {euros(stock.portugal.latestLease)} no país e{' '}
          {formatInteger(stock.lisbon.latestLease)} em Lisboa. De todos os contratos não há dados
          depois do Censo de {census.last}. Inferimos que a mediana ande pelos{' '}
          {euros(median.portugal.rent)} no país (entre {median.portugal.low} e{' '}
          {median.portugal.high}) e pelos {median.lisbon.rent} em Lisboa (entre {median.lisbon.low}{' '}
          e {median.lisbon.high}). Este desvio vem dos erros do método quando o testámos com os
          Censos. É uma conta nossa, não um dado do INE.
        </p>

        {heading(1)}
        <p>
          Que parte do salário médio bruto leva a renda, e quanto mudou? Aqui, todos os contratos
          passam a ser a renda média, porque antes de {weight.first} não há salário mediano por
          concelho para a comparar. Os separadores mostram só os contratos novos e os valores em
          euros.
        </p>
      </div>
      <RentWageChart
        area={f.burden.area}
        inferredYears={inferredYears}
        places={rentPlaces}
        text={rentWageText}
        {...rentWageViews}
      />
      <div className={styles.articleBody}>
        <p>
          <strong>Em todos os contratos,</strong> a renda média pesa mais do que pesava nos seis
          locais. No país, passou de {wholeShare(stock.portugal.first.shareOfMean!)} para{' '}
          {wholeShare(stock.portugal.last.shareOfMean!)} do salário médio bruto: a renda subiu{' '}
          {wholeShare(stock.portugal.rent)}, de {formatInteger(stock.portugal.first.realRent)} para{' '}
          {euros(stock.portugal.last.realRent)}, e o salário {wholeShare(stock.portugal.wage)}. Sem
          descontar a inflação, seriam {signedPct(stock.portugal.nominalRent)} e{' '}
          {signedPct(stock.portugal.nominalWage)}: descontá-la encolhe as duas subidas, mas não muda
          qual subiu mais.
        </p>
        <p>
          A maior mudança é a de Lisboa: de {wholeShare(stock.lisbon.first.shareOfMean!)} para{' '}
          {wholeShare(stock.lisbon.last.shareOfMean!)} do salário médio de quem trabalha no
          concelho. Em {census.first}, a renda média ({euros(stock.lisbon.first.realRent)}) era mais
          baixa do que a do país, porque havia lá mais contratos antigos, de rendas muito baixas.
          Com um ponto de partida tão baixo, a subida em percentagem dispara. Em {census.last} era a
          mais alta dos seis locais ({euros(stock.lisbon.last.realRent)}).
        </p>
        <p>
          Então a renda de cada inquilino duplicou? Não necessariamente: a média compara, em cada
          data, casas diferentes. O que a puxa para cima são os contratos novos, mais caros do que
          os antigos.
        </p>
      </div>

      <HeroCounter
        fractionDigits={0}
        label={`das casas arrendadas em ${census.last} tinham um contrato assinado desde ${census.middle + 1}. Pagavam, em média, ${euros(stock.newMean)} por mês, em euros de ${realYear}; as outras, ${formatInteger(stock.oldMean)}.`}
        suffix="%"
        value={Math.round(stock.newShare * 100)}
      />

      <div className={styles.articleBody}>
        <p>
          <strong>Nos contratos novos,</strong> o peso também subiu nos seis locais. Uma casa de{' '}
          {f.burden.area} m², arrendada à mediana por m² de cada local, levava em {flow.first} cerca
          de {wholeShare(f.burden.firstAdjusted.portugal)} do salário médio bruto no país e{' '}
          {wholeShare(f.burden.firstAdjusted.lisbon)} em Lisboa. Em {flow.last}, já ia em cerca de{' '}
          {wholeShare(f.burden.portugal.shareOfMean)} e {wholeShare(f.burden.lisbon.shareOfMean)},
          com o salário de {flow.last} estimado. Em {methodChangedIn}, o INE mudou a forma de
          calcular estas rendas, e acertámos as de {flow.first} para o método novo. Descontada a
          inflação, a renda por m² subiu entre {wholeShare(portugal.realRiseLow)} e{' '}
          {wholeShare(portugal.realRiseHigh)} no país, conforme o ano em que se passa de um método
          para o outro, e o salário médio {wholeShare(portugal.realWageRise)}.
        </p>

        {heading(2)}
        <p>
          O salário médio é puxado para cima por quem ganha muito. O mediano é o de quem está a
          meio: metade ganha menos, metade ganha mais. Com esse salário, quanto pesa uma renda nova?
        </p>
      </div>
      <RentBurdenChart bars={burden} from={weight.first} text={burdenText} to={weight.last} />
      <div className={styles.articleBody}>
        <p>
          Em {weight.last}, levava cerca de {wholeShare(f.burden.lisbon.shareOfMedian!)} do salário
          mediano em Lisboa e {wholeShare(f.burden.porto.shareOfMedian!)} no Porto. Nos outros
          locais, entre {wholeShare(f.burden.others.low)} e {wholeShare(f.burden.others.high)}.
          Desde {weight.first}, o peso subiu nos seis locais, mas em Lisboa e no Porto quase não
          mexe desde {weight.steadySince}.
        </p>
        <p>
          Os salários de {flow.last} são uma estimativa: os últimos publicados por concelho são de{' '}
          {flow.lastWage}, e aumentámo-los em {formatPct(f.wageEstimate.growth * 100)}, a subida do
          país. São brutos: do que chega à conta, a fatia é maior. São os de quem trabalha no
          concelho, não os de quem lá vive, e são de uma só pessoa: numa casa pode entrar mais do
          que um salário.
        </p>

        {heading(3)}
        <p>
          Sim, nos dois retratos que medimos e nos seis locais: nos contratos novos, desde{' '}
          {flow.first}, e na média de todos os contratos, até {census.last}. Não medimos a renda de
          quem fica na mesma casa.
        </p>
        <p>
          <strong>E isto mexe contigo porquê?</strong> Se arrendas a mesma casa há muito tempo, a
          subida da média pode não ser a da tua renda: vem sobretudo dos contratos novos. Se vais
          assinar agora, olha para os contratos novos.
        </p>
        <p>
          Estes números dizem quanto subiram as rendas, não porquê. E se pensas em comprar, também
          comparámos o preço das casas com os salários:{' '}
          <Link href={affordabilityPost.slug}>{affordabilityPost.title}</Link>
        </p>
      </div>

      <section aria-labelledby="summary-title" className={styles.summaryBox}>
        <h2 id="summary-title">Em resumo</h2>
        <ul>
          <li>
            <strong>Todos os contratos:</strong> de {census.first} a {census.last}, a renda média
            passou de {wholeShare(stock.portugal.first.shareOfMean!)} para{' '}
            {wholeShare(stock.portugal.last.shareOfMean!)} do salário médio bruto no país, e de{' '}
            {wholeShare(stock.lisbon.first.shareOfMean!)} para{' '}
            {wholeShare(stock.lisbon.last.shareOfMean!)} em Lisboa.
          </li>
          <li>
            <strong>Contratos novos:</strong> em {flow.last}, uma casa de {f.burden.area} m² levava
            cerca de {wholeShare(f.burden.portugal.shareOfMean)} do salário médio bruto no país e{' '}
            {wholeShare(f.burden.lisbon.shareOfMean)} em Lisboa.
          </li>
          <li>
            <strong>Com o salário mediano bruto:</strong> cerca de{' '}
            {wholeShare(f.burden.portugal.shareOfMedian!)} no país e{' '}
            {wholeShare(f.burden.lisbon.shareOfMedian!)} em Lisboa.
          </li>
        </ul>
      </section>

      <SourceList byline={rentsPost.byline} sources={rentsSources}>
        <p>Consultadas a {consultedText}.</p>
        <p>
          <strong>Atualizado a {correctedText}:</strong> em {flow.first}, o peso de um contrato novo
          no salário médio do país passa de {wholeShare(f.burden.first.portugal)} para{' '}
          {wholeShare(f.burden.firstAdjusted.portugal)}, para usar o mesmo método do INE que os
          valores de {flow.last}. As conclusões não mudam.
        </p>
      </SourceList>
    </>
  )
}
