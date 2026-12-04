// Factos do artigo sobre as rendas antigas que não estão nos CSV nem em `old-rents-data.ts` (esse é gerado pelo script):
// as regras da lei, as estimativas do Governo, o estado da proposta de lei, as citações da imprensa e a história da D.
// Amélia. Cada bloco diz de onde vem (IDs e fontes do dossier em `editorial/lei-das-rendas-antigas/dossier.md`). A página
// lê tudo daqui: nenhum destes números está escrito à mão no JSX.

/** Corte do artigo: contratos celebrados «até 1990» (as épocas dos Censos que acabam em 1990). Método do dossier, secção 8. */
export const cutoffYear = 1990

/**
 * Ano em que o RAU entrou em vigor (Decreto-Lei n.º 321-B/90, de 15 de outubro) e data da compensação aos senhorios:
 * «até 1990» não é exatamente «antes do RAU» (dossier, ressalva «Até 1990 não é antes do RAU»; F8).
 */
export const rau = {
  decree: 'Decreto-Lei n.º 321-B/90, de 15 de outubro',
  compensationCutoff: '18 de novembro de 1990',
} as const

/** O que circulou na imprensa (E1 do dossier): citações e arredondamentos, não dados nossos. */
export const pressClaims = {
  /** Lusa no Observador, 21/11/2023 (F7): «124.083 contratos de arrendamento habitacional anteriores a 1990». */
  lusa: { when: 'novembro de 2023', quotedCount: '124.083' },
  /** DN, 27/02/2026 (F6): legenda «Existirão cerca de 120 mil arrendamentos habitacionais com rendas congeladas». */
  dn: { when: 'fevereiro de 2026', thousands: 120 },
  /** ECO, 23/02/2023 (F9): «Universo potencial é de 150 mil imóveis». */
  eco: { when: '2023', thousands: 150 },
  /** Lusa no Observador, 30/11/2023 (F8): «Governo aprova compensação aos senhorios de rendas anteriores a 1990». */
  compensation: { when: '2023' },
} as const

/**
 * Estimativas do Governo, julho de 2026 (N28, F13, F14). São estimativas de quantos contratos anteriores a 1990 existem
 * hoje, sem método publicado e fora do texto da PL 103/XVII (F12). Não são contagens.
 */
export const governmentEstimates = {
  month: 'julho',
  year: 2026,
  /** (a) O ministro das Infraestruturas e Habitação, no Parlamento, a 15/07/2026, segundo o Jornal de Negócios (F13). */
  minister: { value: 130_000, day: '15', name: 'Miguel Pinto Luz' },
  /** (b) O Governo, em respostas à Lusa, notícia de 27/07/2026 (F14): «os 30-50 mil contratos». */
  lusa: { from: 30_000, to: 50_000, day: '27', quote: 'os 30-50 mil contratos' },
} as const

/**
 * Proposta de Lei n.º 103/XVII/1, autorização legislativa (N29, F11). Estado a 2026-11-30: aprovada na generalidade a
 * 30/09/2026 e na comissão, em especialidade. Provisório: confirmar à data de publicação (nota do editor no rascunho).
 */
export const bill = {
  number: '103/XVII',
  approvedOn: '30 de setembro',
  statusAsOf: '30 de novembro de 2026',
} as const

/** Regras legais (N26, N27, N30; NRAU na compilação da PGDL, F16; Lei n.º 56/2023, F17; PlanAPP, F3). */
export const rules = {
  nrau: { year: 2006, lawNumber: 'Lei n.º 6/2006' },
  /** Desde 2012 (Lei n.º 31/2012), o inquilino pode invocar baixo rendimento e prová-lo com um comprovativo das Finanças. */
  proofFromYear: 2012,
  /** Baixo rendimento: RABC do agregado inferior a cinco vezes a retribuição mínima nacional anual (RMNA). N26, N30. */
  rmnaMultiple: 5,
  /** Art. 36.º: 65 ou mais anos, ou deficiência com incapacidade igual ou superior a 60% (N26). */
  protectedAge: 65,
  protectedDisabilityPct: 60,
  /** Período de transição do art. 35.º, n.º 1: 5 anos (Lei 31/2012), 8 (Lei 43/2017), 10 (Lei 2/2020). N26. */
  transition: [
    { years: 5, law: 'Lei n.º 31/2012' },
    { years: 8, law: 'Lei n.º 43/2017' },
    { years: 10, law: 'Lei n.º 2/2020' },
  ],
  /** Desde esta lei, em vigor a 7/10/2023, os contratos dos dois casos não transitam para o NRAU (art. 35.º, n.º 1). N26. */
  noTransitionLaw: 'Lei n.º 56/2023',
  noTransitionYear: 2023,
  /** Na transição, sem acordo sobre o tipo e a duração, o contrato fica com prazo certo de cinco anos (PlanAPP, p. 7). N26. */
  fixedTermYears: 5,
  articles: { proof: 'artigo 35.º', age: 'artigo 36.º' },
  /** O estudo da PlanAPP foi feito ao abrigo do art. 228.º da Lei n.º 12/2022. */
  studyLaw: 'art. 228.º da Lei n.º 12/2022',
} as const

/** O estudo da PlanAPP (F3). */
/** `overAge`: a PlanAPP (Tabela 6) diz que cerca de 81% dos 21 614 têm mais de 70 anos (N19; sem data de referência). */
export const planappStudy = { when: 'novembro de 2023', year: 2023, overAge: 70 } as const

/** Período dos pedidos do comprovativo à AT (N7) e ano do rendimento no IRS (N20). */
export const proofPeriod = { from: 2013, to: 2022, irsYear: 2020 } as const

/** O limiar de renda e as épocas de cada Censo (rótulos do INE) a que o texto se refere. */
export const rentThresholds = { low: 100, high: 200 } as const

/** Onde começam os quatro grupos de renda do gráfico V3 (os 12 escalões do INE juntados): menos de 100, 100 a 199,99, 200 a 399,99 e 400 euros ou mais. */
export const rentGroupLimits = [rentThresholds.low, rentThresholds.high, 400] as const

/** Faixas de comparação do quiz Q2 e Q3 (opções erradas, que servem de distratores; mapa de números). */
export const quizDistractors = {
  proof: { almostAll: 95, half: 50 },
  rent: { quarter: 25, half: 50 },
} as const

/**
 * A D. Amélia é inventada (partes 1 e 2). Contrato de 1978 em Lisboa; respondeu à carta da senhoria em março de 2013 a
 * invocar baixo rendimento; 74 anos hoje. Vem da parte 1 e do dossier, secção 6. O contrato nunca ter transitado vem da
 * parte 1 (N40 da parte 1) e só entra por continuidade da série.
 */
export const amelia = {
  contractYear: 1978,
  city: 'Lisboa',
  replyMonth: 'março de 2013',
  age: 74,
  landlord: 'Sónia',
} as const
