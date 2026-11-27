import Link from 'next/link'

import { TabNote } from '@/components/article/TabNote'
import {
  formatNumber,
  formatCountWord,
  formatOrdinalWord,
  formatInteger,
  formatList,
} from '@/lib/format'
import { articleMetadata } from '@/lib/social/metadata'

import { GuessQuiz } from '@/components/article/GuessQuiz'
import { HeroCounter } from '@/components/article/HeroCounter'
import {
  changedAgain79,
  changersOf,
  churn,
  cristas,
  deadlineSteps,
  evictionArticles,
  lei79,
  mechanismStatus,
  mostChangedArticles,
  postponements,
  recentChurnYears,
  rentFigures,
  rentLawPost,
  rentLawSources,
  revertedTouched,
  reverted,
  revocations,
  survival,
} from './article-data'
import { CristasSurvivalChart } from './CristasSurvivalChart'
import { LawChurnChart } from './LawChurnChart'
import local from './LeiRendas.module.css'
import { NewContractRules } from './NewContractRules'
import { RealRentChart } from './RealRentChart'
import { mechanisms, realRentFrom } from './rent-law-data'
import { RuleSwingChart } from './RuleSwingChart'
import { TransitionDeadlineChart } from './TransitionDeadlineChart'
import styles from '../../page.module.css'

const pct = (value: number) => `${formatNumber(Math.abs(value), { maximumFractionDigits: 0 })}%`
const words = (value: number, capitalize = false) => formatCountWord(value, { capitalize })
const fwords = (value: number, capitalize = false) =>
  formatCountWord(value, { feminine: true, capitalize })
const articleNumber = (article: string) => article.replace('Artigo ', '')

export const metadata = articleMetadata(rentLawPost)

