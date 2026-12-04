// Gerado por scripts/build-lei-das-rendas-antigas.py a partir do INE (Censos 2011, 0006333; Censos 2021, 0012508)
// e do estudo da PlanAPP (novembro de 2023). Consulta: 2026-11-30. Não editar à mão.

export type CensusOldContracts = {
  year: 2011 | 2021
  code: string
  lastUpdated: string | null
  /** Alojamentos familiares clássicos arrendados de residência habitual. */
  rented: number
  /** Dos quais com contrato celebrado até 1990 (data do contrato, não o regime legal). */
  upTo1990: number
  periodsUpTo1990: string[]
  periods: string[]
  /** Escalões de renda mensal do INE, por ordem; os de 2011 e 2021 não são iguais. */
  bands: string[]
  latestPeriod: string
  upTo1990ByBand: number[]
  latestByBand: number[]
  source: string
}
export type PlanappFigure = { key: string; value: number; unit: string; what: string; page: string }

export const consulted = '2026-11-30'

/** Censos 2011 e 2021, Portugal. Contas sobre os escalões publicados pelo INE. */
export const censuses: readonly CensusOldContracts[] = [
  {
    year: 2011,
    rented: 778883,
    upTo1990: 268912,
    periodsUpTo1990: ['Antes de 1975', '1975 - 1986', '1987 - 1990'],
    periods: [
      'Antes de 1975',
      '1975 - 1986',
      '1987 - 1990',
      '1991 - 2000',
      '2001 - 2005',
      '2006 - 2011',
    ],
    bands: [
      'Menos de 20 euros',
      '20 - 34,99 euros',
      '35 - 49,99 euros',
      '50 - 74,99 euros',
      '75 - 99,99 euros',
      '100 - 149,99 euros',
      '150 - 199,99 euros',
      '200 - 299,99 euros',
      '300 - 399,99 euros',
      '400 - 499,99 euros',
      '500 - 649,99 euros',
      '650 euros ou mais',
    ],
    latestPeriod: '2006 - 2011',
    upTo1990ByBand: [43077, 44641, 31537, 42707, 29591, 29975, 12965, 14452, 17649, 1180, 693, 445],
    latestByBand: [4298, 4102, 2733, 4014, 3601, 14231, 24454, 81452, 102874, 46677, 31492, 23073],
    code: '0006333',
    lastUpdated: '2012-11-20',
    source:
      'INE, Censos 2011, indicador 0006333 (https://www.ine.pt/xurl/indx/0006333). Consulta: 2026-11-30',
  },
  {
    year: 2021,
    rented: 922810,
    upTo1990: 151620,
    periodsUpTo1990: ['Antes de 1987', 'Entre 1987 e 1990'],
    periods: [
      'Antes de 1987',
      'Entre 1987 e 1990',
      'Entre 1991 e 2005',
      'Entre 2006 e 2011',
      'Entre 2012 e 2016',
      'Entre 2017 e 2021',
    ],
    bands: [
      'Menos de 20 euros',
      'De 20 a 49,99 euros',
      'De 50 a 74,99 euros',
      'De 75 a 99,99 euros',
      'De 100 a 149,99 euros',
      'De 150 a 199,99 euros',
      'De 200 a 299,99 euros',
      'De 300 a 399,99 euros',
      'De 400 a 499,99 euros',
      'De 500 a 649,99 euros',
      'De 650 a 999,99 euros',
      '1000 euros ou mais',
    ],
    latestPeriod: 'Entre 2017 e 2021',
    upTo1990ByBand: [14005, 23642, 19585, 15373, 27677, 19358, 19677, 7037, 2612, 1556, 735, 363],
    latestByBand: [5746, 4497, 3258, 2506, 9554, 20441, 79584, 98858, 68918, 62417, 45471, 16326],
    code: '0012508',
    lastUpdated: '2024-03-19',
    source:
      'INE, Censos 2021, indicador 0012508 (https://www.ine.pt/xurl/indx/0012508). Consulta: 2026-11-30',
  },
]

