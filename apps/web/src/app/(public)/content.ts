import { basketPost } from './publicacoes/cabaz-inflacao/article-data'
import { affordabilityPost } from './publicacoes/casa-em-anos-de-salario/article-data'
import { featuredPost } from './publicacoes/golos-mundiais/article-data'
import { topScorersPost } from './publicacoes/melhores-marcadores-mundiais/article-data'
import { housingPost } from './publicacoes/preco-das-casas/article-data'
import { wagesPost } from './publicacoes/salario-minimo-mediana-media/article-data'
import { percentilesPost } from './publicacoes/percentis-salarios-rendimento/article-data'

export { affordabilityPost, basketPost, featuredPost, housingPost, percentilesPost, topScorersPost, wagesPost }

/** Artigo em destaque na primeira página. */
export const highlightPost = affordabilityPost

export const allPosts = [affordabilityPost, basketPost, housingPost, wagesPost, percentilesPost, topScorersPost, featuredPost]

export const recentPosts = [basketPost, housingPost, percentilesPost, wagesPost]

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
