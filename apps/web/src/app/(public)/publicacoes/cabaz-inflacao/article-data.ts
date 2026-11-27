import type { Post } from '@/lib/article/post'
import {
  basketInflation,
  classChanges,
  classPriceChanges,
  weightsForYear,
} from '@/lib/cabaz/basket'
import { annualChange, everydayChanges } from '@/lib/cabaz/everyday'
import {
  compareRents2021,
  rollRentComparison,
  type BracketCount,
  type RentComparison,
} from '@/lib/cabaz/rent-2021'
import { requireValue } from '@/lib/article/data'

import {
  classIndices,
  coicopWeights,
  ecoicopWeights,
  hicpWeights2025,
  totalIndices,
} from './basket-data'
import { productIndices } from './everyday-prices-data'
import {
  censusRentedAreas,
  censusRentsByEpoch,
  householdHousingSpending,
  housingTenure,
  housingWeights,
  localRents,
  newLeaseRents,
} from './housing-data'
import { everydayItems } from './price-examples'
import { formatPct, formatShare } from '@/lib/format'

export const basketPost = {
  category: 'Preços',
  title: 'Mais para a comida, menos para os transportes: como mudou o cabaz da inflação',
  summary:
    'A inflação mede-se com um cabaz de compras que o INE pesa todos os anos. Juntámos esses pesos desde 2002: a comida andou entre 18% e 22% durante quase 20 anos e saltou para o topo com a pandemia; os transportes caíram sobretudo entre 2008 e 2014.',
  date: '26 de outubro de 2026',
  dataPeriod: '2002–2026',
  byline: { ai: 'Claude Code, com o modelo Opus 5.5', editor: 'João Saro' },
  image: {
    alt: 'Ilustração de um cesto de compras com caixas coloridas cuja largura segue o peso de cada classe no IPC de 2025: comida a coral, a maior, e transportes a azul',
    src: '/images/publicacoes/cabaz-inflacao/cabaz-ilustracao.svg',
    caption:
      'Ilustração: a largura de cada caixa segue o peso da classe no IPC de 2025; o tracejado mostra o tamanho da comida e dos transportes em 2002.',
  },
  slug: '/publicacoes/cabaz-inflacao',
  tabs: ['dados', 'metodo'] as const,
} satisfies Post

export const firstYear = 2002
export const lastCoicopYear = 2025
export const ecoicopFrom = 2015
export const ecoicopTo = 2026

/** Último ano com rendas de novos contratos e índice de rendas do IPC. */
export const rentLatestYear = Math.min(
  requireValue(newLeaseRents.at(-1), 'rendas novas, último ano').year,
  productIndices.end,
)
/** Variação do índice de rendas do IPC (só existe para o país) desde os Censos 2021. */
const cpiRentsSince2021 = requireValue(
  annualChange(productIndices, '04110', 2021, rentLatestYear) ?? undefined,
  'rendas IPC desde 2021',
)

/** Renda de quem já arrendava e de um contrato novo num local: em 2021 (Censos) e no último ano (estimativa). */
function rentPlace(
  name: string,
  rents: readonly BracketCount[],
  areas: readonly BracketCount[],
  newLease: ReadonlyArray<{ year: number; median: number }>,
) {
  const perM2 = (year: number) =>
    requireValue(
      newLease.find((row) => row.year === year),
      `rendas novas ${name}, ${year}`,
    ).median
  const comparison = requireValue(
    compareRents2021(rents, areas, perM2(2021)) ?? undefined,
    `rendas ${name}, 2021`,
  )
  return {
    name,
    years: {
      2021: { perM2: perM2(2021), comparison },
      [rentLatestYear]: {
        perM2: perM2(rentLatestYear),
        comparison: rollRentComparison(comparison, perM2(rentLatestYear), cpiRentsSince2021),
      },
    } as Record<number, { perM2: number; comparison: RentComparison }>,
  }
}

/** Cabaz de 1000 € em 2025 e o equivalente em 2002, descontada a inflação (IPC total). */
const budgetToday = 1000
export const basketBudgets: Readonly<Record<number, number>> = {
  [firstYear]: Math.round(
    (budgetToday * requireValue(totalIndices[firstYear], `IPC total ${firstYear}`)) /
      requireValue(totalIndices[lastCoicopYear], `IPC total ${lastCoicopYear}`),
  ),
  [lastCoicopYear]: budgetToday,
}

