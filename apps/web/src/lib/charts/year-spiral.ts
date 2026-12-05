// Geometria da espiral de anos: uma volta por ano, um ponto por mês, o raio é o valor do mês numa escala linear com
// base declarada (no artigo, a anomalia face a 1931–1960, de −7,5 no eixo a +7,5 °C no raio máximo). Projeção
// ortográfica feita à mão (rotação à volta do eixo vertical e inclinação da câmara), sem DOM nem React, para poder
// ser testada e reutilizada.

/** Um mês da série: o valor é o da variável escolhida (máxima, média ou mínima), em °C. */
export type SpiralMonth = {
  year: number
  /** 1 a 12. */
  month: number
  value: number
  provisional: boolean
}

/** Um ponto no espaço: x e y no plano horizontal, z na vertical (o tempo). Unidades do modelo: raio 1 = topo da escala. */
export type SpiralPoint = SpiralMonth & { x: number; y: number; z: number; r: number }

/** A câmara: `yaw` roda à volta do eixo vertical, `tilt` levanta a câmara (positivo = vista de cima), em radianos. */
export type Camera = { yaw: number; tilt: number }

/** Vista de lado: câmara perpendicular ao eixo vertical, janeiro à esquerda e julho à direita. */
export const sideView: Camera = { yaw: 0, tilt: 0 }

/** A inclinação não passa da vista de cima nem da vista de baixo. */
export const maxTilt = Math.PI / 2

/** Passos do teclado e dos botões: 15° a rodar, 15° a inclinar. */
export const keyStep = { yaw: Math.PI / 12, tilt: Math.PI / 12 } as const

/**
 * Proporção fixa entre a altura da espiral (de 1931 a 2026) e o raio máximo da escala (no artigo, os 15 °C de −7,5 a
 * +7,5 °C): a altura é 4 raios, o dobro do
 * diâmetro. Fica igual em qualquer ecrã, para a inclinação aparente do cone não mudar com a largura; e alta o
 * suficiente para as 96 voltas não se colarem num telemóvel.
 */
export const heightToRadius = 4

const tau = Math.PI * 2

/**
 * O ângulo de um instante do ano, `fraction` de 0 a 1 (o meio de cada mês é (mês − 0,5)/12). Os meses andam no sentido
 * dos ponteiros do relógio vistos de cima, e o meio de janeiro aponta para −x (à esquerda na vista de lado).
 */
export function angleOfFraction(fraction: number) {
  return Math.PI + Math.PI / 12 - tau * fraction
}

export const monthFraction = (month: number) => (month - 0.5) / 12

export type SpiralModel = {
  points: SpiralPoint[]
  firstYear: number
  lastYear: number
  /** Altura total do modelo (do meio de janeiro do primeiro ano ao fim do último ano). */
  height: number
  scale: RadialScale
}

/**
 * A escala do raio: `base` fica no eixo (raio 0) e `max` no raio 1. A base é declarada, não escondida: um valor igual
 * à base fica no centro.
 */
export type RadialScale = { base: number; max: number }

/** O raio de um valor, de 0 (a base, no eixo) a 1 (o topo da escala); abaixo da base fica no eixo. */
export const radiusOf = (value: number, scale: RadialScale) =>
  Math.max(0, value - scale.base) / (scale.max - scale.base)

/**
 * Coloca cada mês no espaço. O raio é o valor medido a partir da base da escala (o eixo), igual para todas as
 * séries; a altura é `ano + (mês − 0,5)/12`, com o primeiro ano em baixo, centrada em z = 0.
 */
export function spiralModel(
  months: readonly SpiralMonth[],
  { height, scale }: { height: number; scale: RadialScale },
): SpiralModel {
  if (months.length === 0) {
    throw new Error('A espiral precisa de pelo menos um mês.')
  }
  const firstYear = Math.min(...months.map((row) => row.year))
  const lastYear = Math.max(...months.map((row) => row.year))
  const span = lastYear - firstYear + 1
  const points = [...months]
    .sort((a, b) => a.year - b.year || a.month - b.month)
    .map((row) => {
      const fraction = monthFraction(row.month)
      const angle = angleOfFraction(fraction)
      const r = radiusOf(row.value, scale)
      return {
        ...row,
        r,
        x: r * Math.cos(angle),
        y: r * Math.sin(angle),
        z: ((row.year - firstYear + fraction) / span - 0.5) * height,
      }
    })
  return { points, firstYear, lastYear, height, scale }
}

/**
 * Projeção ortográfica. Devolve `sx` (para a direita), `up` (para cima) e `depth` (positivo = mais longe da câmara),
 * em unidades do modelo, e `side` (−1 à frente do eixo, +1 atrás, pela posição no plano horizontal).
 */
export function project(point: { x: number; y: number; z: number }, camera: Camera) {
  const cosYaw = Math.cos(camera.yaw)
  const sinYaw = Math.sin(camera.yaw)
  const cosTilt = Math.cos(camera.tilt)
  const sinTilt = Math.sin(camera.tilt)
  const sx = point.x * cosYaw - point.y * sinYaw
  const forward = point.x * sinYaw + point.y * cosYaw
  return {
    sx,
    up: point.z * cosTilt + forward * sinTilt,
    depth: forward * cosTilt - point.z * sinTilt,
    forward,
  }
}

