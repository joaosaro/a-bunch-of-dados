import type { Metadata } from 'next'
import Link from 'next/link'

import { DieFace, DieShapes } from '@/components/home/Die'
import { SiteShell } from '@/components/home/SiteChrome'

import { allPosts, categories, playlists, shellData } from '../content'
import styles from '../pages.module.css'

export const metadata: Metadata = { title: 'Sobre' }

const principles = [
  {
    title: 'Fontes primárias',
    text: 'Os números vêm, sempre que possível, de fontes oficiais, como o INE, o Eurostat ou o Banco de Portugal, com ligação direta e data de consulta.',
  },
  {
    title: 'Contas em código',
    text: 'Os cálculos são feitos por programas que se podem repetir, não à mão, e os dados usados ficam disponíveis em CSV no fim de cada artigo.',
  },
  {
    title: 'Limites à vista',
    text: 'Cada artigo explica a metodologia, as quebras de série e o que ficou por encontrar. Quando falta um dado, fica em branco: não se inventa nem se estima para tapar buracos.',
  },
] as const

export default function SobrePage() {
  const stats = [
    { value: allPosts.length, label: allPosts.length === 1 ? 'artigo' : 'artigos' },
    {
      value: categories.filter((category) => category.count > 0).length,
      label: 'categorias com artigos',
    },
    {
      value: playlists.length,
      label: playlists.length === 1 ? 'série ou coleção' : 'séries e coleções',
    },
  ]

  return (
    <SiteShell active="sobre" {...shellData}>
      <header className={styles.aboutBand}>
        <svg aria-hidden="true" className={styles.aboutDie} focusable="false" viewBox="0 0 100 100">
          <DieShapes face={5} strokeWidth={5} />
        </svg>
        <div className={styles.aboutInner}>
          <p className={styles.eyebrow}>Missão</p>
          <h1 className={styles.aboutTitle}>Sobre A Bunch of Dados</h1>
          <p className={styles.aboutLead}>
            A Bunch of Dados é o caderno de curiosidades de João Saro: perguntas sobre economia,
            sociedade, desporto e cultura, respondidas com dados públicos e com gráficos que dão
            vontade de explorar. Cada publicação parte de uma pergunta concreta, mostra de onde vêm
            os números e deixa os dados disponíveis para descarregar.
          </p>
          <ul aria-label="O caderno em números" className={styles.stats}>
            {stats.map((stat) => (
              <li key={stat.label}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className={styles.aboutBody}>
        <h2 id="como-fazemos">Como são feitos os artigos</h2>
        <p>
          Os artigos são escritos e programados por inteligência artificial. João Saro escolhe o
          tema e a pergunta, orienta a investigação, decide o que entra e o que fica de fora, e revê
          cada artigo antes de ser publicado. Cada artigo feito com o fluxo editorial indica a
          versão usada.{' '}
          <Link href="/como-fazemos">Ver o fluxo, as instruções públicas e as versões</Link>.
        </p>
        <ul className={styles.principles}>
          {principles.map((principle, index) => (
            <li className={styles.principle} key={principle.title}>
              <span className={styles.principleDie}>
                <DieFace face={(index + 1) as 1 | 2 | 3} size={48} />
              </span>
              <div>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.caveat}>
          <p>
            Mesmo assim, há erros. A IA pode ler mal uma fonte ou tirar uma conclusão que os dados
            não sustentam, e a revisão humana não apanha tudo. Imprecisões são possíveis e
            prováveis; o compromisso é ser objetivo, mostrar de onde vem cada número para que possa
            ser verificado e corrigir o que estiver errado.
          </p>
        </div>

        <h2 id="correcoes">Encontraste um erro?</h2>
        <div className={styles.contact}>
          <p>Correções, sugestões e notas sobre fontes são bem-vindas.</p>
          <a className={styles.mailButton} href="mailto:joaovlsaro@gmail.com">
            joaovlsaro@gmail.com
          </a>
        </div>
      </div>
    </SiteShell>
  )
}
