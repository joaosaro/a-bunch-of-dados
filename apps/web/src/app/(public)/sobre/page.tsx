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
            A Bunch of Dados é o caderno de curiosidades de João Saro: perguntas sobre economia, sociedade, desporto e
            cultura, respondidas com dados públicos e com gráficos que dão vontade de explorar. Cada publicação parte de
            uma pergunta concreta, mostra de onde vêm os números e deixa os dados disponíveis para descarregar.
          </p>

          <h2 className={styles.sectionHeading} id="como-fazemos">
            Como são feitos os artigos
          </h2>
          <p>
            Os artigos são escritos e programados por inteligência artificial. João Saro escolhe o tema e a pergunta,
            orienta a investigação, decide o que entra e o que fica de fora, e revê cada artigo antes de ser publicado.
            Cada artigo indica o modelo de IA usado.
          </p>
          <ul>
            <li>
              <strong>Fontes primárias.</strong> Os números vêm, sempre que possível, de fontes oficiais, como o INE, o
              Eurostat ou o Banco de Portugal, com ligação direta e data de consulta.
            </li>
            <li>
              <strong>Contas em código.</strong> Os cálculos são feitos por programas que se podem repetir, não à mão, e
              os dados usados ficam disponíveis em CSV no fim de cada artigo.
            </li>
            <li>
              <strong>Limites à vista.</strong> Cada artigo explica a metodologia, as quebras de série e o que ficou por
              encontrar. Quando falta um dado, fica em branco: não se inventa nem se estima para tapar buracos.
            </li>
          </ul>
          <p>
            Mesmo assim, há erros. A IA pode ler mal uma fonte ou tirar uma conclusão que os dados não sustentam, e a
            revisão humana não apanha tudo. Imprecisões são possíveis e prováveis; o compromisso é ser objetivo, mostrar
            de onde vem cada número para que possa ser verificado e corrigir o que estiver errado.
          </p>

          <h2 className={styles.sectionHeading} id="correcoes">
            Encontraste um erro?
          </h2>
          <p>
            Correções, sugestões e notas sobre fontes são bem-vindas em{' '}
            <a href="mailto:joaovlsaro@gmail.com">joaovlsaro@gmail.com</a>.
          </p>
        </div>
      </section>
    </main>
  )
}
