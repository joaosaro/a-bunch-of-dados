// Formatação partilhada pelo artigo: os números saem sempre de `figures`.

import { decadeName, periodText } from '@/lib/chuva/chuva'
import { formatCountWord, formatInteger } from '@/lib/format'

import { figures } from './article-data'
import { lowestDecade } from './chart-text'

const f = figures

/** Um valor sem sinal, arredondado: «18». */
export const whole = (value: number) => formatInteger(Math.abs(value))

/** «Seis», «dez»: números por extenso no texto. */
export const word = (value: number, capitalize = false) => formatCountWord(value, { capitalize })

/** As décadas citadas no fecho: o pico, a seguinte (ainda ao nível de 1931–1960), a primeira abaixo, a última. */
export const decadeText = {
  peak: decadeName(f.wettestDecade.key),
  afterPeak: decadeName(f.decadesAfterPeak[0]![0]),
  firstBelow: decadeName(f.decadesAfterPeak[1]![0]),
  lowest: decadeName(lowestDecade),
  last: decadeName(f.decadesAfterPeak.at(-1)![0]),
}

export const first30Text = periodText(f.first30.from, f.first30.to)
export const oldText = periodText(f.old.from, f.old.to)
/** Os anos do período anterior a 2000 com que se compara (1974–1999). */
export const beforeYears = f.before.to - f.before.from + 1

/** Por extenso até 29 («vinte e seis»); `formatCountWord` só vai até 20. */
export function longWord(value: number, capitalize = false) {
  if (value > 20 && value < 30) {
    const text = `vinte e ${formatCountWord(value - 20)}`
    return capitalize ? text.charAt(0).toUpperCase() + text.slice(1) : text
  }
  return word(value, capitalize)
}

/** O período de uma chave do gerador («mean1941-1970» → «1941–1970»). */
export const keyPeriod = (key: string) => key.replace(/^\D+/, '').replace('-', '–')
