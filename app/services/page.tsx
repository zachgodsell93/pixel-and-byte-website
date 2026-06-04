import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/Button'
import { ContactSection } from '@/components/ContactSection'
import { SectionHeader } from '@/components/SectionHeader'
import { services } from '@/content/services'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'AI agents, workflow automation, integrations, custom software, strategy, and ongoing support for Australian SMEs.',
}

export default function Services() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <SectionHeader
          eyebrow="Services"
          title="Everything you need to put AI to work."
          centered
        >
          <p>
            From a single automated workflow to a custom platform with AI at its
            core — here&apos;s how we help SMEs get real value from AI.
          </p>
        </SectionHeader>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.slug}
              className="grid overflow-hidden rounded-lg border border-black/10 bg-white shadow-xl shadow-black/5 sm:grid-cols-[0.8fr_1fr]"
            >
              <Image
                src={service.image}
                alt=""
                sizes="(min-width: 1024px) 28rem, 100vw"
                className="h-full min-h-64 w-full object-cover grayscale"
              />
              <div className="p-7">
                <p className="text-xs font-semibold uppercase tracking-normal text-[#6b766f]">
                  {service.eyebrow}
                </p>
                <h2 className="mt-3 text-2xl font-medium tracking-normal text-[#171717]">
                  {service.title}
                </h2>
                <p className="mt-4 text-sm leading-6 text-[#686864]">
                  {service.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-[#2f6f5e]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-normal text-[#2f6f5e]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Button
                  href={`/services/${service.slug}`}
                  variant="ghost"
                  className="mt-7"
                >
                  Learn more -&gt;
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-black/10 bg-white/55 px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-3xl font-medium tracking-normal text-[#171717]">
              Not sure where to start?
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-[#686864]">
              Start with an AI Strategy &amp; Audit. We map where AI will
              actually pay off in your business — and where it won&apos;t —
              before anything gets built.
            </p>
          </div>
          <Button href="/services/ai-strategy-audit">Explore the audit</Button>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
