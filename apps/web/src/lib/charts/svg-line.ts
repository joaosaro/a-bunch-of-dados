/** Ajudas para os gráficos de linhas desenhados à mão em SVG (os artigos do Mundial). */

type Point = { x: number; y: number }

/** Caminho SVG que liga os pontos por ordem. */
export function linePath(points: readonly Point[]) {
  return points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ')
}

/** Translação da caixa de detalhe: por cima do ponto, sem sair do gráfico. */
export function tooltipTransform(point: Point, chartWidth: number) {
  const x = Math.min(Math.max(point.x, 140), chartWidth - 140)
  const y = Math.max(point.y - 78, 48)
  return `translate(${x} ${y})`
}

/** Guarda o modo do gráfico no URL (?modo=…), para o estado poder ser partilhado. */
export function pushModeParam(value: string) {
  const url = new URL(window.location.href)
  url.searchParams.set('modo', value)
  window.history.pushState(null, '', url)
}
