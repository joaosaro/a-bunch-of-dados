import Image from 'next/image'
import Link from 'next/link'

import { TabNote } from '@/components/article/TabNote'
import { formatNumber } from '@/lib/charts/format'
import { articleMetadata } from '@/lib/social/metadata'

import { GuessQuiz } from '../casa-em-anos-de-salario/GuessQuiz'
import { HeroCounter } from '../preco-das-casas/HeroCounter'
import {
  changersOf,
  churn,
  cristas,
  mechanismStatus,
  postponements,
  rentFigures,
  rentLawPost,
  rentLawSources,
  reverted,
  revertedTouched,
  survival,
} from './article-data'
import { CristasSurvivalChart } from './CristasSurvivalChart'
import { LawChurnChart } from './LawChurnChart'
import local from './LeiRendas.module.css'
import { MechanismCards } from './MechanismCards'
import { NewContractRules } from './NewContractRules'
import { RealRentChart } from './RealRentChart'
import { continentFrom } from './rent-law-data'
import { TransitionDeadlineChart } from './TransitionDeadlineChart'
import styles from '../../page.module.css'

const integer = (value: number) => formatNumber(value, { maximumFractionDigits: 0 })
const pct = (value: number) => `${formatNumber(Math.abs(value), { maximumFractionDigits: 0 })}%`

export const metadata = articleMetadata(rentLawPost)

