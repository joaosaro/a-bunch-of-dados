import Link from 'next/link'

import type { Post } from '@/lib/article/post'
import { versionHref } from '@/lib/workflow/workflow'

type AiBylineProps = {
  byline: NonNullable<Post['byline']>
  /** Para artigos que explicam leis. */
  notLegalAdvice?: boolean
}

export function AiByline({ byline, notLegalAdvice = false }: AiBylineProps) {
  return (
    <p>
      Este artigo foi escrito e programado maioritariamente por inteligência artificial,{' '}
      {byline.workflow ? (
        <>
          com a <Link href={versionHref(byline.workflow)}>versão {byline.workflow} do fluxo</Link>{' '}
          editorial.
        </>
      ) : (
        <>antes de o fluxo editorial ter versões.</>
      )}{' '}
      A orientação e a revisão são de {byline.editor}.{' '}
      {notLegalAdvice ? 'Não é aconselhamento jurídico e pode' : 'Pode'} ter erros: se encontrares
      algum, diz-nos. <Link href="/como-fazemos">Saber mais sobre como são feitos os artigos</Link>.
    </p>
  )
}
