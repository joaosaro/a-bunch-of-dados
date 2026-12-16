import {
  renderPostShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from '@/components/social/share-image'
import { shareColors } from '@/components/social/ShareCard'
import { formatDecimal } from '@/lib/format'
import type { Place } from '@/lib/rents/rents'
import type { ShareChartSpec } from '@/lib/social/share-chart'

import { currentMethod, flow, realYear, rentsPost } from './article-data'
import { flowLinkYear, newLeaseRentsByYear } from './rents-wages-data'

// Só as rendas, sem o salário: a imagem de partilha mostra o assunto sem responder à pergunta do título.
const line = (place: Place, color: string) => ({
  label: place,
  color,
  values: newLeaseRentsByYear
    .filter((row) => row.place === place && row.method === currentMethod)
    .map((row) => ({ x: row.year, y: row.realMedian })),
})

const chart: ShareChartSpec = {
  kind: 'lines',
  caption: `Renda mediana dos contratos novos, € de ${realYear} por m², ${flowLinkYear}–${flow.last}`,
  formatValue: (value) => `${formatDecimal(value)} €`,
  series: [line('Lisboa', shareColors.outlierStrong), line('Braga', shareColors.brand)],
}

export const alt = shareImageAlt(rentsPost, chart)
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderPostShareImage(rentsPost, chart)
}