const first = weightsForYear(coicopWeights, firstYear)
const last = weightsForYear(coicopWeights, lastCoicopYear)
const weightOf = (weights: Map<string, number>, code: string, label: string) =>
  requireValue(weights.get(code), label)

const changes = classChanges(coicopWeights, firstYear, lastCoicopYear)
const restaurants = coicopWeights.filter((datum) => datum.code === '11')
const ecoicop2026 = weightsForYear(ecoicopWeights, ecoicopTo)

/** Variações de preço por classe ECOICOP 2 e totais oficiais, para a calculadora. */
export const priceChanges = {
  lastYear: classPriceChanges(classIndices, 2024, 2025),
  sinceFifteen: classPriceChanges(classIndices, 2015, 2025),
}

/** Despesa média por 1000 euros em 2025, na ECOICOP 2 (a classificação dos índices). */
export const averageSpending2025 = Object.fromEntries(
  weightsForYear(ecoicopWeights, 2025),
) as Record<string, number>

/** Números citados no texto, calculados a partir dos mesmos dados dos gráficos. */
export const keyFigures = {
  food: {
    from: weightOf(first, '01', 'alimentação 2002'),
    to: weightOf(last, '01', 'alimentação 2025'),
  },
  transport: {
    from: weightOf(first, '07', 'transportes 2002'),
    to: weightOf(last, '07', 'transportes 2025'),
  },
  transportPeak: requireValue(
    coicopWeights.find((datum) => datum.code === '07' && datum.year === 2008),
    'transportes 2008',
  ),
  transport2009: requireValue(
    coicopWeights.find((datum) => datum.code === '07' && datum.year === 2009),
    'transportes 2009',
  ),
  transportLow: requireValue(
    coicopWeights.filter((datum) => datum.code === '07').sort((a, b) => a.weight - b.weight)[0],
    'mínimo dos transportes',
  ),
  foodLow: requireValue(
    coicopWeights.filter((datum) => datum.code === '01').sort((a, b) => a.weight - b.weight)[0],
    'mínimo da alimentação',
  ),
  food2020: requireValue(
    coicopWeights.find((datum) => datum.code === '01' && datum.year === 2020),
    'alimentação 2020',
  ),
  food2021: requireValue(
    coicopWeights.find((datum) => datum.code === '01' && datum.year === 2021),
    'alimentação 2021',
  ),
  health: { from: weightOf(first, '06', 'saúde 2002'), to: weightOf(last, '06', 'saúde 2025') },
  miscellaneous: {
    from: weightOf(first, '12', 'diversos 2002'),
    to: weightOf(last, '12', 'diversos 2025'),
  },
  clothing: {
    from: weightOf(first, '03', 'vestuário 2002'),
    to: weightOf(last, '03', 'vestuário 2025'),
  },
  furnishing: { from: weightOf(first, '05', 'casa 2002'), to: weightOf(last, '05', 'casa 2025') },
  communication: {
    from: weightOf(first, '08', 'comunicações 2002'),
    to: weightOf(last, '08', 'comunicações 2025'),
  },
  biggestGain: requireValue([...changes].sort((a, b) => b.change - a.change)[0], 'maior subida'),
  biggestLoss: requireValue([...changes].sort((a, b) => a.change - b.change)[0], 'maior descida'),
  restaurants2021: requireValue(
    restaurants.find((datum) => datum.year === 2021),
    'restaurantes 2021',
  ),
  restaurants2020: requireValue(
    restaurants.find((datum) => datum.year === 2020),
    'restaurantes 2020',
  ),
  restaurants2024: requireValue(
    restaurants.find((datum) => datum.year === 2024),
    'restaurantes 2024',
  ),
  restaurantsHicp2025: requireValue(hicpWeights2025[10], 'IHPC restaurantes 2025'),
  restaurants: {
    from: weightOf(first, '11', 'restaurantes 2002'),
    to: weightOf(last, '11', 'restaurantes 2025'),
  },
  restaurantsCpi2025: weightOf(last, '11', 'restaurantes 2025'),
  food2026: weightOf(ecoicop2026, '01', 'alimentação 2026'),
  finance2026: weightOf(ecoicop2026, '12', 'seguros 2026'),
  personal2026: weightOf(ecoicop2026, '13', 'cuidados pessoais 2026'),
  officialLastYear: requireValue(priceChanges.lastYear.get('00'), 'IPC total 2025'),
  officialSinceFifteen: requireValue(priceChanges.sinceFifteen.get('00'), 'IPC total 2015–2025'),
  dieselSinceFifteen: requireValue(
    annualChange(productIndices, '07221', 2015, productIndices.end) ?? undefined,
    'gasóleo 2015–2025',
  ),
  averageBasketLastYear: basketInflation(averageSpending2025, priceChanges.lastYear) ?? 0,
  averageBasketSinceFifteen: basketInflation(averageSpending2025, priceChanges.sinceFifteen) ?? 0,
  foodPricesSinceFifteen: requireValue(
    priceChanges.sinceFifteen.get('01'),
    'preços alimentação 2015–2025',
  ),
  clothingPricesSinceFifteen: requireValue(
    priceChanges.sinceFifteen.get('03'),
    'preços vestuário 2015–2025',
  ),
  restaurantPricesSinceFifteen: requireValue(
    priceChanges.sinceFifteen.get('11'),
    'preços restaurantes 2015–2025',
  ),
}

