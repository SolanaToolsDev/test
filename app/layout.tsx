import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Buttplug CTO - The Plug Stays In',
  description: 'Fartcoin\'s dev rugged Buttplug, but the community took it over. Now it\'s a movement. The plug stays in.',
  keywords: 'buttplug, meme coin, community takeover, crypto, defi, solana',
  openGraph: {
    title: 'Buttplug CTO - The Plug Stays In',
    description: 'Fartcoin\'s dev rugged Buttplug, but the community took it over. Now it\'s a movement.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buttplug CTO - The Plug Stays In',
    description: 'Fartcoin\'s dev rugged Buttplug, but the community took it over. Now it\'s a movement.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-dark-900 text-white">
          {children}
        </div>
      </body>
    </html>
  )
}

