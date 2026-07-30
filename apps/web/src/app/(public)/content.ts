import { featuredPost } from './publicacoes/golos-mundiais/article-data'
import { topScorersPost } from './publicacoes/melhores-marcadores-mundiais/article-data'

export { featuredPost, topScorersPost }

export const allPosts = [featuredPost, topScorersPost]

export const recentPosts = [topScorersPost]

export const categories = [
  {
    name: 'Desporto',
    count: allPosts.filter((post) => post.category === 'Desporto').length,
    slug: 'desporto'
  }
]

export const collections = [
  {
    title: 'Futebol fora do relvado',
    slug: 'futebol-fora-do-relvado',
    description: 'Dados que explicam o jogo para além do resultado.',
    postSlugs: [featuredPost.slug, topScorersPost.slug]
  }
]
