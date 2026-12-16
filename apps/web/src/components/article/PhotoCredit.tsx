import type { Post } from '@/lib/article/post'

/** O crédito de uma foto: autor, onde está publicada e, quando a licença o pede, a ligação para ela. */
export function PhotoCredit({ image }: { image: Post['image'] }) {
  const source = image.photoSource ?? 'Unsplash'
  return (
    <>
      Foto de{' '}
      <a href={image.creditUrl} rel="noreferrer" target="_blank">
        {image.credit}
      </a>{' '}
      na{' '}
      {image.photoUrl ? (
        <a href={image.photoUrl} rel="noreferrer" target="_blank">
          {source}
        </a>
      ) : (
        source
      )}
      {image.license ? (
        <>
          {' '}
          (
          <a href={image.license.url} rel="noreferrer" target="_blank">
            {image.license.name}
          </a>
          {image.license.changes ? `, ${image.license.changes}` : null})
        </>
      ) : null}
    </>
  )
}
