import Link from 'next/link'

import styles from '../page.module.css'

export default function SobrePage() {
  return (
    <main className={styles.page}>
      <section className={styles.simplePage}>
        <Link href="/">Voltar ao início</Link>
        <p className={styles.kicker}>Missão</p>
        <h1>Sobre A Bunch of Dados</h1>
        <div className={styles.articleBody}>
          <p>
            A Bunch of Dados é uma publicação visual portuguesa para descobrir e compreender o
            mundo através de dados. Cada publicação começa numa pergunta clara, apresenta uma
            visualização compreensível e identifica, sempre que possível, as fontes usadas.
          </p>
          <p>
            A elaboração de cada artigo pode recorrer a ferramentas de IA, com revisão editorial
            humana antes da publicação. Em cada artigo, convém avaliar as fontes citadas e a
            metodologia usada para compreender o alcance e as limitações dos dados apresentados.
          </p>
          <p>
            Qualquer incorreção, sugestão de correção ou nota sobre fontes pode ser enviada para{' '}
            <a href="mailto:abunchofdata.pt@gmail.com">abunchofdata.pt@gmail.com</a>.
          </p>
        </div>
      </section>
    </main>
  )
}
