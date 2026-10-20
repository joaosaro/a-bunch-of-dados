import { featuredPost } from './publicacoes/golos-mundiais/article-data'
import { topScorersPost } from './publicacoes/melhores-marcadores-mundiais/article-data'
import { housingPost } from './publicacoes/preco-das-casas/article-data'
import { wagesPost } from './publicacoes/salario-minimo-mediana-media/article-data'
import { percentilesPost } from './publicacoes/percentis-salarios-rendimento/article-data'

export { featuredPost, housingPost, percentilesPost, topScorersPost, wagesPost }

export const allPosts = [housingPost, wagesPost, percentilesPost, topScorersPost, featuredPost]

export const recentPosts = [percentilesPost, wagesPost, topScorersPost, featuredPost]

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
