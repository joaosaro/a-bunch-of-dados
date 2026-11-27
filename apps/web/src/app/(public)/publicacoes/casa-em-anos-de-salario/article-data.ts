import type { Post } from '@/lib/article/post'
import {
  annualIndex,
  buildEffortSeries,
  constantQualityPrices,
  defaultLoan,
  estimateDeedIndex,
  fastestRise,
  monthlyEquivalent,
  type EffortYear,
} from '@/lib/housing/effort'
import { findMedianSale } from '@/lib/housing/series'
import { housingPlaces, type HousingPlace } from '@/lib/housing/types'
import { requireValue } from '@/lib/article/data'

import { censusAverageRents } from '../cabaz-inflacao/housing-data'
import { longPriceIndex, medianSales, transactionsByYear } from '../preco-das-casas/housing-data'
import {
  confidencialIndex,
  deedValues,
  latestMortgageRate,
  mortgageRates,
  newLeaseRents,
  wages,
} from './affordability-data'

export const affordabilityPost = {
  category: 'Habitação',
  title: 'Como é que a casa passou de 6 para quase 11 anos de salário em 12 anos?',
  summary:
    'Juntámos preços das casas e salários desde 1988, e juros desde 1996, e fizemos sempre a mesma conta: quantos anos de salário custa a mesma casa. De 2013, o ano mais barato da série, a 2025 (estimativa), a casa ganhou peso como nunca. Mas foi sempre assim tão difícil? Desenha como achas que era, vê quanto pesava a prestação e quanto do salário leva hoje uma renda.',
  date: '27 de outubro de 2026',
  dataPeriod: '1988–2026',
  byline: { ai: 'Claude Code, com o modelo Opus 5.5', editor: 'João Saro' },
  image: {
    alt: 'Ilustração de casas feitas de pilhas de notas: a de 2013 é baixa, a de 2025 é alta e a de 1990 é um ponto de interrogação',
    src: '/images/publicacoes/casa-em-anos-de-salario/casas-em-salarios.svg',
    get caption() {
      return `Ilustração: a altura de cada casa segue os anos de salário médio que a mesma casa custava em 2013 e em ${keyFigures.estimate.year} (estimativa). E em 1990? Mais abaixo, desenhas tu.`
    },
  },
  slug: '/publicacoes/casa-em-anos-de-salario',
  tabs: ['dados', 'metodo'] as const,
} satisfies Post

/** Área da casa nas comparações de rendas: o escalão mais comum das casas arrendadas nos Censos 2021 é 60–79 m². */
export const rentArea = 70
/** Ano com preços, salários (média e mediana) e juros completos. */
export const lastFullYear = 2024
export const anchorYear = 2024
const anchorTransactions = requireValue(
  transactionsByYear.find((row) => row.year === anchorYear),
  'transações 2024',
)

/** A mesma casa ao longo do tempo: o valor médio das casas vendidas em 2024, levado a cada ano com o índice. */
export const effortSeries: readonly EffortYear[] = buildEffortSeries(
  constantQualityPrices(annualIndex(longPriceIndex), {
    year: anchorYear,
    value: anchorTransactions.averageValue,
  }),
  wages,
  mortgageRates,
)

/**
 * A segunda versão: só o índice da Confidencial Imobiliário, de 1988 a 2025, com a mesma referência de 2024. Antes de
 * 2008 não sabemos qual das duas está mais perto da realidade; desde 2008, a série do INE é a oficial.
 */
export const effortSeriesConfidencial: readonly EffortYear[] = buildEffortSeries(
  constantQualityPrices(annualIndex(confidencialIndex), {
    year: anchorYear,
    value: anchorTransactions.averageValue,
  }),
  wages,
  mortgageRates,
)

/** Primeiro ano do índice do INE: antes dele, há duas versões de cada rácio. */
export const firstIneYear = 2008

/** Anos usados na estimativa de preços de escritura (ver estimateDeedIndex). */
export const deedEstimate = {
  calibration: [2009, 2014] as [number, number],
  bridge: [2004, firstIneYear] as [number, number],
}

