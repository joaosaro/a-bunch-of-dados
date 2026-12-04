import assert from 'node:assert/strict'
import test from 'node:test'

import { groupBands } from '../oldrents/oldrents'
import {
  createRentBandsPlotOptions,
  describeRentBands,
  type RentSplitBar,
} from './create-rent-bands-chart'
import { layoutStreet, streetStarts } from './create-rented-street-waffle'

test('the fill layout lights the houses in reading order from the corner, the last one partly', () => {
  const cells = layoutStreet([{ value: 16.4 }], 10, 100, 'fill')
  assert.equal(cells.length, 100)
  const lit = cells.filter((cell) => cell.group !== null)
  assert.equal(lit.length, 17)
  assert.deepEqual([lit[0]!.row, lit[0]!.column], [0, 0])
  assert.deepEqual([lit.at(-1)!.row, lit.at(-1)!.column, lit.at(-1)!.fill], [1, 6, 0.4])
  // A soma das partes acesas devolve o valor.
  assert.equal(Math.round(lit.reduce((total, cell) => total + cell.fill, 0) * 10) / 10, 16.4)
  const half = layoutStreet([{ value: 34.5 }], 10, 100, 'fill').filter(
    (cell) => cell.group !== null,
  )
  assert.equal(half.length, 35)
  assert.equal(half.at(-1)!.fill, 0.5)
})

test('fill puts the next group after the previous one; rows keeps part 2 behaviour', () => {
  assert.deepEqual(streetStarts([{ value: 2.5 }, { value: 3 }], 10, 'fill'), [0, 3])
  assert.deepEqual(streetStarts([{ value: 2.5 }, { value: 3 }], 25), [0, 50])
  assert.deepEqual(streetStarts([{ value: 2.5 }, { value: 3 }], 25, 'rows'), [0, 50])
})

test('two groups in a fill street follow each other and fill the street', () => {
  const cells = layoutStreet([{ value: 17 }, { value: 83 }], 10, 100, 'fill')
  assert.equal(cells.filter((cell) => cell.group === 0).length, 17)
  assert.equal(cells.filter((cell) => cell.group === 1).length, 83)
  assert.equal(cells.filter((cell) => cell.group === null).length, 0)
  assert.deepEqual(streetStarts([{ value: 81.8 }], 10, 'fill'), [0])
})

const bands = [
  'Menos de 20 euros',
  'De 20 a 49,99 euros',
  'De 50 a 99,99 euros',
  'De 100 a 199,99 euros',
  'De 200 a 299,99 euros',
  '300 euros ou mais',
]
const bar = (title: string, counts: number[], below: number): RentSplitBar => ({
  title,
  groups: groupBands(bands, counts, [100, 200, 300]),
  below: { share: below, text: `${below}% abaixo de 200 €` },
  medianText: 'mediana: 100 a 199,99 €',
})
const rentBars = [
  bar('Contratos até 1990', [10, 20, 20, 30, 15, 5], 80),
  bar('Contratos recentes', [1, 1, 3, 5, 40, 50], 10),
]

test('the rent split draws one 100% bar per group, with a bracket and a median mark each', () => {
  const options = createRentBandsPlotOptions(rentBars, { width: 360 })
  assert.deepEqual((options.x as { domain: number[] }).domain, [0, 100])
  assert.equal((options.y as { type: string }).type, 'identity')
  assert.ok((options.height as number) >= 2 * 100)
  // Os segmentos de cada barra somam 100.
  for (const item of rentBars) {
    assert.equal(
      item.groups.reduce((total, group) => total + group.share, 0),
      100,
    )
  }
  const text = describeRentBands(rentBars)
  assert.match(text, /Contratos até 1990: Menos de 100 €, 50,0%; 100 a 199,99 €, 30,0%/)
  assert.match(text, /300 € ou mais, 50,0%\. 10% abaixo de 200 €; mediana: 100 a 199,99 €\./)
  assert.doesNotMatch(text, /congelad|protegid/)
})
