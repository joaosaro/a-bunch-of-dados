import type { Post } from '@/lib/article/post'
import {
  changeBetween,
  changedAgainAfter,
  deadlineChanges,
  diplomasBetween,
  extreme,
  isEvictionProcedure,
  monthsBeforeDeadline,
  mostChanged,
  rankByVersions,
  summarizeSurvival,
  tally,
  yearsWithGrowthAbove,
} from '@/lib/rentlaw/rentlaw'
import { requireValue } from '@/lib/article/data'

import {
  churnFrom,
  cristasArticles,
  cristasMethod,
  cristasRevocations,
  diplomaVersions,
  mechanisms,
  realRent,
  realRentFrom,
  rentFlatRun,
  transitionDeadlines,
} from './rent-law-data'

export const cristas = 'Lei n.º 31/2012, de 14/08'
export const lei79 = 'Lei n.º 79/2014, de 19/12'

export const survival = summarizeSurvival(cristasArticles)
const rewritten = survival.byStatus.alterado + survival.byStatus['muito alterado']

export const rentLawPost = {
  category: 'Habitação',
  title: 'Quase metade dos artigos da Lei Cristas mantém o texto de 2012. O núcleo caiu.',
  summary: `Fomos buscar todas as versões dos artigos da lei das rendas no Código Civil, no RAU e no NRAU, desde 1966. Dos ${survival.total} artigos que a Lei Cristas escreveu em 2012, ${survival.surviving} mantêm quase todo o texto, depois de uma revisão do próprio Governo PSD/CDS em 2014 e de oito anos de governos PS. Mas caíram regras centrais: o fim do prazo mínimo, as renovações sem mínimo, a mora de dois meses e a passagem das rendas antigas ao regime novo. A proposta do Governo que está no Parlamento volta a mexer em quase tudo o que caiu.`,
  date: '21 de novembro de 2026',
  dataPeriod: '1948–2026',
  byline: { ai: 'Claude Code, com o modelo Opus 5.5', editor: 'João Saro' },
  image: {
    alt: `Ilustração de uma página de lei com ${survival.total} parágrafos: ${survival.surviving} continuam a azul-escuro, ${rewritten} foram reescritos (a coral) e ${survival.byStatus.revogado} revogados (a cinzento)`,
    src: '/images/publicacoes/lei-das-rendas/lei-cristas.svg',
    caption: `Ilustração: os ${survival.total} artigos que a Lei Cristas escreveu em 2012. Os que continuam iguais ou quase estão a azul-escuro; os outros foram reescritos ou revogados depois.`,
  },
  series: { slug: 'lei-das-rendas', part: 1 },
  slug: '/publicacoes/lei-das-rendas',
  tabs: ['dados', 'metodo'] as const,
} satisfies Post

/** Data de referência do artigo (estado da lei e da proposta no Parlamento). */
export const today = '2026-11-14'

export const changersOf = (diploma: string) =>
  survival.firstChangers.find((row) => row.diploma === diploma)?.count ?? 0

/** Os 19 artigos do procedimento especial de despejo, entre os que a Lei Cristas escreveu. */
export const evictionArticles = cristasArticles.filter(isEvictionProcedure).length
/** Artigos inteiros revogados pela Lei 31/2012 e quantos continuam revogados. */
export const revocations = {
  total: cristasRevocations.length,
  stillRevoked: cristasRevocations.filter((row) => row.stillRevoked).length,
}
/** Dos artigos mudados primeiro pela Lei 79/2014, quantos voltaram a ser mudados depois. */
export const changedAgain79 = changedAgainAfter(cristasArticles, lei79)
/** Os artigos mais vezes mudados desde 2012 (os das rendas antigas). */
export const mostChangedArticles = mostChanged(cristasArticles, 2)
/** O art. 1083.º: quase todo o texto igual, regra da mora mudada. */
export const article1083 = requireValue(
  cristasArticles.find((row) => row.host === 'Código Civil' && row.article === 'Artigo 1083.º'),
  'art. 1083.º',
)

