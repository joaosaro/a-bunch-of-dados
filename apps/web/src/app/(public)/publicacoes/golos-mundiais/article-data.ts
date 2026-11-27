import type { Post } from '@/lib/article/post'

export const featuredPost = {
  category: 'Desporto',
  title: 'Os Mundiais têm mais golos, mas não mais golos por jogo',
  summary:
    'De 1930 a 2026, o total de golos subiu com o tamanho do torneio; a média por partida conta outra história.',
  date: '28 de julho de 2026',
  dataPeriod: '1930-2026',
  image: {
    alt: 'Estádio cheio durante a final do Mundial 2022',
    credit: 'Igor Batista',
    creditUrl: 'https://unsplash.com/@igorvw',
    src: '/images/publicacoes/golos-mundiais/world-cup-stadium-igor-batista.jpg',
  },
  source: 'zerozero.pt',
  sourceUrl: 'https://www.zerozero.pt/competicao/mundial',
  slug: '/publicacoes/golos-mundiais',
  narrow: true,
} satisfies Post

export const worldCupGoals = [
  { edition: 1930, matches: 18, goals: 70, goalsPerMatch: 3.89 },
  { edition: 1934, matches: 17, goals: 70, goalsPerMatch: 4.12 },
  { edition: 1938, matches: 18, goals: 84, goalsPerMatch: 4.67 },
  { edition: 1950, matches: 22, goals: 88, goalsPerMatch: 4 },
  { edition: 1954, matches: 26, goals: 140, goalsPerMatch: 5.38 },
  { edition: 1958, matches: 35, goals: 126, goalsPerMatch: 3.6 },
  { edition: 1962, matches: 32, goals: 89, goalsPerMatch: 2.78 },
  { edition: 1966, matches: 32, goals: 89, goalsPerMatch: 2.78 },
  { edition: 1970, matches: 32, goals: 95, goalsPerMatch: 2.97 },
  { edition: 1974, matches: 38, goals: 97, goalsPerMatch: 2.55 },
  { edition: 1978, matches: 38, goals: 102, goalsPerMatch: 2.68 },
  { edition: 1982, matches: 52, goals: 146, goalsPerMatch: 2.81 },
  { edition: 1986, matches: 52, goals: 132, goalsPerMatch: 2.54 },
  { edition: 1990, matches: 52, goals: 115, goalsPerMatch: 2.21 },
  { edition: 1994, matches: 52, goals: 141, goalsPerMatch: 2.71 },
  { edition: 1998, matches: 64, goals: 171, goalsPerMatch: 2.67 },
  { edition: 2002, matches: 64, goals: 161, goalsPerMatch: 2.52 },
  { edition: 2006, matches: 64, goals: 147, goalsPerMatch: 2.3 },
  { edition: 2010, matches: 64, goals: 145, goalsPerMatch: 2.27 },
  { edition: 2014, matches: 64, goals: 171, goalsPerMatch: 2.67 },
  { edition: 2018, matches: 64, goals: 169, goalsPerMatch: 2.64 },
  { edition: 2022, matches: 64, goals: 172, goalsPerMatch: 2.69 },
  { edition: 2026, matches: 104, goals: 308, goalsPerMatch: 2.96 },
]
