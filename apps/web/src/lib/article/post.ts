import type { CategoryName } from '@/lib/catalog/categories'
import type { WorkflowVersion } from '@/lib/workflow/workflow'

import type { ArticleTab } from './tabs'

/** Metadados de um artigo: o que a primeira página, as listas, o cabeçalho e as imagens de partilha usam. */
export type Post = {
  category: CategoryName
  title: string
  summary: string
  /** Data por extenso, como aparece no site. */
  date: string
  dataPeriod: string
  slug: string
  /** Foto com crédito ou ilustração própria, sem crédito. */
  image: {
    src: string
    alt: string
    credit?: string
    creditUrl?: string
    photoUrl?: string
    /** Onde a foto está publicada; sem este campo, é a Unsplash. */
    photoSource?: string
    /** Para as licenças que obrigam a identificá-las e a dizer o que se alterou. */
    license?: { name: string; url: string; changes?: string }
    /** Legenda: sozinha numa ilustração própria, antes do crédito numa foto. */
    caption?: string
  }
  /** Quem escreveu e quem reviu, quando o artigo foi feito sobretudo por IA. */
  byline?: { workflow?: WorkflowVersion; editor: string }
  source?: string
  sourceUrl?: string
  tabs?: readonly ArticleTab[]
  /** Parte de uma série: `slug` liga os artigos, `part` dá a ordem de leitura. */
  series?: { slug: string; part: number }
  /** Coluna de texto mais estreita (artigos curtos, sem separadores). */
  narrow?: boolean
}
