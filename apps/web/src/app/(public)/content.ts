import { basketPost } from './publicacoes/cabaz-inflacao/article-data'
import { affordabilityPost } from './publicacoes/casa-em-anos-de-salario/article-data'
import { championshipsPost } from './publicacoes/campeonatos-nacionais/article-data'
import { chuvaPost } from './publicacoes/chuva-portugal/article-data'
import { featuredPost } from './publicacoes/golos-mundiais/article-data'
import { topScorersPost } from './publicacoes/melhores-marcadores-mundiais/article-data'
import {
  housingPost,
  keyFigures as housingFigures,
} from './publicacoes/preco-das-casas/article-data'
import { rentLawPost } from './publicacoes/lei-das-rendas/article-data'
import { oldRentsPost } from './publicacoes/lei-das-rendas-antigas/article-data'
import { evictionsPost } from './publicacoes/lei-das-rendas-despejos/article-data'
import { leaguesPost } from './publicacoes/ligas-europeias/article-data'
import { natalidadePost } from './publicacoes/natalidade/article-data'
import { rentsPost } from './publicacoes/rendas-evolucao/article-data'
import { wagesPost } from './publicacoes/salario-minimo-mediana-media/article-data'
import { percentilesPost } from './publicacoes/percentis-salarios-rendimento/article-data'
import { temperaturaPost } from './publicacoes/temperatura-portugal/article-data'
import type { Post } from '@/lib/article/post'
import {
  buildPlaylists,
  categoryCounts,
  isNew,
  sortNewestFirst,
  type SeriesInfo,
} from '@/lib/catalog/catalog'
import { formatDecimal } from '@/lib/format'

export {
  affordabilityPost,
  basketPost,
  championshipsPost,
  chuvaPost,
  evictionsPost,
  featuredPost,
  housingPost,
  leaguesPost,
  natalidadePost,
  oldRentsPost,
  percentilesPost,
  rentLawPost,
  rentsPost,
  temperaturaPost,
  topScorersPost,
  wagesPost,
}

/** Todos os artigos, do mais recente para o mais antigo. A ordem vem das datas, não desta lista. */
export const allPosts: readonly Post[] = sortNewestFirst([
  leaguesPost,
  championshipsPost,
  rentsPost,
  chuvaPost,
  temperaturaPost,
  natalidadePost,
  oldRentsPost,
  evictionsPost,
  rentLawPost,
  affordabilityPost,
  basketPost,
  housingPost,
  wagesPost,
  percentilesPost,
  topScorersPost,
  featuredPost,
])

/** Artigos que o editor ainda não pôs em destaque: entram nas listas, mas não no destaque da primeira página. */
const notHighlighted: readonly Post[] = [leaguesPost, chuvaPost]

/** O artigo em destaque na primeira página: o mais recente, salvo os que o editor deixou fora do destaque. */
export const highlightPost: Post = allPosts.find((post) => !notHighlighted.includes(post))!

/** «Novo» = saiu na semana do artigo mais recente (sem relógio: a primeira página é estática). */
export const isNewPost = (post: Post) => isNew(post, allPosts[0]!)

/** O número em grande da primeira página, tirado dos dados do artigo. */
export const numberOfTheWeek = {
  post: housingPost,
  value: `${formatDecimal(housingFigures.realMultipleSinceTrough)}×`,
  caption: `O que custa hoje uma casa face a ${housingFigures.realTrough.quarter.slice(0, 4)}, já descontada a inflação.`,
}

/** As miniaturas por baixo do destaque: os mais recentes a seguir a ele. Cada artigo aparece uma só vez na primeira dobra, por isso fica de fora o do «número». */
export const leadThumbnailPosts: readonly Post[] = allPosts
  .filter((post) => post !== highlightPost && post !== numberOfTheWeek.post)
  .slice(0, 4)

/** «Arquivo» na primeira página: os restantes artigos, a seguir às miniaturas do destaque (não os mais recentes). */
export const recentPosts: readonly Post[] = allPosts
  .filter(
    (post) =>
      post !== highlightPost && post !== numberOfTheWeek.post && !leadThumbnailPosts.includes(post),
  )
  .slice(0, 4)

export const categories = categoryCounts(allPosts)

const seriesInfo: Record<string, SeriesInfo> = {
  'lei-das-rendas': {
    title: 'Lei das rendas',
    description: 'Da Lei Cristas aos despejos e às rendas antigas, parte a parte.',
  },
}

/** Séries (ordenadas por parte, a partir de `post.series`) e coleções escolhidas à mão. */
export const playlists = buildPlaylists(allPosts, seriesInfo, [
  {
    title: 'Quanto custa viver cá',
    slug: 'quanto-custa-viver-ca',
    description: 'Casas, cabaz e salários lado a lado.',
    postSlugs: [affordabilityPost.slug, housingPost.slug, basketPost.slug, wagesPost.slug],
  },
  {
    title: 'Salários por dentro',
    slug: 'salarios-por-dentro',
    description: 'Média, mediana e quem fica onde.',
    postSlugs: [wagesPost.slug, percentilesPost.slug],
  },
  {
    title: 'Futebol fora do relvado',
    slug: 'futebol-fora-do-relvado',
    description: 'Dados que explicam o jogo para além do resultado.',
    postSlugs: [featuredPost.slug, topScorersPost.slug],
  },
])

export const postBySlug = (slug: string): Post => allPosts.find((post) => post.slug === slug)!

/** Os artigos de uma série ou coleção, pela ordem de leitura. */
export const postsOf = (playlist: { postSlugs: readonly string[] }): Post[] =>
  playlist.postSlugs.map(postBySlug)

/** O nome da série de um artigo, se for parte de uma. */
export const seriesTitleOf = (post: Post): string | undefined =>
  post.series ? playlists.find((playlist) => playlist.slug === post.series!.slug)?.title : undefined

export const postsInCategory = (name: Post['category']): Post[] =>
  allPosts.filter((post) => post.category === name)

/** O que a casca das páginas (cabeçalho, barra de categorias, rodapé) precisa de saber do catálogo. */
export const shellData = {
  categories,
  playlists: playlists.map(({ slug, title }) => ({ slug, title })),
}