const comparisonYear = 2015
const household2015 = requireValue(
  householdHousingSpending.find((row) => row.year === comparisonYear),
  `inquérito às despesas ${comparisonYear}`,
)
const tenureLatest = requireValue(housingTenure.at(-1), 'regime de ocupação mais recente')
const tenureFirst = requireValue(housingTenure[0], 'regime de ocupação mais antigo')
const housingAt = (code: string, year: number) =>
  requireValue(
    housingWeights.find((row) => row.code === code && row.year === year)?.weight,
    `habitação ${code} ${year}`,
  )

/** Números da secção sobre habitação. */
export const housingFigures = {
  comparisonYear,
  household: household2015,
  householdTotal: household2015.total,
  householdImputed: requireValue(household2015.imputedRent ?? undefined, 'renda imputada'),
  householdLatest: requireValue(householdHousingSpending.at(-1), 'último inquérito'),
  cpiHousing2015: housingAt('04', comparisonYear),
  cpiHousing2026: housingAt('04', 2026),
  cpiRents2015: housingAt('041', comparisonYear),
  cpiRents2026: housingAt('041', 2026),
  /** Censos 2021: uma linha por época do contrato e, no fim, todos. */
  newLease2021: requireValue(
    newLeaseRents.find((row) => row.year === 2021),
    'rendas novas, 2021',
  ),
  /** Stock dos Censos e novos contratos, em €/mês, no país, em Lisboa e no Porto: 2021 e o último ano (estimado). */
  rentPlaces: [
    rentPlace('Portugal', censusRentsByEpoch, censusRentedAreas, newLeaseRents),
    ...localRents.map((place) =>
      rentPlace(place.name, place.rentsByEpoch, place.rentedAreas, place.newLease),
    ),
  ],
  newLeaseLast: requireValue(newLeaseRents.at(-1), 'rendas novas, último ano'),
  /** Desde 2021: rendas dos novos contratos (€/m²) e índice de rendas do IPC, até ao último ano. */
  rentsSince2021: {
    newLease:
      requireValue(newLeaseRents.at(-1), 'rendas novas').median /
        requireValue(
          newLeaseRents.find((row) => row.year === 2021),
          'rendas novas, 2021',
        ).median -
      1,
    stock: cpiRentsSince2021,
  },
  cpiEnergy2026: housingAt('045', 2026),
  cpiWater2026: housingAt('044', 2026),
  cpiMaintenance2026: housingAt('043', 2026),
  tenureLatest,
  tenureFirst,
}

const everyday2015 = everydayChanges(productIndices, everydayItems, 2015, productIndices.end)

/** Números da secção «O que mais subiu», de 2015 ao último ano. */
export const everydayFigures = {
  from: 2015,
  to: productIndices.end,
  count: everyday2015.length,
  total: requireValue(
    annualChange(productIndices, '00', 2015, productIndices.end) ?? undefined,
    'cabaz 2015–2025',
  ),
  top: everyday2015.slice(0, 3),
  bottom: everyday2015.slice(-3).reverse(),
  above: everyday2015.filter(
    (row) => row.change > (annualChange(productIndices, '00', 2015, productIndices.end) ?? 0),
  ).length,
}

