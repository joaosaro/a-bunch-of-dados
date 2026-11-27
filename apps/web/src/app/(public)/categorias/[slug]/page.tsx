import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { PostCard } from '@/components/home/Cards'
import { categoryVars, DieFace } from '@/components/home/Die'
import { SiteShell } from '@/components/home/SiteChrome'

import { categories, isNewPost, postsInCategory, seriesTitleOf, shellData } from '../../content'
import styles from '../../home.module.css'

type Params = { params: Promise<{ slug: string }> }

const activeCategories = categories.filter((category) => category.count > 0)

export const generateStaticParams = () =>
  activeCategories.map((category) => ({ slug: category.slug }))

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const category = activeCategories.find((item) => item.slug === slug)
  return { title: category?.name ?? 'Categoria' }
}

export default async function CategoriaPage({ params }: Params) {
  const { slug } = await params
  const category = activeCategories.find((item) => item.slug === slug)
  if (!category) {
    notFound()
  }

  return (
    <SiteShell active="categorias" currentCategory={category.slug} {...shellData}>
      <div className={styles.container}>
        <div className={styles.listHead}>
          <Link className={styles.back} href="/categorias">
            ← Todas as categorias
          </Link>
          <p
            className={styles.eyebrow}
            style={{
              ...categoryVars(category),
              color: 'var(--cat-ink)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <DieFace face={category.face} size={20} /> Categoria
          </p>
          <h1 className={styles.pageTitle}>{category.name}</h1>
          <p className={styles.listLead}>
            {category.description}{' '}
            {category.count === 1 ? '1 artigo.' : `${category.count} artigos.`}
          </p>
        </div>
        <ul className={styles.listGrid}>
          {postsInCategory(category.name).map((post) => (
            <li key={post.slug}>
              <PostCard
                headingLevel={2}
                isNew={isNewPost(post)}
                post={post}
                seriesTitle={seriesTitleOf(post)}
              />
            </li>
          ))}
        </ul>
      </div>
    </SiteShell>
  )
}
