import { requireValue } from '@/lib/article/data'
import type { Post } from '@/lib/article/post'
import { formatInteger } from '@/lib/format'
import {
  bandEdgesMonths,
  bandRow,
  counterDurationRange,
  counterPeak,
  counterRequestSeries,
  courtEndedAt,
  courtMeasureChange,
  courtMeasurePairs,
  durationAt,
  durationRange,
  mean,
  pctChange,
  range,
  reasonSplit,
  requireCounterValue,
  round,
  roundTo,
} from '@/lib/evictions/evictions'

import {
  consulted,
  counterDuration,
  counterIndicators,
  counterReasons,
  courtEvictionDuration,
  courtEvictionDurationDgaj,
  courtEvictions,
  courtMinistryFigures,
  derived,
  durationPercentiles,
  lastFullYear,
  lawChanges,
  pedCourt,
  scale,
} from './evictions-data'

// Parâmetros que não vêm dos dados: a lei, as citações da imprensa e a escolha de anos do artigo. Ficam aqui, com nome,
// para a página não ter números soltos.
export const legal = {
  /** Rendas em atraso que permitem pôr fim ao contrato (CC, art. 1083.º, n.º 3): três meses desde a Lei 43/2017… */
  moraMonths: 3,
  /** … e dois meses antes, com a Lei 31/2012. */
  moraMonthsBefore2017: 2,
} as const

/** O que disseram proprietários e jornais (citações; não são dados nossos). */
export const pressClaims = {
  /** «três, quatro e cinco anos» (Associação Lisbonense de Proprietários ao DN, 2024). */
  landlordYears: [3, 5] as const,
  /** O idealista noticiou um aumento de mais de 40% nos títulos de desocupação de 2025 face a 2024 (citado a partir de excerto). */
  idealistaRisePct: 40,
  idealistaYear: 2025,
  /** O DN/Dinheiro Vivo titulou, em 2024, «Pedidos de despejo aumentam 17%». */
  dnRisePct: 17,
  /** «3 mil despejos por ano», a soma do DN (2026). */
  dnThousandsPerYear: 3,
} as const

/** Anos que o artigo mostra no gráfico dos escalões e na série do balcão. */
const bandYears = { before: 2019, pandemic: 2021, recent: 2024 } as const
const reportYears = [2014, 2015, 2016, 2017] as const
const reportUntil = reportYears.at(-1)!
/** Quebra de série das ações findas: a DGPJ passou a recolher pelo Citius (INE, nota da DGPJ). */
export const courtSeriesBreak = 2007

const pordata = courtEvictionDuration.filter((row) => row.source === 'pordata')
const courtLast = courtEvictionDuration.at(-1)!
const [court2021, court2025] = durationRange(courtEvictionDuration, 2021, lastFullYear)
const mj = (year: number, indicator: string) =>
  requireValue(
    courtMinistryFigures.find((row) => row.year === year && row.indicator === indicator)?.value,
    `${indicator} ${year}`,
  )
const counter = (year: number, indicator: string) =>
  requireCounterValue(counterIndicators, year, indicator)

const requestsPeak = counterPeak(counterIndicators, 'pedidos')
const titlesPeak = counterPeak(counterIndicators, 'titulos')
const requestSeries = counterRequestSeries(counterIndicators, 2013, lastFullYear, reportUntil)

const court2025Row = courtEndedAt(courtEvictions, lastFullYear)
const court2006Row = courtEndedAt(courtEvictions, courtSeriesBreak - 1)
const beforeBreak = courtEvictions
  .filter((row) => row.year < courtSeriesBreak)
  .map((row) => row.total)
const since2021 = courtEvictions.filter((row) => row.year >= 2021).map((row) => row.total)

const sharesOfRequests = Object.values(derived.counterSharesOfRequests2014to2017)
const bna = (year: number) => bandRow(durationPercentiles, 'bna_acao', year)
const ped = (species: string, year: number) =>
  requireValue(
    pedCourt.find((row) => row.species === species && row.year === year),
    `fase judicial ${species} ${year}`,
  )
