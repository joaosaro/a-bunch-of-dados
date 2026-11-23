import type { ArticleTab } from './tabs'

/** Metadados de um artigo: o que a primeira página, as listas, o cabeçalho e as imagens de partilha usam. */
export type Post = {
  category: string
  title: string
  summary: string
  /** Data por extenso, como aparece no site. */
  date: string
  dataPeriod: string
  slug: string
  /** Foto com crédito ou ilustração própria, sem crédito. */
  image: { src: string; alt: string; credit?: string; creditUrl?: string; photoUrl?: string }
  /** Quem escreveu e quem reviu, quando o artigo foi feito sobretudo por IA. */
  byline?: { ai: string; editor: string }
  source?: string
  sourceUrl?: string
  tabs?: readonly ArticleTab[]
  /** Coluna de texto mais estreita (artigos curtos, sem separadores). */
  narrow?: boolean
}
