import assert from 'node:assert/strict'
import test from 'node:test'

import {
  defaultSeries,
  lockedSeries,
  seriesAvailable,
  shouldAutoplay,
  spiralHint,
  unavailableSeries,
  visibleSeries,
} from './series-lock'

const texts = { base: 'Base.', locked: 'Bloqueado.', unlocked: 'Desbloqueado.', replay: 'Repetir.' }

test('antes do palpite, a espiral só mostra a média; máximas e mínimas bloqueadas', () => {
  assert.equal(defaultSeries, 'tmed')
  assert.deepEqual([...lockedSeries], ['tmax', 'tmin'])
  assert.equal(seriesAvailable('tmed', false), true)
  assert.equal(seriesAvailable('tmax', false), false)
  assert.equal(seriesAvailable('tmin', false), false)
  assert.deepEqual([...unavailableSeries(false)], ['tmax', 'tmin'])
  // Mesmo que a escolha seja uma série bloqueada, mostra-se a média.
  assert.equal(visibleSeries('tmax', false), 'tmed')
  assert.equal(visibleSeries('tmin', false), 'tmed')
})

test('depois do palpite (ou de a revelação entrar no ecrã), tudo disponível; a série não muda sozinha', () => {
  assert.deepEqual([...unavailableSeries(true)], [])
  for (const key of ['tmax', 'tmed', 'tmin'] as const) {
    assert.equal(seriesAvailable(key, true), true)
    assert.equal(visibleSeries(key, true), key)
  }
  assert.equal(visibleSeries(defaultSeries, true), 'tmed')
})

test('a dica muda com o bloqueio e só fala de «Repetir» quando o botão aparece', () => {
  assert.equal(spiralHint(texts, { unlocked: false, animated: true }), 'Base. Bloqueado. Repetir.')
  assert.equal(
    spiralHint(texts, { unlocked: true, animated: true }),
    'Base. Desbloqueado. Repetir.',
  )
  assert.equal(spiralHint(texts, { unlocked: false, animated: false }), 'Base. Bloqueado.')
  assert.equal(spiralHint(texts, { unlocked: true, animated: false }), 'Base. Desbloqueado.')
})

test('a animação de entrada não passa por cima do ano que o leitor escolheu na barra', () => {
  const base = { reduced: false, userMoved: false, revealYear: 1931, lastYear: 2026 }
  assert.equal(shouldAutoplay(base), true)
  assert.equal(shouldAutoplay({ ...base, userMoved: true, revealYear: 1976 }), false)
  assert.equal(shouldAutoplay({ ...base, reduced: true }), false)
  assert.equal(shouldAutoplay({ ...base, revealYear: 2026 }), false)
})
