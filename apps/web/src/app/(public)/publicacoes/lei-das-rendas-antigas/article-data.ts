import { requireValue } from '@/lib/article/data'
import type { Post } from '@/lib/article/post'
import { formatDate, formatDecimal, formatInteger } from '@/lib/format'
import {
  groupBands,
  inThousands,
  medianBand,
  oneInEvery,
  planappValue,
  rentBandRows,
  round,
  shareBelow,
  shareOf,
  shareOverAge,
  shareUpToIncome,
} from '@/lib/oldrents/oldrents'

import {
  cutoffYear,
  planappStudy,
  proofPeriod,
  rentGroupLimits,
  rentThresholds,
} from './context-data'
import { censuses, consulted, derived, planapp, planappAge, planappIncome } from './old-rents-data'

const census = (year: number) =>
  requireValue(
    censuses.find((item) => item.year === year),
    `Censos ${year}`,
  )
const first = census(2011)
const last = census(2021)

/** Os contratos até 1990 e os de 2017–2021 em 2021: as duas distribuições de renda do gráfico V3. */
const oldBands = rentBandRows(last.bands, last.upTo1990ByBand)
const recentBands = rentBandRows(last.bands, last.latestByBand)
const plan = (key: string) => planappValue(planapp, key)

const count2021 = last.upTo1990
const publicOrNonprofit = plan('alojamentos_ate_1990_senhorio_publico_ou_sem_fins_lucrativos')
const privateLandlord = plan('alojamentos_ate_1990_restantes')
const rabcPrivate = plan('arrendatarios_rabc_senhorio_privado')

/** Todos os números que a página cita, calculados a partir dos dados e das constantes do artigo. */
export const figures = {
  consulted,
  firstYear: first.year,
  lastYear: last.year,

  // Censos: quantos
  count2021,
  rented2021: last.rented,
  share2021: derived.upTo1990Share2021,
  count2011: first.upTo1990,
  rented2011: first.rented,
  share2011: derived.upTo1990Share2011,
  /** Contratos que deixaram de aparecer entre os censos (valor absoluto) e a variação em %. */
  lost: Math.abs(derived.upTo1990Change2011to2021),
  lostPct: Math.abs(derived.upTo1990Change2011to2021Pct),
  rentedGrowthPct: derived.rentedChange2011to2021Pct,
  /** «Uma em cada seis», «35 em cada 100»… arredondados, para o texto e os títulos. */
  oneInN2021: oneInEvery(derived.upTo1990Share2021),
  oneInN2011: oneInEvery(derived.upTo1990Share2011),
  per100: {
    y2011: Math.round(derived.upTo1990Share2011),
    y2021: Math.round(derived.upTo1990Share2021),
  },
  periodsUpTo1990: { y2011: first.periodsUpTo1990, y2021: last.periodsUpTo1990 },
  /** A época dos Censos 2021 em que cai um contrato de 1978 (a primeira, «Antes de 1987»). */
  ameliaPeriod: last.periodsUpTo1990[0]!,

  // PlanAPP: senhorio e pedidos do comprovativo
  publicOrNonprofit,
  publicShare: shareOf(publicOrNonprofit, count2021),
  /** Em cada 100 casas com contrato até 1990, quantas têm senhorio privado (81,8; o V2 desenha-as). */
  privateShare: derived.privateLandlordUpTo1990Share2021,
  privateLandlord,
  residents: plan('residentes_nos_restantes'),
  rabcPrivate,
  rabcPublic: plan('arrendatarios_rabc_senhorio_publico'),
  rabcTotal: plan('arrendatarios_rabc_nos_censos'),
  rabcShareOfPrivate: derived.rabcPrivateShareOfPrivateUpTo1990,
  rabcOver70: derived.rabcOver70Pct,
  rabcIncomeKnown: derived.rabcIncomeKnown,
  rabcIncomeUpTo: derived.rabcIncomeUpTo15992Pct,
  /** Limite superior do escalão de rendimento onde o IRS de 2020 deixa 70,5% dos agregados (15 992 euros). */
  rabcIncomeLimit: 15_992,
  averageRent: plan('renda_media_rabc_senhorio_privado'),
  /** Quem pediu o comprovativo pelo menos uma vez, em `proofPeriod`; o resto do quadro vem em `planapp`. */
  proofPeriod,
  /** «Em milhares», como circulam nas notícias: 124 083 → 124. */
  privateThousands: inThousands(privateLandlord),

  // Renda em 2021
  oldBands,
  recentBands,
  /** Os 12 escalões juntados em quatro grupos (`rentGroupLimits`), para o gráfico V3; a tabela dos Dados fica com os 12. */
  oldGroups: groupBands(last.bands, last.upTo1990ByBand, rentGroupLimits),
  recentGroups: groupBands(last.bands, last.latestByBand, rentGroupLimits),
  thresholds: rentThresholds,
  below200: {
    old: derived.upTo1990ShareBelow200_2021,
    recent: derived.latestShareBelow200_2021,
  },
  below100: {
    old: shareBelow(last.bands, last.upTo1990ByBand, rentThresholds.low),
    recent: shareBelow(last.bands, last.latestByBand, rentThresholds.low),
  },
  /** «1 em cada 9» nos contratos recentes. */
  recentOneInN: oneInEvery(derived.latestShareBelow200_2021),
  medianOld: derived.upTo1990MedianBand2021,
  medianRecent: derived.latestMedianBand2021,
  recentPeriod: derived.latestPeriod2021,
  /** «Entre 2017 e 2021» → «2017–2021». */
  recentSpan: derived.latestPeriod2021.replace(/Entre (\d+) e (\d+)/, '$1–$2'),
} as const

