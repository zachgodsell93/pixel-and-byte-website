import Script from 'next/script'
import { type Metadata } from 'next'

import { RootLayout } from '@/components/RootLayout'
import { Analytics } from '@vercel/analytics/react'
import { siteConfig } from '@/content/site'
import '@/styles/tailwind.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    template: `%s - ${siteConfig.name}`,
    default: `AI Development Partner for Australian SMEs | ${siteConfig.name}`,
  },
  description:
    'Pixel & Byte is an AI development studio on the Gold Coast. We build AI agents, workflows, integrations, and custom software for Australian SMEs — built to be used, not just demoed.',
  openGraph: {
    title: `AI Development Partner for Australian SMEs | ${siteConfig.name}`,
    description:
      'AI agents, workflows, integrations, and custom software for Australian SMEs.',
    url: siteConfig.baseUrl,
    siteName: siteConfig.name,
    type: 'website',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full scroll-smooth bg-[#f8f7f4] text-base antialiased">
      <body className="flex min-h-full flex-col overflow-x-hidden">
        <RootLayout>{children}</RootLayout>
        <Analytics />
        <Script
          defer
          data-domain="pixelandbyte.com.au"
          src="https://plausible.zachgodsell.com/js/script.file-downloads.hash.outbound-links.pageview-props.revenue.tagged-events.js"
        />
        <Script id="plausible-init">
          {`window.plausible = window.plausible || function() { (window.plausible.q = window.plausible.q || []).push(arguments) }`}
        </Script>
        <Script
          defer
          data-website-id="dfid_VjZvzuvWWSsO8wasjue63"
          data-domain="pixelandbyte.com.au"
          src="https://datafa.st/js/script.js"
        />
      </body>
    </html>
  )
}
