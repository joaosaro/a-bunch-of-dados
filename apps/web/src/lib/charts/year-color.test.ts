import assert from 'node:assert/strict'
import test from 'node:test'

import { temperatureColors } from './create-warming-by-month-chart'
import { yearColorStops } from './theme'
import { contrastRatio, oklab, yearColor } from './year-color'

const years = Array.from({ length: 2026 - 1931 + 1 }, (_, index) => 1931 + index)
const distance = (a: string, b: string) => {
  const [l1, a1, b1] = oklab(a)
  const [l2, a2, b2] = oklab(b)
  return Math.hypot(l1 - l2, a1 - a2, b1 - b2)
}

test('cor pelo ano: frio no passado, quente (o laranja das máximas de V2) no presente', () => {
  assert.equal(yearColor(yearColorStops, 1931), '#112954')
  assert.equal(yearColor(yearColorStops, 1960), temperatureColors.tmin)
  assert.equal(yearColor(yearColorStops, 2026), temperatureColors.tmax)
  assert.equal(yearColor(yearColorStops, 1900), '#112954', 'antes da primeira, a ponta')
  assert.equal(yearColor(yearColorStops, 2100), '#e0654c', 'depois da última, a ponta')
  const [, a1931, b1931] = oklab('#112954')
  const [, a2026, b2026] = oklab('#e0654c')
  assert.ok(b1931 < 0 && b2026 > 0 && a2026 > a1931, '1931 azul (frio), 2026 laranja (quente)')
})

test('as três âncoras distinguem-se bem (ΔE em OKLab, ×100, pelo menos 15 entre vizinhas)', () => {
  const [first, middle, last] = yearColorStops.map(([, hex]) => hex)
  assert.ok(distance(first, middle) * 100 >= 15)
  assert.ok(distance(middle, last) * 100 >= 15)
})

test('luminosidade monótona: do escuro (1931) para o claro (2026), em todos os anos', () => {
  const lightness = years.map((year) => oklab(yearColor(yearColorStops, year))[0])
  assert.ok(lightness.at(-1)! - lightness[0]! > 0.3, 'do escuro para o claro')
  for (let index = 1; index < lightness.length; index += 1) {
    // Tolerância de 0,002: o arredondamento a 8 bits por canal (hexadecimal) mexe na terceira casa de L.
    assert.ok(lightness[index]! >= lightness[index - 1]! - 0.002, `ano ${years[index]}`)
  }
})

test('contraste sobre o fundo branco em todo o gradiente (marcas gráficas: pelo menos 3:1)', () => {
  for (const year of years) {
    assert.ok(contrastRatio(yearColor(yearColorStops, year), '#ffffff') >= 3, `ano ${year}`)
  }
  assert.equal(Math.round(contrastRatio('#000000', '#ffffff')), 21)
  assert.throws(() => yearColor([], 2000))
})
