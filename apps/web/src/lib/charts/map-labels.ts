// As etiquetas de um mapa em HTML, por cima do desenho. Sem dependências: vai para o browser do leitor.

export type MapView = { x: number; y: number; width: number; height: number }
/** Uma posição em percentagem da moldura do mapa. */
export type MapPlace = { left: number; top: number }
export type MapLabel = MapPlace & {
  code: string
  /** O país, em percentagem, quando a etiqueta fica no mar e se liga a ele com um traço. */
  anchor?: MapPlace
}

export const viewBox = ({ x, y, width, height }: MapView) => `${x} ${y} ${width} ${height}`

/** A etiqueta mais próxima de um toque no mar, até `reach` píxeis: ajuda a acertar nos países pequenos. */
export function nearestLabel(
  labels: readonly MapLabel[],
  point: { x: number; y: number },
  size: { width: number; height: number },
  reach = 26,
): string | null {
  let best: { code: string; distance: number } | null = null
  for (const label of labels) {
    for (const place of label.anchor ? [label, label.anchor] : [label]) {
      const distance = Math.hypot(
        (place.left / 100) * size.width - point.x,
        (place.top / 100) * size.height - point.y,
      )
      if (distance <= reach && (best === null || distance < best.distance)) {
        best = { code: label.code, distance }
      }
    }
  }
  return best?.code ?? null
}
