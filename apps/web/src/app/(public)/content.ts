import { basketPost } from './publicacoes/cabaz-inflacao/article-data'
import { featuredPost } from './publicacoes/golos-mundiais/article-data'
import { topScorersPost } from './publicacoes/melhores-marcadores-mundiais/article-data'
import { housingPost } from './publicacoes/preco-das-casas/article-data'
import { wagesPost } from './publicacoes/salario-minimo-mediana-media/article-data'
import { percentilesPost } from './publicacoes/percentis-salarios-rendimento/article-data'

export { basketPost, featuredPost, housingPost, percentilesPost, topScorersPost, wagesPost }

/** Artigo em destaque na primeira página. */
export const highlightPost = basketPost

export const allPosts = [basketPost, housingPost, wagesPost, percentilesPost, topScorersPost, featuredPost]

export const recentPosts = [housingPost, percentilesPost, wagesPost, topScorersPost]

export const categories = [
  { name: 'Economia', slug: 'economia' },
  { name: 'Desporto', slug: 'desporto' },
].map((category) => ({
  ...category,
  count: allPosts.filter((post) => post.category === category.name).length,
}))

export const collections = [
  {
    title: 'Futebol fora do relvado',
    slug: 'futebol-fora-do-relvado',
    description: 'Dados que explicam o jogo para além do resultado.',
    postSlugs: [featuredPost.slug, topScorersPost.slug]
  }
]
