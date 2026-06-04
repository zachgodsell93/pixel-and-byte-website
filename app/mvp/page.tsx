import { type Metadata } from 'next'

import { Button } from '@/components/Button'
import { ContactForm } from '@/components/ContactForm'
import { SectionHeader } from '@/components/SectionHeader'
import { mvpOffer, processSteps } from '@/content/site'

export const metadata: Metadata = {
  title: '$2k AI MVP',
  description:
    'Get an AI MVP built in 5 days for $2,000 flat with Pixel & Byte.',
}

export default function Mvp() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_0.85fr] lg:items-start lg:px-12">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-normal text-[#6b766f]">
            {mvpOffer.eyebrow}
          </p>
          <h1 className="max-w-4xl text-5xl font-light tracking-normal text-[#171717] [text-wrap:balance] sm:text-6xl">
            {mvpOffer.title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#686864]">
            {mvpOffer.subtitle}
          </p>
          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-black/10 bg-black/10 sm:grid-cols-3">
            {mvpOffer.outcomes.map((outcome) => (
              <div key={outcome} className="bg-white p-6">
                <p className="text-sm font-medium leading-6 text-[#171717]">
                  {outcome}
                </p>
              </div>
            ))}
          </div>
        </div>
        <ContactForm />
      </section>

      <section className="border-y border-black/10 bg-white/55 px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1fr]">
          <SectionHeader eyebrow="Included" title="What you get">
            <p>
              The sprint is designed to produce a usable first version, not a
              loose strategy deck. Scope stays tight so the core product can be
              built and tested quickly.
            </p>
          </SectionHeader>
          <div className="grid gap-4 sm:grid-cols-2">
            {mvpOffer.included.map((item) => (
              <div
                key={item}
                className="rounded-lg border border-black/10 bg-[#f8f7f4] p-5 text-sm font-medium leading-6 text-[#171717]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <SectionHeader
          eyebrow="Delivery"
          title="Five days, one focused product outcome"
        >
          <p>
            We start with the smallest valuable user flow, build the working
            system, and finish with a clear path for testing, launch, or a
            larger product build.
          </p>
        </SectionHeader>
        <div className="mt-12 grid gap-px overflow-hidden border border-black/10 bg-black/10 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <article key={step.title} className="bg-[#f8f7f4] p-7">
              <div className="mb-8 text-sm text-[#9c968d]">
                {String(index + 1).padStart(2, '0')}
              </div>
              <h2 className="text-lg font-medium tracking-normal text-[#171717]">
                {step.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#686864]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-12">
          <Button href="/contact" variant="secondary">
            Ask a question first
          </Button>
        </div>
      </section>
    </>
  )
}