export const mechanismStatus = tally(mechanisms.map((mechanism) => mechanism.status))
export const proposalStatus = tally(mechanisms.map((mechanism) => mechanism.pl103Status))
/** Regras que caíram, no todo ou em parte, depois de 2012. */
export const reverted = mechanisms.filter((mechanism) => mechanism.status !== 'em vigor')
/** Dessas, as que a proposta do Governo volta a mudar. */
export const revertedTouched = reverted.filter((mechanism) => mechanism.pl103Status !== 'não mexe')

const rentAt = (year: number) =>
  requireValue(
    realRent.find((row) => row.year === year),
    `renda real ${year}`,
  )
const trough = extreme(realRent, 'min')

export const rentFigures = {
  trough,
  first: realRent[0]!,
  last: realRent.at(-1)!,
  at: rentAt,
  change: (from: number, to: number) => changeBetween(realRent, from, to),
  /** Anos da queda (desde o início da série) com inflação acima de 20%. */
  highInflationYears: yearsWithGrowthAbove(realRent, 20, realRentFrom, trough.year),
  flatRun: rentFlatRun,
  /** O período em que a renda real ficou quase parada (2000 a 2013) e os seus valores mínimo e máximo. */
  plateau: {
    from: 2000,
    to: 2013,
    min: extreme(realRent, 'min', 2000, 2013),
    max: extreme(realRent, 'max', 2000, 2013),
  },
}

/** Período das leis pequenas dos anos dos governos de António Costa, no gráfico das versões. */
export const recentChurnYears = { from: 2017, to: 2023 } as const

export const churn = {
  from: churnFrom,
  diplomas: diplomaVersions.length,
  versions: diplomaVersions.reduce((sum, row) => sum + row.total, 0),
  rectifications: diplomasBetween(diplomaVersions, churnFrom, diplomaVersions.at(-1)!.year)
    .rectifications,
  recent: diplomasBetween(diplomaVersions, recentChurnYears.from, recentChurnYears.to),
  cristasRank: rankByVersions(diplomaVersions, cristas),
  of: (diploma: string) =>
    requireValue(
      diplomaVersions.find((row) => row.diploma === diploma),
      diploma,
    ),
}

/** Quantas leis adiaram a passagem das rendas antigas e se uma acabou com ela. */
export const deadlineSteps = deadlineChanges(transitionDeadlines)

/** Sensibilidade da comparação de textos: o mesmo limiar de 97% para todos os artigos. */
const singleChanged = cristasMethod.singleThreshold.firstChangers.reduce(
  (sum, row) => sum + row.count,
  0,
)
const single79 =
  cristasMethod.singleThreshold.firstChangers.find((row) => row.diploma === lei79)?.count ?? 0
export const sensitivity = {
  same: cristasMethod.singleThreshold.same,
  changed: singleChanged,
  lei79: single79,
  recent: singleChanged - single79,
}

export const postponements = monthsBeforeDeadline(transitionDeadlines)

/** Leis marcadas no gráfico da renda real. `key`: as que ficam em ecrãs estreitos. */
export const lawMarks = [
  { year: 1985, label: 'Lei 46/85', short: '1985', key: true },
  { year: 1990, label: 'RAU', short: '1990' },
  { year: 2006, label: 'NRAU', short: '2006' },
  { year: 2012, label: 'Lei Cristas', short: '2012', key: true },
  { year: 2019, label: 'Lei 13/2019', short: '2019' },
  { year: 2023, label: 'Mais Habitação', short: '2023', key: true },
] as const

