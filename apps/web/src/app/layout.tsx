import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { inter, interTight } from '@/components/home/fonts'
import { shareMetadata, siteDescription, siteName } from '@/lib/social/metadata'
import { siteUrl } from '@/lib/social/site-url'

import '@/styles/brand-tokens.css'
import './tokens.css'
import './globals.css'

// No path: the layout's metadata is inherited by pages that should not claim the home URL.
const siteShare = shareMetadata({ title: siteName, description: siteDescription })

export const metadata: Metadata = {
  ...siteShare,
  metadataBase: siteUrl(process.env),
  title: { default: siteName, template: `%s · ${siteName}` },
  icons: {
    icon: [
      { url: '/brand/favicon.ico', sizes: 'any' },
      { url: '/brand/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/brand/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/brand/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className={`${inter.variable} ${interTight.variable}`} lang="pt-PT">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
