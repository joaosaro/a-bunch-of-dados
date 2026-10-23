import Image from 'next/image'
import Link from 'next/link'

import { formatPointChange, formatShare as share } from '@/lib/charts/basket-theme'
import { articleMetadata } from '@/lib/social/metadata'
import { formatNumber } from '@/lib/charts/format'

import { formatMonth } from '@/lib/cabaz/monthly'

import {
  basketDownloads,
  basketPost,
  basketSources,
  cpiBases,
  everydayFigures,
  historyFigures,
  housingFigures,
  keyFigures,
  monthlyFigures,
} from './article-data'
import { subgroupChanges } from './basket-data'
import { BasketTablesTabs } from './BasketTablesTabs'
import { BasketWaffle } from './BasketWaffle'
import { ClassDumbbellChart } from './ClassDumbbellChart'
import { ClassTrendsChart } from './ClassTrendsChart'
import { EverydayPricesChart } from './EverydayPricesChart'
import { InflationYearChart } from './InflationYearChart'
import { PersonalInflationCalculator } from './PersonalInflationCalculator'
import { PriceHistoryTable } from './PriceHistoryTable'
import { RentCompare2021 } from './RentCompare2021'
import { RestaurantsQuiz } from './RestaurantsQuiz'
import { SubgroupChangesChart } from './SubgroupChangesChart'
import { HousingComparisonChart, TenantsChart } from './HousingWeightCharts'
import { HeroCounter } from '../preco-das-casas/HeroCounter'
import styles from '../../page.module.css'

