import { formatInteger, formatPct } from '@/lib/format'
import { byBasis, rentPlaces, wholeShare, type ByBasis, type Place } from '@/lib/rents/rents'

import {
  burden,
  census,
  consultedText,
  currentMethod,
  figures,
  flow,
  leaseShareSeries,
  medianFlowSeries,
  realYear,
  stockFlowSeries,
  stockShareSeries,
  wageEuroSeries,
  weight,
} from './article-data'
import { flowLinkYear } from './rents-wages-data'

// Os textos dos gráficos: título com a conclusão, descrição, texto alternativo e legenda com a fonte.

export type ChartText = {
  title: string
  description: string
  ariaDescription: string
  caption: string
}
/** Um gráfico com botão: o título é o mesmo nas duas vistas, porque a conclusão também é. */
export type BasisText = Omit<ChartText, 'ariaDescription' | 'description'> & {
  description: ByBasis<string>
  ariaDescription: ByBasis<string>
}

const f = figures
const consulted = `Consulta: ${consultedText}.`
const basisName: ByBasis<string> = {
  real: `em euros de ${realYear}, descontada a inflação`,
  nominal: 'em euros de cada ano, sem descontar a inflação',
}
const wageNote = `O salário de ${flow.last} é uma estimativa: o de ${flow.lastWage} com a subida nacional (${formatPct(f.wageEstimate.growth * 100)}).`

type Placed = { place: Place; year: number }
const inPlace = <T extends Placed>(points: readonly T[], place: Place, year: number) =>
  points.find((point) => point.place === place && point.year === year)!

const euros = (value: number) => `${formatInteger(value)} euros`
export const stockFlowText: BasisText = {
  title: `Desde ${census.last}, um contrato novo custa mais do que a renda mediana de todos os contratos`,
  description: byBasis(
    (basis) =>
      `Por mês, ${basisName[basis]}. As duas rendas são medianas. Contratos novos: só os assinados e declarados às Finanças, não os anúncios. A tracejado, de ${census.last + 1} a ${flow.last}: inferência nossa, com o desvio.`,
  ),
  ariaDescription: byBasis((basis) => {
    const { stock, current, inferred } = medianFlowSeries[basis]
    return `${rentPlaces
      .map(
        (place) =>
          `${place}: renda mediana de todos os contratos, cerca de ${euros(inPlace(stock, place, census.first).euros)} em ${census.first}, ${euros(inPlace(stock, place, census.middle).euros)} em ${census.middle} e ${euros(inPlace(stock, place, census.last).euros)} em ${census.last}, e cerca de ${euros(inferred.find((point) => point.place === place)!.value)} em ${flow.last} por inferência nossa, entre ${euros(inferred.find((point) => point.place === place)!.low)} e ${euros(inferred.find((point) => point.place === place)!.high)}; contrato novo de ${f.burden.area} m² (mediana por m² vezes ${f.burden.area}), ${euros(inPlace(current, place, census.last).euros)} em ${census.last} e ${euros(inPlace(current, place, flow.last).euros)} em ${flow.last}`,
      )
      .join('. ')}.`
  }),
  caption: `Comparação aproximada: a renda de todos os contratos é por casa; a de um contrato novo é por m², vezes ${f.burden.area}. Pontos cheios: Censos de ${census.first}, ${census.middle} e ${census.last}, com a mediana calculada por nós a partir dos escalões de renda e arredondada às dezenas; a linha só os liga, e por isso não se compara ano a ano com a dos contratos novos antes de ${census.last}. Tracejado e faixa: inferência nossa e o seu desvio, não um dado do INE. Junta os contratos novos desde ${census.last} aos antigos que terão ficado; a faixa vem do erro do método quando o testámos com os Censos (contas em «Como fizemos isto»). Linha fina: contratos novos até ${flowLinkYear}, no método antigo do INE. Fontes: INE (Censos, rendas dos novos contratos e IPC). ${consulted}`,
}

const stockText: ChartText = {
  title: `De ${census.first} a ${census.last}, a renda média passou a pesar mais no salário nos seis locais`,
  description: `Renda média de todos os contratos, em percentagem do salário médio bruto de quem trabalha no concelho. Acaba em ${census.last}, o ano do último Censo.`,
  ariaDescription: `Em ${census.first}, ${census.middle} e ${census.last}. ${rentPlaces
    .map(
      (place) =>
        `${place}: ${[census.first, census.middle, census.last]
          .map((year) => wholeShare(inPlace(stockShareSeries, place, year).value))
          .join(', ')}`,
    )
    .join('; ')}.`,
  caption: `A mesma escala em todos os painéis. Pontos cheios: Censos. Tracejado: estimativa. Entre Censos, a renda segue a forma do índice de rendas do INE; o salário de ${census.first} é estimado a partir do de ${census.first + 1}. O escalão de renda mais alto mudou em ${census.last}, o que exagera um pouco a subida, sobretudo em Lisboa (contas em «Como fizemos isto»). Salário: 14 salários repartidos por 12 meses. Uma percentagem é igual com ou sem inflação. Fontes: INE (Censos e IPC), Quadros de Pessoal, PORDATA. ${consulted}`,
}

