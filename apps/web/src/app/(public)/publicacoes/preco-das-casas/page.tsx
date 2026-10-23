import Image from 'next/image'
import Link from 'next/link'

import { ReadingProgress } from '@/components/article/ReadingProgress'
import { ReadingTime } from '@/components/article/ReadingTime'
import { formatNumber, formatPercent } from '@/lib/charts/format'

import { AffordabilityCalculator } from './AffordabilityCalculator'
import { housingDownloads, housingPost, housingSources, keyFigures, yearsOfMedianEarnings } from './article-data'
import { CityPricesChart } from './CityPricesChart'
import { GuessPortoQuiz } from './GuessPortoQuiz'
import { HeroCounter } from './HeroCounter'
import { HousingTablesTabs } from './HousingTablesTabs'
import { LongPriceIndexChart } from './LongPriceIndexChart'
import { SalesDumbbellChart } from './SalesDumbbellChart'
import { TransactionsChart } from './TransactionsChart'
import styles from '../../page.module.css'

const pct = (value: number) => `${formatNumber(value * 100, { maximumFractionDigits: 0 })}%`
const euros = (value: number) => `${formatNumber(value, { maximumFractionDigits: 0 })} euros`
const years = (value: number) => formatNumber(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export default function PrecoDasCasasPage() {
  const salary2013 = yearsOfMedianEarnings.find((row) => row.year === 2013)
  const salary2024 = yearsOfMedianEarnings.find((row) => row.year === 2024)
  const transactions = keyFigures.latestTransactionsYear

  return (
    <main className={styles.page}>
      <article className={`${styles.simplePage} ${styles.wageArticle}`}>
        <ReadingProgress />
        <Link href="/">Voltar ao início</Link>
        <p className={styles.meta}>
          <span>{housingPost.category}</span>
          <span>{housingPost.date}</span>
          <ReadingTime />
        </p>
        <h1>{housingPost.title}</h1>
        <p>{housingPost.summary}</p>
        <dl className={styles.facts}>
          <div>
            <dt>Período</dt>
            <dd>{housingPost.dataPeriod}</dd>
          </div>
        </dl>

        <figure className={styles.articlePhoto}>
          <Image
            alt={housingPost.image.alt}
            height={1365}
            priority
            src={housingPost.image.src}
            width={2048}
          />
          <figcaption>
            Foto de{' '}
            <a href={housingPost.image.creditUrl} rel="noreferrer" target="_blank">
              {housingPost.image.credit}
            </a>{' '}
            na{' '}
            <a href={housingPost.image.photoUrl} rel="noreferrer" target="_blank">
              Unsplash
            </a>
          </figcaption>
        </figure>

        <HeroCounter
          label="o preço das casas em Portugal face ao mínimo de 2013, já descontada a inflação."
          prefix="×"
          source="Índice de preços da habitação, 1.º trim. 2026 face ao 2.º trim. 2013, deflacionado com o IPC. Fontes: BIS; INE."
          value={keyFigures.realMultipleSinceTrough}
        />

        <section className={styles.summaryBox} aria-labelledby="summary-title">
          <h2 id="summary-title">Em 30 segundos</h2>
          <ul>
            <li>
              Descontada a inflação, os preços da habitação estão hoje {formatNumber(keyFigures.realMultipleSinceTrough)}{' '}
              vezes o valor do mínimo do 2.º trimestre de 2013 e {pct(keyFigures.realAbovePreviousPeak)} acima do pico anterior, de
              2000. Na série mais longa disponível, que recua a 1988, nunca estiveram tão altos.
            </li>
            <li>
              O Porto foi o que mais subiu: o preço do m² vendido passou de {euros(keyFigures.salesPorto.from.nominal)} para{' '}
              {euros(keyFigures.salesPorto.to.nominal)} em dez anos (+{pct(keyFigures.portoChange)}). Lisboa
              continua a mais cara, com {euros(keyFigures.lisbonLatest.nominal)} por m² nos 12 meses até março de 2026.
            </li>
            <li>
              Desde 2019, o país no seu conjunto sobe mais depressa do que a capital: a avaliação bancária aumentou{' '}
              {pct(keyFigures.bankSince2019.Portugal)} no país e {pct(keyFigures.bankSince2019.Lisboa)} em Lisboa.
            </li>
          </ul>
        </section>

        <nav className={styles.tableOfContents} aria-label="Índice do artigo">
          <p className={styles.kicker}>Neste artigo</p>
          <ol>
            <li><a href="#historia">Isto já aconteceu antes?</a></li>
            <li><a href="#cidades">Lisboa, Porto e Coimbra</a></li>
            <li><a href="#mercado">Quantas casas se vendem</a></li>
            <li><a href="#tu">E isto mexe contigo porquê?</a></li>
            <li><a href="#metodo">Como fizemos isto</a></li>
          </ol>
        </nav>

        <div className={styles.articleBody}>
          <p>
            Perguntar «quanto custa uma casa?» parece simples. Não é. Há preços pedidos em anúncios, preços
            avaliados pelos bancos e preços escritos nas escrituras, e cada um começa num ano diferente. Fomos
            buscar as principais séries oficiais de compra e venda para Portugal, Lisboa, Porto e Coimbra e
            pusemo-las lado a lado. Para o país, a mais longa recua a 1988. Para os concelhos, a mais longa
            começa em 2011; antes disso, não encontrámos séries oficiais.
          </p>

          <h2 className={styles.sectionHeading} id="historia">1. Isto já aconteceu antes?</h2>
          <p>
            Em parte, sim. Entre 1988 e 2000 os preços também subiram mais depressa do que a inflação: o índice
            real ganhou cerca de 24%. Depois vieram uma década morna, a crise financeira e a troika. No
            2.º trimestre de 2013, o preço real das casas estava {pct(1 - keyFigures.realTrough.real / keyFigures.realPreviousPeak.real)}{' '}
            abaixo do pico de 2000.
          </p>
          <p>
            O que se passou a seguir não tem paralelo na série. Do mínimo de 2013 ao 1.º trimestre de 2026, o índice
            nominal multiplicou-se por {formatNumber(keyFigures.nominalMultipleSinceTrough)}. Descontada a inflação,
            por {formatNumber(keyFigures.realMultipleSinceTrough)}. O valor real atual está{' '}
            {pct(keyFigures.realAbovePreviousPeak)} acima do antigo máximo de 2000. O INE já publicou o 2.º trimestre
            de 2026, com uma subida homóloga de 16,5%, mas a série do BIS ainda não o inclui.
          </p>
        </div>

        <LongPriceIndexChart />

        <div className={styles.articleBody}>
          <aside className={styles.scopeAside} aria-labelledby="break-title">
            <h2 id="break-title">Atenção à costura de 2008</h2>
            <p>
              Até 2007, a série do Banco de Pagamentos Internacionais (BIS) usa <strong>preços pedidos</strong>{' '}
              em anúncios, recolhidos pela Confidencial Imobiliário. Desde 2008, usa o índice do INE, construído com
              os <strong>preços das escrituras</strong> declarados ao fisco. Os preços pedidos tendem a ficar
              acima dos preços de fecho, o que torna o pico de 2000 provavelmente exagerado. Por isso, a comparação
              com 2000 indica uma tendência, não uma medida exata. A tracejado no gráfico está o troço de anúncios.
            </p>
          </aside>

          <h2 className={styles.sectionHeading} id="cidades">2. Lisboa, Porto e Coimbra</h2>
          <p>
            Para os concelhos, a série mais longa é a avaliação bancária: o valor por m² que os peritos dos bancos
            atribuem às casas compradas com crédito. É mensal e começa em janeiro de 2011. Em agosto de 2026,
            Lisboa estava nos 4 771 euros por m², o Porto nos 3 333, Coimbra nos 2 100 e o país nos 2 254, um máximo histórico.
          </p>
          <p>
            Os mínimos chegaram em alturas diferentes: Lisboa em junho de 2013, Coimbra em maio de 2014 e o Porto
            em setembro de 2014. Desde então, Lisboa mais do que triplicou, tal como o Porto. Escolhe a vista{' '}
            <em>Ritmo desde 2019</em> para ver o que mudou nos últimos anos: o país passou a subir mais depressa do que as três cidades.
          </p>
        </div>

        <CityPricesChart />

        <div className={styles.articleBody}>
          <p>
            Avaliar não é vender. Para o preço real de venda, o INE publica o valor mediano das escrituras por m²
            desde 2016. Usamos a versão de 12 meses: a mediana de todas as vendas do último ano, o que alisa as
            oscilações de cada trimestre. A série mudou de metodologia em 2019, mas, nos trimestres em que as duas versões se
            sobrepõem, a diferença não passa de 2,1%. Isso permite juntá-las numa década contínua.
          </p>

          <GuessPortoQuiz from={keyFigures.salesPorto.from.nominal} to={keyFigures.salesPorto.to.nominal} />
        </div>

        <SalesDumbbellChart />

        <div className={styles.articleBody}>
          <p>
            Mesmo descontando a inflação, o m² vendido no Porto subiu {pct(keyFigures.portoRealChange)} em dez anos.
            O Porto deixou de ser «barato»: em 2016 vendia-se 31% acima da mediana do país; hoje vende-se 62% acima.
            Coimbra fez o caminho inverso. Os preços duplicaram (+111%), mas cresceram menos do que no país
            (+161%), e o prémio de 26% sobre a mediana nacional quase desapareceu: hoje é de 2%.
          </p>
          <p>
            Casa nova custa mais, e a diferença é grande nas cidades. Nos 12 meses até março de 2026, em Lisboa, o m² de
            uma casa nova vendeu-se por 6 226 euros, contra 4 896 numa casa usada. No Porto, 3 904 contra 3 292.
          </p>
          <p>
            Os preços continuam a subir depressa. Face aos 12 meses anteriores, o preço mediano de venda subiu 15%
            em Lisboa, 17% no Porto, 22% em Coimbra e 18% no país. Só no 1.º trimestre de 2026, a subida no país
            foi de 19,8%.
          </p>

          <h2 className={styles.sectionHeading} id="mercado">3. Quantas casas se vendem</h2>
          <p>
            Em {transactions.year}, os preços altos não afastaram compradores: venderam-se{' '}
            {formatNumber(transactions.total, { maximumFractionDigits: 0 })} casas, o número mais alto desde que o
            INE começou a contar, em 2009. O dinheiro envolvido também bateu recorde:{' '}
            {formatNumber(transactions.valueMillions / 1000)} mil milhões de euros, com um valor médio de{' '}
            {euros(transactions.averageValue)} por casa. Em 2013, o valor médio era de 108 884 euros, em valores da
            época. Em 2026, porém, as vendas começaram a cair: no 1.º trimestre foram menos 10,5% do que um ano antes e, no 2.º, menos 6,4%.
          </p>
        </div>

        <TransactionsChart />

        <div className={styles.articleBody}>
          <p>
            E os estrangeiros? O INE separa os compradores pelo domicílio fiscal desde 2019. Em{' '}
            {transactions.year}, quem tinha domicílio fiscal fora de Portugal fez{' '}
            {formatPercent(transactions.foreignShare ?? 0)} das compras e{' '}
            {formatPercent(transactions.foreignValueShare ?? 0)} do valor. O máximo foi em 2023, com 7,6% das casas.
            É uma fatia relevante, sobretudo em algumas zonas, mas a grande maioria das casas é comprada por quem
            declara impostos em Portugal. Atenção: conta o domicílio fiscal, não a nacionalidade. Um estrangeiro
            que vive cá conta como comprador nacional; um emigrante português, como estrangeiro.
          </p>

          <h2 className={styles.sectionHeading} id="tu">4. E isto mexe contigo porquê?</h2>
          <p>
            Porque os salários não acompanharam. Em 2013, pagar 100 m² ao valor da avaliação bancária em Lisboa
            custava {years(salary2013?.Lisboa ?? 0)} anos de ganho mediano bruto (o valor a meio da distribuição
            dos salários dos trabalhadores por conta de outrem a tempo completo no continente, com 14 pagamentos por ano). Em
            2024 eram precisos {years(salary2024?.Lisboa ?? 0)} anos. No Porto, de {years(salary2013?.Porto ?? 0)}{' '}
            para {years(salary2024?.Porto ?? 0)}. No país, de {years(salary2013?.Portugal ?? 0)} para{' '}
            {years(salary2024?.Portugal ?? 0)}. Nem um cêntimo para comer, claro, e antes de impostos: é só uma
            ordem de grandeza.
          </p>

          <AffordabilityCalculator />

          <section className={styles.methodBox} id="metodo" aria-labelledby="method-title">
            <h2 id="method-title">Como fizemos isto</h2>
            <ul>
              <li>
                <strong>Série longa (1988–2026).</strong> Índice de preços residenciais selecionado pelo BIS para
                Portugal (2010 = 100). De 1988 a 2007 usa preços pedidos (Confidencial Imobiliário); desde 2008,
                preços de transação do INE. Confirmámos que, de 2009 a 2025, a série coincide com o Índice de
                Preços da Habitação do INE.
              </li>
              <li>
                <strong>Inflação.</strong> Deflacionámos com o Índice de Preços no Consumidor (IPC) do INE, base
                2025, total nacional. Médias trimestrais para o índice longo (o resultado coincide com a série real
                publicada pelo BIS), meses para a avaliação bancária (euros de agosto de 2026) e médias de 12 meses
                para o preço mediano de venda, que também é calculado sobre 12 meses.
              </li>
              <li>
                <strong>Avaliação bancária.</strong> Valor mediano por m² de apartamentos e moradias avaliados no
                crédito à habitação. Só cobre compras com crédito e reflete a opinião do perito, não o preço pago.
              </li>
              <li>
                <strong>Preço de venda.</strong> Valor mediano das escrituras por m² nos 12 meses até ao fim de
                cada trimestre. Juntámos a Metodologia 2018 (usada até ao 3.º trimestre de 2019) e a Metodologia 2022
                (desde o 4.º trimestre de 2019). Nos trimestres em que as duas séries existem, diferem no máximo
                2,1% (Coimbra, 3.º trimestre de 2020).
              </li>
              <li>
                <strong>Rácio preço/salário.</strong> Média anual da avaliação bancária × 100 m², a dividir pelo
                ganho mediano mensal × 14 (Quadros de Pessoal, continente). Usámos o mesmo ganho mediano para
                todos os locais, porque não há série municipal comparável. O ganho dos Quadros de Pessoal já inclui
                prémios regulares e horas extra, por isso o ×14 é uma aproximação. Termina em 2024.
              </li>
              <li>
                <strong>Calculadora.</strong> Preço mediano de venda do 1.º trimestre de 2026 × área. Não é uma
                avaliação: dentro de um concelho os preços variam muito.
              </li>
              <li>
                <strong>Limites.</strong> Nenhuma série tem ajustamento sazonal. O INE revê os últimos trimestres
                e o 1.º trimestre de 2026 ainda é recente. Os dados foram consultados a 20 de outubro de 2026.
              </li>
            </ul>
          </section>
        </div>

        <HousingTablesTabs />

        <section className={styles.sources} aria-labelledby="sources-title">
          <h2 id="sources-title">Fontes</h2>
          <ul>
            {housingSources.map((source) => (
              <li key={source.url}>
                <a href={source.url} rel="noreferrer" target="_blank">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
          <h3>Descarregar os dados (CSV)</h3>
          <ul>
            {housingDownloads.map((download) => (
              <li key={download.href}>
                <a download href={download.href}>
                  {download.label}
                </a>
              </li>
            ))}
          </ul>
          <p>Dados consultados e cálculos verificados em 20 de outubro de 2026.</p>
        </section>
      </article>
    </main>
  )
}
