import Image from 'next/image'
import Link from 'next/link'

import { TabNote } from '@/components/article/TabNote'
import { formatNumber } from '@/lib/charts/format'
import { articleMetadata } from '@/lib/social/metadata'

import { HeroCounter } from '../preco-das-casas/HeroCounter'
import {
  affordabilityPost,
  affordabilitySources,
  anchorYear,
  effortAt,
  firstIneYear,
  rangeAt,
  type Range,
  escudosPerEuro,
  keyFigures,
  lastFullYear,
  oecdPriceToIncome,
  rentArea,
  // rentByPlace, (PARTE 2)
  rentShares,
} from './article-data'
import local from './CasaSalarios.module.css'
import { GuessQuiz } from './GuessQuiz'
import { MortgageEffortChart } from './MortgageEffortChart'
// PARTE 2: voltar a importar RentByPlaceChart.
import { RentSharesChart } from './RentCharts'
// PARTE 2: import { RentVsBuyCalculator } from './RentVsBuyCalculator'
import { SalaryDrawIt } from './SalaryDrawIt'
import { SalaryYearsChart } from './SalaryYearsChart'
import styles from '../../page.module.css'

const years = (value: number | null) => formatNumber(value ?? 0, { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const pct = (value: number | null) => `${formatNumber((value ?? 0) * 100, { maximumFractionDigits: 0 })}%`
const euros = (value: number | null) => `${formatNumber(value ?? 0, { maximumFractionDigits: 0 })} euros`
const contos = (value: number) =>
  `${formatNumber((value * escudosPerEuro) / 1000, { maximumFractionDigits: (value * escudosPerEuro) / 1000 >= 1000 ? 0 : 1 })} contos`
const rate = (value: number | null) => `${formatNumber(value ?? 0, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`
/** «entre 10,2 e 11,4» antes de 2008, quando há duas versões; um só valor depois. */
const between = (range: Range, format: (value: number) => string) =>
  format(range.low) === format(range.high) ? format(range.low) : `entre ${format(range.low)} e ${format(range.high)}`
const span = (range: Range, format: (value: number) => string) =>
  format(range.low) === format(range.high) ? format(range.low) : `${format(range.low)}–${format(range.high)}`
const integer = (value: number) => formatNumber(value, { maximumFractionDigits: 0 })
const contosNumber = (value: number) => formatNumber((value * escudosPerEuro) / 1000, { maximumFractionDigits: 0 })
const yearsOf = (row: { yearsOfMeanWage: number }) => row.yearsOfMeanWage
const shareOf = (row: { paymentShareOfMean: number | null }) => row.paymentShareOfMean

export const metadata = articleMetadata(affordabilityPost)

export default function CasaEmAnosDeSalarioPage() {
  const { peak, trough, latest, estimate, fastest12, fastest11Observed, paymentPeak, paymentTrough, medianFirst, characters } = keyFigures
  const { fernanda, marta, rui, sara } = characters
  const since2024 = keyFigures.highestSince(lastFullYear)
  const since2025 = keyFigures.highestSince(estimate.year)
  const peakRange = rangeAt(peak.year, yearsOf)
  const sinceYears = [since2024.listed, since2024.deeds].filter((year): year is number => year !== null).sort()
  const stock2001 = rentShares.stock[0]!
  const stock2021 = rentShares.stock.at(-1)!
  const lease2021 = rentShares.newLease.find((row) => row.year === 2021)!
  const leaseLatest = rentShares.newLease.filter((row) => !row.estimate).at(-1)!
  // PARTE 2: descomentar com a secção «Quanto custa arrendar nas cidades?».
  // const rentFirstYear = rentByPlace[0]!.year
  // const rentLastYear = rentByPlace.at(-1)!.year
  // const rentPlace = (place: string, year: number) => rentByPlace.find((row) => row.place === place && row.year === year)!
  const rui2021 = effortAt(2021)

  return (
    <>
      <figure className={styles.articlePhoto}>
        <Image alt={affordabilityPost.image.alt} height={727} priority src={affordabilityPost.image.src} width={1600} />
        <figcaption>
          Ilustração: a altura de cada casa segue os anos de salário médio que a mesma casa custava em 2013 e em{' '}
          {estimate.year} (estimativa). E em 1990? Mais abaixo, desenhas tu.
        </figcaption>
      </figure>

      <HeroCounter
        label={`de salário médio bruto para pagar a casa média vendida em ${lastFullYear}, sem crédito e sem gastar um cêntimo em mais nada. Em ${trough.year}, a mesma casa custava ${years(trough.yearsOfMeanWage)}; em ${estimate.year}, estimamos ${years(estimate.yearsOfMeanWage)}.`}
        source="Preço: INE e BIS. Salário: Quadros de Pessoal. Cálculos nossos."
        suffix=" anos"
        value={latest.yearsOfMeanWage}
      />

      <nav className={styles.tableOfContents} aria-label="Índice do artigo">
        <p className={styles.kicker}>Neste artigo</p>
        <ol>
          <li><a href="#anos">Quantos anos de salário custa uma casa?</a></li>
          <li><a href="#prestacao">E se a pagarmos ao banco?</a></li>
          <li><a href="#rendas">Quem chega e quem já cá estava</a></li>
          {/* PARTE 2: <li><a href="#arrendar">Quanto custa arrendar nas cidades?</a></li> */}
          {/* PARTE 2: <li><a href="#tu">E isto mexe contigo porquê?</a></li> */}
        </ol>
      </nav>

      <div className={styles.articleBody}>
        <p>
          «Nunca foi tão difícil comprar casa em Portugal.» A frase ouve-se em jantares de família e tem números a
          apoiá-la. No {oecdPriceToIncome.period},{' '}
          <a href={affordabilitySources[0].url} rel="noreferrer" target="_blank">
            o indicador da OCDE
          </a>{' '}
          que compara os preços das casas com o rendimento das famílias estava no valor mais alto desde{' '}
          {oecdPriceToIncome.firstYear}, o primeiro ano da série: {oecdPriceToIncome.value}, com 2015 = 100. Entre os{' '}
          {oecdPriceToIncome.countries} países com dados, Portugal era aquele onde mais tinha subido desde 2015. Em
          fevereiro de 2025,{' '}
          <a href={affordabilitySources[1].url} rel="noreferrer" target="_blank">
            o Expresso
          </a>{' '}
          já dava a mesma notícia, com dados do 3.º trimestre de 2024.
        </p>
        <p>
          E antes de {oecdPriceToIncome.firstYear}? Fomos buscar os preços das casas e os salários desde 1988, e os juros
          do crédito desde 1996, e fizemos sempre a mesma conta: quantos anos de salário custa a mesma casa. A resposta tem duas partes, e só uma delas confirma a frase.
        </p>
        <p>
          Para não nos perdermos nos números, vamos acompanhar quatro pessoas. São personagens inventadas, mas os números delas
          são os da média do país. Têm 30 anos, ganham o salário médio do seu tempo e querem comprar casa: a Fernanda em{' '}
          {fernanda.year}, a Marta em {marta.year}, o Rui em {rui.year} e a Sara em {sara.year}.
        </p>

        <h2 className={styles.sectionHeading} id="anos">1. Quantos anos de salário custa uma casa?</h2>
        <p>
          A conta é simples. Pegamos na casa média vendida em {anchorYear}: {euros(latest.price)}, segundo o INE. Com o
          índice de preços da habitação, que compara casas semelhantes, vemos quanto valeria essa mesma casa em cada ano.
          Depois dividimos pelo salário médio anual desse ano: o ganho mensal bruto dos trabalhadores por conta de outrem a
          tempo completo, vezes 14 meses. Assim, a mudança no tipo de casas vendidas não entra na conta, e a inflação
          também não: preço e salário estão nos mesmos euros.
        </p>
        <p>
          Desde 2008, com dados oficiais do INE, a história é conhecida. Em {trough.year}, a casa custava {years(trough.yearsOfMeanWage)} anos de salário. Em{' '}
          {lastFullYear}, {years(latest.yearsOfMeanWage)}. E antes?
        </p>
      </div>

      <SalaryDrawIt />

      <div className={styles.articleBody}>
        <p>
          Se desenhaste uma linha mais baixa do que a faixa, a culpa é da frase do início. Em {peak.year}, a mesma casa custava{' '}
          {between(peakRange, years)} anos de salário médio: tanto como em {lastFullYear}, ou mais. A faixa existe porque, antes de{' '}
          {firstIneYear}, só há preços anunciados, e os preços de escritura têm de ser estimados. Já lá vamos. Seja qual for a versão, a casa foi ficando relativamente mais barata
          até {trough.year}: nos anos 90, os salários subiram mais depressa do que os preços, e depois os preços caíram com
          a crise financeira e a troika.
        </p>
        <p>
          O que aconteceu a seguir é que não tem paralelo. De {fastest11Observed.from} a {fastest11Observed.to}, os anos de
          salário necessários subiram {pct(fastest11Observed.change)}. Com a estimativa para {estimate.year}, a subida desde{' '}
          {fastest12.from} chega a {pct(fastest12.change)} em {fastest12.to - fastest12.from} anos: quase o dobro. Em nenhum
          outro momento desde 1988 a casa ganhou tanto peso em tão pouco tempo.
        </p>
        <p>
          Em {lastFullYear}, a casa custava mais anos de salário do que em qualquer ano desde {sinceYears.join(' ou ')},
          consoante a versão. Em {estimate.year}, com {years(estimate.yearsOfMeanWage)} anos, deve ter ficado perto do
          máximo do fim dos anos 80 medido com preços anunciados ({years(peak.yearsOfMeanWage)})
          {since2025.deeds === null ? ` e acima do estimado com escrituras (${years(keyFigures.peakDeeds.yearsOfMeanWage)})` : ''}.
        </p>
      </div>

      <div className={local.characters}>
        {[
          {
            name: 'Fernanda',
            row: fernanda,
            note: `${span(rangeAt(fernanda.year, (row) => row.price), contosNumber)} contos pela casa; ganhava ${contos(fernanda.meanWage)} por mês`,
          },
          {
            name: 'Marta',
            row: marta,
            note: `${span(rangeAt(marta.year, (row) => row.price), integer)} euros pela casa; ganhava ${euros(marta.meanWage)} por mês`,
          },
          { name: 'Rui', row: rui, note: `${euros(rui.price)} pela casa; ganhava ${euros(rui.meanWage)} por mês` },
          { name: 'Sara', row: sara, note: `${euros(sara.price)} pela casa; ganha ${euros(sara.meanWage)} por mês` },
        ].map(({ name, row, note }) => (
          <div className={local.character} key={name}>
            <span>
              {name}, {row.year}
            </span>
            <strong>{span(rangeAt(row.year, yearsOf), years)} anos</strong>
            <small>{note}. Personagem fictícia com o salário médio do ano.</small>
          </div>
        ))}
      </div>

      <div className={styles.articleBody}>
        <p>
          A Fernanda pagava em escudos, mas a conta é a mesma: a casa custava-lhe {between(rangeAt(fernanda.year, yearsOf), years)} anos
          de salário. A Marta já pagou com as primeiras notas de euro: {between(rangeAt(marta.year, yearsOf), years)} anos, quase o mesmo. O
          Rui teve o melhor momento da série: {years(rui.yearsOfMeanWage)} anos. A Sara precisa de{' '}
          {years(sara.yearsOfMeanWage)}. É mais do que a Fernanda e a Marta, mas não é inédito.
        </p>
        <p>
          Mas o salário médio é puxado para cima por quem ganha muito, e a maioria ganha menos do que a média. A meio da
          tabela, o salário mediano (metade ganha menos, metade ganha mais) só está disponível nesta série desde 2002.
          Medida com ele, e mantendo o preço médio da casa, a casa custava {years(latest.yearsOfMedianWage)} anos em {lastFullYear},
          mais do que em {medianFirst.year} ({between(rangeAt(medianFirst.year, (row) => row.yearsOfMedianWage), years)}), o ano da Marta. Para quem ganha o salário do meio, esta é a casa mais cara, em anos de salário,
          desde que a série começa.
        </p>
      </div>

      <SalaryYearsChart />

      <div className={styles.articleBody}>
        <aside className={styles.scopeAside} aria-labelledby="asking-title">
          <h2 id="asking-title">Porque é que antes de {firstIneYear} há duas linhas</h2>
          <p>
            Desde 2009, usamos o índice de preços da habitação do INE, feito com as{' '}
            <strong>escrituras</strong> declaradas às Finanças; {firstIneYear} foi reconstruído pelo BIS. Antes disso, a única série que recua a 1988 é a da
            Confidencial Imobiliário, que até 2007 se baseava sobretudo em <strong>preços anunciados</strong>. É a linha
            cinzenta. O problema: os anúncios não sobem necessariamente ao mesmo ritmo das vendas.
          </p>
          <p>
            Para estimar a diferença, fomos buscar o valor médio das escrituras de apartamentos e outras frações, que o
            Ministério da Justiça registou entre 2000 e 2014. É uma média, por isso também sobe quando se vendem casas
            maiores ou mais novas. Medimos esse efeito nos anos em que as escrituras e o índice do INE coexistem e
            descontámo-lo. Resultado: entre 2004 e {firstIneYear}, as escrituras subiram{' '}
            {pct(keyFigures.deedBridge.deeds)}, e a linha cinzenta {keyFigures.deedBridge.listed < 0 ? 'desceu' : 'subiu'}{' '}
            {pct(Math.abs(keyFigures.deedBridge.listed))}. Antes de 2004 não dá para comparar: até à troca da sisa pelo IMT,
            os valores declarados nas escrituras não eram fiáveis. Por isso, a linha tracejada segue as escrituras de 2004 a{' '}
            {firstIneYear} e, para trás, o ritmo dos anúncios. Fica {pct(keyFigures.deedGap)} abaixo da linha cinzenta.
          </p>
          <p>
            É uma estimativa, com limites: a correção foi medida em anos de crise e as frações incluem algumas lojas e
            garagens. A verdade deve andar perto da faixa entre as duas linhas.
          </p>
        </aside>

        <h2 className={styles.sectionHeading} id="prestacao">2. E se a pagarmos ao banco?</h2>
        <p>
          Quase ninguém paga uma casa a pronto. O que pesa no mês é a prestação, e a prestação depende dos juros. Fizemos a
          conta para um crédito de {pct(keyFigures.loan.loanToValue)} do preço, o máximo que o Banco de Portugal recomenda para
          habitação própria permanente, a {keyFigures.loan.years} anos e à taxa média dos novos créditos de cada ano. Desde
          2024, com a garantia pública, os jovens até aos 35 anos podem pedir até 100%. Em 2025, segundo o Banco de
          Portugal, 24% do crédito concedido para habitação própria permanente ficou acima dos 90%, contra praticamente
          nada em 2024.
        </p>
      </div>

      <GuessQuiz
        actual={((rangeAt(fernanda.year, shareOf).low + rangeAt(fernanda.year, shareOf).high) / 2) * 100}
        answer={`Com juros de ${rate(fernanda.rate)}, a prestação da Fernanda seria ${between(rangeAt(fernanda.year, (row) => row.payment), integer)} euros por mês: ${between(rangeAt(fernanda.year, shareOf), pct)} do salário. Na prática, quem comprava precisaria provavelmente de dois salários, ou de uma casa mais pequena. Muitos jovens tinham acesso ao crédito bonificado, com juros mais baixos do que estes.`}
        options={[
          { label: 'Um quarto', value: 25 },
          { label: 'Metade', value: 50 },
          { label: 'Dois terços', value: 67 },
          { label: 'Mais de 80%', value: 90 },
        ]}
        question={`Em ${fernanda.year}, que parte do salário médio levaria a prestação da casa da Fernanda?`}
      />

      <MortgageEffortChart />

      <div className={styles.articleBody}>
        <p>
          A casa da Fernanda era «barata» em anos de salário, mas o dinheiro era caro. Em {paymentPeak.year}, o primeiro ano com
          dados de juros, a taxa dos novos créditos à habitação andava nos {rate(paymentPeak.rate)}. Na preparação para o euro, os juros caíram. Em{' '}
          {marta.year}, com juros de {rate(marta.rate)}, a prestação da Marta seria{' '}
          {between(rangeAt(marta.year, (row) => row.payment), integer)} euros: {between(rangeAt(marta.year, shareOf), pct)} do salário.
          Em 2003, nas duas versões, já pesava menos de metade do que em {paymentPeak.year}.
        </p>
        <p>
          O Rui apanhou a combinação mais favorável: casa no mínimo e juros baixos. Pagaria {euros(rui.payment)} por mês,{' '}
          {pct(rui.paymentShareOfMean)} do salário. O mínimo da série chegou em {paymentTrough.year}, com{' '}
          {pct(paymentTrough.paymentShareOfMean)}. Até 2021, os juros quase a zero esconderam a subida dos preços: a
          prestação ficou nos {pct(rui2021.paymentShareOfMean)} do salário. Depois, o BCE subiu os juros para travar a inflação, e a Sara
          encontrou as duas coisas ao mesmo tempo: a prestação dela seria de {euros(sara.payment)}, ou{' '}
          {pct(sara.paymentShareOfMean)} do salário médio. Sobre um salário mediano, {pct(sara.paymentShareOfMedian)}.
        </p>

        <h2 className={styles.sectionHeading} id="rendas">3. Quem chega e quem já cá estava</h2>
        <p>
          E quem não compra? Nas rendas, há uma armadilha que também existe nos preços das casas. Há duas maneiras de medir o
          que se paga.
        </p>
        <aside className={styles.scopeAside} aria-labelledby="flow-title">
          <h2 id="flow-title">O preço de quem chega e o preço de quem já cá estava</h2>
          <p>
            Os economistas chamam-lhes <strong>fluxo</strong> e <strong>stock</strong>. O fluxo é o que acontece agora: os
            contratos de arrendamento assinados este ano, as casas vendidas este ano, os créditos concedidos este ano. É o
            preço que encontra quem anda à procura de casa. O stock é tudo o que já existe: todos os contratos em vigor,
            incluindo os de há 30 anos, e todos os créditos que as famílias ainda estão a pagar.
          </p>
          <p>
            Este artigo usa quase sempre o fluxo, porque a pergunta é «quanto custa hoje a quem chega?». Quem arrenda há
            dez anos ou comprou em {rui.year} vive noutra realidade: paga a renda ou a prestação calculadas com os preços
            dessa altura. Quem tem taxa variável também sentiu a subida dos juros, mas sobre um empréstimo feito com
            os preços antigos.
          </p>
        </aside>
        <p>
          Nas rendas, a diferença entre os dois mundos é enorme. Os Censos contam a renda de todas as casas arrendadas. Em {stock2021.year}, a média era de{' '}
          {euros(stock2021.rent)}, {pct(stock2021.share)} do salário médio. Em {stock2001.year}, {pct(stock2001.share)}. Um
          contrato novo em 2021, para {rentArea} m², custava à volta de {euros(lease2021.rent)}: {pct(lease2021.share)}. O
          INE só publica a mediana dos contratos novos, por isso comparamos a renda mediana com o salário médio.
        </p>
      </div>

      <RentSharesChart />

      <div className={styles.articleBody}>
        <p>
          Em {leaseLatest.year}, um contrato novo de {rentArea} m² já custava {euros(leaseLatest.rent)}, {pct(leaseLatest.share)} do
          salário médio. A série dos contratos novos só começa em 2020, por isso não sabemos se em 1990 era pior. Sabemos que,
          entre {stock2001.year} e 2021, mesmo a renda média de todos os contratos subiu mais depressa do que o salário.
        </p>

        <aside className={styles.scopeAside} aria-labelledby="parte-dois-title">
          <h2 id="parte-dois-title">Continua na parte 2</h2>
          <p>
            A Sara adiou a compra e foi à procura de casa para arrendar. Fomos atrás dela e, pelo caminho, percebemos que
            medir uma renda de Lisboa com o salário do país inteiro não é justo para ninguém. Estamos a ir buscar o salário
            de quem trabalha em cada cidade.
          </p>
          <p>
            Na parte 2: quanto de um salário mediano leva um contrato novo em Lisboa, no Porto e em Coimbra, e o que muda
            quando se arrenda a dois. A Sara ainda não assinou nada.
          </p>
        </aside>

        {/*
          PARTE 2 (em curso): secção «Quanto custa arrendar nas cidades?».
          Falta trocar o salário mediano nacional pelo de cada concelho: o INE publicou o ganho mediano mensal por
          município (local de trabalho, Quadros de Pessoal) no destaque «Indicadores de assimetria ao nível local e
          inter-regional», de novembro de 2023, com dados de 2021 (DESTAQUESdest_boui=594919704). Não está nos
          indicadores 0011000–0015000 da base de dados; ver se há ficheiro de dados no destaque e outros anos.
          Ao retomar: descomentar o bloco abaixo, o item do índice, o ponto do resumo e as variáveis rentFirstYear,
          rentLastYear e rentPlace, e voltar a numerar «E isto mexe contigo porquê?» como 5.

        <h2 className={styles.sectionHeading} id="arrendar">4. Quanto custa arrendar nas cidades?</h2>
        <p>
          Com estes números, a Sara adia a compra e vai procurar casa para arrendar. Mas onde? Até aqui usámos o salário
          médio. Para quem ganha o salário do meio, a pergunta faz-se com medianas dos dois lados: a renda mediana de um
          contrato novo contra o salário mediano. O INE não publica a renda média dos contratos novos, só a mediana.
        </p>
        <p>
          Se a Sara ganhasse o salário mediano, quanto lhe levaria um contrato novo de {rentArea} m² em Lisboa? E no Porto?
        </p>
      </div>

      <RentByPlaceChart />

      <div className={styles.articleBody}>
        <p>
          No país, {rentArea} m² levavam {pct(rentPlace('Portugal', rentFirstYear).share)} do salário mediano em{' '}
          {rentFirstYear} e {pct(rentPlace('Portugal', rentLastYear).share)} em {rentLastYear}. Em Lisboa, de{' '}
          {pct(rentPlace('Lisboa', rentFirstYear).share)} para {pct(rentPlace('Lisboa', rentLastYear).share)}: quem ganha o
          salário do meio e arrenda sozinho em Lisboa fica com {pct(1 - rentPlace('Lisboa', rentLastYear).share)} do salário
          bruto para tudo o resto. No Porto, de {pct(rentPlace('Porto', rentFirstYear).share)} para{' '}
          {pct(rentPlace('Porto', rentLastYear).share)}. Coimbra anda ao nível do país, com{' '}
          {pct(rentPlace('Coimbra', rentLastYear).share)}.
        </p>
        <p>
          A dois, a conta muda: com dois salários medianos, a mesma renda em Lisboa leva{' '}
          {pct(rentPlace('Lisboa', rentLastYear).share / 2)} de cada um.
        </p>
        */}

        {/*
          PARTE 2: secção «E isto mexe contigo porquê?» com a calculadora. Ainda compara arrendar com comprar; decidir se
          fica assim ou só com o arrendamento. Ao retomar, numerar como 5 e voltar a importar RentVsBuyCalculator.

        <h2 className={styles.sectionHeading} id="tu">5. E isto mexe contigo porquê?</h2>
        <p>
          Porque a média não é a tua casa. Escolhe o sítio, a área e o teu salário bruto e vê quanto levariam a renda de um
          contrato novo e a prestação de uma compra com os preços e os juros mais recentes.
        </p>

        <RentVsBuyCalculator />
        */}

        <section className={styles.summaryBox} aria-labelledby="summary-title">
          <h2 id="summary-title">Em resumo</h2>
          <ul>
            <li>
              Em anos de salário médio, a mesma casa custava {between(peakRange, years)} anos em {peak.year},{' '}
              {years(trough.yearsOfMeanWage)} em {trough.year} e {years(latest.yearsOfMeanWage)} em {lastFullYear}. Com o
              salário mediano, nunca foi tão cara desde que a série começa (2002).
            </li>
            <li>
              A prestação pesava mais na segunda metade dos anos 90, por causa dos juros (só há dados de juros desde{' '}
              {paymentPeak.year}): {span(rangeAt(paymentPeak.year, shareOf), (value) => pct(value))} do salário médio em{' '}
              {paymentPeak.year}, contra {pct(latest.paymentShareOfMean)} em {lastFullYear}. O que não tem paralelo é a
              velocidade: de {fastest12.from} a {fastest12.to}, a casa passou a custar quase o dobro dos anos de salário.
            </li>
            {/* PARTE 2:
            <li>
              Para quem chega ao arrendamento, um contrato novo de {rentArea} m² leva{' '}
              {pct(rentPlace('Portugal', rentLastYear).share)} do salário mediano no país,{' '}
              {pct(rentPlace('Porto', rentLastYear).share)} no Porto e {pct(rentPlace('Lisboa', rentLastYear).share)} em Lisboa.
            </li>
            */}
          </ul>
        </section>

        <TabNote slug={affordabilityPost.slug} tab="metodo">
          Como pusemos a mesma casa em todos os anos, como juntámos as séries de salários e de juros, que pressupostos usámos
          na prestação e os limites de cada número.
        </TabNote>
      </div>

      <section className={styles.sources} aria-labelledby="sources-title">
        <h2 id="sources-title">Fontes</h2>
        <ul>
          {affordabilitySources.map((source) => (
            <li key={source.url}>
              <a href={source.url} rel="noreferrer" target="_blank">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
        <p>
          Dados consultados e cálculos verificados em 9 de novembro de 2026. Lê também{' '}
          <Link href="/publicacoes/preco-das-casas">Descontada a inflação, as casas custam 2,5 vezes o que custavam em 2013</Link> e{' '}
          <Link href="/publicacoes/salario-minimo-mediana-media">o artigo sobre a média e a mediana dos salários</Link>.
        </p>
        <p>
          Este artigo foi escrito e programado maioritariamente por {affordabilityPost.byline.ai} (IA). A orientação e a
          revisão são de {affordabilityPost.byline.editor}. Pode ter erros: se encontrares algum, diz-nos.{' '}
          <Link href="/sobre#como-fazemos">Saber mais sobre como são feitos os artigos</Link>.
        </p>
      </section>
    </>
  )
}
