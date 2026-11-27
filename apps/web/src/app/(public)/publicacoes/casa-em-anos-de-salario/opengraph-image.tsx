import {
  renderPostShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from '@/components/social/share-image'
import { shareColors } from '@/components/social/ShareCard'
import { formatNumber } from '@/lib/format'
import type { ShareChartSpec } from '@/lib/social/share-chart'

import { affordabilityPost, effortSeries, lastFullYear } from './article-data'

// Desde 2008, como no gráfico para desenhar: o cartão não revela os anos anteriores, que o leitor adivinha no artigo.
// A estimativa de 2025 fica de fora, porque o cartão não tem como a marcar.
const shareFrom = 2008
const observed = effortSeries.filter((row) => row.year >= shareFrom && row.year <= lastFullYear)

const chart: ShareChartSpec = {
  kind: 'lines',
  caption: `Anos de salário médio para pagar a mesma casa, ${shareFrom}–${lastFullYear}`,
  formatValue: (value) =>
    formatNumber(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  series: [
    {
      label: 'Anos de salário',
      color: shareColors.brand,
      values: observed.map((row) => ({ x: row.year, y: row.yearsOfMeanWage })),
    },
  ],
}

export const alt = shareImageAlt(affordabilityPost, chart)
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderPostShareImage(affordabilityPost, chart)
}
