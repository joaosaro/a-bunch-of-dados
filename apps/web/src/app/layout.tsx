import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: 'A Bunch of Dados',
  description: 'Uma publicação visual portuguesa para descobrir o mundo através de dados.',
  icons: {
    icon: [
      { url: '/brand/favicon.ico', sizes: 'any' },
      { url: '/brand/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/brand/favicon.svg', type: 'image/svg+xml' }
    ],
    apple: [{ url: '/brand/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }]
  },
  openGraph: {
    title: 'A Bunch of Dados',
    description: 'Uma publicação visual portuguesa para descobrir o mundo através de dados.',
    images: [
      {
        url: '/social/open-graph.jpg',
        width: 1200,
        height: 630,
        alt: 'A Bunch of Dados'
      }
    ],
    locale: 'pt_PT',
    siteName: 'A Bunch of Dados',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'A Bunch of Dados',
    description: 'Uma publicação visual portuguesa para descobrir o mundo através de dados.',
    images: ['/social/open-graph.jpg']
  }
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-PT">
      <body>{children}</body>
    </html>
  )
}
