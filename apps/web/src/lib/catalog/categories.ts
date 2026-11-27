/**
 * As categorias de topo do site. Cada uma tem uma face do dado (1 a 6), um nome e uma tinta suave:
 * a face e o nome dizem a categoria, a cor só reforça. Temas novos entram como subtemas, não como cores novas.
 * `ink` (texto, ícone, gráfico) e `tint` (fundo) cumprem 4,5:1 entre si e `ink` cumpre-o sobre branco (ver catalog.test.ts).
 */
export const categories = [
  {
    slug: 'habitacao',
    name: 'Habitação',
    face: 1,
    ink: '#1F3C6E',
    tint: '#E5EDFB',
    description: 'Casas, rendas e quem consegue pagar.',
  },
  {
    slug: 'trabalho',
    name: 'Trabalho',
    face: 2,
    ink: '#2B6260',
    tint: '#DDEFEC',
    description: 'Salários, rendimento e emprego.',
  },
  {
    slug: 'precos',
    name: 'Preços',
    face: 3,
    ink: '#7A5A12',
    tint: '#F5ECD6',
    description: 'Inflação e o custo do dia a dia.',
  },
  {
    slug: 'desporto',
    name: 'Desporto',
    face: 4,
    ink: '#3E6A3A',
    tint: '#E2EEDD',
    description: 'O jogo para além do resultado.',
  },
  {
    slug: 'sociedade',
    name: 'Sociedade',
    face: 5,
    ink: '#5E4A7A',
    tint: '#ECE6F3',
    description: 'Pessoas, instituições e vida em comum.',
  },
  {
    slug: 'cultura',
    name: 'Cultura',
    face: 6,
    ink: '#7A4A52',
    tint: '#F3E4E6',
    description: 'O que lemos, ouvimos e vemos.',
  },
] as const

export type Category = (typeof categories)[number]
export type CategoryName = Category['name']
export type CategorySlug = Category['slug']
export type DieFace = Category['face']

export const categoryByName = (name: CategoryName): Category =>
  categories.find((category) => category.name === name)!
export const categoryBySlug = (slug: string): Category | undefined =>
  categories.find((category) => category.slug === slug)

/** Posições dos pips (0 a 1) em cada face do dado. */
export const diePips: Record<DieFace, readonly (readonly [number, number])[]> = {
  1: [[0.5, 0.5]],
  2: [
    [0.27, 0.27],
    [0.73, 0.73],
  ],
  3: [
    [0.27, 0.27],
    [0.5, 0.5],
    [0.73, 0.73],
  ],
  4: [
    [0.27, 0.27],
    [0.73, 0.27],
    [0.27, 0.73],
    [0.73, 0.73],
  ],
  5: [
    [0.27, 0.27],
    [0.73, 0.27],
    [0.5, 0.5],
    [0.27, 0.73],
    [0.73, 0.73],
  ],
  6: [
    [0.27, 0.24],
    [0.73, 0.24],
    [0.27, 0.5],
    [0.73, 0.5],
    [0.27, 0.76],
    [0.73, 0.76],
  ],
}
