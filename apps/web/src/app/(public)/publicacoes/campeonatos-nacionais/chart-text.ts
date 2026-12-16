// Os textos dos gráficos, calculados a partir dos dados.
import { splitTitles } from '@/lib/campeonatos/campeonatos'
import { eraRuleText } from '@/lib/charts/era-ruler'
import { formatCountWord, formatRate } from '@/lib/format'

import { eraRules, figures, rulerRules } from './article-data'
import { bigThreeGapPeriods, periods } from './championships-data'

const f = figures
const rssf = 'Fonte: RSSSF, confirmada no zerozero; cálculo próprio.'
const ruleText = `${f.rule.minTitles} títulos em ${f.rule.window} épocas seguidas`

const { jesus } = f.arrivals

export type ChartText = {
  title: string
  description: string
  caption: string
  ariaDescription: string
}

export const snakeText: ChartText = {
  title: `Três clubes mandaram, um de cada vez; desde ${f.open.from}, nenhum`,
  description: `Cada troço é uma época, de ${f.first} a ${f.last}, com a cor e a letra do campeão. A grossura mostra os títulos do clube mais ganhador nas ${f.arrivalSpan} épocas à volta: dá uma ideia, não um valor exato.`,
  caption: `A grossura e as eras são contas diferentes: uma era, marcada com sombra, parte de pelo menos ${ruleText} e pode alargar-se a títulos vizinhos do clube, uma regra nossa; com outra, as fronteiras mudam, tal como o «sem dono» de hoje. Setas: a altura em que a pessoa chegou. «+ ${splitTitles(jesus)!.after} após sair»: títulos do clube já sem esse treinador. Nada disto prova a causa. Seta a tracejado: a conta ainda está em aberto. Tri, tetra, penta: três, quatro, cinco títulos seguidos. Be: Belenenses; Bo: Boavista. ${rssf}`,
  ariaDescription: `${periods
    .map((period) => {
      const titles = period.titles.map((row) => `${row.club} ${row.titles}`).join(', ')
      return `${period.owner ? `Era do ${period.owner}` : 'Sem dono'}, ${period.from} a ${period.to}: ${titles}`
    })
    .join(
      '. ',
    )}. A lista completa de campeões está no separador Dados, na tabela «Campeões». A barra «Até à época» diz o campeão de cada época e os títulos do clube mais ganhador à volta dela.`,
}

export const rulerText: ChartText = {
  title: 'Muda a regra: as eras crescem, partem-se ou desaparecem',
  description: `Cada troço é uma época, de ${f.first} a ${f.last}, com a cor do clube que mandava segundo a regra. A cinzento, ninguém.`,
  caption: `Uma era é contada como explicámos acima, com o mesmo alargamento a títulos vizinhos. As outras ${formatCountWord(eraRules.length - rulerRules.length, { feminine: true })} regras que testámos, com 8 e 12 épocas, estão no separador Dados. ${rssf}`,
  ariaDescription: `As eras com cada regra, em ${f.rule.window} épocas. ${rulerRules.map(eraRuleText).join('. ')}.`,
}

const { gap } = f
export const gapText: ChartText = {
  title: 'Os três grandes não ganhavam tanto aos outros desde os primeiros campeonatos',
  description:
    'Parte dos jogos de campeonato contra os outros clubes ganhos por Benfica, FC Porto e Sporting, em conjunto.',
  caption: `Pontos: cada época. Traços: o conjunto de cada período, os mesmos da cobra. Com faixa e nome do clube, as eras; sem faixa, os períodos sem dono. Sem os jogos entre os três; os empates contam como não ganhos. O campeonato teve entre ${gap.clubs.fewest} e ${gap.clubs.most} clubes. Fontes: RSSSF até 1993/94 e football-data.co.uk desde 1994/95; cálculo próprio.`,
  ariaDescription: `${bigThreeGapPeriods
    .map(
      (row) =>
        `${row.owner ? `Era do ${row.owner}` : 'Sem dono'}, ${row.from} a ${row.to}: ${formatRate(row.wonShare)}`,
    )
    .join(
      '. ',
    )}. A época mais baixa foi ${gap.lowestSeason.season}, com ${formatRate(gap.lowestSeason.wonShare)}, e a mais alta ${gap.highestSeason.season}, com ${formatRate(gap.highestSeason.wonShare)}. Os valores de cada época estão no separador Dados.`,
}