export const rentLawSources = [
  {
    label:
      'Observador, «Como Cavaco, Costa e Cristas foram moldando a lei das rendas até se chegar ao Mais Habitação»',
    url: 'https://observador.pt/especiais/como-cavaco-costa-e-cristas-foram-moldando-a-lei-das-rendas-ate-se-chegar-ao-mais-habitacao/',
  },
  {
    label:
      'Renascença, «Cristas critica renda acessível e é acusada por Costa de ter causado “calamidade social”» (20 de junho de 2018)',
    url: 'https://rr.pt/noticia/politica/2018/06/20/cristas-critica-renda-acessivel-e-e-acusada-por-costa-de-ter-causado-calamidade-social/116446/',
  },
  {
    label:
      'Procuradoria-Geral Distrital de Lisboa, Código Civil (arts. 1022.º–1120.º), com as versões anteriores de cada artigo',
    url: 'https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=775&tabela=leis',
  },
  {
    label:
      'Procuradoria-Geral Distrital de Lisboa, NRAU (Lei n.º 6/2006), com as versões anteriores de cada artigo',
    url: 'https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=691&tabela=leis',
  },
  {
    label: 'Procuradoria-Geral Distrital de Lisboa, RAU (DL n.º 321-B/90), as 11 versões',
    url: 'https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=796&tabela=lei_velhas&nversao=11',
  },
  {
    label:
      'Procuradoria-Geral Distrital de Lisboa, Lei n.º 56/2023 (Mais Habitação), com as alterações de 2024',
    url: 'https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=3709&tabela=leis',
  },
  {
    label: 'Diário da República, Lei n.º 31/2012, de 14 de agosto',
    url: 'https://diariodarepublica.pt/dr/detalhe/lei/31-2012-175305',
  },
  {
    label: 'Diário da República, Lei n.º 56/2023, de 6 de outubro',
    url: 'https://diariodarepublica.pt/dr/detalhe/lei/56-2023-222477692',
  },
  {
    label:
      'Diário da República, Decreto-Lei n.º 43/2024, de 2 de julho (revoga o arrendamento forçado)',
    url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/Decreto_Lei_43_2024.pdf',
  },
  {
    label:
      'Assembleia da República, Proposta de Lei n.º 103/XVII (texto, anteprojeto de decreto-lei e votação na generalidade)',
    url: 'https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377135',
  },
  {
    label: 'Tribunal Constitucional, Acórdão n.º 499/2026, de 27 de maio',
    url: 'https://www.tribunalconstitucional.pt/tc/acordaos/20260499.html',
  },
  {
    label: 'INE, Índice de preços no consumidor, base 2025, anual, por classe (indicador 0014641)',
    url: 'https://www.ine.pt/xurl/indx/0014641/PT',
  },
  {
    label: 'Portal da Habitação (IHRU), Coeficientes de atualização de rendas, 1982–2027',
    url: 'https://www.portaldahabitacao.pt/coeficientes-de-atualizacao-de-rendas',
  },
  {
    label:
      'Francisco Pereira Coelho, Arrendamento. Direito substantivo e processual (reedição RED, 2016)',
    url: 'https://cij.up.pt/client/files/0000000001/pereira-coelho-arrendamento_545.pdf',
  },
  {
    label:
      'Carlos Nunes Silva, «Mercado e políticas públicas em Portugal: a questão da habitação na primeira metade do século XX», Análise Social, 127 (1994)',
    url: 'https://revistas.rcaap.pt/analisesocial/article/view/40404',
  },
  {
    label:
      'Provedor de Justiça, O arrendamento urbano e as situações de degradação do património habitacional edificado',
    url: 'https://www.provedor-jus.pt/documentos/ArrendamentoUrbanoDegradacaoPatrimonioEdificado.pdf',
  },
  {
    label:
      'Lisboa para Pessoas (Lusa), «Nova lei do arrendamento: o que pode mudar?» (7 de outubro de 2026), votação na generalidade',
    url: 'https://lisboaparapessoas.pt/2026/10/07/nova-lei-arrendamento-habitacao/',
  },
  {
    label:
      'Observador, «O que muda na lei das rendas» (2 de outubro de 2014): a revisão de 2014 é uma proposta do Governo aprovada em Conselho de Ministros',
    url: 'https://observador.pt/2014/10/02/o-que-muda-na-lei-das-rendas/',
  },
  {
    label:
      'Governo de Portugal, tomada de posse do XXI Governo Constitucional (26 de novembro de 2015)',
    url: 'https://portugal.gov.pt/gc21/comunicacao/intervencoes/20151126-pm-posse',
  },
  {
    label:
      'Governo de Portugal, tomada de posse do XXIV Governo Constitucional (2 de abril de 2024)',
    url: 'https://portugal.gov.pt/en/gc24/communication/news/luis-montenegros-government-took-office',
  },
  {
    label:
      'Renascença, Francisco Sarsfield Cabral, «O colapso do arrendamento» (9 de agosto de 2016)',
    url: 'https://rr.pt/artigo/francisco-sarsfield-cabral/2016/08/09/o-colapso-do-arrendamento/60940/',
  },
  {
    label:
      'Diário da República, Declaração de Retificação n.º 59-A/2012, de 12 de outubro (retifica a Lei n.º 31/2012)',
    url: 'https://diariodarepublica.pt/dr/detalhe/declaracao-retificacao/59-a-2012-406279',
  },
  {
    label:
      'Imojuris (Vida Imobiliária), «Revisão do regime do arrendamento urbano já deu entrada no parlamento» (21 de agosto de 2026)',
    url: 'https://imojuris.vidaimobiliaria.com/actualidade/noticias/Revisao-do-regime-do-arrendamento-urbano-ja-deu-en/',
  },
  {
    label:
      'DECO Proteste, «Arrendamento: revisão da lei prevê fim do limite às rendas e agiliza despejos» (1 de outubro de 2026)',
    url: 'https://www.deco.proteste.pt/dinheiro/arrendamento/noticias/arrendamento-revisao-lei-preve-fim-limite-rendas-agiliza-despejos',
  },
  {
    label:
      'DECO Proteste, «Arrendamento: o que pode mudar nas rendas e nos despejos» (1 de outubro de 2026)',
    url: 'https://www.deco.proteste.pt/dinheiro/arrendamento/noticias/que-pode-mudar-com-revisao-lei-arrendamento',
  },
  {
    label: 'KPMG, «Alterações propostas ao regime do arrendamento urbano»',
    url: 'https://kpmg.com/pt/pt/insights/law-updates/alteracoes-propostas-ao-regime-do-arrendamento-urbano.html',
  },
  {
    label:
      'RTP, «PSD e Chega chegaram a acordo para alterar na especialidade proposta do Governo sobre arrendamento» (30 de setembro de 2026)',
    url: 'https://www.rtp.pt/noticias/pais/psd-e-chega-chegaram-a-acordo-para-alterar-na-especialidade-proposta-do-governo-sobre-arrendamento_n1768795',
  },
  {
    label:
      'Observador, «PSD e Chega com acordo escrito para as rendas, mas nada está garantido» (1 de outubro de 2026)',
    url: 'https://observador.pt/especiais/psd-e-chega-com-acordo-escrito-para-as-rendas-mas-nada-esta-garantido/',
  },
] as const