/** PlanAPP (nov. 2023): https://www.planapp.gov.pt/wp-content/uploads/2024/10/PLANAPP-Estudo-ContratrosArrendamento.pdf. Os 21 084 e os 21 614 são só quem pediu o comprovativo de RABC. */
export const planapp: readonly PlanappFigure[] = [
  {
    key: 'alojamentos_ate_1990',
    value: 151620,
    unit: 'alojamentos',
    what: 'Alojamentos familiares clássicos de residência habitual com contrato de arrendamento até 1990 (Censos 2021)',
    page: 'p. 11; p. 12',
  },
  {
    key: 'alojamentos_ate_1990_senhorio_publico_ou_sem_fins_lucrativos',
    value: 27537,
    unit: 'alojamentos',
    what: 'Dos anteriores, propriedade de entidade pública ou de instituição sem fins lucrativos',
    page: 'p. 12; pp. 22–23',
  },
  {
    key: 'alojamentos_ate_1990_restantes',
    value: 124083,
    unit: 'alojamentos',
    what: 'Restantes: «potencialmente suscetíveis de ser abrangidos pelo período transitório» (p. 12)',
    page: 'p. 12; pp. 22–23; p. 102',
  },
  {
    key: 'residentes_nos_restantes',
    value: 223185,
    unit: 'pessoas',
    what: 'Pessoas residentes nesses 124 083 alojamentos (notas do INE, anexo V)',
    page: 'p. 102',
  },
  {
    key: 'pedidos_rabc_2013_2022',
    value: 166837,
    unit: 'pedidos',
    what: 'Pedidos do comprovativo de rendimento anual bruto corrigido (RABC) à AT, 2013–2022',
    page: 'p. 11',
  },
  {
    key: 'arrendatarios_rabc_distintos',
    value: 43295,
    unit: 'pessoas',
    what: 'Pessoas singulares distintas que pediram o comprovativo, 2013–2022',
    page: 'p. 11',
  },
  {
    key: 'arrendatarios_rabc_fora_dos_censos',
    value: 21681,
    unit: 'pessoas',
    what: 'Das anteriores, as que o cruzamento não encontrou nos Censos 2021 com contrato anterior a 1990. A causa não é medida: o estudo atribui-as a morte, lar, mudança para casa de familiares ou outro fim do contrato',
    page: 'p. 11',
  },
  {
    key: 'arrendatarios_rabc_nos_censos',
    value: 21614,
    unit: 'pessoas',
    what: 'Pediram o comprovativo e constam dos Censos 2021 com contrato anterior a 1990 em vigor',
    page: 'p. 11 (Tabela 1)',
  },
  {
    key: 'arrendatarios_rabc_senhorio_publico',
    value: 530,
    unit: 'pessoas',
    what: 'Dos 21 614, com senhorio público ou instituição sem fins lucrativos',
    page: 'p. 11',
  },
  {
    key: 'arrendatarios_rabc_senhorio_privado',
    value: 21084,
    unit: 'pessoas',
    what: 'Dos 21 614, com senhorio privado',
    page: 'p. 11',
  },
  {
    key: 'renda_media_rabc_senhorio_privado',
    value: 166.54,
    unit: '€ por mês',
    what: 'Renda média desses 21 084 (calculada pelos pontos médios dos escalões de renda dos Censos 2021; pp. 22 e 104)',
    page: 'p. 13',
  },
]

/** Tabela 6 (p. 16): os 21 614 que pediram o comprovativo de RABC, por idade. */
export const planappAge = [
  {
    age: 'até 40',
    n: 15,
  },
  {
    age: '41 a 50',
    n: 62,
  },
  {
    age: '51 a 60',
    n: 413,
  },
  {
    age: '61 a 70',
    n: 3635,
  },
  {
    age: '71 a 80',
    n: 9693,
  },
  {
    age: '81 a 90',
    n: 6729,
  },
  {
    age: 'mais de 90',
    n: 1067,
  },
] as const

/** Tabela 4 (p. 15): 18 462 desses agregados, por rendimento declarado no IRS de 2020. */
export const planappIncome = [
  {
    band: 'até 7 479 €',
    n: 2829,
  },
  {
    band: '7 480 a 11 284 €',
    n: 5317,
  },
  {
    band: '11 285 a 15 992 €',
    n: 4871,
  },
  {
    band: '15 993 a 20 700 €',
    n: 2541,
  },
  {
    band: '20 701 a 26 355 €',
    n: 1409,
  },
  {
    band: '26 356 a 38 632 €',
    n: 1087,
  },
  {
    band: '38 633 a 50 483 €',
    n: 244,
  },
  {
    band: '50 484 a 78 834 €',
    n: 140,
  },
  {
    band: 'mais de 78 835 €',
    n: 24,
  },
] as const

/** Contas derivadas citadas no dossier (percentagens em % do grupo indicado; variações em %). */
export const derived = {
  upTo1990Share2021: 16.4,
  upTo1990Share2011: 34.5,
  upTo1990Change2011to2021: -117292,
  upTo1990Change2011to2021Pct: -43.6,
  rentedChange2011to2021Pct: 18.5,
  upTo1990MedianBand2021: 'De 100 a 149,99 euros',
  latestMedianBand2021: 'De 300 a 399,99 euros',
  latestPeriod2021: 'Entre 2017 e 2021',
  upTo1990ShareBelow200_2021: 78.9,
  latestShareBelow200_2021: 11.0,
  upTo1990ShareBelow200_2011: 87.2,
  privateLandlordUpTo1990Share2021: 81.8,
  rabcPrivateShareOfPrivateUpTo1990: 17.0,
  rabcOver70Pct: 80.9,
  rabcIncomeUpTo15992Pct: 70.5,
  rabcIncomeKnown: 18462,
} as const
