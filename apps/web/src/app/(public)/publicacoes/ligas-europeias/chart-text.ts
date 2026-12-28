// Os textos dos gráficos, calculados a partir dos dados.
import { formatCountWord, formatDecimal, formatList } from '@/lib/format'
import { capitalize, inCountry, ofCountry } from '@/lib/ligas/ligas'

import { calendarYears, countryCards, figures, seasons } from './article-data'

const f = figures
const source = 'Fontes: RSSSF, regulamentos e sites das ligas e football-data.co.uk.'
const unconfirmed = countryCards.filter((card) => card.unconfirmed).map((card) => card.country)

/** O asterisco do mapa, dito por palavras no gráfico da população. */
const unconfirmedClubs = countryCards
  .filter((card) => card.unconfirmed)
  .map((card) => `Os ${card.now.clubs} clubes ${ofCountry(card.country)} estão por confirmar.`)
  .join(' ')

export const mapText = {
  format: {
    title: `Na maioria das ${f.leagues} ligas, o campeão não se decide em duas voltas`,
    description:
      'O número é o de clubes da liga principal masculina; a cor e o padrão dizem como se decide o campeão. Escolhe um país no mapa ou na lista.',
  },
  clubs: {
    title: `As ${f.leagues} ligas têm entre ${f.smallest} e ${f.largest} clubes`,
    description:
      'Quanto mais escuro, mais clubes tem a liga principal masculina. Escolhe um país no mapa ou na lista.',
  },
  caption: `A época de ${seasons.now} está em curso: conta o que está previsto. ${capitalize(formatList(f.calendarYear.map(inCountry)))}, a época é o ano civil: comparamos ${calendarYears.before} com ${calendarYears.now}. O asterisco (${formatList(unconfirmed)}) marca um número de clubes e um formato por confirmar. A cinzento, países que não entram na comparação. ${source} Fronteiras: Natural Earth.`,
} as const

export const timelineText = {
  title: 'Umas ligas adotaram a fase final, outras largaram-na',
  description: `O formato das ${f.leagues} ligas em cada uma das ${f.seasons} épocas, de ${seasons.before} a ${seasons.now}.`,
  caption: `Só muda de cor quem muda a forma de decidir o campeão; as mudanças no número de clubes não aparecem aqui (houve-as em ${f.resized} das ${f.moves.unchanged.length} ligas que não mudaram de formato). Uma época de ano civil está na coluna da que começa nesse ano. Conta o formato previsto, com uma exceção: a fase final da Estónia em 2020 nasceu da pandemia e repetiu-se em 2021. «Desde» é a época em que começou o formato atual, mesmo que o número de clubes tenha mudado depois. Na Moldávia, 2017 foi uma época curta de transição. ${source}`,
} as const

export const populationText = {
  title: 'Em países maiores, as ligas tendem a ser maiores',
  description: `Cada país na faixa do seu número de clubes em ${seasons.now} e na posição da sua população. As cores e os símbolos são quatro grupos de países parecidos nas duas coisas. Dentro de uma faixa, a altura não conta.`,
  trend: `Linha de tendência: a liga de um país com o dobro da população de outro tem, em média, mais ${formatDecimal(f.trend.perDoubling)} clubes.`,
  caption: `A escala da população é logarítmica: a mesma distância é sempre a mesma multiplicação. A linha é uma regressão linear sobre essa escala. Os grupos são aproximados: ${formatCountWord(f.groups.edge)} países mudavam de grupo com outra forma de fazer a conta. ${unconfirmedClubs} A população da Ucrânia é uma estimativa. Fontes: as do mapa, Eurostat, ONS, instituto de estatística do Kosovo e Ukrainska Pravda.`,
} as const
