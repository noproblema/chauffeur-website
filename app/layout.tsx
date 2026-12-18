// Created by Qwen 3.7 November 14, 2026
import './globals.css'
import type { Metadata } from 'next'
import { Inter, Abril_Fatface } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter',
  display: 'swap',
})

const abril = Abril_Fatface({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-abril',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'No Food for Lazy Man | Reliable Transfers & Tours',
  description:
    'Reliable transfers, bespoke safaris, and premium chauffeur services across Mozambique. From Maputo to Bazaruto, travel in comfort and style.',
  keywords: [
    'chauffeur',
    'Mozambique',
    'reliable transfers',
    'airport transfer',
    'private tours',
    'corporate shuttle',
  ],
  openGraph: {
    title: 'No Food for Lazy Man',
    description:
      'Reliable transfers, bespoke safaris, and premium chauffeur services across Mozambique.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${abril.variable}`}>
      <body className="bg-brand-light text-brand-dark antialiased">
        <Navbar />
        <main className="min-h-screen pt-20"> {/* pt-20 to account for fixed navbar */}
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