/**
 * A segunda linha antes de 2008: uma estimativa de preços de escritura. De 2004 a 2008 segue o valor médio das
 * escrituras (DGPJ), descontada a mudança no tipo de casas vendidas; antes de 2004, o ritmo da Confidencial Imobiliário.
 */
export const effortSeriesDeeds: readonly EffortYear[] = buildEffortSeries(
  constantQualityPrices(estimateDeedIndex(annualIndex(longPriceIndex), deedValues, deedEstimate), {
    year: anchorYear,
    value: anchorTransactions.averageValue,
  }),
  wages,
  mortgageRates,
)

export const effortAt = (year: number) =>
  requireValue(
    effortSeries.find((row) => row.year === year),
    `esforço ${year}`,
  )
export const effortConfidencialAt = (year: number) =>
  requireValue(
    effortSeriesConfidencial.find((row) => row.year === year),
    `esforço (Confidencial) ${year}`,
  )
export const effortDeedsAt = (year: number) =>
  requireValue(
    effortSeriesDeeds.find((row) => row.year === year),
    `esforço (escrituras estimadas) ${year}`,
  )

export type Range = { low: number; high: number }

/** Intervalo entre preços anunciados e escrituras estimadas antes de 2008; desde 2008, o valor do INE (low = high). */
export function rangeAt(year: number, value: (row: EffortYear) => number | null): Range {
  const main = requireValue(value(effortAt(year)), `valor ${year}`)
  if (year >= firstIneYear) {
    return { low: main, high: main }
  }
  const other = requireValue(value(effortDeedsAt(year)), `valor (escrituras estimadas) ${year}`)
  return { low: Math.min(main, other), high: Math.max(main, other) }
}

const wageAt = (year: number) =>
  requireValue(
    wages.find((row) => row.year === year),
    `salário ${year}`,
  )
const rentAt = (place: HousingPlace, quarter: string) =>
  requireValue(
    newLeaseRents.find((row) => row.place === place && row.quarter === quarter),
    `renda ${place} ${quarter}`,
  ).median
const saleAt = (place: HousingPlace, quarter: string) =>
  requireValue(findMedianSale(medianSales, place, quarter), `venda ${place} ${quarter}`).nominal

/** Quem já arrendava (renda média dos Censos) e quem assina um contrato novo, em % do salário médio. */
export const rentShares = {
  stock: censusAverageRents.map(({ year, average }) => {
    const wage = requireValue(wageAt(year).mean, `salário médio ${year}`)
    return {
      year,
      rent: average,
      share: average / monthlyEquivalent(wage),
      estimate: wageAt(year).kind !== 'observado',
    }
  }),
  newLease: newLeaseRents
    .filter((row) => row.place === 'Portugal' && row.quarter.endsWith('Q4'))
    .map((row) => {
      const year = Number(row.quarter.slice(0, 4))
      const wage = requireValue(wageAt(year).mean, `salário médio ${year}`)
      const rent = row.median * rentArea
      return {
        year,
        rent,
        perM2: row.median,
        share: rent / monthlyEquivalent(wage),
        estimate: wageAt(year).kind === 'estimativa',
      }
    }),
}

/** Renda mediana de um contrato novo (70 m², 12 meses até dezembro) em % do salário mediano nacional, por local. */
export const rentByPlace = Array.from(
  { length: lastFullYear - 2020 + 1 },
  (_, offset) => 2020 + offset,
).flatMap((year) => {
  const wage = requireValue(wageAt(year).median, `salário mediano ${year}`)
  return housingPlaces.map((place) => {
    const rent = rentAt(place, `${year}-Q4`) * rentArea
    return { year, place, rent, share: rent / monthlyEquivalent(wage) }
  })
})

