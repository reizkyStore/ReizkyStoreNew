import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'REIZKY STORE | Elevate Your Style',
  description: 'Premium fashion for the modern generation. Discover streetwear, casual, and formal clothing that defines your unique vibe.',
  keywords: ['fashion', 'streetwear', 'clothing', 'premium', 'style', 'Gen Z', 'millennials'],
  authors: [{ name: 'REIZKY STORE' }],
  openGraph: {
    title: 'REIZKY STORE | Elevate Your Style',
    description: 'Premium fashion for the modern generation.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#111111',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
