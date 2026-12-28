import assert from 'node:assert/strict'
import test from 'node:test'

import { dodgeLabels, layoutShareChart } from './share-chart'

const size = { width: 400, height: 250 }

test('pushes overlapping labels apart and keeps them in bounds', () => {
  const ys = dodgeLabels([100, 105, 240], 30, 15, 235)

  assert.equal(ys[1] - ys[0] >= 30, true)
  assert.equal(ys[2] <= 235, true)
  assert.equal(ys[2] - ys[1] >= 30, true)
})

test('lays out lines, skipping missing values and labelling the last point', () => {
  const layout = layoutShareChart(
    {
      kind: 'lines',
      caption: 'Teste',
      formatValue: (value) => `${value}`,
      series: [
        {
          label: 'A',
          color: 'red',
          values: [
            { x: 2000, y: null },
            { x: 2001, y: 10 },
            { x: 2002, y: 20 },
          ],
        },
        {
          label: 'B',
          color: 'blue',
          values: [
            { x: 2000, y: 5 },
            { x: 2002, y: 8 },
          ],
        },
      ],
    },
    size,
  )

  assert.equal(layout.kind, 'lines')
  if (layout.kind !== 'lines') {
    return
  }
  assert.equal(layout.series[0].value, '20')
  assert.equal(layout.series[0].path.startsWith('M'), true)
  assert.deepEqual(
    layout.ticks.map((tick) => tick.label),
    ['2000', '2002'],
  )
})

test('highlights the tallest bar and labels it', () => {
  const layout = layoutShareChart(
    {
      kind: 'bars',
      caption: 'Teste',
      color: 'teal',
      highlightColor: 'coral',
      formatValue: (value) => `${value} golos`,
      values: [
        { x: 1954, y: 11 },
        { x: 1958, y: 13 },
        { x: 1962, y: 4 },
      ],
    },
    size,
  )

  assert.equal(layout.kind, 'bars')
  if (layout.kind !== 'bars') {
    return
  }
  assert.deepEqual(
    layout.bars.map((bar) => bar.highlight),
    [false, true, false],
  )
  assert.equal(layout.peak.label, '13 golos em 1958')
  assert.equal(layout.bars[2].height < layout.bars[1].height, true)
})

test('lays out a map in its own units, with no axis', () => {
  const layout = layoutShareChart(
    {
      kind: 'map',
      caption: 'Teste',
      view: { x: -100, y: 0, width: 1600, height: 500 },
      shapes: [{ path: 'M0 0l1 1z', paint: { kind: 'solid', base: '#ffffff' } }],
    },
    size,
  )

  assert.equal(layout.kind, 'map')
  assert.equal(layout.kind === 'map' && layout.viewBox, '-100 0 1600 500')
  assert.equal(layout.kind === 'map' && layout.unit, 4)
  assert.deepEqual(layout.ticks, [])
})