/** Dados mais recentes para a calculadora: rendas e vendas em €/m² e a última taxa de juro. */
export const latestRentQuarter = newLeaseRents.at(-1)?.quarter ?? ''
export const latestSaleQuarter = medianSales.at(-1)?.quarter ?? ''
export const calculatorInputs = {
  rate: latestMortgageRate,
  places: housingPlaces.map((place) => ({
    place,
    rentPerM2: rentAt(place, latestRentQuarter),
    pricePerM2: saleAt(place, latestSaleQuarter),
  })),
}

const yearsSeries = effortSeries.map((row) => ({ year: row.year, value: row.yearsOfMeanWage }))
const observedYears = yearsSeries.filter((row) => wageAt(row.year).kind !== 'estimativa')
const maxBy = <T>(rows: readonly T[], value: (row: T) => number) =>
  rows.reduce((best, row) => (value(row) > value(best) ? row : best))
const minBy = <T>(rows: readonly T[], value: (row: T) => number) =>
  rows.reduce((best, row) => (value(row) < value(best) ? row : best))
const withPayment = effortSeries.filter((row) => row.paymentShareOfMean !== null)
/** Último ano anterior com um valor igual ou maior, numa das versões: «o mais alto desde …». */
const highestSinceIn = (series: readonly EffortYear[], year: number) => {
  const value = requireValue(
    series.find((row) => row.year === year),
    `ano ${year}`,
  ).yearsOfMeanWage
  return (
    [...series].reverse().find((row) => row.year < year && row.yearsOfMeanWage >= value)?.year ??
    null
  )
}
const pastDeeds = effortSeriesDeeds.filter((row) => row.year < firstIneYear)

/** Números citados no texto, calculados a partir dos mesmos dados dos gráficos. */
export const keyFigures = {
  peak: maxBy(effortSeries, (row) => row.yearsOfMeanWage),
  peakDeeds: maxBy(pastDeeds, (row) => row.yearsOfMeanWage),
  trough: minBy(effortSeries, (row) => row.yearsOfMeanWage),
  latest: effortAt(lastFullYear),
  estimate: requireValue(effortSeries.at(-1), 'último ano'),
  // A subida mais rápida em 12 anos (2013–2025 é a janela do mínimo até à estimativa mais recente).
  fastest12: requireValue(fastestRise(yearsSeries, 12), 'subida mais rápida'),
  fastest11Observed: requireValue(fastestRise(observedYears, 11), 'subida mais rápida observada'),
  fastest12Deeds: requireValue(
    fastestRise(
      effortSeriesDeeds.map((row) => ({ year: row.year, value: row.yearsOfMeanWage })),
      12,
    ),
    'subida mais rápida (escrituras estimadas)',
  ),
  paymentPeak: maxBy(withPayment, (row) => row.paymentShareOfMean ?? 0),
  paymentTrough: minBy(withPayment, (row) => row.paymentShareOfMean ?? Infinity),
  medianFirst: effortAt(2002),
  medianTrough: minBy(
    effortSeries.filter((row) => row.yearsOfMedianWage !== null),
    (row) => row.yearsOfMedianWage ?? Infinity,
  ),
  characters: {
    fernanda: effortAt(1996),
    marta: effortAt(2002),
    rui: effortAt(2013),
    sara: effortAt(lastFullYear),
  },
  /** «O mais alto desde …» nas duas versões; null quando é o mais alto da série. */
  highestSince: (year: number) => ({
    listed: highestSinceIn(effortSeries, year),
    deeds: highestSinceIn(effortSeriesDeeds, year),
  }),
  /** Quanto a estimativa de escrituras fica abaixo da linha dos anúncios antes de 2004 (rácio constante). */
  deedGap: 1 - effortDeedsAt(2000).price / effortAt(2000).price,
  /** Deriva anual do valor médio das escrituras face ao índice do INE (mudança no tipo de casas vendidas). */
  deedDrift:
    ((deedValues.find((row) => row.year === deedEstimate.calibration[1])?.value ?? 0) /
      (deedValues.find((row) => row.year === deedEstimate.calibration[0])?.value ?? 1) /
      (effortAt(deedEstimate.calibration[1]).price /
        effortAt(deedEstimate.calibration[0]).price)) **
      (1 / (deedEstimate.calibration[1] - deedEstimate.calibration[0])) -
    1,
  /** Escrituras contra anúncios entre 2004 e 2008: subida de cada um. */
  deedBridge: {
    deeds: effortDeedsAt(firstIneYear).price / effortDeedsAt(2004).price - 1,
    listed: effortAt(firstIneYear).price / effortAt(2004).price - 1,
  },
  /** Quanto as duas versões chegaram a divergir desde 2008, quando o INE já existe (rácio Confidencial/INE). */
  divergence: (() => {
    const ratios = effortSeriesConfidencial
      .filter((row) => row.year >= firstIneYear)
      .map(
        (row) =>
          row.price /
          effortAt(row.year).price /
          (effortConfidencialAt(firstIneYear).price / effortAt(firstIneYear).price),
      )
    return { low: Math.min(...ratios) - 1, high: Math.max(...ratios) - 1 }
  })(),
  loan: defaultLoan,
}

