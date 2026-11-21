import { changeBetween, extreme, monthsBeforeDeadline, summarizeSurvival, tally } from '@/lib/rentlaw/rentlaw'

import {
  churnFrom,
  continentFrom,
  cristasArticles,
  diplomaVersions,
  mechanisms,
  realRent,
  transitionDeadlines,
} from './rent-law-data'

export const rentLawPost = {
  category: 'Economia',
  title: 'Quase metade dos artigos da Lei Cristas ainda está em vigor. O núcleo caiu.',
  summary:
    'Lemos todas as versões de cada artigo da lei das rendas desde 1966. Dos 64 artigos que a Lei Cristas escreveu em 2012, 31 mantêm quase todo o texto, depois de oito anos de governos PS. Caíram os prazos, as renovações, a mora de dois meses e a passagem das rendas antigas ao regime novo. A proposta do Governo que está no Parlamento volta a mexer em quase tudo o que caiu.',
  date: '14 de novembro de 2026',
  dataPeriod: '1948–2026',
  byline: { ai: 'Claude Code, com o modelo Opus 5.5', editor: 'João Saro' },
  image: {
    alt: 'Ilustração de uma página de lei com 64 parágrafos: 30 continuam a teal, os outros foram riscados a coral',
    src: '/images/publicacoes/lei-das-rendas/lei-cristas.svg',
  },
  slug: '/publicacoes/lei-das-rendas',
  tabs: ['dados', 'metodo'] as const,
}

function requireValue<T>(value: T | undefined | null, label: string): T {
  if (value === undefined || value === null) throw new Error(`Valor em falta: ${label}`)
  return value
}

/** Data de referência do artigo (estado da lei e da proposta no Parlamento). */
export const today = '2026-11-14'
export const cristas = 'Lei n.º 31/2012, de 14/08'

export const survival = summarizeSurvival(cristasArticles)
export const changersOf = (diploma: string) => survival.firstChangers.find((row) => row.diploma === diploma)?.count ?? 0

export const mechanismStatus = tally(mechanisms.map((mechanism) => mechanism.status))
export const proposalStatus = tally(mechanisms.map((mechanism) => mechanism.pl103Status))
/** Regras que caíram, no todo ou em parte, depois de 2012. */
export const reverted = mechanisms.filter((mechanism) => mechanism.status !== 'em vigor')
/** Dessas, as que a proposta do Governo volta a mudar. */
export const revertedTouched = reverted.filter((mechanism) => mechanism.pl103Status !== 'não mexe')

const rentAt = (year: number) => requireValue(realRent.find((row) => row.year === year), `renda real ${year}`)

export const rentFigures = {
  peak: extreme(realRent, 'max'),
  trough: extreme(realRent, 'min', continentFrom),
  first: realRent[0]!,
  last: realRent.at(-1)!,
  at: rentAt,
  change: (from: number, to: number) => changeBetween(realRent, from, to),
}

export const churn = {
  from: churnFrom,
  diplomas: diplomaVersions.length,
  versions: diplomaVersions.reduce((sum, row) => sum + row.total, 0),
  of: (diploma: string) => requireValue(diplomaVersions.find((row) => row.diploma === diploma), diploma),
}

export const postponements = monthsBeforeDeadline(transitionDeadlines)

/** Leis marcadas no gráfico da renda real. `key`: as que ficam em ecrãs estreitos. */
export const lawMarks = [
  { year: 1948, label: 'Lei 2030', short: '1948', key: true },
  { year: 1966, label: 'Código Civil', short: '1966' },
  { year: 1974, label: 'DL 445/74', short: '1974', key: true },
  { year: 1985, label: 'Lei 46/85', short: '1985', key: true },
  { year: 1990, label: 'RAU', short: '1990' },
  { year: 2006, label: 'NRAU', short: '2006' },
  { year: 2012, label: 'Lei Cristas', short: '2012', key: true },
  { year: 2019, label: 'Lei 13/2019', short: '2019' },
  { year: 2023, label: 'Mais Habitação', short: '2023', key: true },
] as const

