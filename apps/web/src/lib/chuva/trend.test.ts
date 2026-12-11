import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import {
  mainlandAnnual,
  summary,
} from '../../app/(public)/publicacoes/chuva-portugal/chuva-portugal-data'
import { yearsBetween } from './chuva'
import { studentTCdf, studentTQuantile, trendWithBand } from './trend'

const rows = yearsBetween(mainlandAnnual, 2000, 2025).map((row) => ({
  year: row.year,
  value: row.mm,
}))
const normal = summary.mainland.normal1991to2020
/** A série em % de um ano normal, a partir dos mm (sem o arredondamento a uma casa). */
const pct = (from: number, to: number) =>
  yearsBetween(mainlandAnnual, from, to).map((row) => ({
    year: row.year,
    value: (row.mm / normal) * 100,
  }))

test('o quantil da t de Student bate com as tabelas', () => {
  assert.ok(Math.abs(studentTQuantile(0.975, 24) - 2.0639) < 1e-3)
  assert.ok(Math.abs(studentTQuantile(0.975, 10) - 2.2281) < 1e-3)
  assert.ok(Math.abs(studentTCdf(0, 24) - 0.5) < 1e-12)
})

test('a reta de 2000–2025 é a do dossier (N3): −18 mm por década, margem de −123 a +86', () => {
  const fit = trendWithBand(rows)
  const reference = summary.mainland.trends['2000-2025']
  assert.equal(fit.n, 26)
  assert.ok(Math.abs(fit.slopePerDecade - reference.slopePerDecade) < 0.01)
  assert.ok(Math.abs(fit.slopeLow - reference.ci95Low) < 0.05)
  assert.ok(Math.abs(fit.slopeHigh - reference.ci95High) < 0.05)
  assert.equal(Math.round(fit.slopePerDecade), -18)
  assert.equal(Math.round(fit.slopeLow), -123)
  assert.equal(Math.round(fit.slopeHigh), 86)
  // O mesmo que o CSV publicado.
  const csv = readFileSync(
    new URL('../../../public/data/chuva-portugal/tendencias-continente.csv', import.meta.url),
    'utf8',
  )
  const line = csv
    .split('\n')
    .find((row) => row.startsWith('2000-2025,'))!
    .split(',')
  assert.equal(Number(line[4]), Math.round(fit.slopePerDecade * 10) / 10)
  assert.equal(Number(line[5]), Math.round(fit.slopeLow * 10) / 10)
  assert.equal(Number(line[6]), Math.round(fit.slopeHigh * 10) / 10)
})

test('a faixa da média é hiperbólica: mais estreita no meio do período do que nas pontas', () => {
  const { points } = trendWithBand(rows)
  const width = (year: number) => {
    const point = points.find((item) => item.year === year)!
    return point.high - point.low
  }
  assert.ok(width(2012) < width(2000))
  assert.ok(width(2013) < width(2025))
  for (const point of points) {
    assert.ok(point.low < point.fit && point.fit < point.high)
  }
  // A reta passa pela média dos anos.
  const middle = points.reduce((sum, point) => sum + point.fit, 0) / points.length
  assert.ok(Math.abs(middle - summary.mainland.mean2000to2025) < 0.1)
})

test('em % de um ano normal, as retas são as do dossier (N78 e N84)', () => {
  const recent = trendWithBand(pct(2000, 2025))
  const n78 = summary.mainland.trendsPctNormal['2000-2025']
  assert.ok(Math.abs(recent.slopePerDecade - n78.slopePerDecade) < 0.01)
  assert.ok(Math.abs(recent.slopeLow - n78.ci95Low) < 0.01)
  assert.ok(Math.abs(recent.slopeHigh - n78.ci95High) < 0.01)
  assert.equal(Math.round(recent.slopePerDecade), -2)
  assert.equal(Math.round(recent.slopeLow), -15)
  assert.equal(Math.round(recent.slopeHigh), 11)
  const long = trendWithBand(pct(1931, 2025))
  const n84 = summary.mainland.trendsPctNormal['1931-2025']
  assert.ok(Math.abs(long.slopePerDecade - n84.slopePerDecade) < 0.01)
  assert.ok(Math.abs(long.slopeLow - n84.ci95Low) < 0.01)
  assert.ok(Math.abs(long.slopeHigh - n84.ci95High) < 0.01)
  assert.ok(long.slopeHigh < 0)
})