const typicalBnaYears = durationPercentiles
  .filter((row) => row.species === 'bna_acao' && ![2020, 2021, lastFullYear].includes(row.year))
  .map((row) => row.year)

const dgaj = courtEvictionDurationDgaj.map(([year, , months]) => ({ year, months }))
const pordataSameYears = dgaj.map(({ year }) => durationAt(pordata, year))
/** Os anos com as duas medidas da duração em tribunal (caixa do V3): PORDATA/DGPJ contra a extração da DGAJ. */
const courtMeasures = courtMeasurePairs(pordata, dgaj)
const promiseYear = Number(lawChanges[0]!.date.slice(0, 4))
const reasonsFirst = reasonSplit(counterReasons, reportYears[0])
const reasonsLast = reasonSplit(counterReasons, lastFullYear)
const noOpposition = counterDurationRange(counterDuration, 'média, sem oposição', [...reportYears])
const withOpposition = counterDurationRange(counterDuration, 'média, com oposição', [
  ...reportYears,
])

/** Todos os números que a página cita, calculados a partir dos dados. */
export const figures = {
  consulted,
  lastFullYear,
  articleYear: Number(consulted.slice(0, 4)),
  promiseYear,
  basStart: requireValue(
    lawChanges.find((row) => row.diploma.startsWith('Portarias n.º 49/2024')),
    'BAS',
  ).date,
  /** Ano em que o BNA começou a receber pedidos (o artigo do DN de 2026 conta registos desde aí). */
  bnaStartYear: Number(
    requireValue(
      lawChanges.find((row) => row.summary.startsWith('O BNA começa')),
      'BNA',
    ).date.slice(0, 4),
  ),
  bandEdgesMonths,

  // Tempo: balcão
  counterDays: derived.counterMeanDays,
  counterDaysExpresso: derived.counterMeanDaysExpresso,
  counterMonths: derived.counterMeanDays293InMonths,
  noOpposition,
  withOpposition,
  dgajCompare: derived.dgajCounterVsCourt,
  reportYears,
  refusedRange: range(sharesOfRequests.map((row) => row.recusados)),
  oppositionRange: range(sharesOfRequests.map((row) => row.oposicoes)),
  titlesRange: range(sharesOfRequests.map((row) => row.titulos)),
  courtActionRange: range(Object.values(derived.pedCourtActionEntriesShareOfRequests2014to2017)),
  /** «Outros procedimentos» do BNA em tribunal (autorizações de entrada, diferimentos) e a soma com a ação especial, 2014–2017. */
  otherProceduresRange: range(Object.values(derived.bnaOtherProceduresShareOfRequests2014to2017)),
  allCourtEntriesRange: range(Object.values(derived.pedCourtAllEntriesShareOfRequests2014to2017)),
  courtAction2025Share: derived.pedCourtActionEntries2025ShareOfRequests,

  // Tempo: tribunal
  courtLast: courtLast.months,
  courtRange2021: [court2021, court2025] as const,
  /** Duração média em 2021–2024 (a mesma nos quatro anos). */
  court2021to2024: durationRange(courtEvictionDuration, 2021, lastFullYear - 1),
  courtAt: (year: number) => durationAt(courtEvictionDuration, year),
  court1990s: durationRange(pordata, 1993, 1999),
  courtPeak: pordata.reduce((best, row) => (row.months > best.months ? row : best)),
  dgaj,
  dgajRange: range(dgaj.map((row) => row.months)),
  pordataSameYearsRange: range(pordataSameYears),
  courtMeasures,
  /** Da Lei Cristas ao último ano da DGAJ: quanto mudou cada medida. */
  courtMeasureTrend: courtMeasureChange(courtMeasures, promiseYear, courtMeasures.at(-1)!.year),

  // Escalões da fase judicial
  bandYears,
  bna,
  basAction: bandRow(durationPercentiles, 'bas_acao', lastFullYear),
  basAuthorization: bandRow(durationPercentiles, 'bas_autorizacao', lastFullYear),
  commonActions: bandRow(durationPercentiles, 'acoes_declarativas_comuns', lastFullYear),
  typicalBnaYears,
  typicalMinUpTo3: Math.min(...typicalBnaYears.map((year) => bna(year).shareUpTo3Months)),
  typicalMaxOver1Year: Math.max(...typicalBnaYears.map((year) => bna(year).shareOver1Year)),
  /** Os anos de escalões que vão de 2014 a 2019 (antes da pandemia). */
  beforePandemicUpTo3: range(
    durationPercentiles
      .filter((row) => row.species === 'bna_acao' && row.year <= 2019)
      .map((row) => row.shareUpTo3Months),
  ),
  bnaMean: (year: number) => requireValue(ped('bna_acao', year).meanMonths, `média BNA ${year}`),
  bnaEntered: (year: number) => ped('bna_acao', year).entered,
  bandCoverage: derived.bnaShareOfEndedWithBandRange,
  methodGap: derived.bandMeanMinusOfficialRange,

  // Quantos
  requests: (year: number) => counter(year, 'pedidos'),
  requestsAlt: (year: number) => counter(year, 'pedidos_alternativo'),
  requestsPeak,
  requestSeries,
  missingRequestYears: requestSeries.filter((row) => row.value === null).map((row) => row.year),
  requestsVsPeak: pctChange(counter(lastFullYear, 'pedidos'), requestsPeak.value),
  requestsVs2019: derived.requests2025vs2019Pct,
  requestsVsLastYear: derived.requests2025vs2024Pct,
  requests2023vs2022: derived.requests2023vs2022Pct,
  vacated: (year: number) => counter(year, 'desocupacoes'),
  vacatedChange: derived.vacated2025vs2024Pct,
  titlesPeak,
  vacatedVsTitlesPeak: pctChange(counter(lastFullYear, 'desocupacoes'), titlesPeak.value),
  titles: (year: number) => counter(year, 'titulos'),
  titlesAlt: (year: number) => counter(year, 'titulos_alternativo'),
  courtEnded2025: [court2025Row.total, court2025Row.totalMax] as const,
  courtEnded2025About: roundTo(mean([court2025Row.total, court2025Row.totalMax]), 50),
  courtEnded2006: court2006Row.total,
  courtEndedBeforeBreak: roundTo(mean(beforeBreak), 1000),
  courtEndedSince2021: range(since2021).map((value) => roundTo(value, 50)) as [number, number],
  courtEndedMj: mj(lastFullYear, 'findas'),
  courtEnteredMj: mj(lastFullYear, 'entradas'),
  courtEndedMjGap: derived.courtEndedMj2025vsOpenDataPct,
  pending: (year: number) => mj(year, 'pendentes'),
  pendingChange: derived.courtPending2025vs2022Pct,

  // Escala
  rented: scale.rentedDwellings2021,
  atContracts: scale.atContracts,
  per1000: {
    requests: scale.counterRequestsPer1000Rented2025,
    vacated: scale.counterVacatedPer1000Rented2025,
    court: scale.courtHousingEndedPer1000Rented2025,
  },
  nonHousingShare: derived.counterHousingShareRange2014to2017
    .map((value) => round(100 - value, 1))
    .reverse() as [number, number],

  // Motivos
  reasonsFirst,
  reasonsLast,
  reasonYears: { first: reportYears[0], last: lastFullYear },
  nonPaymentRange: {
    report: range(reportYears.map((year) => reasonSplit(counterReasons, year).nonPayment)),
    recent: range(
      [lastFullYear - 1, lastFullYear].map((year) => reasonSplit(counterReasons, year).nonPayment),
    ),
  },
  nonRenewalRange: {
    report: range(reportYears.map((year) => reasonSplit(counterReasons, year).nonRenewal)),
    recent: range(
      [lastFullYear - 1, lastFullYear].map((year) => reasonSplit(counterReasons, year).nonRenewal),
    ),
  },
  courtOtherReason: derived.housingOtherReasonShare,
} as const