/** Nomes curtos dos subgrupos ECOICOP 2 do gráfico de barras. */
export const subgroupLabels: Record<string, string> = {
  '0111': 'Pão e cereais',
  '0118': 'Açúcar e doces',
  '0321': 'Calçado',
  '0411': 'Rendas de casa',
  '0452': 'Gás',
  '0611': 'Medicamentos',
  '0621': 'Cuidados preventivos',
  '0622': 'Dentista',
  '0711': 'Compra de automóveis',
  '0722': 'Combustíveis',
  '0723': 'Manutenção do carro',
  '0947': 'Jogos de azar',
  '0961': 'Cinema, teatro e concertos',
  '0974': 'Papelaria',
  '1120': 'Alojamento (hotéis e afins)',
  '1222': 'Comissões bancárias',
}

/**
 * Séries do IPC, segundo o INE: Documento metodológico IPC 2008 (com a nota da base 2002), destaque de
 * janeiro de 2013 e notas explicativas de 2025 (reproduzidas pelo SREA).
 */
export const cpiBases = [
  {
    base: '1983',
    from: 'jan. 1988',
    survey: 'Inquérito às Receitas e Despesas Familiares 1980/81',
    note: 'Só Continente, 500 produtos; 9 classes.',
  },
  {
    base: '1991',
    from: 'jan. 1992',
    survey: 'Inquérito aos Orçamentos Familiares 1989/90',
    note: 'Primeiro IPC do país inteiro.',
  },
  {
    base: '1997',
    from: 'jan. 1998',
    survey: 'Inquérito aos Orçamentos Familiares 1994/95',
    note: 'Adota a COICOP: 12 classes.',
  },
  {
    base: '2002',
    from: 'jan. 2003',
    survey: 'Inquérito aos Orçamentos Familiares 2000',
    note: 'Desde 2004, encadeado todos os dezembros: os pesos mudam todos os anos.',
  },
  {
    base: '2008',
    from: 'jan. 2009',
    survey: 'Inquérito às Despesas das Famílias 2005/06',
    note: 'Nova estrutura de despesa.',
  },
  {
    base: '2012',
    from: 'jan. 2013',
    survey: 'Inquérito às Despesas das Famílias 2010/11, Censos 2011 e Contas Nacionais',
    note: 'Nova estrutura de despesa.',
  },
  {
    base: '2025',
    from: 'jan. 2026',
    survey:
      'Contas Nacionais e Inquérito às Despesas das Famílias 2022/23 (já usado nos pesos de 2025)',
    note: 'ECOICOP 2: 13 classes.',
  },
] as const

const destaque = (boui: number) =>
  `https://www.ine.pt/ngt_server/attachfileu.jsp?look_parentBoui=${boui}&att_display=n&att_download=y`