/** Mantém a inclinação entre a vista de baixo e a de cima e o ângulo de rotação entre −π e π. */
export function clampCamera(camera: Camera): Camera {
  const yaw = Math.atan2(Math.sin(camera.yaw), Math.cos(camera.yaw))
  return { yaw, tilt: Math.min(maxTilt, Math.max(-maxTilt, camera.tilt)) }
}

export function rotateCamera(camera: Camera, deltaYaw: number, deltaTilt: number): Camera {
  return clampCamera({ yaw: camera.yaw + deltaYaw, tilt: camera.tilt + deltaTilt })
}

/**
 * A rotação de um arrasto (em píxeis) com uma dada velocidade (radianos por píxel). O rato roda e inclina sempre; no
 * ecrã tátil o arrasto vertical é da página, a não ser no modo 3D (`free`), em que o dedo também inclina.
 */
export function dragRotation(
  dx: number,
  dy: number,
  speed: number,
  { touch, free }: { touch: boolean; free: boolean },
) {
  return { yaw: dx * speed, tilt: touch && !free ? 0 : dy * speed }
}

/** A câmara depois de uma tecla de seta; `null` se a tecla não roda. */
export function cameraAfterKey(camera: Camera, key: string): Camera | null {
  switch (key) {
    case 'ArrowLeft': {
      return rotateCamera(camera, -keyStep.yaw, 0)
    }
    case 'ArrowRight': {
      return rotateCamera(camera, keyStep.yaw, 0)
    }
    case 'ArrowUp': {
      return rotateCamera(camera, 0, keyStep.tilt)
    }
    case 'ArrowDown': {
      return rotateCamera(camera, 0, -keyStep.tilt)
    }
    default: {
      return null
    }
  }
}

/**
 * A maior altura que o desenho pode ocupar no ecrã, em unidades do modelo, para qualquer inclinação: o cilindro de
 * altura `height` e raio `radius` (incluindo anéis e rótulos) visto de lado mede `height`, visto de cima `2 × radius`,
 * e no meio até √(height² + (2 × radius)²).
 */
export function maxVerticalExtent(height: number, radius: number) {
  const diameter = 2 * radius
  // A extensão é height·|cos t| + diameter·|sin t|; o máximo é em tan t = diameter / height, que fica sempre entre
  // 0 e 90°, dentro dos limites da inclinação.
  return Math.hypot(height, diameter)
}

export type SpiralLayout = {
  width: number
  height: number
  /** Píxeis por unidade do modelo (o raio do topo da escala). */
  scale: number
  /** Altura do modelo, em unidades (`heightToRadius`). */
  modelHeight: number
  centerX: number
  centerY: number
  /** Distância dos anéis do chão e da régua dos anos ao topo e à base da espiral. */
  gap: number
  /** Raio a que ficam a régua dos anos e os rótulos dos meses. */
  labelRadius: number
  /** Altura (no modelo) dos rótulos dos meses, acima do topo da espiral. */
  monthLabelZ: number
}

/**
 * Tamanhos a partir da largura disponível. A espiral e a régua dos anos cabem na largura, até 130 px por raio; a altura
 * do modelo é fixa (`heightToRadius`) e a figura tem altura suficiente para qualquer inclinação, sem cortes.
 */
export function spiralLayout(width: number): SpiralLayout {
  const labelRadius = 1.12
  // Espaço, de cada lado, para os números da régua dos anos e para os rótulos dos meses.
  const sidePadding = 34
  const margin = { top: 34, bottom: 48 }
  const scale = Math.max(60, Math.min(130, (width / 2 - sidePadding) / labelRadius))
  const modelHeight = heightToRadius
  const gap = 0.06
  const monthLabelZ = modelHeight / 2 + 3 * gap
  const extent = maxVerticalExtent(2 * monthLabelZ, labelRadius)
  const plotHeight = extent * scale
  return {
    width,
    height: Math.ceil(plotHeight + margin.top + margin.bottom),
    scale,
    modelHeight,
    centerX: width / 2,
    centerY: margin.top + plotHeight / 2,
    gap,
    labelRadius,
    monthLabelZ,
  }
}

/** Do modelo para o ecrã (píxeis), com a profundidade e o lado do eixo. */
export function toScreen(
  point: { x: number; y: number; z: number },
  camera: Camera,
  layout: Pick<SpiralLayout, 'scale' | 'centerX' | 'centerY'>,
) {
  const { sx, up, depth, forward } = project(point, camera)
  return {
    x: layout.centerX + sx * layout.scale,
    y: layout.centerY - up * layout.scale,
    depth,
    forward,
  }
}

export type DepthBand = 'near' | 'middle' | 'far'

