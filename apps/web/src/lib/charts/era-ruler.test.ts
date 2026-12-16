import assert from 'node:assert/strict'
import test from 'node:test'

import {
  figures,
  robustCore,
  rulerRules,
  snake,
} from '../../app/(public)/publicacoes/campeonatos-nacionais/article-data'
import { rulerText } from '../../app/(public)/publicacoes/campeonatos-nacionais/chart-text'
import { eraRobustness } from '../../app/(public)/publicacoes/campeonatos-nacionais/championships-data'
import { textWidth } from './champions-snake'
import { eraLabels, eraRulerScene, erasAt, narrowRuler, wideRuler } from './era-ruler'

const { seasons } = snake
const total = seasons.length
const scenes = [wideRuler, narrowRuler].map((layout) =>
  eraRulerScene(layout, total, seasons[0]!.year),
)
const rule = (minTitles: number) => rulerRules.find((row) => row.minTitles === minTitles)!

test('the ruler shows the generated eras of every rule with our window', () => {
  assert.deepEqual(
    rulerRules.map((row) => row.minTitles),
    [5, 6, 7, 8, 9],
  )
  for (const { minTitles, eras } of rulerRules) {
    assert.deepEqual(
      eras.map((era) => [
        era.club,
        seasons[era.from]!.season,
        seasons[era.to]!.season,
        era.titles,
        era.seasons,
      ]),
      eraRobustness
        .filter((row) => row.window === figures.rule.window && row.minTitles === minTitles)
        .map((row) => [row.club, row.from, row.to, row.titles, row.seasons]),
    )
    // A contagem escrita na lista bate certo com os campeões.
    for (const era of eras) {
      const own = seasons.slice(era.from, era.to + 1).filter((row) => row.champion === era.club)
      assert.deepEqual([own.length, era.to - era.from + 1], [era.titles, era.seasons])
    }
  }
})

test('the sentences say what changes, and it is true of the eras', () => {
  assert.equal(
    rule(6).change,
    'O Benfica passa a ter mais duas eras, a última até 2022/23. Nos troços de duas cores, há duas eras ao mesmo tempo.',
  )
  assert.equal(
    rule(7).change,
    'A nossa regra: três eras, uma de cada vez, e ninguém desde 2013/14.',
  )
  assert.equal(rule(5).change, rule(6).change)
  assert.equal(rule(8).change, 'A era do Sporting desaparece. A do FC Porto parte-se em duas.')
  assert.equal(
    rule(9).change,
    'Nenhuma era: nunca um clube ganhou 9 campeonatos em 10 épocas seguidas. O máximo foi 8, do Benfica e do FC Porto.',
  )
  const clubs = (minTitles: number) => rule(minTitles).eras.map((era) => era.club)
  assert.equal(clubs(6).filter((club) => club === 'Benfica').length, 3)
  assert.ok(!clubs(8).includes('Sporting'))
  const owners = (minTitles: number) =>
    seasons.map((_, i) => erasAt(rule(minTitles).eras, i).length)
  assert.equal(Math.max(...owners(6)), 2)
  assert.equal(Math.max(...owners(7)), 1)
  assert.equal(Math.max(...owners(8)), 1)
  assert.ok(
    owners(7)
      .slice(-figures.open.seasons)
      .every((count) => count === 0),
  )
})

test('with any rule that has eras, Benfica and FC Porto keep their core and Sporting may not', () => {
  for (const { eras } of rulerRules.filter((row) => row.eras.length > 0)) {
    const covers = (club: string, { from, to }: { from: string; to: string }) =>
      eras.some(
        (era) =>
          era.club === club && seasons[era.from]!.season <= from && seasons[era.to]!.season >= to,
      )
    assert.ok(covers('Benfica', robustCore.benfica))
    assert.ok(robustCore.porto.every((span) => covers('FC Porto', span)))
  }
  assert.deepEqual(
    rulerRules.map(({ eras }) => eras.some((era) => era.club === 'Sporting')),
    [true, true, true, false, false],
  )
  assert.ok(rulerText.title.split(' ').length <= 12)
  for (const { minTitles, eras } of rulerRules) {
    assert.ok(
      rulerText.ariaDescription.includes(
        `Com ${minTitles} títulos: ${eras[0]?.club ?? 'nenhuma era'}`,
      ),
    )
  }
})

test('names and decades stay inside, apart from each other and off the ribbon', () => {
  for (const scene of scenes) {
    const { layout } = scene
    const box = (text: string, x: number, y: number, size: number, bold: boolean) => {
      const half = textWidth(text, size, bold) / 2
      return { text, left: x - half, right: x + half, top: y - size * 0.76, bottom: y + size * 0.2 }
    }
    const decades = scene.decades.map(({ year, x, y }) =>
      box(String(year), x, y, layout.decade, false),
    )
    assert.equal(decades.length, 9)
    for (const { minTitles, eras } of rulerRules) {
      const labels = eraLabels(scene, eras)
      for (const [index, label] of labels.entries()) {
        assert.ok(label.at >= eras[index]!.from && label.at <= eras[index]!.to + 1)
      }
      const boxes = [
        ...decades,
        ...labels.map(({ club, x, y }) => box(club, x, y, layout.label, true)),
      ]
      for (const [index, a] of boxes.entries()) {
        const where = `${a.text} (${layout.key}, ${minTitles})`
        assert.ok(a.left >= 0 && a.right <= layout.width && a.top >= 0, where)
        assert.ok(a.bottom <= layout.height, where)
        for (const b of boxes.slice(index + 1)) {
          assert.ok(
            a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top,
            `${where} sobre ${b.text}`,
          )
        }
        for (let position = 0; position <= total; position += 0.1) {
          for (const share of [-1, 0, 1]) {
            const { x, y } = scene.beside(position, share * layout.half)
            assert.ok(x >= 0 && x <= layout.width && y >= 0 && y <= layout.height)
            assert.ok(
              x <= a.left || x >= a.right || y <= a.top || y >= a.bottom,
              `${where} sobre a fita`,
            )
          }
        }
      }
    }
  }
})
