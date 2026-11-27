'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import type { Post } from '@/lib/article/post'

import { NewBadge, PostMeta } from './Cards'
import { CategoryTag } from './Die'
import { PostCover } from './PostCover'
import styles from './LeadThumbnails.module.css'

/** Um artigo do destaque, com o que a página já calculou no servidor. */
export type LeadItem = { post: Post; isNew: boolean; seriesTitle?: string }

/**
 * O destaque com as miniaturas dos artigos seguintes por baixo. Clicar numa miniatura troca-a com o destaque:
 * a fila mostra sempre os outros quatro, pela mesma ordem. Nada muda sozinho.
 */
export function LeadThumbnails({ items }: { items: readonly LeadItem[] }) {
  const [selected, setSelected] = useState(0)
  const titleRef = useRef<HTMLAnchorElement>(null)
  const focusTitle = useRef(false)

  // A miniatura carregada sai da fila; quem usa o teclado passa para o título do artigo que entrou.
  useEffect(() => {
    if (!focusTitle.current) {
      return
    }
    focusTitle.current = false
    titleRef.current?.focus()
  }, [selected])
  const { post, isNew, seriesTitle } = items[selected]!

  return (
    <div className={styles.lead}>
      <article aria-live="polite" className={styles.main}>
        <div className={styles.cover}>
          <PostCover post={post} priority sizes="(max-width: 1023px) 100vw, 784px" />
          {isNew ? <NewBadge /> : null}
        </div>
        {post.image.credit ? (
          <p className={styles.credit}>
            Foto de{' '}
            <a href={post.image.creditUrl} rel="noreferrer" target="_blank">
              {post.image.credit}
            </a>{' '}
            na{' '}
            <a href={post.image.photoUrl} rel="noreferrer" target="_blank">
              Unsplash
            </a>
          </p>
        ) : null}
        <div className={styles.metaRow}>
          <CategoryTag name={post.category} />
          <PostMeta post={post} seriesTitle={seriesTitle} />
        </div>
        <h2 className={styles.title}>
          <Link href={post.slug} ref={titleRef}>
            {post.title}
          </Link>
        </h2>
        <p className={styles.summary}>{post.summary}</p>
        <span aria-hidden="true" className={styles.cta}>
          Ler artigo <span>→</span>
        </span>
      </article>

      <div aria-label="Pôr outro artigo em destaque" className={styles.thumbs} role="group">
        {items.map((item, index) =>
          index === selected ? null : (
            <button
              className={styles.thumb}
              key={item.post.slug}
              onClick={(event) => {
                focusTitle.current = event.detail === 0
                setSelected(index)
              }}
              type="button"
            >
              <span className={styles.thumbCover}>
                <PostCover post={item.post} sizes="(max-width: 719px) 50vw, 200px" />
                {item.isNew ? (
                  <span aria-label="Novo" className={styles.newDot} role="img" />
                ) : null}
              </span>
              <span className={styles.thumbCategory}>{item.post.category}</span>
              <span className={styles.thumbTitle}>{item.post.title}</span>
            </button>
          ),
        )}
      </div>
    </div>
  )
}
