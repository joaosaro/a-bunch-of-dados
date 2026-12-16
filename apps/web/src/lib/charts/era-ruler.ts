// A régua das eras: uma cobra pequena, sempre da mesma grossura, com a cor do clube dono de cada época segundo a regra
// escolhida. Só contas, sem DOM nem React; as eras de cada regra vêm dos dados gerados.
import type { BigThree, Span } from '../campeonatos/campeonatos'
import { formatCountWord, formatList } from '../format'
import { ribbonPath, snakeCurve, textWidth, type CurveLayout } from './champions-snake'

/** Uma era encontrada com uma regra, pelas posições da primeira e da última época (a contar de zero). */
export type RulerEra = Span & {
  club: BigThree
  /** «1943/44 a 1953/54». */
  range: string
  /** «2022/23»: a última época. */
  last: string
  titles: number
  seasons: number
}
export type EraRule = {
  minTitles: number
  eras: readonly RulerEra[]
  /** O que muda em relação à nossa regra. */
  change: string
}

type EraRulerLayout = CurveLayout & {
  key: 'wide' | 'narrow'
  width: number
  height: number
  half: number
  label: number
  decade: number
}

export const wideRuler: EraRulerLayout = {
  key: 'wide',
  width: 760,
  height: 222,
  left: 82,
  right: 678,
  top: 40,
  rowGap: 70,
  rows: 3,
  corner: 35,
  half: 12,
  label: 15,
  decade: 12.5,
}

/** Telemóvel: quatro linhas. A margem esquerda é maior, porque 1980 fica na curva desse lado. */
export const narrowRuler: EraRulerLayout = {
  key: 'narrow',
  width: 320,
  height: 282,
  left: 80,
  right: 274,
  top: 34,
  rowGap: 70,
  rows: 4,
  corner: 35,
  half: 9.5,
  label: 13,
  decade: 12,
}

const overlaps = (a: Span, b: Span) => a.from <= b.to && b.from <= a.to

/** As eras de uma época, por ordem de início: nenhuma, uma ou duas. */
export const erasAt = <T extends Span>(eras: readonly T[], index: number) =>
  eras.filter((era) => index >= era.from && index <= era.to).sort((a, b) => a.from - b.from)

/** A frase por baixo da régua: o que muda nas eras quando a regra deixa de ser a nossa. */
export function eraChangeText(eras: readonly RulerEra[], ours: readonly RulerEra[]) {
  const matches = (era: RulerEra, others: readonly RulerEra[]) =>
    others.filter((other) => other.club === era.club && overlaps(era, other))
  const word = (count: number) => formatCountWord(count, { feminine: true })
  const gone = ours.filter((era) => matches(era, eras).length === 0)
  const split = ours.filter((era) => matches(era, eras).length > 1)
  const added = eras.filter((era) => matches(era, ours).length === 0)
  const shared = eras.some((era) => eras.some((other) => other !== era && overlaps(era, other)))
  const sentences = [
    ...gone.map((era) => `A era do ${era.club} desaparece.`),
    ...split.map((era) => `A do ${era.club} parte-se em ${word(matches(era, eras).length)}.`),
    ...[...new Set(added.map((era) => era.club))].map((club) => {
      const own = added.filter((era) => era.club === club)
      return own.length === 1
        ? `O ${club} passa a ter mais uma era, até ${own[0]!.last}.`
        : `O ${club} passa a ter mais ${word(own.length)} eras, a última até ${own.at(-1)!.last}.`
    }),
    ...(shared ? ['Nos troços de duas cores, há duas eras ao mesmo tempo.'] : []),
  ]
  return sentences.join(' ') || 'As eras são as mesmas.'
}

/** As eras de uma regra por extenso, para quem não vê o desenho. */
export const eraRuleText = ({ minTitles, eras }: EraRule) =>
  `Com ${minTitles} títulos: ${
    formatList(
      eras.map((era) => `${era.club}, de ${era.range} (${era.titles} em ${era.seasons})`),
    ) || 'nenhuma era'
  }`

const px = (value: number) => Number(value.toFixed(1))

/** O desenho que não muda com a regra: as duas faixas de cada época (a segunda só cobre metade) e as décadas. */
export function eraRulerScene(layout: EraRulerLayout, count: number, firstYear: number) {
  const curve = snakeCurve(layout)
  const unit = curve.length / count
  const beside = (position: number, offset: number) => {
    const point = curve.at(position * unit)
    return { x: point.x - point.ty * offset, y: point.y + point.tx * offset }
  }
  const ribbon = { unit, beside }
  const { half } = layout
  // As épocas sobrepõem-se um pouco e a primeira cor vai por baixo da segunda, para não se ver a junção.
  const seasons = Array.from({ length: count }, (_, index) => {
    const to = Math.min(count, index + 1.06)
    return {
      index,
      first: ribbonPath(ribbon, index, to, () => [-half, half]),
      second: ribbonPath(ribbon, index, to, () => [0, half]),
    }
  })
  const firstDecade = Math.ceil(firstYear / 10) * 10
  const decades = Array.from(
    { length: Math.ceil((firstYear + count - firstDecade) / 10) },
    (_, index) => {
      const year = firstDecade + index * 10
      const { x, tx, ty } = curve.at((year - firstYear) * unit)
      // Por baixo da fita nas linhas; por fora dela nas curvas.
      const outside = x > layout.width / 2 ? -1 : 1
      const side = Math.abs(tx) > 0.7 ? Math.sign(tx) : outside
      const width = textWidth(String(year), layout.decade)
      const clear = half + 5 + (Math.abs(ty) * width) / 2 + Math.abs(tx) * layout.decade * 0.4
      const place = beside(year - firstYear, side * clear)
      return { year, x: px(place.x), y: px(place.y + layout.decade * 0.36) }
    },
  )
  return { layout, curve, unit, count, beside, seasons, decades }
}
export type EraRulerScene = ReturnType<typeof eraRulerScene>

/**
 * O nome do clube por cima de cada era: no meio das épocas que são só dela, ou no troço direito mais perto, para não
 * ficar numa curva.
 */
export function eraLabels(
  { layout, curve, unit, count, beside }: EraRulerScene,
  eras: readonly RulerEra[],
) {
  return eras.map((era) => {
    const alone = Array.from({ length: count }, (_, index) => index).filter((index) => {
      const owners = erasAt(eras, index)
      return owners.length === 1 && owners[0] === era
    })
    const from = alone[0] ?? era.from
    const to = (alone.at(-1) ?? era.to) + 1
    const middle = (from + to) / 2
    const room = textWidth(era.club, layout.label, true) / unit / 2
    const straight = (position: number) =>
      [-room, 0, room].every((shift) => Math.abs(curve.at((position + shift) * unit).tx) > 0.99)
    const options = [middle]
    for (let shift = 0.25; middle - shift >= from; shift += 0.25) {
      options.push(middle - shift, middle + shift)
    }
    const at = options.find(straight) ?? middle
    const point = beside(at, 0)
    return {
      club: era.club,
      from: era.from,
      at,
      x: px(point.x),
      y: px(point.y - layout.half - 7),
    }
  })
}
