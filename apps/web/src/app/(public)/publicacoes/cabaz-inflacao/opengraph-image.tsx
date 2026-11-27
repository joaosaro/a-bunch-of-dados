import {
  renderPostShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from '@/components/social/share-image'
import { shareColors } from '@/components/social/ShareCard'
import { formatPct } from '@/lib/format'
import type { ShareChartSpec } from '@/lib/social/share-chart'

import { basketPost, lastCoicopYear } from './article-data'
import { coicopWeights } from './basket-data'

// O cartão liga os pontos com uma curva, sem interrupções: começa em 2012, o primeiro ano
// a partir do qual a série não tem buracos, para não desenhar anos sem fonte.
const shareFrom = 2012

const classSeries = (code: string) =>
  Array.from({ length: lastCoicopYear - shareFrom + 1 }, (_, offset) => {
    const year = shareFrom + offset
    const weight = coicopWeights.find((d) => d.code === code && d.year === year)?.weight
    return { x: year, y: weight === undefined ? null : weight / 10 }
  })

const chart: ShareChartSpec = {
  kind: 'lines',
  caption: `Peso no cabaz do IPC · %, ${shareFrom}–${lastCoicopYear}`,
  formatValue: (value) => formatPct(value),
  series: [
    { label: 'Comida', color: shareColors.outlierStrong, values: classSeries('01') },
    { label: 'Transportes', color: shareColors.secondary, values: classSeries('07') },
  ],
}

export const alt = shareImageAlt(basketPost, chart)
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderPostShareImage(basketPost, chart)
}
