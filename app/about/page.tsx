import { type Metadata } from 'next'
import Image from 'next/image'

import { ContactSection } from '@/components/ContactSection'
import { SectionHeader } from '@/components/SectionHeader'
import { about, processSteps, siteConfig } from '@/content/site'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Pixel & Byte, an app and AI product studio based in Queensland.',
}

export default function About() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-12">
        <div className="overflow-hidden rounded-lg bg-[#ece9e2]">
          <Image
            src={about.image}
            alt=""
            sizes="(min-width: 1024px) 34rem, 100vw"
            className="aspect-[4/5] h-full w-full object-cover grayscale"
          />
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-normal text-[#6b766f]">
            About
          </p>
          <h1 className="max-w-4xl text-5xl font-light tracking-normal text-[#171717] [text-wrap:balance] sm:text-6xl">
            Apps and AI systems, built close to the work
          </h1>
          <p className="mt-7 text-lg leading-8 text-[#686864]">{about.intro}</p>
          <p className="mt-5 text-lg leading-8 text-[#686864]">{about.body}</p>
        </div>
      </section>

      <section className="border-y border-black/10 bg-white/55 px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-1 overflow-hidden border border-black/10 bg-black/10 lg:grid-cols-4">
          {about.details.map((detail) => (
            <div key={detail.label} className="bg-[#f8f7f4] p-6">
              <div className="text-xs font-semibold uppercase tracking-normal text-[#8a847a]">
                {detail.label}
              </div>
              <div className="mt-3 font-medium leading-6 text-[#171717]">
                {detail.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <SectionHeader
          eyebrow="Principles"
          title="A pragmatic delivery style for AI work"
        >
          <p>
            Pixel & Byte treats software as product infrastructure. The first
            build needs a clear user, a useful flow, and a path to the next
            version.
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
      </section>

      <section className="px-5 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl border-y border-black/10 py-8">
          <p className="text-xs font-semibold uppercase tracking-normal text-[#8a847a]">
            Studio
          </p>
          <p className="mt-3 max-w-3xl text-2xl font-light leading-9 tracking-normal text-[#171717]">
            {siteConfig.name} is intentionally focused: fewer handoffs, clearer
            accountability, and build decisions made by people close to the
            technical work.
          </p>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
