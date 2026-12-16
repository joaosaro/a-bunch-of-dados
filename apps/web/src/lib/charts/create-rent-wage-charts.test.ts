import assert from 'node:assert/strict'
import test from 'node:test'

import { createRentBurdenPlotOptions } from './create-rent-burden-chart'
import { createStockFlowPlotOptions } from './create-stock-flow-chart'
import { lineSegments, panelGrid } from './rent-panels'

test('a grelha tem duas colunas no telemóvel e três nos outros ecrãs', () => {
  const places = ['Portugal', 'Lisboa', 'Porto', 'Coimbra', 'Braga', 'Faro'] as const
  const narrow = panelGrid(places, 340)
  const wide = panelGrid(places, 900)
  assert.deepEqual([narrow.rows, wide.rows], [3, 2])
  assert.deepEqual([wide.facet.fx({ place: 'Faro' }), wide.facet.fy({ place: 'Faro' })], [2, 1])
})

test('os troços com uma ponta estimada vão a tracejado e nunca ligam dois locais', () => {
  const segments = lineSegments([
    { place: 'Porto', year: 2001, estimated: true },
    { place: 'Porto', year: 2002, estimated: false },
    { place: 'Porto', year: 2003, estimated: false },
    { place: 'Faro', year: 2001, estimated: false },
  ] as const)
  assert.deepEqual(
    segments.map((segment) => [segment.place, segment.from.year, segment.dashed]),
    [
      ['Porto', 2001, true],
      ['Porto', 2002, false],
    ],
  )
})

test('o eixo do peso no salário começa em zero', () => {
  const bar = { place: 'Lisboa', wage: 'median', before: 0.5, after: 0.62, rent: 1142 } as const
  const options = createRentBurdenPlotOptions([bar], { from: 2021, to: 2025 }, { width: 340 })
  assert.deepEqual(options.x?.domain, [0, 0.62])
})

test('stock contra fluxo: o eixo é o mesmo nas duas vistas e começa em zero', () => {
  const point = (euros: number) => ({ place: 'Faro', year: 2021, euros, estimated: false }) as const
  const domain = (euros: number) =>
    createStockFlowPlotOptions(
      {
        places: ['Faro'],
        stock: [point(euros)],
        inferred: [],
        old: [],
        current: [point(euros * 2)],
        years: [2001, 2025],
        top: 1300,
      },
      { width: 340 },
    ).y?.domain
  assert.deepEqual(domain(439), [0, 1300])
  assert.deepEqual(domain(373), [0, 1300])
})