export const evictionsPost = {
  category: 'Habitação',
  title: 'Despejar não é rápido nem impossível. Quanto tempo demora, afinal?',
  summary: `Há cerca de ${formatInteger(roundTo(figures.requests(lastFullYear), 100))} pedidos de despejo por ano no balcão, menos ${Math.round(Math.abs(figures.requestsVsPeak))}% do que em ${requestsPeak.year}, o ano mais alto com dados. No balcão, o procedimento demora em média ${figures.counterDays} dias, do pedido ao fim; em tribunal, ${court2021} a ${court2025} meses, só até à sentença. São médias, e não encontrámos nenhuma fonte oficial que publique a mediana. Nas oposições e incidentes que o balcão envia a tribunal, na maioria dos anos mais de metade acaba em ${bandEdgesMonths[0]} meses, mas uma minoria arrasta-se por mais de um ano.`,
  date: '23 de novembro de 2026',
  dataPeriod: `${courtEvictionDuration[0]!.year}–${lastFullYear}`,
  byline: { ai: 'Claude Code, com o modelo Opus 5.5', editor: 'João Saro' },
  image: {
    alt: 'Ilustração de um molho de chaves pendurado num calendário de parede, com as folhas dos meses a voar',
    src: '/images/publicacoes/lei-das-rendas-despejos/chaves-calendario.svg',
    caption: 'Ilustração: quanto tempo demora a devolver as chaves de uma casa arrendada?',
  },
  series: { slug: 'lei-das-rendas', part: 2 },
  slug: '/publicacoes/lei-das-rendas-despejos',
  tabs: ['dados', 'metodo'] as const,
} satisfies Post

