import Script from 'next/script'
import { type Metadata } from 'next'

import { RootLayout } from '@/components/RootLayout'
import { Analytics } from '@vercel/analytics/react'
import PlausibleProvider from 'next-plausible'
import { siteConfig } from '@/content/site'
import '@/styles/tailwind.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    template: `%s - ${siteConfig.name}`,
    default: `Apps & AI Systems | ${siteConfig.name}`,
  },
  description:
    'Pixel & Byte builds web apps, mobile apps, and AI systems, including $2k AI MVPs delivered in 5 days.',
  openGraph: {
    title: `Apps & AI Systems | ${siteConfig.name}`,
    description:
      'Web apps, mobile apps, and AI-powered MVPs built to ship.',
    url: siteConfig.baseUrl,
    siteName: siteConfig.name,
    type: 'website',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full scroll-smooth bg-[#f8f7f4] text-base antialiased">
      <body className="flex min-h-full flex-col overflow-x-hidden">
        <PlausibleProvider domain="pixelandbyte.com.au">
          <RootLayout>{children}</RootLayout>
          <Analytics />
          <Script
            defer
            data-website-id="dfid_VjZvzuvWWSsO8wasjue63"
            data-domain="pixelandbyte.com.au"
            src="https://datafa.st/js/script.js"
          />
        </PlausibleProvider>
      </body>
    </html>
  )
}
