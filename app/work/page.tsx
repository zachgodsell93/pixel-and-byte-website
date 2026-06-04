import { type Metadata } from 'next'

import { Button } from '@/components/Button'
import { ContactSection } from '@/components/ContactSection'
import { SectionHeader } from '@/components/SectionHeader'
import { workItems } from '@/content/work'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Outcome-led case studies: AI agents, automations, and custom software running in real businesses.',
}

export default function Work() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 sm:py-28 lg:px-12">
        <p className="mb-4 text-xs font-semibold uppercase tracking-normal text-[#6b766f]">
          Selected work
        </p>
        <h1 className="mx-auto max-w-4xl text-5xl font-light tracking-normal text-[#171717] [text-wrap:balance] sm:text-6xl">
          Real systems, running in real businesses.
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#686864]">
          Proof that systems ship and run — AI agents, automations, and custom
          software built around a real business problem and a measurable result.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
        <div className="grid gap-px overflow-hidden border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-3">
          {workItems.map((item) => (
            <article key={item.title} className="bg-[#f8f7f4] p-7">
              <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-lg bg-[#ece9e2] text-sm font-semibold text-[#2f6f5e]">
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
              <p className="mt-6 text-sm font-medium leading-6 text-[#2f6f5e]">
                {item.outcome}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-black/10 bg-white/55 px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <SectionHeader
            eyebrow="Your project next"
            title="Could your business be the next case study?"
          >
            <p>
              Tell us where your team loses time. We&apos;ll show you what a
              system like these would take to build — and the result it could
              deliver.
            </p>
          </SectionHeader>
          <Button href="/contact">Book a strategy call</Button>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