const leaseShareAt = (line: 'old' | 'current', place: Place, year: number) =>
  wholeShare(inPlace(leaseShareSeries[line], place, year).value)
const leaseShareText: ChartText = {
  title: `Desde ${flow.first}, uma renda nova passou a pesar mais no salário nos seis locais`,
  description: `Renda de um contrato novo de ${formatInteger(f.burden.area)} m², em percentagem do salário médio bruto de quem trabalha no concelho.`,
  ariaDescription: `Os valores de ${flow.first} são do método antigo do INE. ${rentPlaces
    .map(
      (place) =>
        `${place}: ${leaseShareAt('old', place, flow.first)} em ${flow.first} e ${leaseShareAt('current', place, flow.last)} em ${flow.last}`,
    )
    .join('; ')}.`,
  caption: `A mesma escala em todos os painéis, maior do que a do separador «Todos os contratos». Renda: mediana por m² dos contratos assinados e declarados às Finanças, vezes ${formatInteger(f.burden.area)} m². Linha fina: método antigo do INE, até ${flowLinkYear}. O atual dá valores um pouco mais altos: nele, os ${wholeShare(f.burden.first.portugal)} do país em ${flow.first} seriam ${wholeShare(f.burden.firstAdjusted.portugal)}. Salário: 14 salários repartidos por 12 meses. Tracejado: estimativa. ${wageNote} Uma percentagem é igual com ou sem inflação. Fontes: INE, Quadros de Pessoal. ${consulted}`,
}

const wageIn = (place: Place, year: number) => euros(inPlace(wageEuroSeries, place, year).euros)
const inferredOf = (place: Place) =>
  euros(stockFlowSeries.real.inferred.find((point) => point.place === place)!.value)
const valuesText: ChartText = {
  title: 'Em euros: o salário, a renda de um contrato novo e a média de todos os contratos',
  description: `Por mês, ${basisName.real}. Aqui, todos os contratos são a renda média, para a comparar com o salário médio. De ${census.last + 1} a ${flow.last}, essa média é inferência nossa.`,
  ariaDescription: `${rentPlaces
    .map(
      (place) =>
        `${place}: salário médio, ${wageIn(place, census.first)} em ${census.first} e ${wageIn(place, flow.last)} em ${flow.last}; renda média de todos os contratos, ${euros(inPlace(stockFlowSeries.real.stock, place, census.first).euros)} em ${census.first}, ${euros(inPlace(stockFlowSeries.real.stock, place, census.last).euros)} em ${census.last} e cerca de ${inferredOf(place)} em ${flow.last}, por inferência nossa; contrato novo de ${f.burden.area} m², ${euros(inPlace(stockFlowSeries.real.current, place, flow.last).euros)} em ${flow.last}`,
    )
    .join('. ')}.`,
  caption: `A mesma escala em todos os painéis. Salário: médio bruto de quem trabalha no concelho, 14 salários repartidos por 12 meses; o de ${census.first} é estimado. ${wageNote} Contrato novo: mediana por m² vezes ${f.burden.area}; linha fina no método antigo do INE, até ${flowLinkYear}. Pontos cheios: Censos. Tracejado: estimativa. Tracejado com faixa: inferência nossa e o seu desvio, não um dado do INE (contas em «Como fizemos isto»). Fontes: INE, Quadros de Pessoal, PORDATA. ${consulted}`,
}

/** O gráfico da secção 2: três separadores, cada um com o seu texto. */
export type RentWageView = 'stock' | 'new' | 'values'
export const rentWageText: Record<RentWageView, ChartText> = {
  stock: stockText,
  new: leaseShareText,
  values: valuesText,
}

const burdenPlaces = [...new Set(burden.map((bar) => bar.place))]
const burdenOf = (place: Place, wage: 'median' | 'mean') =>
  burden.find((bar) => bar.place === place && bar.wage === wage)!

export const burdenText: ChartText = {
  title: `Em Lisboa, um contrato novo de ${formatInteger(f.burden.area)} m² leva cerca de ${wholeShare(burdenOf('Lisboa', 'median').after)} do salário mediano bruto`,
  description: `Parte do salário mensal bruto que levava um contrato novo de ${formatInteger(f.burden.area)} m² em ${weight.last}, com o salário estimado. O traço branco marca ${weight.first}.`,
  ariaDescription: `${burdenPlaces
    .map((place) => {
      const [median, mean] = [burdenOf(place, 'median'), burdenOf(place, 'mean')]
      return `${place}: ${wholeShare(median.after)} do salário mediano (${wholeShare(median.before)} em ${weight.first}) e ${wholeShare(mean.after)} do médio (${wholeShare(mean.before)} em ${weight.first})`
    })
    .join('; ')}.`,
  caption: `Renda: mediana por m² dos contratos novos (${currentMethod}) vezes ${formatInteger(f.burden.area)} m². Salário: ganho bruto de quem trabalha no concelho, contando 14 salários repartidos por 12 meses. ${wageNote} Uma percentagem é igual com ou sem inflação. Fontes: INE, Quadros de Pessoal. ${consulted}`,
}
