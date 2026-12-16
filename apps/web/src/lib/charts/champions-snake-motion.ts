import { haloPath, seasonPath, snakeCountAt, type SnakeScene } from './champions-snake'

export type SnakeDrawing = {
  /** O SVG já desenhado, completo, com `data-season` e `data-from`. */
  svg: SVGSVGElement
  scene: SnakeScene
}

export type SnakeMotionOptions = {
  /** Os desenhos da mesma cobra (ecrã largo e telemóvel): só um está visível, mas andam a par. */
  drawings: readonly SnakeDrawing[]
  /** Quantas épocas tem a cobra completa. */
  total: number
  onChange: (state: { count: number; playing: boolean }) => void
}

export type SnakeMotion = {
  /** Mostra a cobra até `count` épocas e para a animação. */
  setCount: (count: number) => void
  /** Cresce desde a cauda. */
  play: () => void
  stop: () => void
  destroy: () => void
}

/**
 * Faz crescer uma cobra que já está desenhada por inteiro: encurta o troço em curso, esconde o que ainda não aconteceu.
 * Sem isto (sem JavaScript, na impressão), o desenho fica completo.
 */
export function createSnakeMotion({ drawings, total, onChange }: SnakeMotionOptions): SnakeMotion {
  const parts = drawings.map(({ svg, scene }) => ({
    svg,
    scene,
    seasons: [...svg.querySelectorAll<SVGPathElement>('[data-season]')],
    halos: [...svg.querySelectorAll<SVGPathElement>('[data-halo]')],
    notes: [...svg.querySelectorAll<SVGElement>('[data-from]')].map((node) => ({
      node,
      from: Number(node.dataset.from),
    })),
    /** Que parte de cada troço está desenhada (0 a 1). */
    drawn: scene.seasons.map(() => 1),
  }))
  let count = total
  let frame = 0

  function render(next: number, playing: boolean) {
    count = Math.max(0, Math.min(total, next))
    for (const part of parts) {
      part.seasons.forEach((node, index) => {
        const share = Math.max(0, Math.min(1, count - index))
        if (share === part.drawn[index]) {
          return
        }
        part.drawn[index] = share
        node.style.display = share === 0 ? 'none' : ''
        if (share > 0) {
          const { geometry, joined, seasons } = part.scene
          const path =
            share === 1 ? seasons[index]!.path : seasonPath(geometry, index, joined(index), share)
          node.setAttribute('d', path)
        }
      })
      part.halos.forEach((node, index) => {
        const halo = part.scene.halos[index]!
        const done = count >= halo.to + 1
        node.style.display = count > halo.from ? '' : 'none'
        if (count > halo.from) {
          node.setAttribute('d', done ? halo.path : haloPath(part.scene.geometry, halo, count))
        }
      })
      for (const { node, from } of part.notes) {
        node.toggleAttribute('data-hidden', count < from)
      }
    }
    onChange({ count, playing })
  }

  function cancel() {
    cancelAnimationFrame(frame)
    frame = 0
  }

  /** O leitor já passou para baixo da ponta da cobra: não vale a pena crescer fora do ecrã. */
  function passed() {
    const part = parts.find(({ svg }) => svg.getBoundingClientRect().height > 0)
    const tip = part?.seasons[Math.max(0, Math.ceil(count) - 1)]?.getBoundingClientRect()
    return tip !== undefined && tip.bottom < 0
  }

  return {
    setCount(next) {
      cancel()
      render(next, false)
    },
    play() {
      cancel()
      render(0, true)
      let begin: number | null = null
      const tick = (now: number) => {
        begin ??= now
        const elapsed = now - begin
        // Nos primeiros instantes a cauda pode estar fora do ecrã (quem carrega em «Repetir» mais abaixo).
        const next = elapsed > 600 && passed() ? total : snakeCountAt(elapsed, total)
        const playing = next < total
        render(next, playing)
        frame = playing ? requestAnimationFrame(tick) : 0
      }
      frame = requestAnimationFrame(tick)
    },
    stop() {
      cancel()
      render(Math.ceil(count), false)
    },
    destroy: cancel,
  }
}

/**
 * Destaca as épocas que contam para uma pessoa: a cheio, os títulos do clube; a meio, as outras épocas da conta; o resto
 * fica quase apagado. Sem `counted`, volta tudo ao normal.
 */
export function highlightSeasons(
  svg: SVGSVGElement,
  champions: readonly string[],
  counted: { from: number; to: number; club: string } | null,
) {
  // Com uma conta em destaque, as sombras das eras saem do caminho.
  svg.toggleAttribute('data-counting', counted !== null)
  for (const node of svg.querySelectorAll<SVGElement>('[data-season], [data-band]')) {
    const index = Number(node.dataset.season ?? node.dataset.band)
    if (!counted) {
      delete node.dataset.tone
      continue
    }
    const inside = index >= counted.from && index <= counted.to
    if (inside && champions[index] === counted.club) {
      node.dataset.tone = 'full'
    } else {
      node.dataset.tone = inside ? 'half' : 'low'
    }
  }
}