/** Fontes (secção 9 do dossier), com a data de publicação de cada uma. A parte 1 cita-se na página. */
export const evictionsSources = {
  dgpjFindos: {
    label:
      'DGPJ, Estatísticas da Justiça, dados abertos: processos cíveis findos nos tribunais judiciais de 1.ª instância (atualizado a 30 de outubro de 2026)',
    url: 'https://dados.gov.pt/datasets/processos-civeis-findos-nos-tribunais-judiciais-de-1-a-instancia',
  },
  dgpjMovimento: {
    label: 'DGPJ, dados abertos: movimento de processos nos tribunais judiciais de 1.ª instância',
    url: 'https://apiestatisticas.justica.gov.pt/OpenData/api/PT/Tribunais/Judiciais1Instancia/CSV/DownloadMovimentoProcessos',
  },
  dgpjDuracoes: {
    label: 'DGPJ, dados abertos: durações médias dos processos findos (1.ª instância)',
    url: 'https://apiestatisticas.justica.gov.pt/OpenData/api/PT/Tribunais/Judiciais1Instancia/CSV/DownloadDuracoesMediasProcessosFindos',
  },
  dgpjEscaloes: {
    label:
      'DGPJ, dados abertos: escalões de duração dos processos findos (1.ª instância, desde 2007)',
    url: 'https://apiestatisticas.justica.gov.pt/OpenData/api/PT/Tribunais/Judiciais1Instancia/CSV/DownloadEscaloesDuracaoProcessosFindos',
  },
  pordata: {
    label:
      'PORDATA, Duração média de alguns processos cíveis findos nos tribunais judiciais de 1.ª instância (fonte: DGPJ/MJ; atualizado a 18 de fevereiro de 2026)',
    url: 'https://www.pordata.pt/Portugal/Dura%C3%A7%C3%A3o+m%C3%A9dia+de+alguns+processos+c%C3%ADveis+findos+nos+Tribunais+Judiciais+de+1.%C2%AA+inst%C3%A2ncia-992',
  },
  ine: {
    label:
      'INE, Censos 2021: alojamentos familiares clássicos de residência habitual por regime de ocupação (indicador 0014622)',
    url: 'https://www.ine.pt/xurl/indx/0014622',
  },
  ineMeta: {
    label:
      'INE, metainformação do indicador 0007348 (DGPJ): definição da duração média dos processos findos e mudança da recolha em 2007',
    url: 'https://www.ine.pt/ine/json_indicador/pindicaMeta.jsp?varcd=0007348&lang=PT',
  },
  dgaj: {
    label:
      'DGAJ, «Relatório 2018 — Balcão Nacional do Arrendamento» (junho de 2018; dados do IGFEJ de 2013 a 2017, não consolidados)',
    url: 'https://www.helenaroseta.pt/documentos/1537723392X8wLY7as9Gj99ZU4.pdf',
  },
  cnn: {
    label:
      'CNN Portugal, «Ficaram pendentes 2.670 processos de despejo nos tribunais em 2025» (12 de maio de 2026; dados do Ministério da Justiça)',
    url: 'https://cnnportugal.iol.pt/despejos/tribunais/ficaram-pendentes-2-670-processos-de-despejo-nos-tribunais-em-2025-numero-esta-a-aumentar-nos-ultimos-anos/20260512/6a020844d34e28842c83e5ec',
  },
  dn2026: {
    label:
      'DN, «Balcão do arrendamento regista 3 mil despejos por ano, em média, desde 2013» (29 de setembro de 2026; levantamento do IGFEJ)',
    url: 'https://dn.pt/economia/balco-do-arrendamento-regista-3-mil-despejos-por-ano-em-mdia-desde-2013',
  },
  dn2024a: {
    label:
      'DN/Dinheiro Vivo, «Pedidos de despejo aumentam 17%, a maioria por incumprimento» (26 de fevereiro de 2024; Ministério da Justiça)',
    url: 'https://www.dn.pt/1011466542/pedidos-de-despejo-aumentam-17-a-maioria-por-incumprimento',
  },
  dn2024b: {
    label:
      'DN, «Há 1950 pedidos de despejo num universo de 900 mil contratos» (13 de novembro de 2024; DGAJ)',
    url: 'https://www.dn.pt/5690571949/ha-1950-pedidos-de-despejo-num-universo-de-900-mil-contratos',
  },
  negocios2023: {
    label:
      'Jornal de Negócios, «Depois do travão da pandemia, despejos aumentam em 2022» (3 de março de 2023; Ministério da Justiça via Público)',
    url: 'https://www.jornaldenegocios.pt/economia/habitacao/rendas/detalhe/depois-do-travao-da-pandemia-despejos-aumentam-em-2022',
  },
  negocios2022: {
    label:
      'Jornal de Negócios, «Despejos ainda estão em linha com números do pré-pandemia» (2 de dezembro de 2022; Ministério da Justiça)',
    url: 'https://www.jornaldenegocios.pt/economia/detalhe/despejos-estao-em-linha-com-numeros-do-pre-pandemia',
  },
  idealista: {
    label:
      'idealista, notícia de 2026 sobre o aumento dos despejos (IGFEJ via Público); citada a partir de um excerto, porque a página recusa leitura automática',
    url: 'https://www.idealista.pt/news/node/74532',
  },
  oa: {
    label:
      'Ordem dos Advogados (reprodução do Público), «Despejos sobem 14% e há milhares de processos em tribunal» (5 de agosto de 2025; DGAJ)',
    url: 'https://portal.oa.pt/comunicacao/imprensa/2025/8/5/despejos-sobem-14-e-ha-milhares-de-processos-em-tribunal/',
  },
  comparaja: {
    label:
      'ComparaJá, «Pedidos de despejo em Portugal demoram em média dez meses» (4 de novembro de 2026), que cita o Expresso de 30 de outubro de 2026 (não lido)',
    url: 'https://www.comparaja.pt/credito-habitacao/noticias/pedidos-despejo-portugal-media-dez-meses-2026',
  },
  eco: {
    label:
      'ECO, «Senhorios despejam 130 inquilinos por mês desde janeiro» (18 de agosto de 2025; Ministério da Justiça via JN)',
    url: 'https://eco.sapo.pt/2025/08/18/senhorios-despejam-130-inquilinos-por-mes-desde-janeiro/',
  },
  pandemicLaws: {
    label:
      'Leis da pandemia (Lei 1-A/2020, Lei 16/2020, Lei 4-B/2021, Lei 13-B/2021 e Lei 31/2023), textos no Portal das Finanças',
    url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/Lei_1_A_2020.pdf',
  },
  castelo: {
    label:
      'H. Castelo, «O arrendamento urbano nas leis temporárias de 2020», Revista do Ministério Público, n.º especial COVID-19 (2020)',
    url: 'https://cedis.novalaw.unl.pt/wp-content/uploads/2022/04/HC_2020_O_arrendamento_urbano_nas_leis_temporarias_de_2020_RMP_EspecialCovid-19.pdf',
  },
  nrau: {
    label:
      'Procuradoria-Geral Distrital de Lisboa, NRAU (Lei n.º 6/2006), com as versões anteriores de cada artigo',
    url: 'https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=691&tabela=leis',
  },
  codigoCivil: {
    label:
      'Procuradoria-Geral Distrital de Lisboa, Código Civil (arts. 1022.º–1120.º), com as versões anteriores de cada artigo',
    url: 'https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=775&tabela=leis',
  },
  portaria: {
    label:
      'Portarias n.º 49/2024 e 50/2024 (Diário da República, 15 de fevereiro de 2024): o Balcão do Arrendatário e do Senhorio',
    url: 'https://vlex.pt/vid/portaria-n-49-2024-1029702563',
  },
  rtp: {
    label:
      'RTP, «PSD e Chega chegaram a acordo para alterar na especialidade proposta do Governo sobre arrendamento» (30 de setembro de 2026)',
    url: 'https://www.rtp.pt/noticias/pais/psd-e-chega-chegaram-a-acordo-para-alterar-na-especialidade-proposta-do-governo-sobre-arrendamento_n1768795',
  },
  observador: {
    label:
      'Observador, «PSD e Chega com acordo escrito para as rendas, mas nada está garantido» (1 de outubro de 2026)',
    url: 'https://observador.pt/especiais/psd-e-chega-com-acordo-escrito-para-as-rendas-mas-nada-esta-garantido/',
  },
  parlamento: {
    label: 'Assembleia da República, Proposta de Lei n.º 103/XVII',
    url: 'https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377135',
  },
} as const

