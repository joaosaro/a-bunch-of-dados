import Image from 'next/image'
import Link from 'next/link'

import { formatPointChange, formatShare as share } from '@/lib/charts/basket-theme'
import { articleMetadata } from '@/lib/social/metadata'
import { formatNumber } from '@/lib/charts/format'

import {
  basketBudgets,
  basketDownloads,
  basketPost,
  basketSources,
  cpiBases,
  everydayFigures,
  firstYear,
  housingFigures,
  keyFigures,
  lastCoicopYear,
} from './article-data'
import { subgroupChanges } from './basket-data'
import { BasketTablesTabs } from './BasketTablesTabs'
import { BasketWaffle } from './BasketWaffle'
import { ClassDumbbellChart } from './ClassDumbbellChart'
import { ClassTrendsChart } from './ClassTrendsChart'
import { EverydayPricesChart } from './EverydayPricesChart'
import { PersonalInflationCalculator } from './PersonalInflationCalculator'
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

const relative = (from: number, to: number) => pct(Math.abs(to / from - 1))
/** Diferença em p.p. entre dois pesos (em ‰), a partir dos valores com uma casa decimal que o leitor vê. */
const pointChange = (from: number, to: number) => formatPointChange(Math.round(to) / 10 - Math.round(from) / 10)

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
  const fuel = subgroup('0722')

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
              {relative(transport.from, transport.to)} do peso que tinham. Mas nada disto foi gradual: a comida ainda
              pesava {share(keyFigures.food2020.weight)} em 2020 e saltou em 2021; a queda dos transportes concentra-se
              entre 2008 e {keyFigures.transportLow.year}.
            </li>
            <li>
              O peso é a fatia da despesa: sobe quando a despesa nessa categoria cresce mais do que a média, seja por comprarmos mais, seja por o preço subir mais. De 2015 a 2025, os preços
              da alimentação subiram {pct(keyFigures.foodPricesSinceFifteen)}, contra {pct(keyFigures.officialSinceFifteen)}{' '}
              no cabaz todo.
            </li>
            <li>
              Desde 2015, o que mais ganhou peso foi a compra de carros e o alojamento. O que mais perdeu foram os
              combustíveis, apesar de o gasóleo ter subido mais do que o cabaz. Em 2026 o cabaz mudou de classificação e
              passou a ter 13 classes.
            </li>
          </ul>
        </section>

        <nav className={styles.tableOfContents} aria-label="Índice do artigo">
          <p className={styles.kicker}>Neste artigo</p>
          <ol>
            <li><a href="#cem-euros">Se o cabaz fossem 100 euros, para onde ia o dinheiro?</a></li>
            <li><a href="#classes">O que ganhou e o que perdeu lugar no cabaz?</a></li>
            <li><a href="#ano-a-ano">O cabaz mudou aos poucos ou aos saltos?</a></li>
            <li><a href="#por-dentro">O que mudou dentro das classes?</a></li>
            <li><a href="#casa">Porque é que a casa pesa tão pouco no cabaz?</a></li>
            <li><a href="#explorar">O que ficou mais caro (e mais barato) desde 2015?</a></li>
            <li><a href="#tu">E isto mexe contigo porquê?</a></li>
            <li><a href="#metodo">Como fizemos isto</a></li>
          </ol>
        </nav>

        <div className={styles.articleBody}>
          <p>
            Quando se diz que a inflação foi de {pct(keyFigures.officialLastYear)} em 2025, a pergunta seguinte devia ser:
            {pct(keyFigures.officialLastYear)} de quê? A resposta é
            um cabaz. O Índice de Preços no Consumidor (IPC) acompanha os preços de centenas de tipos de bens e
            serviços, da carne ao dentista, e junta-os numa média. Cada produto pesa na média o que pesa na despesa das famílias. Se a gasolina leva 3%
            do dinheiro, conta 3% na inflação.
          </p>
          <p>
            Esses pesos são públicos, mas andam espalhados. O INE recalcula-os todos os anos, sobretudo a partir das
            Contas Nacionais e do Inquérito às Despesas das Famílias. Fomos buscá-los aos documentos e destaques do INE
            e juntámo-los numa série desde 2002. O resultado é um retrato de como mudou o consumo em Portugal. Também
            mostra porque é que a inflação oficial nem sempre se parece com a de cada um. E desfaz uma ideia
            intuitiva: a de que o cabaz muda devagar, ao ritmo dos hábitos. Mudou quase sempre aos saltos.
          </p>

          <h2 className={styles.sectionHeading} id="cem-euros">1. Se o cabaz fossem 100 euros, para onde ia o dinheiro?</h2>
          <p>
            Imagina que o cabaz são 100 euros. Em 2002, 20 iam para comida e bebidas não alcoólicas e 19 para
            transportes: carros, combustível, manutenção, bilhetes. Em 2025, a comida leva 23 e os transportes 15.
            Escolhe outra classe para ver as restantes, ou passa para um cabaz de{' '}
            {formatNumber(basketBudgets[lastCoicopYear] ?? 0)} euros de hoje: em {firstYear}, o mesmo poder de compra
            eram {formatNumber(basketBudgets[firstYear] ?? 0)} euros.
          </p>
        </div>

        <BasketWaffle />

        <div className={styles.articleBody}>
          <h2 className={styles.sectionHeading} id="classes">2. O que ganhou e o que perdeu lugar no cabaz?</h2>
          <p>
            Até 2025, o cabaz dividiu-se em 12 grandes categorias de despesa (as classes da COICOP, a classificação europeia do consumo). Entre 2002 e 2025, a que mais ganhou peso foi a dos bens e serviços diversos: passou de{' '}
            {share(keyFigures.miscellaneous.from)} para {share(keyFigures.miscellaneous.to)} do cabaz (
            {pointChange(keyFigures.miscellaneous.from, keyFigures.miscellaneous.to)}). É uma categoria-saco, com cuidados pessoais, seguros, serviços financeiros, lares e creches. A alimentação vem a seguir (
            {pointChange(keyFigures.food.from, keyFigures.food.to)}), mas o ganho de ponta a ponta é recente: em 2020, a comida
            pesava {share(keyFigures.food2020.weight)}, praticamente o mesmo que em 2002. A saúde passou de {share(keyFigures.health.from)} para{' '}
            {share(keyFigures.health.to)}.
          </p>
          <p>
            Do outro lado estão os transportes ({pointChange(keyFigures.transport.from, keyFigures.transport.to)}), os restaurantes e hotéis (de{' '}
            {share(keyFigures.restaurants.from)} para {share(keyFigures.restaurants.to)}), a mobília e o equipamento da casa ({share(keyFigures.furnishing.from)} para {share(keyFigures.furnishing.to)}), o vestuário e as comunicações. Atenção: entre os dois anos passaram 23 anos e houve várias revisões da estrutura de despesa, por isso a comparação mostra a direção, não a décima.
          </p>
        </div>

        <ClassDumbbellChart />

        <div className={styles.articleBody}>
          <h2 className={styles.sectionHeading} id="ano-a-ano">3. O cabaz mudou aos poucos ou aos saltos?</h2>
          <p>
            Aos saltos, com longos patamares pelo meio. Os transportes chegaram a {share(keyFigures.transportPeak.weight)}{' '}
            do cabaz em {keyFigures.transportPeak.year}, o valor mais alto entre os anos com pesos publicados, e caíram para{' '}
            {share(keyFigures.transport2009.weight)} quando o INE mudou de base em 2009, com um inquérito novo às despesas
            das famílias. Depois da base de 2013 desceram ainda mais, até {share(keyFigures.transportLow.weight)} em{' '}
            {keyFigures.transportLow.year}. Desde então recuperaram um pouco: estão em {share(transport.to)}.
          </p>
          <p>
            A comida fez outro caminho. Oscilou durante quase duas décadas ({share(food.from)} em 2002, um mínimo de{' '}
            {share(keyFigures.foodLow.weight)} em {keyFigures.foodLow.year}, {share(keyFigures.food2020.weight)} em 2020) e saltou para {share(keyFigures.food2021.weight)} em 2021. Não
            voltou a descer, em parte porque ficou mais cara do que o resto do cabaz. O salto de 2021 não vem de nenhuma
            revisão: vem de um ano em que as famílias mudaram de repente onde gastavam o dinheiro.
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
              Desde 1988, o IPC teve sete séries com base própria. Antes houve a série de 1976, só das zonas urbanas do Continente, e os índices de seis cidades, publicados desde 1949. Em cada mudança de base, o INE usa um inquérito novo às despesas das famílias e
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

          <h2 className={styles.sectionHeading} id="por-dentro">4. O que mudou dentro das classes?</h2>
          <p>
            Com a nova série do INE, que vai de 2015 a 2026 e desce até ao produto, dá para abrir as classes. Os maiores
            ganhos não estão no supermercado: a compra de automóveis passou de {cars.from} para {cars.to} do cabaz e o
            alojamento (hotéis e afins) de {lodging.from} para {lodging.to}. No gráfico estão os oito subgrupos que mais
            ganharam e os oito que mais perderam.
          </p>
          <p>
            O caso mais revelador está do outro lado. Os combustíveis foram o subgrupo que mais peso perdeu: passaram de{' '}
            {fuel.from} para {fuel.to}. E, no entanto, o gasóleo ficou {pct(keyFigures.dieselSinceFifteen)} mais caro
            entre 2015 e 2025, mais do que o cabaz todo ({pct(keyFigures.officialSinceFifteen)}). O preço subiu, mas a
            despesa em combustível cresceu menos do que o resto da despesa, e a fatia encolheu. Ficar mais caro não chega
            para pesar mais na inflação.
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
            outro equipamento de informação juntam-se aos telemóveis na classe da informação e comunicação. Algumas classes também mudam de nome: os restaurantes e hotéis passam a restaurantes e serviços de alojamento. A comida continua no topo, com{' '}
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
              <strong>A prestação e os juros do crédito.</strong> O preço que o IPC regista «exclui juros e outros custos associados à compra a crédito», diz o glossário do INE. Uma subida da Euribor não mexe na inflação oficial.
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
            habitação pesava {share(housingFigures.cpiHousing2015)}. Juntar a renda imputada aumenta a despesa total, por isso as outras fatias encolhem em relação ao IPC.
          </p>
        </div>

        <HousingComparisonChart />

        <div className={styles.articleBody}>
          <p>
            Há outra razão: os pesos são a média de todas as famílias. As rendas contam com o que pagam os inquilinos e
            com zero para quem vive em casa própria. Em {housingFigures.tenureLatest.year},{' '}
            {pctOne(housingFigures.tenureLatest.tenant)} da população vivia em casa arrendada ou cedida (
            {pctOne(housingFigures.tenureLatest.tenantMarket)} a preço de mercado) e {pctOne(housingFigures.tenureLatest.owner)} em
            casa própria, {pctOne(housingFigures.tenureLatest.ownerWithLoan)} com crédito à habitação. Para quem arrenda,
            a renda pesa muito mais no orçamento do que no cabaz médio; na calculadora da secção 7 podes subir a
            habitação e ver o efeito.
          </p>
        </div>

        <TenantsChart />

        <div className={styles.articleBody}>
          <p>
            O resultado é que a subida do preço das casas não entra diretamente na inflação oficial. Entram as rendas, cujo peso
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

          <h2 className={styles.sectionHeading} id="explorar">6. O que ficou mais caro (e mais barato) desde 2015?</h2>
          <p>
            Os pesos dizem quanto conta cada coisa; os preços, quanto sobe. Escolhemos {everydayFigures.count} coisas do
            dia a dia e fomos ver quanto variou o preço médio de cada uma. Entre {everydayFigures.from} e{' '}
            {everydayFigures.to}, o cabaz todo ficou {pct(everydayFigures.total)} mais caro. As maiores subidas foram as
            dos {listChanges(everydayFigures.top)}. No sentido contrário, {listChanges(everydayFigures.bottom)} ficaram
            mais baratos.
          </p>
          <p>
            Ao todo, {everydayFigures.above} das {everydayFigures.count} subiram mais do que o cabaz. A lista não é uma amostra do cabaz: escolhemos coisas que se compram com frequência, e muitas são alimentos. Muda o ano de partida
            para ver como o quadro se altera: desde 2022, por exemplo, o gasóleo e os óleos vegetais já descem.
          </p>
        </div>

        <EverydayPricesChart />

        <div className={styles.articleBody}>
          <h2 className={styles.sectionHeading} id="tu">7. E isto mexe contigo porquê?</h2>
          <p>
            Porque ninguém tem o cabaz médio. Quem não tem carro escapa ao que acontece aos combustíveis. Quem paga renda sente as rendas com um peso muito maior do que os {share(housingFigures.cpiRents2026)} do cabaz médio. E quem gasta muito em comida sentiu mais a inflação: de 2015 a 2025, a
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
                e do documento metodológico de 2008 para 2002. Os pesos de 2002 estão a preços médios de 2002, como no quadro 8 do documento metodológico. Cada ano tem a fonte indicada no CSV. Onde dois documentos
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
                {twoDecimals(keyFigures.averageBasketLastYear * 100)}% em 2025 (o INE mede {twoDecimals(keyFigures.officialLastYear * 100)}%) e{' '}
                {pct(keyFigures.averageBasketSinceFifteen)} de 2015 a 2025 (o INE mede{' '}
                {pct(keyFigures.officialSinceFifteen)}). A diferença de 2015 a 2025 vem de o INE mudar os pesos todos os anos e
                valorizá-los a preços de dezembro do ano anterior.
              </li>
              <li>
                <strong>«O que ficou mais caro».</strong> Índices anuais (médias do ano) do IPC, base 2025,
                por subclasse (indicador 0014641). A variação entre dois anos é o índice
                do ano final a dividir pelo do ano inicial, menos 1. Medem o preço médio de uma categoria inteira, a qualidade constante (por exemplo, todo o peixe fresco e congelado), e não o preço de uma marca numa loja. Os nomes do gráfico são
                simplificações; o nome oficial de cada categoria está na dica e na tabela. As séries anteriores a 2026 foram reconstruídas pelo INE na nova classificação.
              </li>
              <li>
                <strong>Limites.</strong> Os pesos refletem a despesa monetária das famílias residentes: não incluem,
                por exemplo, a renda imputada a quem vive em casa própria. Antes de 2002 não encontrámos pesos por classe
                do IPC. Os dados foram consultados entre 21 e 23 de outubro de 2026.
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