/**
 * Rácio preço/rendimento da OCDE (2015 = 100, com ajustamento sazonal), último trimestre publicado. 30 países com
 * dados nesse trimestre, sem os agregados (OCDE, área do euro). Consultado a 9 de novembro de 2026.
 */
export const oecdPriceToIncome = {
  period: '2.º trimestre de 2026',
  value: 182,
  countries: 30,
  firstYear: 1995,
}

/** Euros e escudos: a taxa de conversão fixada em 1999. */
export const escudosPerEuro = 200.482

export const affordabilitySources = [
  {
    label:
      'OCDE, Analytical house prices indicators: rácio preço/rendimento (2015 = 100), dados até ao 2.º trimestre de 2026',
    url: 'https://sdmx.oecd.org/public/rest/data/OECD.ECO.MPD,DSD_AN_HOUSE_PRICES@DF_HOUSE_PRICES,1.0/.Q.HPI_YDH.',
  },
  {
    label:
      'Expresso, «Portugal é o país da OCDE onde é mais difícil comprar casa» (20 de fevereiro de 2025, acesso pago)',
    url: 'https://expresso.pt/economia/economia_imobiliario/2025-02-20-portugal-e-o-pais-da-ocde-onde-e-mais-dificil-comprar-casa-be10a8dc',
  },
  {
    label: 'ECO, resumo aberto da notícia do Expresso (21 de fevereiro de 2025)',
    url: 'https://eco.sapo.pt/2025/02/21/portugal-e-o-pais-da-ocde-onde-e-mais-dificil-comprar-casa',
  },
  {
    label:
      'BIS, Selected residential property prices, Portugal (Q.PT.N.628), com dados do INE e da Confidencial Imobiliário',
    url: 'https://data.bis.org/topics/RPP',
  },
  {
    label:
      'INE, transações de alojamentos familiares, número e valor (indicadores 0012785 e 0012786)',
    url: 'https://www.ine.pt/xurl/indx/0012785/PT',
  },
  {
    label:
      'INE, valor mediano das vendas de alojamentos familiares nos últimos 12 meses (indicador 0012234)',
    url: 'https://www.ine.pt/xurl/indx/0012234/PT',
  },
  {
    label:
      'INE, Estatísticas de Rendas da Habitação ao nível local, 2.º trimestre de 2026 (destaque e quadros)',
    url: 'https://www.ine.pt/xportal/xmain?xpid=INE&xpgid=ine_destaques&DESTAQUESdest_boui=770299146&DESTAQUESmodo=2&xlang=pt',
  },
  {
    label:
      'INE, Censos 2001, 2011 e 2021: renda média mensal dos alojamentos arrendados (indicadores 0000777, 0006995 e 0012522)',
    url: 'https://www.ine.pt/xurl/indx/0012522/PT',
  },
  {
    label:
      'PORDATA, ganho médio mensal dos trabalhadores por conta de outrem (quadro 890), com dados dos Quadros de Pessoal (1988–1989)',
    url: 'https://www.pordata.pt/en/Portugal/Average+monthly+earnings+of+employees+total+and+by+qualification+level-890',
  },
  {
    label: 'DataLABOR (GEP/MTSSS), ganho médio mensal, Quadros de Pessoal, continente (1991–1999)',
    url: 'https://datalabor.pt/data/kbA_a88JIzm?vizmode=meta',
  },
  {
    label: 'DGCP/MTSSS, Quadros de Pessoal, séries 2002–2014 (ganho médio e mediano)',
    url: 'https://www.dgcp.mtsss.gov.pt/documents/10182/10928/seriesqp_2002_2014.pdf/6c4c40c4-45ad-40c7-b4f9-7b541c69c14f',
  },
  {
    label: 'DGCP/MTSSS, Quadros de Pessoal, séries 2014–2024 (ganho médio e mediano)',
    url: 'https://www.dgcp.mtsss.gov.pt/documents/10182/10928/serieqp_2014_2024.pdf/cf5306a5-4dbf-4eb6-b6c2-548326d670e6',
  },
  {
    label:
      'BCE, taxas de juro dos novos empréstimos à habitação em Portugal: MIR (desde 2000) e RIR (usada de 1996 a 1999)',
    url: 'https://data.ecb.europa.eu/data/datasets/MIR/MIR.M.PT.B.A2C.A.R.A.2250.EUR.N',
  },
  {
    label:
      'INE (DGPJ, Operações sobre imóveis), valor médio dos prédios transacionados, por tipo de prédio, 2000–2014 (indicador 0001077)',
    url: 'https://www.ine.pt/xurl/indx/0001077/PT',
  },
  {
    label:
      'BCE, preços de imóveis residenciais em Portugal, índice da Confidencial Imobiliário (RESR), 1988–2025',
    url: 'https://data.ecb.europa.eu/data/datasets/RESR/RESR.Q.PT._T.N._TR.TVAL.29.TB.N.IX',
  },
  {
    label:
      'Banco de Portugal, Acompanhamento das medidas macroprudenciais em Portugal, março de 2026 (LTV em 2025, secção 3.2)',
    url: 'https://www.bportugal.pt/publicacao/acompanhamento-das-medidas-macroprudenciais-em-portugal-marco-2026',
  },
  {
    label: 'Banco de Portugal, relatório de acompanhamento das medidas macroprudenciais (2025)',
    url: 'https://www.bportugal.pt/sites/default/files/documents/2025-03/Relatorio_acompanhamento_medidas_macroprudenciais_Portugal%202025_versao_final.pdf',
  },
] as const