export default function LeiDasRendasPage() {
  const { peak, trough, last, at } = rentFigures
  const fall = rentFigures.change(continentFrom, trough.year)
  const [months2017, months2020, months2022] = postponements.map((step) => step.months ?? 0)
  const first2014 = changersOf('Lei n.º 79/2014, de 19/12')
  const first2019 = changersOf('Lei n.º 13/2019, de 12/02')
  const first2017 = changersOf('Lei n.º 43/2017, de 14/06')
  const first2023 = changersOf('Lei n.º 56/2023, de 06/10')
  const cristasVersions = churn.of(cristas)

  return (
    <>
      <figure className={styles.articlePhoto}>
        <Image alt={rentLawPost.image.alt} height={727} priority src={rentLawPost.image.src} width={1600} />
        <figcaption>
          Ilustração: os {survival.total} artigos que a Lei Cristas escreveu em 2012. Os que continuam iguais ou quase estão a
          teal; os outros foram reescritos ou revogados depois.
        </figcaption>
      </figure>

      <HeroCounter
        fractionDigits={0}
        label={`dos ${survival.total} artigos a que a Lei Cristas deu texto em 2012 mantêm hoje 90% ou mais desse texto. Os outros foram reescritos ou revogados, alguns quatro vezes.`}
        source="Lei n.º 31/2012 no Diário da República e versões atuais do Código Civil e do NRAU. Cálculos nossos."
        suffix={` de ${survival.total}`}
        value={survival.surviving}
      />

      <nav aria-label="Índice do artigo" className={styles.tableOfContents}>
        <p className={styles.kicker}>Neste artigo</p>
        <ol>
          <li><a href="#sobrou">O que sobrou da Lei Cristas?</a></li>
          <li><a href="#caiu">O que caiu, regra a regra</a></li>
          <li><a href="#prazo">O prazo que nunca chegou</a></li>
          <li><a href="#antes">E antes de 2012?</a></li>
          <li><a href="#agora">O que está no Parlamento</a></li>
          <li><a href="#tu">E isto mexe contigo porquê?</a></li>
        </ol>
      </nav>

      <div className={styles.articleBody}>
        <p>
          A lei das rendas de 2012 tem nome de ministra. Assunção Cristas preparou-a no governo de Passos Coelho, no tempo da
          troika, e durante anos foi a culpada de serviço: em 2018, António Costa{' '}
          <a href={rentLawSources[1].url} rel="noreferrer" target="_blank">
            acusou-a de ter causado uma «calamidade social»
          </a>
          . Seguiram-se oito anos de governos PS e uma série de leis sobre arrendamento. A ideia que ficou está resumida{' '}
          <a href={rentLawSources[0].url} rel="noreferrer" target="_blank">
            num explicador do Observador
          </a>
          : «muito dos seus preceitos» foi «revogado ao longo dos Governos socialistas».
        </p>
        <p>
          Revogadas, quantas? Fomos buscar todas as versões de cada artigo da lei das rendas, do Código Civil de 1966 à proposta
          que o Governo levou ao Parlamento em agosto de 2026, e comparámos o texto de 2012 com o de hoje, letra a letra. A
          resposta tem duas partes. Uma surpreende. A outra explica porque é que a primeira não muda tanto como parece.
        </p>
        <p>
          Para não nos perdermos nos artigos, vamos acompanhar três pessoas. São inventadas, mas as regras que lhes aplicamos
          são as da lei de cada momento:
        </p>
        <div className={local.characters}>
          <p className={local.character}>
            <strong>D. Amélia</strong>
            <span>Arrenda a mesma casa em Lisboa desde 1978. Em 2012 tinha 60 anos e uma reforma baixa.</span>
          </p>
          <p className={local.character}>
            <strong>Sónia</strong>
            <span>Herdou o prédio onde vive a D. Amélia. É senhoria sem o ter escolhido.</span>
          </p>
          <p className={local.character}>
            <strong>Tiago</strong>
            <span>Vai assinar o primeiro contrato de arrendamento. Ainda não sabe em que ano.</span>
          </p>
        </div>

        <h2 className={styles.sectionHeading} id="sobrou">1. O que sobrou da Lei Cristas?</h2>
        <p>
          A Lei n.º 31/2012 deu texto novo a {integer(survival.total)} artigos do Código Civil e do Novo Regime do Arrendamento
          Urbano (NRAU): reescreveu uns e acrescentou outros, como os 19 do novo procedimento de despejo. E revogou 15. Foi a
          terceira maior mexida no regime desde 1990, só atrás das duas leis que o reescreveram de raiz. Catorze anos depois,
          quanto desse texto ainda está em vigor?
        </p>
      </div>

      <GuessQuiz
        actual={survival.surviving}
        answer={`São ${survival.surviving}: ${survival.untouched} nunca foram mudados por outra lei e ${survival.surviving - survival.untouched} mudaram menos de 10% do texto.`}
        options={[
          { label: '10', value: 10 },
          { label: '20', value: 20 },
          { label: '30', value: 30 },
          { label: '40', value: 40 },
        ]}
        question={`Dos ${survival.total} artigos que a Lei Cristas escreveu, quantos mantêm hoje 90% ou mais do texto de 2012?`}
      />

      <CristasSurvivalChart />

      <div className={styles.articleBody}>
        <p>
          Quase metade. E quem mexeu no resto? Dos {integer(survival.changed)} artigos que alguma lei voltou a mudar, o primeiro
          a fazê-lo em {integer(first2014)} não foi um governo PS: foi a Lei n.º 79/2014, aprovada em dezembro de 2014 pela
          mesma maioria PSD/CDS que fizera a Lei Cristas. Nos outros {integer(survival.changed - first2014)}, foram leis dos
          anos dos governos de António Costa: o Mais Habitação em {integer(first2023)}, quase todos do procedimento de
          despejo, a Lei n.º 13/2019 em {integer(first2019)} e a Lei n.º 43/2017 em {integer(first2017)}.
        </p>
        <p>
          Ficou de pé boa parte do esqueleto: a regra de que o inquilino só trava um despejo pagando o que deve uma vez em cada
          contrato, e no prazo de um mês; o despejo por atrasos repetidos; os prazos de aviso para não renovar. O despejo sem
          passar pelo tribunal, no balcão que a Lei Cristas criou, também continua, embora o Mais Habitação tenha reescrito
          boa parte do procedimento em 2023 e revogado quatro dos seus artigos. E ficou o que a Lei Cristas apagou: nenhum dos
          14 artigos do regime de 2006 para atualizar as rendas antigas, que ela revogou, voltou.
        </p>
        <p>
          Então a frase do Observador está certa? Está, mas incompleta. Contar artigos dá a mesma importância a uma regra de
          formulários e a uma regra que decide se alguém fica em casa. Por isso fizemos a segunda conta: regra a regra.
        </p>

        <h2 className={styles.sectionHeading} id="caiu">2. O que caiu, regra a regra</h2>
        <p>
          Escolhemos as {integer(reverted.length + mechanismStatus['em vigor'])} regras da Lei Cristas que mais mudam a vida de
          quem arrenda e de quem põe uma casa a arrendar. {integer(mechanismStatus['em vigor'])} estão como em 2012.{' '}
          {integer(mechanismStatus.revertido)} caíram e {integer(mechanismStatus['revertido em parte'])} caíram em parte. Antes
          de veres a lista, pensa na Sónia: com a Lei Cristas, que regras mudavam para ela e para a D. Amélia?
        </p>
      </div>

      <MechanismCards />

      <div className={styles.articleBody}>
        <p>
          As nuances estão nos números. O prazo mínimo dos contratos, que a Lei Cristas eliminou, voltou em 2019, mas com 1 ano
          e não com os 5 de 2006. As renovações voltaram a ter um mínimo de 3 anos. O senhorio continua a poder recusar a
          renovação com os avisos curtos de 2012, mas desde 2019 a primeira recusa só produz efeitos ao fim de 3 anos de contrato.
          A mora que permite pôr fim ao contrato desceu para 2 meses em 2012 e voltou aos 3 meses em 2017.
        </p>
        <p>
          Para a Sónia, a diferença maior está numa linha: a dos contratos anteriores a 1990. A Lei Cristas deu-lhe a
          possibilidade de propor à D. Amélia uma renda nova e, ao fim de cinco anos, levar o contrato para o regime novo. Esse
          ponto de chegada nunca chegou.
        </p>

        <h2 className={styles.sectionHeading} id="prazo">3. O prazo que nunca chegou</h2>
        <p>
          Em março de 2013, a D. Amélia respondeu à carta da Sónia a dizer que o rendimento da casa estava abaixo de cinco
          salários mínimos anuais. Com isso, segundo a Lei Cristas, ficava cinco anos com a renda limitada e só depois o contrato
          passava ao regime novo. Quando é que isso aconteceu?
        </p>
      </div>

      <TransitionDeadlineChart />

      <div className={styles.articleBody}>
        <p>
          Nunca. No caso dela, a Lei n.º 43/2017 alargou o período para 8 anos {integer(months2017)} meses antes de os 5 acabarem. A Lei do
          Orçamento para 2020 alargou-o para 10 anos {integer(months2020)} meses antes de os 8 acabarem. O Orçamento para 2022
          suspendeu a contagem {integer(months2022)} meses antes do fim dos 10. E o Mais Habitação, em outubro de 2023, decidiu
          que estes contratos não transitam. Para inquilinos com 65 anos ou mais, a Lei Cristas já só permitia a passagem com
          acordo; em 2023 a renda deles passou também a só subir com o coeficiente anual.
        </p>
        <p>
          A história ainda não acabou nos tribunais. Em maio de 2026, o Tribunal Constitucional{' '}
          <a href={rentLawSources[10].url} rel="noreferrer" target="_blank">
            julgou inconstitucional
          </a>{' '}
          uma leitura destas normas que permitia aumentar a renda de inquilinos com 65 anos ou mais e rendimentos baixos antes
          dos 10 anos prometidos em 2017, por violar a confiança na lei. Vale para aquele processo e não para todos, mas mostra o custo de
          mudar o prazo a meio. Voltamos aos tribunais na parte 2.
        </p>

        <h2 className={styles.sectionHeading} id="antes">4. E antes de 2012?</h2>
        <p>
          A D. Amélia assinou o contrato em 1978, em pleno congelamento. É comum ouvir que as rendas foram congeladas por
          Salazar. A história é mais comprida. A 1.ª República congelou-as e deixou-as subir só de dez em dez anos. A Lei n.º
          2030, de 1948, a última grande lei das rendas do Estado Novo antes do Código Civil, descongelou-as no resto do país e
          manteve-as presas só em Lisboa e no Porto. Foi o Decreto-Lei n.º 445/74, de setembro de 1974, que estendeu o
          congelamento a todo o país, e só a Lei n.º 46/85 voltou a permitir aumentos anuais.
        </p>
        <p>
          O mesmo decreto de 1974 obrigava os donos de casas vazias a arrendá-las no prazo de 120 dias. A ideia regressou em 2023,
          no Mais Habitação, como arrendamento forçado de casas devolutas, e foi revogada em julho de 2024 pelo Decreto-Lei n.º
          43/2024, sem que tenhamos encontrado registo de um único caso aplicado.
        </p>
      </div>

      <GuessQuiz
        actual={1}
        answer={`Foi a seguir ao 25 de Abril. Entre ${continentFrom} e ${trough.year}, com as rendas antigas congeladas e a inflação acima de 20% em vários anos, a renda média caiu ${pct(fall)} em termos reais. Com a Lei Cristas, de 2012 a 2019, subiu ${pct(rentFigures.change(2012, 2019))}.`}
        options={[
          { label: 'Depois do 25 de Abril (1976–1985)', value: 1 },
          { label: 'Na crise e na troika (2008–2014)', value: 2 },
          { label: 'Com a Lei Cristas (2012–2019)', value: 3 },
        ]}
        question="Descontada a inflação, em que período caíram mais as rendas pagas pelos inquilinos?"
      />

      <RealRentChart />

      <div className={styles.articleBody}>
        <p>
          A linha mede a renda das casas já arrendadas, contratos antigos incluídos, comparada com os outros preços. Antes de{' '}
          {continentFrom}, o índice tem uma base mais antiga e de âmbito mais restrito, por isso a tratamos como tendência: mostra
          rendas a subirem mais do que os preços até ao pico de {peak.year}, ano em que valiam {integer(peak.realRent)} (2025 =
          100). Depois do congelamento, a queda é clara mesmo só com o índice do continente: de {integer(at(continentFrom).realRent)}{' '}
          em {continentFrom} para {integer(trough.realRent)} em {trough.year}.
        </p>
        <p>
          Com a Lei n.º 46/85 e o Regime do Arrendamento Urbano de 1990 (RAU), as rendas recuperaram até meados dos anos 90.
          Depois andaram devagar: com o NRAU, de {integer(at(2006).realRent)} em 2006 para {integer(at(2011).realRent)} em 2011;
          com a Lei Cristas, mais {pct(rentFigures.change(2012, 2019))} entre 2012 e 2019. Em {last.year} estavam em{' '}
          {integer(last.realRent)}, abaixo do nível de{' '}
          {continentFrom}. Quem procura casa hoje paga muito mais do que esta média, mas essa é outra série, que já mostrámos{' '}
          <Link href="/publicacoes/casa-em-anos-de-salario">noutro artigo</Link>.
        </p>
        <p>
          Entre leis grandes e pequenas, o regime mudou muitas vezes desde que a D. Amélia assinou o contrato.
        </p>
      </div>

      <LawChurnChart />

      <div className={styles.articleBody}>
        <p>
          O RAU, em 1990, e o NRAU, em 2006, reescreveram o regime de raiz. A Lei Cristas, com{' '}
          {integer(cristasVersions.total)} versões de artigos, foi a maior revisão desde então. Mas o desenho mostra outra coisa:
          entre as leis grandes há uma chuva de leis pequenas, quase uma por ano entre 2017 e 2023.
        </p>

        <h2 className={styles.sectionHeading} id="agora">5. O que está no Parlamento</h2>
        <p>
          A 12 de agosto de 2026, o Governo de Luís Montenegro entregou na Assembleia da República a{' '}
          <a href={rentLawSources[9].url} rel="noreferrer" target="_blank">
            Proposta de Lei n.º 103/XVII
          </a>
          , que pede autorização para mudar o NRAU, o Código Civil e o Código de Processo Civil por decreto-lei. Foi aprovada na
          generalidade a 30 de setembro, com os votos a favor do PSD, da IL e do CDS-PP, a abstenção do Chega e os votos contra do
          PS, do Livre, do PCP, do BE, do PAN e do JPP. Está em discussão na especialidade e ainda pode mudar. Nada disto está em
          vigor.
        </p>
        <p>
          Das {integer(reverted.length)} regras da Lei Cristas que caíram, no todo ou em parte, a proposta volta a mexer em{' '}
          {integer(revertedTouched.length)}. Repõe a mora de 2 meses, as renovações sem mínimo e a recusa da renovação sem a regra
          dos 3 anos. Encurta o aviso para terminar um contrato sem prazo para 3 anos. E acaba com o limite de 2% nas rendas dos
          novos contratos e com os limites à caução, que são posteriores à Lei Cristas.
        </p>
        <p>
          E a D. Amélia? Hoje tem 74 anos. Segundo o texto da proposta, um inquilino de um contrato anterior a 1990 com 65 anos
          ou mais continua a não passar ao regime novo sem dar o seu acordo, e com rendimentos baixos a renda continua a só subir
          com o coeficiente anual. Para ela, quase nada muda. Quem a proposta apanha são os inquilinos de contratos antigos com
          menos de 65 anos: com rendimentos baixos, passam ao regime novo com um contrato de cinco anos e a mesma renda; com
          rendimentos mais altos, a renda pode subir. E, quando um inquilino antigo morre, o contrato passa ao regime novo se o
          cônjuge que fica tiver menos de 65 anos.
        </p>

        <h2 className={styles.sectionHeading} id="tu">6. E isto mexe contigo porquê?</h2>
        <p>
          Porque as regras de um contrato dependem do dia em que é assinado. O Tiago ainda não escolheu o ano. Escolhe tu e vê o
          que muda.
        </p>
      </div>

      <NewContractRules />

      <div className={styles.articleBody}>
        <aside aria-labelledby="parte-dois-title" className={styles.scopeAside}>
          <h2 id="parte-dois-title">Continua na parte 2</h2>
          <p>
            A lei promete despejos rápidos desde 2012. Quanto tempo demoram, de facto? Na parte 2 vamos aos tribunais e ao
            balcão dos despejos, e lemos milhares de acórdãos para ver sobre o que litigam senhorios e inquilinos. Na parte 3, as
            rendas antigas: quantos contratos como o da D. Amélia ainda existem e quanto pagam.
          </p>
        </aside>

        <section aria-labelledby="summary-title" className={styles.summaryBox}>
          <h2 id="summary-title">Em resumo</h2>
          <ul>
            <li>
              Dos {integer(survival.total)} artigos que a Lei Cristas escreveu em 2012, {integer(survival.surviving)} mantêm 90%
              ou mais do texto. Dos que mudaram, {integer(first2014)} foram mexidos primeiro pela mesma maioria PSD/CDS, em 2014,
              e {integer(survival.changed - first2014)} por leis dos governos de António Costa.
            </li>
            <li>
              Ficou o despejo sem tribunal e caíram, no todo ou em parte, {integer(reverted.length)} das{' '}
              {integer(reverted.length + mechanismStatus['em vigor'])} regras que mais pesam: prazos mínimos, renovações, mora e a
              passagem das rendas antigas ao regime novo, adiada quatro vezes até ser abandonada em 2023.
            </li>
            <li>
              A proposta do Governo que está no Parlamento volta a mexer em {integer(revertedTouched.length)} dessas{' '}
              {integer(reverted.length)} regras. Não está em vigor e ainda pode mudar.
            </li>
          </ul>
        </section>

        <TabNote slug={rentLawPost.slug} tab="metodo">
          Como comparámos o texto de cada versão dos artigos, que regras escolhemos e porquê, e os limites do índice das rendas.
        </TabNote>
      </div>

      <section aria-labelledby="sources-title" className={styles.sources}>
        <h2 id="sources-title">Fontes</h2>
        <ul>
          {rentLawSources.map((source) => (
            <li key={source.url}>
              <a href={source.url} rel="noreferrer" target="_blank">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
        <p>Leis, dados e cálculos consultados e verificados em 14 de novembro de 2026.</p>
        <p>
          Este artigo foi escrito e programado maioritariamente por {rentLawPost.byline.ai} (IA). A orientação e a revisão são de{' '}
          {rentLawPost.byline.editor}. Não é aconselhamento jurídico e pode ter erros: se encontrares algum, diz-nos.{' '}
          <Link href="/sobre#como-fazemos">Saber mais sobre como são feitos os artigos</Link>.
        </p>
      </section>
    </>
  )
}
