import {
  renderPostShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from '@/components/social/share-image'
import { clubColors } from '@/lib/charts/club-colors'
import type { ShareChartSpec } from '@/lib/social/share-chart'

import { championshipsPost, figures, titleRace } from './article-data'
import { championships } from './championships-data'

// Só a contagem, sem as eras: a imagem de partilha mostra o assunto sem responder à pergunta do artigo.
const chart: ShareChartSpec = {
  kind: 'lines',
  caption: `Campeonatos ganhos até cada época, ${figures.first}–${figures.last}`,
  formatValue: String,
  formatTick: (year) => championships.find((row) => row.year === year)?.season ?? String(year),
  series: titleRace.map(({ club, values }) => ({ label: club, color: clubColors[club], values })),
}

export const alt = shareImageAlt(championshipsPost, chart)
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderPostShareImage(championshipsPost, chart)
}
