import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CreatorPH - Free Website para sa Content Creators',
  description: 'Gawa ng FREE mini-website para sa lahat ng content mo. Perfect for Filipino vloggers, influencers, and creators.',
  keywords: ['creator', 'philippines', 'vlogger', 'bio link', 'mini website', 'filipino creators'],
  openGraph: {
    title: 'CreatorPH - Free Website para sa Content Creators',
    description: 'Gawa ng FREE mini-website para sa lahat ng content mo in 3 minutes!',
    type: 'website',
    locale: 'en_PH',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
