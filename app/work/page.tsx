import { type Metadata } from 'next'

import { Button } from '@/components/Button'
import { ContactSection } from '@/components/ContactSection'
import { SectionHeader } from '@/components/SectionHeader'
import { workItems } from '@/content/work'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Examples of the apps, AI systems, prototypes, and product rebuilds Pixel & Byte ships.',
}

export default function Work() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 sm:py-28 lg:px-12">
        <p className="mb-4 text-xs font-semibold uppercase tracking-normal text-[#6b766f]">
          Work
        </p>
        <h1 className="mx-auto max-w-4xl text-5xl font-light tracking-normal text-[#171717] [text-wrap:balance] sm:text-6xl">
          Apps and AI systems built for real users
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#686864]">
          Representative product patterns Pixel & Byte can build: MVPs, SaaS
          apps, AI features, mobile workflows, and scale-ready rebuilds.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
        <div className="grid gap-px overflow-hidden border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-3">
          {workItems.map((item) => (
            <article key={item.title} className="bg-[#f8f7f4] p-7">
              <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-lg bg-[#ece9e2] text-sm font-semibold text-[#2d5a4a]">
                {item.title.charAt(0)}
              </div>
              <h2 className="text-xl font-medium tracking-normal text-[#171717]">
                {item.title}
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-semibold uppercase tracking-normal text-[#8a847a]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm leading-6 text-[#686864]">
                {item.description}
              </p>
              <p className="mt-6 text-sm font-medium leading-6 text-[#2d5a4a]">
                {item.outcome}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-black/10 bg-white/55 px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <SectionHeader
            eyebrow="Portfolio"
            title="Ready for approved case studies"
          >
            <p>
              This page avoids fake client claims. When you have approved logos,
              metrics, and testimonials, they can be added to the same typed
              content model.
            </p>
          </SectionHeader>
          <Button href="/contact">Discuss a project</Button>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
