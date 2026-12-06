import type { Metadata, Viewport } from 'next'
import { Schibsted_Grotesk, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import SiteHeader from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/primitives'
import './globals.css'

const sans = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-schibsted',
  style: ['normal', 'italic'],
  display: 'swap',
})

const mono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-geist-mono',
  display: 'swap',
})

/** Runs before paint so a saved light/dark choice never flashes the other theme. */
const THEME_SCRIPT = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`

const SITE_URL = 'https://yusufafifi.com'
const SITE_TITLE = 'Yusuf Afifi'
const SITE_DESC =
  'MEng EECS student at UC Berkeley, researching agent efficiency in the Sky Computing Lab; previously a research fellow at Future Principle.'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0b' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: '%s · Yusuf Afifi' },
  description: SITE_DESC,
  icons: {
    icon: [
      { url: '/favicon-32.png?v=4', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png?v=4', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/apple-icon-180.png?v=4',
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESC,
    url: SITE_URL,
    siteName: 'Yusuf Afifi',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESC,
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Yusuf Afifi',
  jobTitle: 'MEng EECS student, UC Berkeley',
  url: SITE_URL,
  sameAs: [
    'https://github.com/afifi-yusuf',
    'https://linkedin.com/in/yusuf-afif1/',
    'https://warply.ai',
    'https://futureprinciple.com',
  ],
  description: SITE_DESC,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-surface focus:px-3 focus:py-2 focus:font-mono focus:text-[13px] focus:text-ink focus:outline focus:outline-2 focus:outline-link-hover"
        >
          skip to content
        </a>
        <div className="mx-auto max-w-[44rem] lg:max-w-[52rem] px-4 sm:px-6 pt-8 sm:pt-12 pb-10">
          <SiteHeader />
          <main id="main" tabIndex={-1} className="pt-10 sm:pt-12 outline-none">
            {children}
          </main>
          <SiteFooter />
        </div>
        <Analytics />
      </body>
    </html>
  )
}
