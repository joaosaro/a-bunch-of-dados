import type { Post } from '@/lib/article/post'
import { annualBankAverages, findMedianSale, relativeChange } from '@/lib/housing/series'
import { housingPlaces, type HousingPlace } from '@/lib/housing/types'
import { requireValue } from '@/lib/article/data'

import { wageData } from '../salario-minimo-mediana-media/article-data'
import { bankValuations, longPriceIndex, medianSales, transactionsByYear } from './housing-data'
import { formatCurrency, formatRate } from '@/lib/format'

export const housingPost = {
  category: 'Habitação',
  title: 'Descontada a inflação, as casas custam 2,5 vezes o que custavam em 2013',
  summary:
    'Juntámos as principais séries oficiais de preços de compra e venda, de 1988 a 2026, para Portugal, Lisboa, Porto e Coimbra. O Porto triplicou, Lisboa continua no topo e o país no seu conjunto está a subir mais depressa do que a capital.',
  date: '20 de outubro de 2026',
  dataPeriod: '1988–2026',
  image: {
    alt: 'Fachadas de azulejo e telhados laranja no centro do Porto, com gruas de construção no horizonte',
    credit: 'Roaming Pictures',
    creditUrl:
      'https://unsplash.com/pt-br/@roamingpictures?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
    photoUrl:
      'https://unsplash.com/pt-br/fotografias/casas-de-concreto-branco-e-marrom-7-15itL8R_o?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText',
    src: '/images/publicacoes/preco-das-casas/porto-rooftops-roaming-pictures.jpg',
  },
  slug: '/publicacoes/preco-das-casas',
  tabs: ['dados', 'metodo'] as const,
} satisfies Post

export const salesFromQuarter = '2016-Q1'
export const salesToQuarter = '2026-Q1'

const longByQuarter = new Map(longPriceIndex.map((datum) => [datum.quarter, datum]))
const bankAt = (place: string, date: string) =>
  bankValuations.find((datum) => datum.place === place && datum.date === date)

const realTrough = requireValue(longByQuarter.get('2013-Q2'), 'índice 2013-Q2')
const realLatest = requireValue(longPriceIndex.at(-1), 'último índice')
const realPreviousPeak = requireValue(longByQuarter.get('2000-Q4'), 'índice 2000-Q4')
const salesPorto = {
  from: requireValue(findMedianSale(medianSales, 'Porto', salesFromQuarter), 'Porto 2016'),
  to: requireValue(findMedianSale(medianSales, 'Porto', salesToQuarter), 'Porto 2026'),
}
const record = transactionsByYear.filter((year) => year.quarters === 4).at(-1)

const annualValuations = annualBankAverages(bankValuations)

/**
 * Anos de ganho mediano bruto (14 pagamentos) para pagar 100 m² ao valor médio anual de
 * avaliação bancária. O ganho mediano é nacional, também para os concelhos.
 */
export const yearsOfMedianEarnings = wageData
  .filter((wage) => wage.year >= 2011 && wage.median !== null)
  .map((wage) => {
    const valuations = annualValuations.find((row) => row.year === wage.year)
    const annualEarnings = (wage.median ?? 0) * 14

    return {
      year: wage.year,
      medianMonthly: wage.median ?? 0,
      ...Object.fromEntries(
        housingPlaces.map((place) => [place, ((valuations?.[place] ?? 0) * 100) / annualEarnings]),
      ),
    } as { year: number; medianMonthly: number } & Record<HousingPlace, number>
  })