export const evictionsSourceList = Object.values(evictionsSources)

const csv = (name: string) => `/data/lei-das-rendas-despejos/${name}`

export const evictionsDownloads = [
  {
    label: `Balcão de despejos: pedidos e resultados, 2014–${lastFullYear}`,
    href: csv('balcao-despejo-indicadores-2014-2025.csv'),
  },
  {
    label: `Balcão de despejos: motivos dos pedidos, 2014–${lastFullYear}`,
    href: csv('balcao-despejo-motivos-2014-2025.csv'),
  },
  { label: 'Balcão de despejos: duração média', href: csv('balcao-despejo-duracao.csv') },
  {
    label: `Ações de despejo findas nos tribunais, ${courtEvictions[0]!.year}–${lastFullYear}`,
    href: csv('acoes-despejo-findas-1994-2025.csv'),
  },
  {
    label: `Duração média das ações de despejo, ${courtEvictionDuration[0]!.year}–${lastFullYear}`,
    href: csv('acoes-despejo-duracao-media-1993-2025.csv'),
  },
  {
    label: `Ações de despejo: entradas, findas e pendentes (Ministério da Justiça), 2021–${lastFullYear}`,
    href: csv('acoes-despejo-ministerio-justica-2021-2025.csv'),
  },
  {
    label: `Fase judicial do procedimento especial de despejo, 2013–${lastFullYear}`,
    href: csv('procedimento-despejo-fase-judicial-2013-2025.csv'),
  },
  {
    label: `Escalões de duração e percentis, 2007–${lastFullYear}`,
    href: csv('duracao-percentis-escaloes-2007-2025.csv'),
  },
  { label: 'Casas arrendadas e rácios de despejo', href: csv('escala-casas-arrendadas.csv') },
  {
    label: 'Leis que mexem no tempo do despejo, 2012–2026',
    href: csv('leis-tempo-despejo-2012-2026.csv'),
  },
] as const