const pct = (value: number) => `${formatNumber(value * 100, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`
const pctOne = (value: number) => `${formatNumber(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`
/** «ovos (+88,9%), batatas (+84,2%) e maçãs e peras (+63,9%)». */
const listChanges = (rows: ReadonlyArray<{ label: string; change: number }>) => {
  const parts = rows.map((row) => `${row.label.toLowerCase()} (${row.change > 0 ? '+' : ''}${pct(row.change)})`)
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} e ${parts.at(-1)}` : parts.join('')
}
const twoDecimals = (value: number) => formatNumber(value, { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** «122 vezes» ou «1,7 vezes»: quantas vezes o preço de 2025 é o do ano de partida. */
const multiple = (value: number) =>
  `${formatNumber(value, { minimumFractionDigits: value < 10 ? 1 : 0, maximumFractionDigits: value < 10 ? 1 : 0 })} vezes`
const relative = (from: number, to: number) => pct(Math.abs(to / from - 1))

const subgroup = (code: string) => {
  const row = subgroupChanges.find((datum) => datum.code === code)
  if (!row) throw new Error(`Subgrupo em falta: ${code}`)
  return { from: share(row.from), to: share(row.to) }
}

export const metadata = articleMetadata(basketPost)


export default function CabazInflacaoPage() {
  const { food, transport } = keyFigures
  const cars = subgroup('0711')
  const lodging = subgroup('1120')
  const dentist = subgroup('0622')
  const rents = subgroup('0411')
  const fuel = subgroup('0722')
  const bankFees = subgroup('1222')
  const gas = subgroup('0452')

  return (
    <main className={styles.page}>
      <article className={`${styles.simplePage} ${styles.wageArticle}`}>
        <Link href="/">Voltar ao início</Link>
        <p className={styles.meta}>
          <span>{basketPost.category}</span>
          <span>{basketPost.date}</span>
        </p>
        <h1>{basketPost.title}</h1>
        <p>{basketPost.summary}</p>
        <dl className={styles.facts}>
          <div>
            <dt>Período</dt>
            <dd>{basketPost.dataPeriod}</dd>
          </div>
        </dl>

        <figure className={styles.articlePhoto}>
          <Image alt={basketPost.image.alt} height={900} priority src={basketPost.image.src} width={1600} />
          <figcaption>
            Ilustração: a largura de cada caixa segue o peso da classe no IPC de 2025; o tracejado mostra o tamanho da
            comida e dos transportes em 2002.
          </figcaption>
        </figure>

        <HeroCounter
          label={`do cabaz da inflação foi para comida e bebidas não alcoólicas em 2025. Em 2002 era ${share(food.from)}.`}
          suffix="%"
          value={food.to / 10}
        />

        <section className={styles.summaryBox} aria-labelledby="summary-title">
          <h2 id="summary-title">Em 30 segundos</h2>
          <ul>
            <li>
              Em 2002, comida e transportes pesavam quase o mesmo no cabaz do IPC: {share(food.from)} e{' '}
              {share(transport.from)}. Em 2025, a comida vale {share(food.to)} e os transportes {share(transport.to)}: perderam{' '}
              {relative(transport.from, transport.to)} do peso que tinham.
            </li>
            <li>
              O peso é a fatia da despesa: sobe quando compramos mais e quando pagamos mais caro. De 2015 a 2025, os preços
              da alimentação subiram {pct(keyFigures.foodPricesSinceFifteen)}, contra {pct(keyFigures.officialSinceFifteen)}{' '}
              no cabaz todo.
            </li>
            <li>
              Desde 2015, ganharam peso a compra de carros, o alojamento e o dentista; perderam os combustíveis, o gás e as
              comissões bancárias. Em 2026 o cabaz mudou de classificação e passou a ter 13 classes.
            </li>
          </ul>
        </section>

        <nav className={styles.tableOfContents} aria-label="Índice do artigo">
          <p className={styles.kicker}>Neste artigo</p>
          <ol>
            <li><a href="#cem-euros">Se o cabaz fossem 100 euros, para onde ia o dinheiro?</a></li>
            <li><a href="#classes">O que ganhou e o que perdeu lugar no cabaz?</a></li>
            <li><a href="#ano-a-ano">O cabaz mudou aos poucos ou aos saltos?</a></li>
            <li><a href="#por-dentro">Carros, dentista ou combustível: o que mudou lá dentro?</a></li>
            <li><a href="#casa">Porque é que a casa pesa tão pouco no cabaz?</a></li>
            <li><a href="#este-ano">A inflação voltou a acelerar em 2026?</a></li>
            <li><a href="#explorar">O que ficou mais caro (e mais barato) desde 2015?</a></li>
            <li><a href="#maquina-do-tempo">Quantas vezes mais caro está tudo desde 1948?</a></li>
            <li><a href="#tu">E isto mexe contigo porquê?</a></li>
            <li><a href="#metodo">Como fizemos isto</a></li>
          </ol>
        </nav>

        <div className={styles.articleBody}>
          <p>
            Quando se diz que a inflação foi de 2,3% em 2025, a pergunta seguinte devia ser: 2,3% de quê? A resposta é
            um cabaz. O Índice de Preços no Consumidor (IPC) acompanha os preços de centenas de tipos de bens e
            serviços, da carne ao dentista, e junta-os numa média. Cada produto pesa na média o que pesa na despesa das famílias. Se a gasolina leva 3%
            do dinheiro, conta 3% na inflação.
          </p>
          <p>
            Esses pesos são públicos, mas andam espalhados. O INE recalcula-os todos os anos, sobretudo a partir das
            Contas Nacionais e do Inquérito às Despesas das Famílias. Fomos buscá-los aos documentos e destaques do INE
            e juntámo-los numa série desde 2002. O resultado é um retrato de como mudou o consumo em Portugal. Também
            mostra porque é que a inflação oficial nem sempre se parece com a de cada um.
          </p>

          <h2 className={styles.sectionHeading} id="cem-euros">1. Se o cabaz fossem 100 euros, para onde ia o dinheiro?</h2>
          <p>
            Imagina que o cabaz são 100 euros. Em 2002, 20 iam para comida e bebidas não alcoólicas e 19 para
            transportes: carros, combustível, manutenção, bilhetes. Em 2025, a comida leva 23 e os transportes 15.
            Escolhe outra classe para ver as restantes.
          </p>
        </div>

        <BasketWaffle />

        <div className={styles.articleBody}>
          <h2 className={styles.sectionHeading} id="classes">2. O que ganhou e o que perdeu lugar no cabaz?</h2>
          <p>
            O cabaz divide-se em 12 grandes categorias de despesa (as classes da COICOP, a classificação europeia do
            consumo). Entre 2002 e 2025, a que mais ganhou peso foi a dos bens e serviços diversos: passou de{' '}
            {share(keyFigures.miscellaneous.from)} para {share(keyFigures.miscellaneous.to)} do cabaz (
            {formatPointChange((keyFigures.miscellaneous.to - keyFigures.miscellaneous.from) / 10)}). É uma categoria-saco,
            com cuidados pessoais, seguros, serviços financeiros, lares e creches. A alimentação vem a seguir (
            {formatPointChange((food.to - food.from) / 10)}), e a saúde passou de {share(keyFigures.health.from)} para{' '}
            {share(keyFigures.health.to)}.
          </p>
          <p>
            Do outro lado estão os transportes ({formatPointChange((transport.to - transport.from) / 10)}), a mobília e o
            equipamento da casa ({share(keyFigures.furnishing.from)} para {share(keyFigures.furnishing.to)}), o vestuário e
            as comunicações. Atenção: entre os dois anos há 23 anos e várias revisões da estrutura de despesa, por isso a
            comparação mostra a direção, não a décima.
          </p>
        </div>

        <ClassDumbbellChart />

        <div className={styles.articleBody}>
          <h2 className={styles.sectionHeading} id="ano-a-ano">3. O cabaz mudou aos poucos ou aos saltos?</h2>
          <p>
            O caminho entre 2002 e 2025 não foi uma linha reta. Os transportes chegaram a {share(keyFigures.transportPeak.weight)}{' '}
            do cabaz em {keyFigures.transportPeak.year} e caíram para {share(keyFigures.transport2009.weight)} quando o INE mudou
            de base em 2009, com um inquérito novo às despesas das famílias. Outros anos mostram choques que não vêm de
            nenhuma revisão.
          </p>

          <RestaurantsQuiz
            actual={keyFigures.restaurants2021.weight}
            after={keyFigures.restaurants2024.weight}
            before={keyFigures.restaurants2020.weight}
          />
        </div>

        <ClassTrendsChart />

        <div className={styles.articleBody}>
          <aside className={styles.scopeAside} aria-labelledby="bases-title">
            <h2 id="bases-title">Porque há saltos e buracos</h2>
            <p>
              O IPC já teve sete séries. Em cada mudança de base, o INE usa um inquérito novo às despesas das famílias e
              os pesos podem dar saltos que não aconteceram de um ano para o outro, como em 2009 e 2013. Desde 2004, os
              pesos também mudam todos os anos, mas não encontrámos quadro publicado para 2003–2007, 2010 e 2011: aí a
              linha interrompe-se, em vez de inventarmos o caminho.
            </p>
            <div className={styles.tableWrap}>
              <table className={styles.dataTable}>
                <caption>Séries do IPC (INE)</caption>
                <thead>
                  <tr>
                    <th scope="col">Base</th>
                    <th scope="col">Desde</th>
                    <th scope="col">Pesos a partir de</th>
                    <th scope="col">Nota</th>
                  </tr>
                </thead>
                <tbody>
                  {cpiBases.map((row) => (
                    <tr key={row.base}>
                      <td>{row.base}</td>
                      <td>{row.from}</td>
                      <td>{row.survey}</td>
                      <td>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </aside>

          <h2 className={styles.sectionHeading} id="por-dentro">4. Carros, dentista ou combustível: o que mudou lá dentro?</h2>
          <p>
            Com a nova série do INE, que vai de 2015 a 2026 e desce até ao produto, dá para abrir as classes. Os
            subgrupos que mais ganharam peso não são os do supermercado. A compra de automóveis passou de {cars.from} para{' '}
            {cars.to} do cabaz, o alojamento (hotéis e afins) de {lodging.from} para {lodging.to} e o dentista de{' '}
            {dentist.from} para {dentist.to}. As rendas de casa subiram de {rents.from} para {rents.to}.
          </p>
          <p>
            Os que mais perderam: combustíveis ({fuel.from} para {fuel.to}), comissões bancárias ({bankFees.from} para{' '}
            {bankFees.to}) e gás ({gas.from} para {gas.to}). Como sempre, cada número mistura quantidade e preço: o
            combustível pesa menos quando fica mais barato, mesmo que se ande o mesmo de carro.
          </p>
        </div>

        <SubgroupChangesChart />

        <div className={styles.articleBody}>
          <aside className={styles.scopeAside} aria-labelledby="hicp-title">
            <h2 id="hicp-title">E os turistas?</h2>
            <p>
              O IPC mede o cabaz de quem vive em Portugal. O Índice Harmonizado (IHPC), usado para comparar países da
              União Europeia, conta também o que os turistas gastam cá. Em 2025, restaurantes e hotéis pesavam{' '}
              {share(keyFigures.restaurantsCpi2025)} do IPC e {share(keyFigures.restaurantsHicp2025)} do
              IHPC. Por isso, os dois índices não se misturam neste artigo.
            </p>
          </aside>

          <p>
            Em janeiro de 2026 o cabaz mudou de classificação. A ECOICOP 2 passa a ter 13 classes: a antiga classe dos
            bens diversos divide-se em seguros e serviços financeiros ({share(keyFigures.finance2026)} do cabaz) e
            cuidados pessoais, proteção social e outros ({share(keyFigures.personal2026)}). Os computadores e
            outro equipamento de informação juntam-se aos telemóveis na classe da informação e comunicação. A comida continua no topo, com{' '}
            {share(keyFigures.food2026)}.
          </p>

          <h2 className={styles.sectionHeading} id="casa">5. Porque é que a casa pesa tão pouco no cabaz?</h2>
          <p>
            Para muitas famílias, a casa é a maior despesa do mês. No cabaz da inflação, a classe da habitação pesa{' '}
            {share(housingFigures.cpiHousing2026)} em 2026, menos de um décimo. Não é um erro: é a forma como
            o IPC é construído. O índice só conta despesa de consumo paga em dinheiro, e isso deixa de fora três coisas:
          </p>
          <ul>
            <li>
              <strong>A renda imputada.</strong> Quem vive em casa própria não paga renda, mas «consome» a casa. As
              contas nacionais e o inquérito às despesas das famílias atribuem-lhe um valor, a renda imputada. O INE
              exclui dos pesos do IPC «todos os fluxos de consumo sem qualquer contrapartida monetária, como por
              exemplo, o arrendamento fictício».
            </li>
            <li>
              <strong>A compra de casa.</strong> Nas contas nacionais, comprar casa conta como investimento, não como
              consumo, por isso o preço das casas não entra no cabaz.
            </li>
            <li>
              <strong>A prestação e os juros do crédito.</strong> Os preços do IPC «excluem juros e outros custos
              associados à aquisição a crédito», escreve o INE. Uma subida da Euribor não mexe na inflação oficial.
            </li>
          </ul>
          <p>
            O que entra é o que se paga todos os meses por usar a casa: as rendas pagas pelos inquilinos (
            {share(housingFigures.cpiRents2026)} do cabaz em 2026), a eletricidade, o gás e outros combustíveis (
            {share(housingFigures.cpiEnergy2026)}), a água, os esgotos, o lixo e o condomínio (
            {share(housingFigures.cpiWater2026)}) e a manutenção da casa ({share(housingFigures.cpiMaintenance2026, 2)}).
          </p>
          <p>
            Quanto pesaria a casa própria? O Inquérito às Despesas das Famílias mede também a renda imputada. Em{' '}
            {housingFigures.comparisonYear}, a habitação valia {share(housingFigures.householdTotal)} da despesa das
            famílias; só a renda imputada valia {share(housingFigures.householdImputed)}. No cabaz do IPC desse ano, a
            habitação pesava {share(housingFigures.cpiHousing2015)}.
          </p>
        </div>

        <HousingComparisonChart />

        <div className={styles.articleBody}>
          <p>
            Há outra razão: os pesos são a média de todas as famílias. As rendas contam com o que pagam os inquilinos e
            com zero para quem vive em casa própria. Em {housingFigures.tenureLatest.year},{' '}
            {pctOne(housingFigures.tenureLatest.tenant)} da população vivia em casa arrendada (
            {pctOne(housingFigures.tenureLatest.tenantMarket)} a preço de mercado) e {pctOne(housingFigures.tenureLatest.owner)} em
            casa própria, {pctOne(housingFigures.tenureLatest.ownerWithLoan)} com crédito à habitação. Para quem arrenda,
            a renda pesa muito mais no orçamento do que no cabaz médio; na calculadora da secção 9 podes subir a
            habitação e ver o efeito.
          </p>
        </div>

        <TenantsChart />

        <div className={styles.articleBody}>
          <p>
            O resultado é que a subida do preço das casas quase não chega à inflação oficial. Chegam as rendas, cujo peso
            no cabaz passou de {share(housingFigures.cpiRents2015)} em {housingFigures.comparisonYear} para{' '}
            {share(housingFigures.cpiRents2026)} em 2026, e a energia da casa.
          </p>

          <h3 id="rendas-stock-fluxo">As rendas do cabaz são as de todos os contratos, não só as novas</h3>
          <p>
            Quem anda à procura de casa para arrendar vê rendas que parecem não caber no cabaz. Não há contradição: o IPC
            mede a renda que pagam todos os inquilinos, incluindo quem tem contrato há muitos anos. Quem muda de casa paga
            o preço do mercado desse momento, que é mais alto. Em {housingFigures.newLease2021.year}, o último ano em que o
            INE tem as duas medidas, a diferença era esta:
          </p>
        </div>

        <RentCompare2021 />

        <div className={styles.articleBody}>
          <p>
            Desde então, a distância cresceu: entre 2021 e {housingFigures.newLeaseLast.year}, a renda mediana dos novos
            contratos por m² subiu {pct(housingFigures.rentsSince2021.newLease)}, e o índice de rendas do IPC{' '}
            {pct(housingFigures.rentsSince2021.stock)}.
          </p>

          <h2 className={styles.sectionHeading} id="este-ano">6. A inflação voltou a acelerar em 2026?</h2>
          <p>
            Os pesos dizem o que conta; os preços dizem quanto sobe. Em {formatMonth(monthlyFigures.latestMonth, true)}, a
            inflação homóloga, ou seja, a subida dos preços face ao mesmo mês do ano anterior, foi de{' '}
            {pct(monthlyFigures.total)}. Desde janeiro, andou entre {pct(monthlyFigures.yearLow.value)} (
            {formatMonth(monthlyFigures.yearLow.month, true)}) e {pct(monthlyFigures.yearHigh.value)} (
            {formatMonth(monthlyFigures.yearHigh.month, true)}). O máximo desde 2019 foi de {pct(monthlyFigures.peak.value)}, em{' '}
            {formatMonth(monthlyFigures.peak.month, true)}.
          </p>
          <p>
            O total esconde ritmos muito diferentes. A inflação subjacente é o indicador que os economistas usam para
            ver a tendência de fundo: o INE calcula-a como o IPC total sem os produtos energéticos e sem os produtos
            alimentares não transformados, os preços que mais saltam de mês para mês. A energia junta a eletricidade, o
            gás e outros combustíveis da casa com os combustíveis do carro. Os alimentos não transformados são a parte
            fresca do cabaz: carne, peixe, fruta e legumes. Tudo o resto conta na subjacente, incluindo o pão, o leite,
            os enchidos e as conservas, as rendas, os restaurantes, as telecomunicações, a roupa e os carros.
          </p>
          <p>
            Em {formatMonth(monthlyFigures.latestMonth, true)}, a subjacente estava em {pct(monthlyFigures.core)}. A energia, em{' '}
            {pct(monthlyFigures.energy)}; os alimentos não transformados, em {pct(monthlyFigures.unprocessedFood)}. Os
            serviços subiam {pct(monthlyFigures.services)} e os bens {pct(monthlyFigures.goods)}. Escolhe um agregado para o
            comparar com o total.
          </p>
        </div>

        <InflationYearChart />

        <div className={styles.articleBody}>
          <h2 className={styles.sectionHeading} id="explorar">7. O que ficou mais caro (e mais barato) desde 2015?</h2>
          <p>
            Os pesos dizem quanto conta cada coisa; os preços, quanto sobe. Escolhemos {everydayFigures.count} coisas do
            dia a dia e fomos ver quanto variou o preço médio de cada uma. Entre {everydayFigures.from} e{' '}
            {everydayFigures.to}, o cabaz todo ficou {pct(everydayFigures.total)} mais caro. As maiores subidas foram as
            dos {listChanges(everydayFigures.top)}. No sentido contrário, {listChanges(everydayFigures.bottom)} ficaram
            mais baratos.
          </p>
          <p>
            Ao todo, {everydayFigures.above} das {everydayFigures.count} subiram mais do que o cabaz. Muda o ano de partida
            para ver como o quadro se altera: desde 2022, por exemplo, o gasóleo e o azeite já descem.
          </p>
        </div>

        <EverydayPricesChart />

        <div className={styles.articleBody}>
          <h2 className={styles.sectionHeading} id="maquina-do-tempo">8. Quantas vezes mais caro está tudo desde 1948?</h2>
          <p>
            O INE reconstruiu para trás as séries de preços de {historyFigures.categories} categorias do cabaz, algumas
            desde 1948. Entre 1948 e 2025, o nível médio dos preços multiplicou-se por{' '}
            {multiple(historyFigures.totalSince1948)}: o que custava 1 passou a custar cerca de{' '}
            {formatNumber(historyFigures.totalSince1948, { maximumFractionDigits: 0 })}. Desde 1990, multiplicou-se por{' '}
            {multiple(historyFigures.totalSince1990)}.
          </p>
          <p>
            Nem tudo subiu ao mesmo ritmo. Desde 1948, o preço do vestuário e calçado multiplicou-se por{' '}
            {multiple(historyFigures.clothingSince1948)} e o dos restaurantes e alojamento por{' '}
            {multiple(historyFigures.restaurantsSince1948)}. A informação e comunicação está hoje mais barata do que em
            1990: o índice de 2025 é {multiple(historyFigures.communicationSince1990)} o de 1990. Desde 2000, a comida
            multiplicou-se por {twoDecimals(historyFigures.foodSince2000)}, um pouco acima do cabaz todo (
            {twoDecimals(historyFigures.totalSince2000)}). Procura um produto ou escolhe o nível de detalhe; carrega num ano para ordenar pelo que mais subiu.
          </p>

          <PriceHistoryTable />

          <p className={styles.calculatorNote}>
            Atenção: são índices, não preços em euros, e são reconstruções do INE na classificação de 2026, não os cabazes
            de cada época. Os produtos (subclasses) só existem desde 2015; antes disso, a série mais fina é a dos subgrupos.
          </p>
        </div>

        <div className={styles.articleBody}>
          <h2 className={styles.sectionHeading} id="tu">9. E isto mexe contigo porquê?</h2>
          <p>
            Porque ninguém tem o cabaz médio. Quem não tem carro escapa ao que acontece aos combustíveis. Quem paga
            renda sente as rendas a dobrar. E quem gasta muito em comida sentiu mais a inflação: de 2015 a 2025, a
            comida ficou {pct(keyFigures.foodPricesSinceFifteen)} mais cara e os restaurantes{' '}
            {pct(keyFigures.restaurantPricesSinceFifteen)}, enquanto o vestuário ficou{' '}
            {pct(-keyFigures.clothingPricesSinceFifteen)} mais barato. Põe as tuas despesas na calculadora.
          </p>

          <PersonalInflationCalculator />


          <section className={styles.methodBox} id="metodo" aria-labelledby="method-title">
            <h2 id="method-title">Como fizemos isto</h2>
            <ul>
              <li>
                <strong>Pesos de 2002 a 2025 (COICOP de 1999, 12 classes).</strong> O INE já não tem estes pesos na base
                de dados. Transcrevemo-los dos destaques mensais do IPC, que trazem o quadro da estrutura de ponderação,
                e do documento metodológico de 2008 para 2002. Cada ano tem a fonte indicada no CSV. Onde dois documentos
                davam o mesmo ano, confirmámos que coincidiam. Em 2002, o próprio INE publica 69,6 ou 69,7 para o
                vestuário e 80,5 ou 80,6 para a casa, consoante o quadro; usámos o mais preciso (69,65 e 80,55).
              </li>
              <li>
                <strong>Buracos.</strong> Não encontrámos pesos publicados para 2003–2007, 2010 e 2011: os destaques
                desses anos não têm o quadro ou já não estão disponíveis. Também não usámos os pesos do IHPC para tapar
                esses buracos, porque o IHPC inclui a despesa de não residentes.
              </li>
              <li>
                <strong>Pesos de 2015 a 2026 (ECOICOP 2).</strong> Indicador 0014675 do INE, até à subclasse (5 dígitos).
                De 2015 a 2025 são os pesos antigos reclassificados pelo INE na nova nomenclatura, por isso algumas
                classes não coincidem com a série anterior. O gráfico de subgrupos usa só esta série.
              </li>
              <li>
                <strong>Calculadora.</strong> Variação de preços de cada classe a partir dos índices anuais do IPC, base
                2025 (indicador 0014641), aplicada a um cabaz fixo. Com o cabaz médio de 2025 dá{' '}
                {pct(keyFigures.averageBasketLastYear)} em 2025 (o INE mede {pct(keyFigures.officialLastYear)}) e{' '}
                {pct(keyFigures.averageBasketSinceFifteen)} de 2015 a 2025 (o INE mede{' '}
                {pct(keyFigures.officialSinceFifteen)}). A diferença vem de o INE mudar os pesos todos os anos e
                valorizá-los a preços de dezembro do ano anterior.
              </li>
              <li>
                <strong>Inflação mês a mês.</strong> Índices mensais do IPC, base 2025, para Portugal, por agregados
                especiais (indicador 0014640). A taxa homóloga é o índice do mês a dividir pelo do mesmo mês do ano
                anterior, menos 1. Sem ajustamento sazonal; o INE pode rever os meses mais recentes.
              </li>
              <li>
                <strong>«O que mais subiu» e máquina do tempo.</strong> Índices anuais (médias do ano) do IPC, base 2025,
                para cada classe, grupo, subgrupo e subclasse (indicador 0014641). A variação entre dois anos é o índice
                do ano final a dividir pelo do ano inicial, menos 1. Mede o preço médio de uma categoria inteira (por
                exemplo, todo o peixe fresco e congelado), não o preço de uma marca numa loja. Os nomes do gráfico são
                simplificações; o nome oficial de cada categoria está na dica e na tabela. As séries anteriores a 2026 foram reconstruídas pelo INE na nova classificação. Os índices
                medem preços médios a qualidade constante, não o preço de uma marca numa loja.
              </li>
              <li>
                <strong>Limites.</strong> Os pesos refletem a despesa monetária das famílias residentes: não incluem,
                por exemplo, a renda imputada a quem vive em casa própria. Antes de 2002 não encontrámos pesos por classe
                do IPC. Os dados foram consultados a 21 de outubro de 2026.
              </li>
            </ul>
          </section>
        </div>

        <BasketTablesTabs />

        <section className={styles.sources} aria-labelledby="sources-title">
          <h2 id="sources-title">Fontes</h2>
          <ul>
            {basketSources.map((source) => (
              <li key={source.url}>
                <a href={source.url} rel="noreferrer" target="_blank">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
          <h3>Descarregar os dados (CSV)</h3>
          <ul>
            {basketDownloads.map((download) => (
              <li key={download.href}>
                <a download href={download.href}>
                  {download.label}
                </a>
              </li>
            ))}
          </ul>
          <p>Dados consultados entre 21 e 23 de outubro de 2026.</p>
          <p>
            Este artigo foi escrito e programado maioritariamente por {basketPost.byline.ai} (IA). A orientação e a
            revisão são de {basketPost.byline.editor}. Pode ter erros: se encontrares algum, diz-nos.{' '}
            <Link href="/sobre#como-fazemos">Saber mais sobre como são feitos os artigos</Link>.
          </p>
        </section>
      </article>
    </main>
  )
}
