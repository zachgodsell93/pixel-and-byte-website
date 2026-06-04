import { type Metadata } from 'next'

import { ContactCards } from '@/components/ContactCards'
import { ContactForm } from '@/components/ContactForm'
import { SectionHeader } from '@/components/SectionHeader'
import { siteConfig } from '@/content/site'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Pixel & Byte about web apps, mobile apps, AI systems, and AI MVPs.',
}

export default function Contact() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.8fr_1fr] lg:px-12">
      <div>
        <SectionHeader
          eyebrow="Contact"
          title={
            <>
              Let&apos;s talk about the{' '}
              <span className="font-serif italic">work</span>
            </>
          }
        >
          <p>
            Send a note about the app, MVP, or AI system you want to build. If
            the $2k sprint is the right fit, we will point you there.
          </p>
        </SectionHeader>
        <div className="mt-10">
          <ContactCards />
        </div>
        <div className="mt-10 border-y border-black/10 py-6">
          <p className="text-xs font-semibold uppercase tracking-normal text-[#8a847a]">
            Direct email
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-2 block text-lg font-medium text-[#171717] transition hover:text-[#2d5a4a]"
          >
            {siteConfig.email}
          </a>
        </div>
      </div>
      <ContactForm />
    </section>
  )
}
