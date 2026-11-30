import Link from 'next/link'

const modelUrl = 'https://www.anthropic.com/claude'

/** O aviso sobre o que é o site. O mesmo texto na caixa que se fecha e no rodapé. */
export function DisclaimerText() {
  return (
    <>
      Os artigos são feitos com inteligência artificial, com o modelo{' '}
      <a href={modelUrl} rel="noreferrer" target="_blank">
        Claude, da Anthropic
      </a>
      . O A Bunch of Dados é uma experiência para brincar com a visualização de dados: não está
      registado na ERC (Entidade Reguladora para a Comunicação Social) nem pretende substituir o
      papel importante que tem o jornalismo.{' '}
      <Link href="/como-fazemos">Como fazemos os artigos</Link>.
    </>
  )
}
