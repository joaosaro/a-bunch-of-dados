// O bloqueio das séries da espiral até ao palpite: antes de o leitor responder, a espiral só mostra a temperatura
// média, para não revelar se aqueceram mais os dias ou as noites. Funções puras, sem React.

import type { TemperatureKey } from './temperatura'

/** A série com que a espiral (e a tabela de todos os meses) abre. */
export const defaultSeries: TemperatureKey = 'tmed'

/** As séries que respondem à pergunta do palpite: ficam indisponíveis até ao desbloqueio. */
export const lockedSeries: readonly TemperatureKey[] = ['tmax', 'tmin']

export const seriesAvailable = (key: TemperatureKey, unlocked: boolean) =>
  unlocked || !lockedSeries.includes(key)

/** As séries indisponíveis neste momento. */
export const unavailableSeries = (unlocked: boolean) => (unlocked ? [] : lockedSeries)

/** A série a mostrar: a escolhida, se estiver disponível; senão, a de abertura. */
export const visibleSeries = (key: TemperatureKey, unlocked: boolean) =>
  seriesAvailable(key, unlocked) ? key : defaultSeries

/**
 * A dica por baixo da espiral: a parte fixa, a do bloqueio (antes ou depois do palpite) e, só quando o botão
 * «Repetir» aparece (sem movimento reduzido), a frase sobre ele.
 */
export function spiralHint(
  texts: { base: string; locked: string; unlocked: string; replay: string },
  { unlocked, animated }: { unlocked: boolean; animated: boolean },
) {
  return [texts.base, unlocked ? texts.unlocked : texts.locked, animated ? texts.replay : null]
    .filter(Boolean)
    .join(' ')
}

/**
 * A animação de entrada só corre se ainda fizer sentido: sem movimento reduzido, se a espiral não estiver completa e
 * se o leitor ainda não tiver mexido na barra «Até ao ano» (o ano que escolheu não se deita fora).
 */
export const shouldAutoplay = ({
  reduced,
  userMoved,
  revealYear,
  lastYear,
}: {
  reduced: boolean
  userMoved: boolean
  revealYear: number
  lastYear: number
}) => !reduced && !userMoved && revealYear < lastYear
