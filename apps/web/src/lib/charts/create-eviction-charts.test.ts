import assert from 'node:assert/strict'
import test from 'node:test'

import { nudgeGuess, yearsAfter } from './create-court-duration-draw-it-chart'
import {
  createCourtMeasuresPlotOptions,
  describeCourtMeasures,
} from './create-court-measures-chart'
import {
  createDurationBandsPlotOptions,
  createMedianRulerPlotOptions,
} from './create-duration-bands-chart'
import {
  createCounterRequestsPlotOptions,
  createCourtEndedPlotOptions,
} from './create-eviction-counts-chart'
import { createEvictionRoutesPlotOptions } from './create-eviction-routes-chart'
import { createReasonShiftPlotOptions, reasonOrder } from './create-reason-shift-chart'
import { layoutStreet } from './create-rented-street-waffle'

test('the street places each group at the start of its own row, the last square partly filled', () => {
  const cells = layoutStreet([{ value: 2.7 }, { value: 1.5 }, { value: 1.7 }], 25, 1000)
  assert.equal(cells.length, 1000)
  const lit = cells.filter((cell) => cell.group !== null)
  assert.deepEqual(
    lit.map((cell) => [cell.group, cell.row, cell.column, cell.fill]),
    [
      [0, 0, 0, 1],
      [0, 0, 1, 1],
      [0, 0, 2, 0.7],
      [1, 2, 0, 1],
      [1, 2, 1, 0.5],
      [2, 4, 0, 1],
      [2, 4, 1, 0.7],
    ],
  )
  // A soma das partes acesas devolve os valores.
  for (const [group, value] of [
    [0, 2.7],
    [1, 1.5],
    [2, 1.7],
  ] as const) {
    const sum = lit
      .filter((cell) => cell.group === group)
      .reduce((total, cell) => total + cell.fill, 0)
    assert.ok(Math.abs(sum - value) < 1e-9)
  }
})

test('the draw-it asks for the years after the known part and keeps keyboard guesses on the axis', () => {
  const data = [2010, 2011, 2012, 2013, 2014].map((year) => ({ year, value: 10 }))
  assert.deepEqual(yearsAfter(data, 2012), [2013, 2014])
  const guesses = nudgeGuess(new Map(), 2013, 23.8, 0.5, 24)
  assert.equal(guesses.get(2013), 24)
  assert.equal(nudgeGuess(guesses, 2013, 0, -30, 24).get(2013), 0)
})

test('the routes chart widens the axis only when asked and marks the open stretch with dashes', () => {
  const routes = [
    {
      label: 'Balcão, sem oposição',
      from: 2.7,
      to: 3.95,
      valueLabel: '2,7 a 4,0 meses, média',
      open: true,
    },
    {
      label: 'Tribunal',
      to: 12,
      valueLabel: '12 meses, média',
      open: true,
      mark: { at: 11, label: '11' },
    },
  ]
  const claim = { from: 36, to: 60, label: 'o que dizem alguns proprietários' }
  const normal = createEvictionRoutesPlotOptions(
    routes,
    { width: 360 },
    { expanded: false, claim, domainMax: 15 },
  )
  const wide = createEvictionRoutesPlotOptions(
    routes,
    { width: 360 },
    { expanded: true, claim, domainMax: 15 },
  )
  assert.deepEqual(normal.x?.domain, [0, 15])
  assert.deepEqual(wide.x?.domain, [0, 60])
  assert.ok((wide.marks?.length ?? 0) > (normal.marks?.length ?? 0))
})

test('the bands chart keeps equal-width columns and a fixed share axis', () => {
  const columns = ['Até 3 meses', '3 a 6 meses'].map((label, index) => ({
    label,
    share: index ? 30 : 70,
  }))
  const options = createDurationBandsPlotOptions(
    columns,
    { width: 360 },
    { yMax: 80, comparison: false },
  )
  assert.deepEqual(options.y?.domain, [0, 80])
  assert.deepEqual(options.x?.domain, ['Até 3 meses', '3 a 6 meses'])
  const ruler = createMedianRulerPlotOptions(
    { medianBand: [3, 6], mean: 7.1, max: 24 },
    { width: 360 },
  )
  assert.deepEqual(ruler.x?.domain, [0, 24])
})

test('the count charts start at zero and leave missing years without bars', () => {
  const rows = [
    { year: 2013, value: null, alternative: null, source: null },
    { year: 2014, value: 4166, alternative: null, source: 'relatorio' as const },
    { year: 2025, value: 2530, alternative: 2562, source: 'imprensa' as const },
  ]
  const counter = createCounterRequestsPlotOptions(
    rows,
    { width: 360 },
    { switchAt: 2024.1, switchLabel: 'BAS', labelled: [2025] },
  )
  assert.equal((counter.y?.domain as number[])[0], 0)
  const court = createCourtEndedPlotOptions(
    [
      { year: 2006, total: 8197, totalMax: 8199 },
      { year: 2007, total: 5134, totalMax: 5154 },
    ],
    { width: 720 },
    { breakAt: 2007, breakLabel: 'quebra', labelled: [2006] },
  )
  assert.equal((court.y?.domain as number[])[0], 0)
})

test('the reasons chart stacks to 100% with renewal last', () => {
  assert.equal(reasonOrder.at(-1), 'nonRenewal')
  const options = createReasonShiftPlotOptions(
    [
      { label: '2014', nonPayment: 94.1, nonRenewal: 1.7, other: 4.2 },
      { label: '2018–2023', note: 'sem dados comparáveis' },
      { label: '2025', nonPayment: 64.2, nonRenewal: 26.3, other: 9.5 },
    ],
    { width: 360 },
    { idPrefix: 'test' },
  )
  assert.deepEqual(options.y?.domain, ['2014', '2018–2023', '2025'])
  assert.deepEqual(options.x?.domain, [0, 100])
})

test('the two court measures: a dumbbell from zero, with circle and diamond, values and series names', () => {
  const pairs = [
    { year: 2011, main: 17, other: 9.98 },
    { year: 2017, main: 10, other: 8.36 },
  ]
  const labels = { main: 'PORDATA', other: 'DGAJ' }
  const options = createCourtMeasuresPlotOptions(pairs, labels, { width: 320 })
  assert.deepEqual(options.x?.domain, [0, 20])
  assert.deepEqual(options.y?.domain, ['2011', '2017'])
  const marks = (options.marks ?? []) as Array<{ ariaLabel?: string; data?: unknown }>
  // link + 2 dots + 2 value labels + 2 series names + zero rule
  assert.equal(marks.length, 8)
  assert.equal(
    describeCourtMeasures(pairs, labels),
    '2011: PORDATA 17 meses, DGAJ 10,0. 2017: PORDATA 10 meses, DGAJ 8,4.',
  )
})