export const basketSources = [
  {
    label:
      'INE, ponderadores do IPC, base 2025, por classe a subclasse ECOICOP 2, 2015–2026 (indicador 0014675)',
    url: 'https://www.ine.pt/xurl/indx/0014675/PT',
  },
  {
    label: 'INE, IPC anual por produto, da classe à subclasse, base 2025 (indicador 0014641)',
    url: 'https://www.ine.pt/xurl/indx/0014641/PT',
  },
  {
    label: 'INE, Documento metodológico do IPC 2008 (inclui a nota metodológica da base 2002)',
    url: 'https://www.ine.pt/publicacoes/DOCMET_PDF_246_1_0.pdf',
  },
  {
    label: 'INE, destaque do IPC de janeiro de 2009 (pesos de 2008 e 2009)',
    url: destaque(62096293),
  },
  {
    label: 'INE, destaque do IPC de janeiro de 2013 (pesos de 2012 e 2013)',
    url: destaque(153438747),
  },
  {
    label: 'INE, destaque do IPC de janeiro de 2014 (pesos de 2013 e 2014)',
    url: destaque(212754432),
  },
  {
    label: 'INE, destaque do IPC de janeiro de 2015 (pesos de 2014 e 2015)',
    url: destaque(225821228),
  },
  {
    label: 'INE, destaque do IPC de janeiro de 2016 (pesos de 2015 e 2016)',
    url: destaque(252527047),
  },
  {
    label: 'INE, destaque do IPC de janeiro de 2017 (pesos de 2016 e 2017)',
    url: destaque(284381453),
  },
  {
    label: 'INE, destaque do IPC de janeiro de 2018 (pesos de 2017 e 2018)',
    url: destaque(318438899),
  },
  {
    label: 'INE, destaque do IPC de janeiro de 2019 (pesos de 2018 e 2019)',
    url: destaque(358281104),
  },
  { label: 'INE, destaque do IPC de fevereiro de 2020 (pesos de 2020)', url: destaque(422952463) },
  {
    label: 'INE, destaque do IPC de novembro de 2021 (pesos de 2021 e efeito da pandemia)',
    url: destaque(534973368),
  },
  { label: 'INE, destaque do IPC de dezembro de 2022 (pesos de 2022)', url: destaque(593306191) },
  { label: 'INE, destaque do IPC de setembro de 2023 (pesos de 2023)', url: destaque(630907862) },
  {
    label: 'INE, destaque do IPC de janeiro de 2024 (pesos de 2023 e 2024)',
    url: destaque(651417467),
  },
  {
    label: 'INE, destaque do IPC de fevereiro de 2025 (pesos do IPC e do IHPC em 2025)',
    url: destaque(716869690),
  },
  {
    label:
      'INE, valor mediano das rendas de novos contratos de arrendamento, Metodologia 2026 (indicador 0014698)',
    url: 'https://www.ine.pt/xurl/indx/0014698/PT',
  },
  {
    label:
      'INE, Censos 2021, alojamentos arrendados por escalão de renda mensal (indicador 0012508)',
    url: 'https://www.ine.pt/xurl/indx/0012508/PT',
  },
  {
    label: 'INE, Censos 2021, alojamentos arrendados por escalão de área útil (indicador 0012526)',
    url: 'https://www.ine.pt/xurl/indx/0012526/PT',
  },
  {
    label:
      'Eurostat, hbs_str_t211, estrutura da despesa de consumo das famílias (Inquérito às Despesas das Famílias), com renda imputada',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/hbs_str_t211/default/table',
  },
  {
    label: 'Eurostat, ilc_lvho02, população por regime de ocupação da habitação (EU-SILC)',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/ilc_lvho02/default/table',
  },
  {
    label:
      'SREA, IPC de dezembro de 2025, com os pesos nacionais e as notas explicativas do INE (fontes dos pesos de 2025)',
    url: 'https://srea.azores.gov.pt/wp-content/uploads/2026/01/122025Pub_IPC.pdf',
  },
] as const

export const basketDownloads = [
  {
    label: 'Pesos por classe, COICOP antiga, 2002–2025 (com a fonte de cada ano)',
    href: '/data/cabaz-inflacao/ponderadores-classes-coicop-2002-2025.csv',
  },
  {
    label: 'Pesos ECOICOP 2, da classe à subclasse, 2015–2026',
    href: '/data/cabaz-inflacao/ponderadores-ecoicop2-2015-2026.csv',
  },
  {
    label: 'Índices de preços por classe, 2015, 2024 e 2025',
    href: '/data/cabaz-inflacao/indices-precos-classes-2015-2025.csv',
  },
  {
    label: 'IPC anual por produto, da classe à subclasse, 1948–2025 (JSON)',
    href: '/data/cabaz-inflacao/ipc-anual-por-produto.json',
  },
  {
    label: 'Habitação: pesos no IPC, despesa das famílias com renda imputada e regime de ocupação',
    href: '/data/cabaz-inflacao/habitacao-cabaz-e-despesa.csv',
  },
] as const

/** Palpite sobre o peso de restaurantes e hotéis no cabaz de 2021 (opções em %). */
export const restaurantsQuiz = {
  question: `Em 2020, restaurantes e hotéis valiam ${formatShare(keyFigures.restaurants2020.weight)} do cabaz. Quanto passaram a valer em 2021?`,
  options: [11, 9, 7.5, 6].map((value) => ({ label: formatPct(value, value % 1 ? 1 : 0), value })),
  actual: keyFigures.restaurants2021.weight / 10,
  answer: `Caíram para ${formatShare(keyFigures.restaurants2021.weight)}, o efeito da pandemia nos pesos. Em 2024 já iam em ${formatShare(keyFigures.restaurants2024.weight)}.`,
}
