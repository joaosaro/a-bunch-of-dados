import Image from 'next/image'

import type { Post } from '@/lib/article/post'
import { categories, categoryByName } from '@/lib/catalog/categories'
import { duotoneTable } from '@/lib/catalog/duotone'

import styles from './PostCover.module.css'

/** Filtros duotone, um por categoria: as fotos passam do escuro (tinta) ao claro (fundo) da categoria. Desenha uma vez por página. */
export function DuotoneFilters() {
  return (
    <svg aria-hidden="true" className={styles.defs} focusable="false" height="0" width="0">
      <defs>
        {categories.map((category) => {
          const table = duotoneTable(category.ink, category.tint)
          return (
            <filter
              colorInterpolationFilters="sRGB"
              id={`duotone-${category.slug}`}
              key={category.slug}
            >
              <feColorMatrix type="saturate" values="0" />
              <feComponentTransfer>
                <feFuncR tableValues={table.r} type="table" />
                <feFuncG tableValues={table.g} type="table" />
                <feFuncB tableValues={table.b} type="table" />
              </feComponentTransfer>
            </filter>
          )
        })}
      </defs>
    </svg>
  )
}

/**
 * A capa de um artigo: a sua imagem, ajustada à marca. As ilustrações já estão desenhadas na paleta da marca e no fundo da categoria;
 * as fotos (as que têm crédito) levam o duotone da categoria. Decorativa: o título está sempre ao lado.
 * O contentor tem de ser `position: relative` e ter o tamanho que se quer.
 */
export function PostCover({
  post,
  priority = false,
  sizes = '(max-width: 719px) 70vw, 340px',
}: {
  post: Post
  priority?: boolean
  sizes?: string
}) {
  const category = categoryByName(post.category)
  const isPhoto = Boolean(post.image.credit)

  return (
    <Image
      alt=""
      className={styles.image}
      fill
      priority={priority}
      sizes={sizes}
      src={post.image.src}
      style={isPhoto ? { filter: `url(#duotone-${category.slug})` } : undefined}
    />
  )
}