/** Números citados no texto, calculados a partir dos mesmos dados dos gráficos. */
export const keyFigures = {
  realMultipleSinceTrough: realLatest.real / realTrough.real,
  nominalMultipleSinceTrough: realLatest.nominal / realTrough.nominal,
  realAbovePreviousPeak: relativeChange(realPreviousPeak.real, realLatest.real),
  realLatest,
  realTrough,
  realPreviousPeak,
  portoChange: relativeChange(salesPorto.from.nominal, salesPorto.to.nominal),
  portoRealChange: relativeChange(salesPorto.from.real, salesPorto.to.real),
  salesPorto,
  lisbonLatest: requireValue(findMedianSale(medianSales, 'Lisboa', salesToQuarter), 'Lisboa 2026'),
  bankSince2019: Object.fromEntries(
    (['Portugal', 'Lisboa', 'Porto', 'Coimbra'] as const).map((place) => [
      place,
      relativeChange(
        requireValue(bankAt(place, '2019-08-01'), `${place} 2019`).nominal,
        requireValue(bankAt(place, '2026-08-01'), `${place} 2026`).nominal,
      ),
    ]),
  ) as Record<'Portugal' | 'Lisboa' | 'Porto' | 'Coimbra', number>,
  latestTransactionsYear: requireValue(record, 'último ano completo de transações'),
}

export const housingSources = [
  {
    label:
      'INE, valor mediano de avaliação bancária (€/m²), por município, mensal (indicador 0012248)',
    url: 'https://www.ine.pt/xurl/indx/0012248/PT',
  },
  {
    label:
      'INE, valor mediano das vendas de alojamentos familiares, Metodologia 2022 (indicador 0012234)',
    url: 'https://www.ine.pt/xurl/indx/0012234/PT',
  },
  {
    label:
      'INE, valor mediano das vendas de alojamentos familiares, Metodologia 2018 (indicador 0009490)',
    url: 'https://www.ine.pt/xurl/indx/0009490/PT',
  },
  {
    label: 'INE, Índice de Preços da Habitação, base 2015 (indicador 0009201)',
    url: 'https://www.ine.pt/xurl/indx/0009201/PT',
  },
  {
    label:
      'INE, transações de alojamentos familiares, número e valor (indicadores 0012785 e 0012786)',
    url: 'https://www.ine.pt/xurl/indx/0012785/PT',
  },
  {
    label: 'INE, Índice de Preços no Consumidor, base 2025 (indicador 0014640)',
    url: 'https://www.ine.pt/xurl/indx/0014640/PT',
  },
  {
    label:
      'BIS, Selected residential property prices, Portugal (Q.PT.N.628), com dados do INE e da Confidencial Imobiliário',
    url: 'https://data.bis.org/topics/RPP',
  },
  {
    label: 'BIS, documentação das séries selecionadas de preços residenciais',
    url: 'https://www.bis.org/statistics/pp_selected_documentation.pdf',
  },
  {
    label: 'DGCP/MTSSS, Quadros de Pessoal, ganho mediano mensal (para o rácio preço/salário)',
    url: 'https://www.dgcp.mtsss.gov.pt/documents/10182/10928/serieqp_2014_2024.pdf/cf5306a5-4dbf-4eb6-b6c2-548326d670e6',
  },
] as const

export const housingDownloads = [
  {
    label: 'Índice de preços, Portugal, 1988–2026',
    href: '/data/preco-das-casas/indice-precos-portugal-1988-2026.csv',
  },
  {
    label: 'Avaliação bancária, mensal, 2011–2026',
    href: '/data/preco-das-casas/avaliacao-bancaria-2011-2026.csv',
  },
  {
    label: 'Preço mediano de venda, trimestral, 2016–2026',
    href: '/data/preco-das-casas/preco-mediano-vendas-2016-2026.csv',
  },
  {
    label: 'Transações, Portugal, 2009–2026',
    href: '/data/preco-das-casas/transacoes-portugal-2009-2026.csv',
  },
] as const

/** Palpite antes do gráfico das vendas: quanto subiu o m² vendido no Porto em dez anos. */
export const portoQuiz = {
  question: `Em 2016, um m² no Porto vendia-se por ${formatCurrency(salesPorto.from.nominal)}. Quanto subiu em dez anos?`,
  options: [
    { label: '+60%', value: 0.6 },
    { label: '+120%', value: 1.2 },
    { label: '+220%', value: 2.2 },
    { label: '+400%', value: 4 },
  ],
  actual: salesPorto.to.nominal / salesPorto.from.nominal - 1,
  answer: `Subiu ${formatRate(salesPorto.to.nominal / salesPorto.from.nominal - 1, 0)}: hoje o m² vende-se por ${formatCurrency(salesPorto.to.nominal)}. Mais do que triplicou.`,
}