/**
 * A profundidade lê-se pela espessura (a metade de trás mais fina), não pela opacidade: a cor de cada volta diz o ano
 * pela luminosidade, e uma opacidade mais baixa atrás confundir-se-ia com outro ano. A metade de trás é mais fina mas
 * não pálida (0,8 px, revisão 11, R2). Não codifica dados.
 */
export const depthWidth: Record<DepthBand, number> = { far: 0.8, middle: 1, near: 1.4 }

/**
 * A faixa de profundidade de um troço, pelo lado do eixo em que fica (o seno do ângulo visto pela câmara). Serve só
 * para desenhar a metade de trás mais fina: não codifica dados.
 */
export function depthBand(forward: number, r: number): DepthBand {
  if (r <= 0) {
    return 'middle'
  }
  const side = forward / r
  if (side < -0.35) {
    return 'near'
  }
  return side > 0.35 ? 'far' : 'middle'
}

/** O ponto mais perto de (x, y) no ecrã, até `radius` píxeis; em empate quase exato, o que está mais à frente. */
export function nearestPoint(
  screen: ReadonlyArray<{ x: number; y: number; depth: number }>,
  x: number,
  y: number,
  radius = 24,
) {
  let best: number | null = null
  let bestScore = radius * radius
  for (const [index, point] of screen.entries()) {
    // Um pequeno custo pela profundidade desempata pontos sobrepostos a favor do da frente.
    const score = (point.x - x) ** 2 + (point.y - y) ** 2 + point.depth * 4
    if (score < bestScore) {
      bestScore = score
      best = index
    }
  }
  return best
}

/** Pontos de um anel horizontal (para o chão e para as referências de escala). */
export function ringPoints(radius: number, z: number, segments = 72) {
  return Array.from({ length: segments + 1 }, (_, index) => {
    const angle = (index / segments) * tau
    return { x: radius * Math.cos(angle), y: radius * Math.sin(angle), z }
  })
}

/** O ponto de um anel que, com esta câmara, fica mais à direita no ecrã: é onde se escreve o valor do anel. */
export function rightmostOnRing(radius: number, z: number, camera: Camera) {
  return { x: radius * Math.cos(-camera.yaw), y: radius * Math.sin(-camera.yaw), z }
}

/** O ponto de um anel que fica mais à esquerda no ecrã: é onde passa a régua dos anos. */
export function leftmostOnRing(radius: number, z: number, camera: Camera) {
  return rightmostOnRing(-radius, z, camera)
}

/** A altura (no modelo) do meio de janeiro de um ano: onde a espiral passa pela direção de janeiro. */
export function yearZ(model: Pick<SpiralModel, 'firstYear' | 'lastYear' | 'height'>, year: number) {
  const span = model.lastYear - model.firstYear + 1
  return ((year - model.firstYear + monthFraction(1)) / span - 0.5) * model.height
}

/** A direção de um mês num anel (para os rótulos dos meses). */
export function monthDirection(month: number, radius: number, z: number) {
  const angle = angleOfFraction(monthFraction(month))
  return { x: radius * Math.cos(angle), y: radius * Math.sin(angle), z }
}

/**
 * Afasta um rótulo das voltas: devolve a posição vertical (`y`) mais perto da pedida em que nenhum ponto da espiral
 * cai na coluna do rótulo (`x ± halfWidth`), empurrando-o para cima (`direction` −1) ou para baixo (+1).
 */
export function clearOfPoints(
  points: ReadonlyArray<{ x: number; y: number }>,
  label: { x: number; y: number; halfWidth: number },
  direction: -1 | 1,
  gap = 12,
) {
  const column = points.filter((point) => Math.abs(point.x - label.x) <= label.halfWidth)
  if (column.length === 0) {
    return label.y
  }
  if (direction < 0) {
    return Math.min(label.y, Math.min(...column.map((point) => point.y)) - gap)
  }
  return Math.max(label.y, Math.max(...column.map((point) => point.y)) + gap)
}

/** Duração da animação de entrada: 50 ms por ano (uns 5 s para 1931–2026). */
export const revealMsPerYear = 50

/**
 * O último ano desenhado `elapsed` ms depois de começar a animação: o primeiro ano está sempre desenhado (a espiral
 * nunca começa vazia) e o último chega ao fim da duração.
 */
export function revealedYear(elapsed: number, firstYear: number, lastYear: number) {
  const span = lastYear - firstYear
  const duration = Math.max(1, span) * revealMsPerYear
  const progress = Math.min(1, Math.max(0, elapsed / duration))
  return firstYear + Math.floor(progress * span)
}

/** Quantos pontos (do início da série) ficam desenhados até um ano, inclusive. */
export function visibleCount(points: ReadonlyArray<{ year: number }>, year: number) {
  let count = 0
  while (count < points.length && points[count]!.year <= year) {
    count += 1
  }
  return count
}

/** O último ano desenhado, entre o primeiro e o último: nunca se tira o primeiro ano (a espiral nunca fica vazia). */
export function clampRevealYear(year: number, firstYear: number, lastYear: number) {
  if (!Number.isFinite(year)) {
    return lastYear
  }
  return Math.min(lastYear, Math.max(firstYear, Math.round(year)))
}