export const rentLawSources = [
  {
    label: 'Observador, «Como Cavaco, Costa e Cristas foram moldando a lei das rendas até se chegar ao Mais Habitação»',
    url: 'https://observador.pt/especiais/como-cavaco-costa-e-cristas-foram-moldando-a-lei-das-rendas-ate-se-chegar-ao-mais-habitacao/',
  },
  {
    label: 'Renascença, «Cristas critica renda acessível e é acusada por Costa de ter causado “calamidade social”» (20 de junho de 2018)',
    url: 'https://rr.pt/noticia/politica/2018/06/20/cristas-critica-renda-acessivel-e-e-acusada-por-costa-de-ter-causado-calamidade-social/116446/',
  },
  {
    label: 'Procuradoria-Geral Distrital de Lisboa, Código Civil (arts. 1022.º–1120.º), com as versões anteriores de cada artigo',
    url: 'https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=775&tabela=leis',
  },
  {
    label: 'Procuradoria-Geral Distrital de Lisboa, NRAU (Lei n.º 6/2006), com as versões anteriores de cada artigo',
    url: 'https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=691&tabela=leis',
  },
  {
    label: 'Procuradoria-Geral Distrital de Lisboa, RAU (DL n.º 321-B/90), as 11 versões',
    url: 'https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=796&tabela=lei_velhas&nversao=11',
  },
  {
    label: 'Procuradoria-Geral Distrital de Lisboa, Lei n.º 56/2023 (Mais Habitação), com as alterações de 2024',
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
    label: 'Diário da República, Decreto-Lei n.º 43/2024, de 2 de julho (revoga o arrendamento forçado)',
    url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/Decreto_Lei_43_2024.pdf',
  },
  {
    label: 'Assembleia da República, Proposta de Lei n.º 103/XVII (texto, anteprojeto de decreto-lei e votação na generalidade)',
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
    label: 'Francisco Pereira Coelho, Arrendamento. Direito substantivo e processual (reedição RED, 2016)',
    url: 'https://cij.up.pt/client/files/0000000001/pereira-coelho-arrendamento_545.pdf',
  },
  {
    label: 'Carlos Nunes Silva, «Mercado e políticas públicas em Portugal: a questão da habitação na primeira metade do século XX», Análise Social, 127 (1994)',
    url: 'https://revistas.rcaap.pt/analisesocial/article/view/40404',
  },
  {
    label: 'Provedor de Justiça, O arrendamento urbano e as situações de degradação do património habitacional edificado',
    url: 'https://www.provedor-jus.pt/documentos/ArrendamentoUrbanoDegradacaoPatrimonioEdificado.pdf',
  },
  {
    label: 'Lisboa para Pessoas (Lusa), «Nova lei do arrendamento: o que pode mudar?» (7 de outubro de 2026), votação na generalidade',
    url: 'https://lisboaparapessoas.pt/2026/10/07/nova-lei-arrendamento-habitacao/',
  },
] as const

export const rentLawDownloads = [
  { label: 'Lei Cristas: os 64 artigos e o estado de cada um hoje', href: '/data/lei-das-rendas/lei-cristas-artigos.csv' },
  { label: 'Lei Cristas: 14 regras, de 2006 à proposta de 2026', href: '/data/lei-das-rendas/lei-cristas-mecanismos.csv' },
  { label: 'Versões de artigos escritas por cada diploma, 1990–2023', href: '/data/lei-das-rendas/versoes-de-artigos-por-diploma.csv' },
  { label: 'Renda real (IPC das rendas e IPC total), 1948–2025', href: '/data/lei-das-rendas/renda-real-1948-2025.csv' },
  { label: 'Coeficientes de atualização das rendas, 1982–2027', href: '/data/lei-das-rendas/coeficientes-atualizacao-rendas-1982-2027.csv' },
  { label: 'Diplomas da linha do tempo, 1948–2026', href: '/data/lei-das-rendas/diplomas-1948-2026.csv' },
] as const