export default function LeiDasRendasPage() {
  const { trough, last, at } = rentFigures
  const fall = rentFigures.change(realRentFrom, trough.year)
  const cristasRise = rentFigures.change(2012, 2019)
  const [months2017, months2020, months2022] = postponements.map((step) => step.months ?? 0)
  const first2014 = changersOf(lei79)
  const first2019 = changersOf('Lei n.º 13/2019, de 12/02')
  const first2017 = changersOf('Lei n.º 43/2017, de 14/06')
  const first2023 = changersOf('Lei n.º 56/2023, de 06/10')
  const fromCostaYears = survival.changed - first2014
  const cristasVersions = churn.of(cristas)
  const kept = mechanismStatus['em vigor']
  const mostChangedNames = formatList(
    mostChangedArticles.map((row) => `o ${articleNumber(row.article)}`),
  )
  const mostChangedTimes = formatList(mostChangedArticles.map((row) => fwords(row.changes)))
  const recent = churn.recent
  const plateau = rentFigures.plateau
  const emptyRecent =
    recent.emptyYears.length === 1
      ? `só ${recent.emptyYears[0]} ficou sem nenhum`
      : `${formatList(recent.emptyYears.map(String))} ficaram sem nenhum`

  return (
    <>
      <HeroCounter
        fractionDigits={0}
        label={`artigos a que a Lei Cristas deu texto em 2012 mantêm hoje 90% ou mais desse texto. Os outros foram reescritos ou revogados; os ${words(mostChangedArticles.length)} que mais mudaram, ambos das rendas antigas (arts. ${mostChangedArticles.map((row) => articleNumber(row.article)).join(' e ')} do NRAU), mudaram ${mostChangedTimes} vezes.`}
        source="Lei n.º 31/2012 no Diário da República e versões atuais do Código Civil e do NRAU, na base de legislação da Procuradoria-Geral Distrital de Lisboa (PGDL). Cálculos nossos."
        suffix={` de ${survival.total}`}
        value={survival.surviving}
      />

      <nav aria-label="Índice do artigo" className={styles.tableOfContents}>
        <p className={styles.kicker}>Neste artigo</p>
        <ol>
          <li>
            <a href="#sobrou">O que sobrou da Lei Cristas?</a>
          </li>
          <li>
            <a href="#caiu">O que caiu, regra a regra</a>
          </li>
          <li>
            <a href="#prazo">O prazo que nunca chegou</a>
          </li>
          <li>
            <a href="#antes">E antes de 2012?</a>
          </li>
          <li>
            <a href="#agora">O que está no Parlamento</a>
          </li>
          <li>
            <a href="#tu">E isto mexe contigo porquê?</a>
          </li>
        </ol>
      </nav>

      <div className={styles.articleBody}>
        <p className={local.seriesNote}>
          Este é o primeiro de três artigos sobre a lei das rendas. Hoje: o que sobrou da Lei
          Cristas. Depois: os tribunais e os despejos; por fim, as rendas antigas.
        </p>
        <p>
          A lei das rendas de 2012 tem nome de ministra. Assunção Cristas preparou-a no governo de
          Passos Coelho, no tempo da troika, e durante anos foi a culpada de serviço: em 2018,
          António Costa{' '}
          <a href={rentLawSources[1].url} rel="noreferrer" target="_blank">
            acusou-a de ter causado uma «calamidade social»
          </a>
          . Entre 2015 e 2024 houve oito anos de governos PS e uma série de leis sobre arrendamento.
          A ideia que ficou está{' '}
          <a href={rentLawSources[0].url} rel="noreferrer" target="_blank">
            num explicador do Observador
          </a>
          , de 2024, segundo o qual muitos dos preceitos da Lei Cristas foram revogados «ao longo
          dos Governos socialistas».
        </p>
        <p>
          Revogados, quantos? Poucos: dos {formatInteger(survival.total)} artigos que a Lei Cristas
          escreveu, só {words(survival.byStatus.revogado)} foram revogados, todos em 2023. Mas uma
          lei também muda sem revogar artigos. Fomos buscar todas as versões de cada artigo da lei
          das rendas no Código Civil, no Regime do Arrendamento Urbano de 1990 (RAU) e no Novo
          Regime do Arrendamento Urbano de 2006 (NRAU), do Código Civil de 1966 à proposta que o
          Governo levou ao Parlamento em agosto de 2026. Depois comparámos o texto de 2012 com o de
          hoje, palavra a palavra. A resposta tem duas partes. Uma surpreende. A outra explica
          porque é que a primeira não muda tanto como parece.
        </p>
        <p>
          Para não nos perdermos nos artigos, vamos acompanhar três pessoas. São inventadas, mas as
          regras que lhes aplicamos são as da lei de cada momento:
        </p>
        <div className={local.characters}>
          <p className={local.character}>
            <strong>D. Amélia</strong>
            <span>
              Arrenda a mesma casa em Lisboa desde 1978. Em 2012 tinha 60 anos e uma reforma baixa.
            </span>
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

        <h2 className={styles.sectionHeading} id="sobrou">
          1. O que sobrou da Lei Cristas?
        </h2>
        <p>
          A Lei n.º 31/2012 deu texto novo a {formatInteger(survival.total)} artigos do Código Civil
          e do Novo Regime do Arrendamento Urbano (NRAU): reescreveu uns e acrescentou outros, como
          os {formatInteger(evictionArticles)} do novo procedimento de despejo. E revogou{' '}
          {formatInteger(revocations.total)}. Medida pelo número de artigos que mexeu, foi a{' '}
          {formatOrdinalWord(churn.cristasRank, { feminine: true })} maior revisão do regime desde{' '}
          {churn.from}, só atrás das duas leis que o reescreveram de raiz. Catorze anos depois,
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
          Quase metade. E quem mexeu no resto? Alguma lei voltou a mudar{' '}
          {formatInteger(survival.changed)} dos {formatInteger(survival.total)} artigos. Em{' '}
          {formatInteger(first2014)} deles, a primeira lei a fazê-lo não veio de um governo PS: foi
          a Lei n.º 79/2014, proposta pelo mesmo Governo PSD/CDS que fizera a Lei Cristas e
          publicada em dezembro de 2014. {words(changedAgain79.again, true)} desses{' '}
          {formatInteger(changedAgain79.first)} voltaram a ser mudados depois, por leis de{' '}
          {recentChurnYears.from} a {recentChurnYears.to}, entre eles os{' '}
          {words(mostChangedArticles.length)} artigos das rendas antigas que mais mudaram desde
          2012, {mostChangedNames} do NRAU. Nos outros {formatInteger(fromCostaYears)}, a primeira
          foi uma lei dos anos dos governos de António Costa. O Mais Habitação (Lei n.º 56/2023) foi
          a primeira em {formatInteger(first2023)}, quase todos do procedimento de despejo; a Lei
          n.º 13/2019 em {formatInteger(first2019)}; e a Lei n.º 43/2017 em{' '}
          {formatInteger(first2017)}.
        </p>
        <p>
          Ficaram de pé algumas peças importantes: a regra de que o inquilino só trava um despejo
          pagando o que deve uma vez em cada contrato, e no prazo de um mês; e as condições para o
          senhorio pedir a casa para si ou para os filhos. O procedimento especial de despejo, que a
          Lei Cristas criou para despejar sem uma ação em tribunal, no Balcão Nacional do
          Arrendamento, também continua, embora o Mais Habitação tenha reescrito boa parte dele em
          2023 e revogado {words(survival.byStatus.revogado)} dos seus artigos: desde então, o
          processo vai a tribunal logo que surja uma questão que um juiz tenha de decidir. E ficou o
          que a Lei Cristas apagou: nenhum dos {formatInteger(revocations.stillRevoked)} artigos do
          regime de 2006 para atualizar as rendas antigas, que ela revogou, voltou.
        </p>
        <p>
          Então a frase do Observador está certa? Está, mas incompleta. Contar artigos dá a mesma
          importância a uma regra de formulários e a uma regra que decide se alguém fica em casa.
          Por isso fizemos a segunda conta: regra a regra.
        </p>

        <h2 className={styles.sectionHeading} id="caiu">
          2. O que caiu, regra a regra
        </h2>
        <p>
          Escolhemos as {formatInteger(mechanisms.length)} regras da Lei Cristas que, a nosso ver,
          mais mudam a vida de quem arrenda e de quem põe uma casa a arrendar. {fwords(kept, true)}{' '}
          estão como em 2012. {fwords(mechanismStatus.revertido, true)} caíram e{' '}
          {fwords(mechanismStatus['revertido em parte'])} caíram em parte. Antes de veres as regras,
          pensa na Sónia: com a Lei Cristas, que regras mudavam para ela e para a D. Amélia?
        </p>
      </div>

      <RuleSwingChart />

      <div className={styles.articleBody}>
        <p>
          As nuances estão nos números. O prazo mínimo dos contratos, que a Lei Cristas eliminou,
          voltou em 2019, mas com 1 ano e não com os 5 de 2006. As renovações voltaram a ter um
          mínimo de 3 anos. O senhorio continua a poder recusar a renovação com os avisos curtos de
          2012, mas desde 2019 a primeira recusa só produz efeitos ao fim de 3 anos de contrato. A
          mora, ou seja, as rendas em atraso que permitem pôr fim ao contrato, desceu para 2 meses
          em 2012 e subiu para 3 meses em 2017; em 2006 eram mais de 3.
        </p>
        <p>
          Para a Sónia, a diferença maior está numa linha: a dos contratos anteriores a 1990. A Lei
          Cristas deu-lhe a possibilidade de propor à D. Amélia uma renda nova e, ao fim de cinco
          anos, levar o contrato para o regime novo, o NRAU. Esse ponto de chegada nunca chegou.
        </p>

        <h2 className={styles.sectionHeading} id="prazo">
          3. O prazo que nunca chegou
        </h2>
        <p>
          Em março de 2013, a D. Amélia respondeu à carta da Sónia a dizer que o rendimento do seu
          agregado familiar estava abaixo de cinco salários mínimos anuais. Ainda não tinha 65 anos,
          e é a idade na data da resposta que conta. Com isso, segundo a Lei Cristas, ficava cinco
          anos com a renda limitada e só depois o contrato passava ao regime novo. Quando é que isso
          aconteceu?
        </p>
      </div>

      <TransitionDeadlineChart />

      <div className={styles.articleBody}>
        <p>
          Nunca. No caso dela, a Lei n.º 43/2017 alargou o período para 8 anos, quando faltavam{' '}
          {formatInteger(months2017)} meses para os 5 acabarem. A Lei do Orçamento para 2020
          alargou-o para 10 anos, quando faltavam {formatInteger(months2020)} meses para os 8
          acabarem. O Orçamento para 2022 suspendeu a contagem quando faltavam{' '}
          {formatInteger(months2022)} meses para o fim dos 10. E o Mais Habitação, em outubro de
          2023, decidiu que estes contratos não transitam. Para inquilinos com 65 anos ou mais, a
          Lei Cristas já só permitia a passagem com acordo; em 2023, a renda deles passou também a
          só subir com o coeficiente anual de atualização das rendas.
        </p>
        <p>
          A história ainda não acabou nos tribunais. Em maio de 2026, o Tribunal Constitucional{' '}
          <a href={rentLawSources[10].url} rel="noreferrer" target="_blank">
            julgou inconstitucional
          </a>{' '}
          uma leitura destas normas que permitia aumentar a renda de inquilinos com 65 anos ou mais
          e rendimentos baixos antes dos 10 anos prometidos em 2017, por violar a confiança na lei.
          Vale para aquele processo e não para todos, mas mostra o custo de mudar o prazo a meio.
          Voltamos aos tribunais na parte 2.
        </p>

        <h2 className={styles.sectionHeading} id="antes">
          4. E antes de 2012?
        </h2>
        <p>
          A D. Amélia assinou o contrato em 1978, em pleno congelamento. Há quem atribua a Salazar o
          congelamento das rendas. A história é mais comprida. A 1.ª República congelou-as e
          deixou-as subir só de dez em dez anos. A Lei n.º 2030, de 1948, já no Estado Novo,
          descongelou-as no resto do país e manteve-as presas só em Lisboa e no Porto. Foi o
          Decreto-Lei n.º 445/74, de setembro de 1974, que estendeu o congelamento a todo o país, e
          só a Lei n.º 46/85 passou a atualizar todos os anos todas as rendas de habitação.
        </p>
        <p>
          O mesmo decreto de 1974 obrigava os donos de casas vazias a arrendá-las no prazo de 120
          dias. A ideia regressou em 2023, no Mais Habitação, como arrendamento forçado de casas
          devolutas. A norma foi revogada em julho de 2024 pelo Decreto-Lei n.º 43/2024, e não
          encontrámos um número oficial de casos em que tenha sido aplicada.
        </p>
      </div>

      <GuessQuiz
        actual={1}
        answer={`Foi a seguir ao 25 de Abril. Entre ${realRentFrom} e ${trough.year}, com as rendas antigas congeladas e a inflação acima de 20% em ${words(rentFigures.highInflationYears.length)} desses anos, as rendas das casas arrendadas caíram ${pct(fall)} em termos reais, embora os valores de ${rentFigures.flatRun.from} a ${rentFigures.flatRun.to} pareçam estimados. Entre 2012 e 2019, com a Lei Cristas em vigor, subiram ${pct(cristasRise)}.`}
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
          A linha mede a renda das casas já arrendadas, contratos antigos incluídos, comparada com
          os outros preços. Começa em {realRentFrom}: antes, o índice tem outra base, cuja cobertura
          o INE não documenta, e deixámos esses anos de fora. Depois do congelamento de 1974, a
          queda é clara: de {formatInteger(at(realRentFrom).realRent)} em {realRentFrom} para{' '}
          {formatInteger(trough.realRent)} em {trough.year}.
        </p>
        <p>
          No tempo da Lei n.º 46/85 e do RAU, as rendas recuperaram até meados dos anos 90. Depois
          ficaram quase paradas, entre {formatInteger(plateau.min.realRent)} e{' '}
          {formatInteger(plateau.max.realRent)} de {plateau.from} a {plateau.to}; com o NRAU, de{' '}
          {formatInteger(at(2006).realRent)} em 2006 para {formatInteger(at(2011).realRent)} em
          2011. Com a Lei Cristas em vigor, subiram {pct(cristasRise)} entre 2012 e 2019. O índice
          não mostra se foi por causa das leis. Em {last.year} estavam em{' '}
          {formatInteger(last.realRent)}, abaixo do nível de {realRentFrom}. Quem procura casa hoje
          enfrenta outra realidade, a das rendas dos contratos novos, que já mostrámos{' '}
          <Link href="/publicacoes/casa-em-anos-de-salario">noutro artigo</Link>.
        </p>
        <p>Entre leis grandes e pequenas, o regime mudou muitas vezes desde {churn.from}.</p>
      </div>

      <LawChurnChart />

      <div className={styles.articleBody}>
        <p>
          O RAU, em 1990, e o NRAU, em 2006, reescreveram o regime de raiz. A Lei Cristas, com{' '}
          {formatInteger(cristasVersions.total)} versões de artigos, foi a maior revisão desde
          então. Mas o gráfico mostra outra coisa: entre as leis grandes há uma chuva de mudanças
          pequenas, {words(recent.total)} diplomas entre {recentChurnYears.from} e{' '}
          {recentChurnYears.to} ({words(recent.rectifications)} deles retificações), e {emptyRecent}
          .
        </p>

        <h2 className={styles.sectionHeading} id="agora">
          5. O que está no Parlamento
        </h2>
        <p>
          A 12 de agosto de 2026, o Governo de Luís Montenegro entregou na Assembleia da República a{' '}
          <a href={rentLawSources[9].url} rel="noreferrer" target="_blank">
            Proposta de Lei n.º 103/XVII
          </a>
          , que pede autorização para o Governo mudar por decreto-lei o NRAU, o Código Civil, o
          Código de Processo Civil e o regime das obras em prédios arrendados. Foi aprovada na
          generalidade, a primeira votação, a 30 de setembro, com os votos a favor do PSD, da IL e
          do CDS-PP, a abstenção do Chega e os votos contra do PS, do Livre, do PCP, do BE, do PAN e
          do JPP. O Chega absteve-se depois de assinar com o PSD um acordo escrito. Nele, o PSD
          promete limitar as cauções e as rendas pagas adiantadas, face ao que a proposta deixa
          pedir, e proteger os idosos com contratos anteriores a 1990. Promete também reforçar a
          resposta social aos inquilinos e o fundo de emergência habitacional e, nos despejos,
          distinguir quem não paga, repetidamente e de propósito, de quem não consegue pagar. O
          acordo não tem números nem artigos. Está agora em discussão na especialidade, artigo a
          artigo, e ainda pode mudar. Nada disto está em vigor.
        </p>
        <p>
          Das {formatInteger(reverted.length)} regras da Lei Cristas que caíram, no todo ou em
          parte, a proposta volta a mexer em {formatInteger(revertedTouched.length)}. Repõe a mora
          de 2 meses, as renovações sem mínimo e a recusa da renovação sem a regra dos 3 anos.
          Encurta de 5 para 3 anos o aviso com que o senhorio pode pôr fim, sem motivo, a um
          contrato sem prazo. E propõe acabar com os limites à caução e com o limite de 2% à renda
          inicial, duas regras posteriores à Lei Cristas. Hoje, esse limite só vale para casas que
          tiveram contratos assinados entre outubro de 2018 e outubro de 2023.
        </p>
        <p>
          E a D. Amélia? Hoje tem 74 anos. Segundo o texto da proposta, um inquilino de um contrato
          anterior a 1990 com 65 anos ou mais continua a não passar ao regime novo sem dar o seu
          acordo, e com rendimentos baixos a renda continua a só subir com o coeficiente anual. Para
          ela, quase nada muda. Quem a proposta mais apanha são os inquilinos de contratos antigos
          com menos de 65 anos, sem incapacidade de 60% ou mais, e rendimentos baixos: passam ao
          regime novo e, sem acordo, ficam com um contrato de cinco anos e a mesma renda, atualizada
          pelo coeficiente anual. Os inquilinos com 65 anos ou mais sem rendimentos baixos podem ver
          a renda anual subir até 1/15 do valor patrimonial da casa. E, quando um inquilino antigo
          morre e o contrato se transmite ao cônjuge ou unido de facto com menos de 65 anos, passa
          ao regime novo: sem acordo, vale como contrato de cinco anos, salvo se essa pessoa tiver
          uma incapacidade de 60% ou mais.
        </p>

        <h2 className={styles.sectionHeading} id="tu">
          6. E isto mexe contigo porquê?
        </h2>
        <p>
          Porque as regras de um contrato dependem do dia em que é assinado. O Tiago ainda não
          escolheu o ano. Escolhe tu e vê o que muda.
        </p>
      </div>

      <NewContractRules />

      <div className={styles.articleBody}>
        <aside aria-labelledby="parte-dois-title" className={styles.scopeAside}>
          <h2 id="parte-dois-title">Continua na parte 2</h2>
          <p>
            Desde 2012, a lei tem um procedimento para despejar sem uma ação em tribunal. Quanto
            tempo demoram os despejos, de facto? Na{' '}
            <Link href="/publicacoes/lei-das-rendas-despejos">parte 2</Link> vamos aos tribunais e
            ao balcão dos despejos: quantos despejos há e quanto tempo demoram. Na parte 3, as
            rendas antigas: quantos contratos como o da D. Amélia ainda existem e quanto pagam.
          </p>
        </aside>

        <section aria-labelledby="summary-title" className={styles.summaryBox}>
          <h2 id="summary-title">Em resumo</h2>
          <ul>
            <li>
              Dos {formatInteger(survival.total)} artigos que a Lei Cristas escreveu em 2012,{' '}
              {formatInteger(survival.surviving)} mantêm 90% ou mais do texto. Alguma lei voltou a
              mudar {formatInteger(survival.changed)} dos {formatInteger(survival.total)}: em{' '}
              {formatInteger(first2014)}, a primeira foi uma lei do mesmo Governo PSD/CDS, em 2014;
              em {formatInteger(fromCostaYears)}, leis dos anos dos governos de António Costa.
            </li>
            <li>
              Ficou o procedimento especial de despejo e caíram, no todo ou em parte,{' '}
              {formatInteger(reverted.length)} das {formatInteger(mechanisms.length)} regras que
              escolhemos como as que mais pesam: o fim do prazo mínimo, as renovações sem mínimo, a
              mora de dois meses e a passagem das rendas antigas ao regime novo, adiada{' '}
              {fwords(deadlineSteps.postponed)} vezes e abandonada em 2023.
            </li>
            <li>
              A proposta do Governo que está no Parlamento volta a mexer em{' '}
              {formatInteger(revertedTouched.length)} dessas {formatInteger(reverted.length)}{' '}
              regras. Não está em vigor e ainda pode mudar.
            </li>
          </ul>
        </section>

        <TabNote slug={rentLawPost.slug} tab="metodo">
          Como comparámos o texto de cada versão dos artigos, que regras escolhemos e porquê, e os
          limites do índice das rendas.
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
        <p>
          Leis e dados consultados a 14 de novembro de 2026; fontes reconferidas a 21 de novembro de
          2026.
        </p>
        <p>
          Este artigo foi escrito e programado maioritariamente por {rentLawPost.byline.ai} (IA). A
          orientação e a revisão são de {rentLawPost.byline.editor}. Não é aconselhamento jurídico e
          pode ter erros: se encontrares algum, diz-nos.{' '}
          <Link href="/sobre#como-fazemos">Saber mais sobre como são feitos os artigos</Link>.
        </p>
      </section>
    </>
  )
}