/** As contas feitas pelas funções de `lib/oldrents`, para os testes as compararem com `derived` e com os CSV. */
export const recomputed = {
  medianOld: medianBand(last.bands, last.upTo1990ByBand),
  medianRecent: medianBand(last.bands, last.latestByBand),
  over70: shareOverAge(planappAge, planappStudy.overAge),
  incomeUpTo: shareUpToIncome(planappIncome, figures.rabcIncomeLimit),
  below200Old: shareBelow(last.bands, last.upTo1990ByBand, rentThresholds.high),
  below200Recent: shareBelow(last.bands, last.latestByBand, rentThresholds.high),
  rabcShareOfPrivate: round((rabcPrivate / privateLandlord) * 100, 1),
}

/** Data de consulta por extenso: «30 de novembro de 2026». */
export const consultedText = formatDate(consulted, {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

/** Texto da percentagem de um valor em %, com uma casa decimal. */
export const pctText = (value: number) => `${formatDecimal(value)}%`

export const oldRentsPost = {
  category: 'Habitação',
  title: 'Porque é que ninguém sabe quantas rendas continuam congeladas?',
  summary: `Nos Censos ${last.year}, ${formatInteger(count2021)} casas arrendadas tinham contrato de ${cutoffYear} ou anterior, menos de metade do peso que tinham em ${first.year}. Mas os Censos contam a data do contrato, não o regime da renda, e ninguém publicou quantas continuam fora do regime novo.`,
  date: '30 de novembro de 2026',
  dataPeriod: `${first.year}–${proofPeriod.to}`,
  byline: { workflow: '1.0', editor: 'João Saro' },
  image: {
    alt: 'Ilustração da porta de um prédio antigo, com uma chave na fechadura e uma caderneta de recibos de renda no degrau.',
    src: '/images/publicacoes/lei-das-rendas-antigas/porta-chave-recibos.svg',
    caption: `Ilustração: os contratos de arrendamento anteriores a ${cutoffYear}, as chamadas rendas antigas.`,
  },
  series: { slug: 'lei-das-rendas', part: 3 },
  slug: '/publicacoes/lei-das-rendas-antigas',
  tabs: ['dados', 'metodo'] as const,
} satisfies Post

/** Fontes (secção 9 do dossier). INE e F11–F17 consultadas a 30 de novembro de 2026; as restantes a 28 de novembro. */
export const oldRentsSources = {
  ine2021: {
    label:
      'INE, Censos 2021: alojamentos familiares clássicos arrendados de residência habitual por escalão da renda e época do contrato (indicador 0012508)',
    url: 'https://www.ine.pt/xurl/indx/0012508',
  },
  ine2011: {
    label:
      'INE, Censos 2011: alojamentos familiares clássicos arrendados de residência habitual por escalão da renda e época do contrato (indicador 0006333)',
    url: 'https://www.ine.pt/xurl/indx/0006333',
  },
  planapp: {
    label:
      'PlanAPP, «Contratos de arrendamento anteriores ao Regime de Arrendamento Urbano: estudo de quantificação e caracterização» (novembro de 2023; feito com o INE e a AT)',
    url: 'https://www.planapp.gov.pt/wp-content/uploads/2024/10/PLANAPP-Estudo-ContratrosArrendamento.pdf',
  },
  questionario2021: {
    label:
      'INE, Censos 2021, questionário do agregado doméstico privado e alojamento: a pergunta sobre a época do contrato de arrendamento',
    url: 'https://censos.ine.pt/scripts/censos_css_js/quest/PT_ma_Q_AgrDomesticoAlojamento_Censos2021_INE.pdf',
  },
  questionario2011: {
    label:
      'INE, Censos 2011, questionário de alojamento familiar (arquivo da Divisão de Estatística da ONU)',
    url: 'https://unstats.un.org/unsd/Demographic/sources/census/quest/PRT2011prLivingQuarterForm.pdf',
  },
  manual2011: {
    label: 'INE, Censos 2011, Manual do Recenseador, pp. 98–99 (IPUMS International)',
    url: 'https://international.ipums.org/international/resources/enum_materials_pdf/enum_instruct_pt2011a.pdf',
  },
  dn: {
    label:
      'DN, «Rendas congeladas. Compensação do Estado chega a menos de 5000 senhorios» (27 de fevereiro de 2026)',
    url: 'https://www.dn.pt/sociedade/rendas-congeladas-compensao-do-estado-chega-a-menos-de-5000-senhorios',
  },
  lusa2023: {
    label:
      'Lusa no Observador, «Apoiar descongelamento das rendas antigas para preços de mercado custaria 653 milhões de euros por ano» (21 de novembro de 2023)',
    url: 'https://observador.pt/2023/11/21/apoiar-descongelamento-das-rendas-antigas-para-precos-de-mercado-custaria-653-me-por-ano/',
  },
  compensation: {
    label:
      'Lusa no Observador, «Governo aprova compensação aos senhorios de rendas anteriores a 1990» (30 de novembro de 2023)',
    url: 'https://observador.pt/2023/11/30/governo-aprova-compensacao-aos-senhorios-de-rendas-anteriores-a-1990/',
  },
  eco: {
    label:
      'ECO, «Rendas congeladas. Universo potencial é de 150 mil imóveis» (23 de fevereiro de 2023)',
    url: 'https://eco.sapo.pt/2023/02/23/rendas-congeladas-universo-potencial-e-de-150-mil-imoveis/',
  },
  parliament: {
    label:
      'Assembleia da República, Proposta de Lei n.º 103/XVII/1: fases, votação na generalidade e documentos',
    url: 'https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377135',
  },
  billText: {
    label:
      'Assembleia da República, texto da Proposta de Lei n.º 103/XVII (exposição de motivos, autorização e anteprojeto de decreto-lei; lido por OCR)',
    url: 'https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377135',
  },
  negocios: {
    label:
      'Jornal de Negócios, «“Vamos resolver metade das rendas antigas”, garante Pinto Luz» (15 de julho de 2026)',
    url: 'https://www.jornaldenegocios.pt/economia/habitacao/detalhe/vamos-resolver-metade-das-rendas-antigas-garante-pinto-luz',
  },
  lusa2026: {
    label:
      'Lusa no Observador, «Fundo de Emergência Habitacional vai apoiar famílias com rendas descongeladas» (27 de julho de 2026)',
    url: 'https://observador.pt/2026/07/27/fundo-de-emergencia-habitacional-vai-apoiar-familias-com-rendas-descongeladas/',
  },
  nrau: {
    label:
      'Procuradoria-Geral Distrital de Lisboa, NRAU (Lei n.º 6/2006), Código Civil (art. 1077.º) e Lei n.º 56/2023, com as versões anteriores de cada artigo',
    url: 'https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=3709&tabela=leis',
  },
  lei562023: {
    label: 'Diário da República, Lei n.º 56/2023, de 6 de outubro (Mais Habitação)',
    url: 'https://diariodarepublica.pt/dr/detalhe/lei/56-2023-222477692',
  },
} as const

export const oldRentsSourceList = Object.values(oldRentsSources)

const csv = (name: string) => `/data/lei-das-rendas-antigas/${name}`

export const oldRentsDownloads = [
  {
    label: `Contratos até ${cutoffYear} e casas arrendadas, Censos ${first.year} e ${last.year}`,
    href: csv('contratos-ate-1990-2011-2021.csv'),
  },
  {
    label: `Renda dos contratos até ${cutoffYear} e dos de ${figures.recentSpan}, Censos ${last.year}`,
    href: csv('renda-contratos-ate-1990-vs-recentes-2021.csv'),
  },
  {
    label: `Estudo da PlanAPP: contratos anteriores a ${cutoffYear}`,
    href: csv('planapp-contratos-anteriores-1990.csv'),
  },
  {
    label: `Casas arrendadas por época do contrato e escalão de renda, Censos ${first.year} e ${last.year}`,
    href: csv('rendas-por-epoca-do-contrato-2011-2021.csv'),
  },
] as const
