import type { Metadata } from 'next'

import { CategoryPanel, SoonCategories } from '@/components/home/Cards'
import { SiteShell } from '@/components/home/SiteChrome'

import { categories, postsInCategory, seriesTitleOf, shellData } from '../content'
import styles from '../home.module.css'

export const metadata: Metadata = { title: 'Categorias' }

export default function CategoriasPage() {
  const active = categories.filter((category) => category.count > 0)
  const soon = categories
    .filter((category) => category.count === 0)
    .map((category) => category.name)

  return (
    <SiteShell active="categorias" {...shellData}>
      <div className={styles.container}>
        <div className={styles.listHead}>
          <p className={styles.eyebrow}>Temas</p>
          <h1 className={styles.pageTitle}>Categorias</h1>
          <p className={styles.listLead}>
            Seis faces do dado, seis áreas. Cada artigo vive numa só; as séries e as coleções
            cruzam-nas.
          </p>
        </div>
        <ul className={styles.panels} style={{ marginTop: 40 }}>
          {active.map((category) => (
            <li key={category.slug}>
              <CategoryPanel
                category={category}
                count={category.count}
                posts={postsInCategory(category.name).slice(0, 3)}
                seriesTitleOf={seriesTitleOf}
              />
            </li>
          ))}
        </ul>
        <SoonCategories names={soon} />
      </div>
    </SiteShell>
  )
}
