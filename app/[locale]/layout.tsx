import './globals.css'
import type { Metadata } from 'next'
import { Inter, Abril_Fatface } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { routing } from '@/i18n/routing'

type Locale = (typeof routing.locales)[number]

const isSupportedLocale = (locale: string): locale is Locale =>
  (routing.locales as readonly string[]).includes(locale)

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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isSupportedLocale(locale)) {
    return {}
  }
  const messages = await getMessages({ locale })
  const meta = (messages.metadata as Record<string, string>) || {}

  return {
    title: meta.title,
    description: meta.description,
  }
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!isSupportedLocale(locale)) {
    notFound()
  }

  const messages = await getMessages({ locale })

  return (
    <html lang={locale} className={`${inter.variable} ${abril.variable}`}>
      <body className="bg-brand-light text-brand-dark antialiased">
        <NextIntlClientProvider messages={messages} locale={locale}>
          <Navbar />
          {/* pt-20 accounts for the fixed navbar */}
          <main className="min-h-screen pt-20">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
