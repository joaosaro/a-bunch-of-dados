import Image from 'next/image'
import type { ReactNode } from 'react'

import styles from '@/app/(public)/page.module.css'

type ArticlePhotoProps = {
  src: string
  alt: string
  width: number
  height: number
  /** Legenda: crédito da foto ou explicação da ilustração. */
  children: ReactNode
}

/** Imagem de abertura do artigo, carregada com prioridade. */
export function ArticlePhoto({ src, alt, width, height, children }: ArticlePhotoProps) {
  return (
    <figure className={styles.articlePhoto}>
      <Image alt={alt} height={height} priority src={src} width={width} />
      <figcaption>{children}</figcaption>
    </figure>
  )
}
