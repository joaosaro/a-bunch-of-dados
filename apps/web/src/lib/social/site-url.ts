/**
 * O endereço público do site, base dos links canónicos e das imagens de partilha. Sem `NEXT_PUBLIC_SITE_URL`,
 * vale o domínio de produção que a Vercel indica (vem sem protocolo); localhost é só para a máquina local.
 */
export function siteUrl(env: Readonly<Record<string, string | undefined>>): URL {
  const { NEXT_PUBLIC_SITE_URL, VERCEL_PROJECT_PRODUCTION_URL } = env
  if (NEXT_PUBLIC_SITE_URL) {
    return new URL(NEXT_PUBLIC_SITE_URL)
  }
  if (VERCEL_PROJECT_PRODUCTION_URL) {
    return new URL(`https://${VERCEL_PROJECT_PRODUCTION_URL}`)
  }
  return new URL('http://localhost:3000')
}