export const rentLawDownloads = [
  {
    label: 'Lei Cristas: os 64 artigos e o estado de cada um hoje',
    href: '/data/lei-das-rendas/lei-cristas-artigos.csv',
  },
  {
    label: 'Lei Cristas: 14 regras, de 2006 à proposta de 2026',
    href: '/data/lei-das-rendas/lei-cristas-mecanismos.csv',
  },
  {
    label: 'Versões de artigos escritas por cada diploma, 1990–2023',
    href: '/data/lei-das-rendas/versoes-de-artigos-por-diploma.csv',
  },
  {
    label: `Renda real (IPC das rendas e IPC total), ${realRentFrom}–${realRent.at(-1)!.year}`,
    href: `/data/lei-das-rendas/renda-real-${realRentFrom}-${realRent.at(-1)!.year}.csv`,
  },
  {
    label: 'Coeficientes de atualização das rendas, 1982–2027',
    href: '/data/lei-das-rendas/coeficientes-atualizacao-rendas-1982-2027.csv',
  },
  {
    label: 'Diplomas da linha do tempo, 1948–2026',
    href: '/data/lei-das-rendas/diplomas-1948-2026.csv',
  },
  {
    label: 'Lei Cristas: os 15 artigos revogados em 2012',
    href: '/data/lei-das-rendas/lei-cristas-revogacoes.csv',
  },
] as const
