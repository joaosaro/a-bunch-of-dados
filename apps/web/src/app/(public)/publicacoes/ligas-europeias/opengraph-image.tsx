import {
  renderPostShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from '@/components/social/share-image'
import { contextPaint, europeLandView, formatPaints, shapePath } from '@/lib/charts/leagues-map'
import type { ShareChartSpec } from '@/lib/social/share-chart'

import { figures, leaguesPost, seasons } from './article-data'
import { leagues } from './leagues-data'
import { contextShapes, leagueShapes } from './map-data'

// O mapa sem números nem contagens: a imagem de partilha mostra o assunto sem responder à pergunta do artigo.
const chart: ShareChartSpec = {
  kind: 'map',
  caption: `${figures.leagues} ligas, três formatos de campeonato, ${seasons.now}`,
  view: europeLandView,
  shapes: [
    { path: shapePath(contextShapes), paint: { kind: 'solid', base: contextPaint } },
    ...leagues.map(({ code, now }) => ({
      path: shapePath(leagueShapes[code]!),
      paint: formatPaints[now.format],
    })),
  ],
}

export const alt = shareImageAlt(leaguesPost, chart)
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return renderPostShareImage(leaguesPost, chart)
}