export const affordabilityDownloads = [
  {
    label: 'Anos de salário e prestação, 1988–2025',
    href: '/data/casa-em-anos-de-salario/esforco-anual-1988-2025.csv',
  },
  {
    label: 'Salários médio e mediano, 1988–2025',
    href: '/data/casa-em-anos-de-salario/salarios-1988-2025.csv',
  },
  {
    label: 'Juros dos novos créditos à habitação, mensal, 1995–2026',
    href: '/data/casa-em-anos-de-salario/juros-credito-habitacao-1995-2026.csv',
  },
  {
    label: 'Rendas dos novos contratos, trimestral, 2020–2026',
    href: '/data/casa-em-anos-de-salario/rendas-novos-contratos-2020-2026.csv',
  },
  {
    label: 'Índice de preços da habitação (BIS), 1988–2026',
    href: '/data/preco-das-casas/indice-precos-portugal-1988-2026.csv',
  },
  {
    label: 'Índice da Confidencial Imobiliário, 1988–2025',
    href: '/data/casa-em-anos-de-salario/indice-confidencial-imobiliario-1988-2025.csv',
  },
  {
    label: 'Escrituras em propriedade horizontal, valor médio, 2000–2014',
    href: '/data/casa-em-anos-de-salario/escrituras-propriedade-horizontal-2000-2014.csv',
  },
] as const
