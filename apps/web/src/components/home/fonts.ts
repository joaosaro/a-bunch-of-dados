import { Inter, Inter_Tight } from 'next/font/google'

/** Os tipos da marca (Inter Tight nos títulos, Inter no texto), só para as páginas com a casca nova; o resto do site mantém os seus. */
export const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
export const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
})
