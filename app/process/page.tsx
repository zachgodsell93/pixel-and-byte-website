import { type Metadata } from 'next'

import { ContactSection } from '@/components/ContactSection'
import { SectionHeader } from '@/components/SectionHeader'
import { processOverview, processSteps } from '@/content/site'

export const metadata: Metadata = {
  title: 'Process',
  description:
    'How Pixel & Byte goes from idea to a working AI system: find the opportunity, build the first version, connect and deploy, scale what works.',
}

export default function Process() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 sm:py-28 lg:px-12">
        <p className="mb-4 text-xs font-semibold uppercase tracking-normal text-[#6b766f]">
          {processOverview.eyebrow}
        </p>
        <h1 className="mx-auto max-w-4xl text-5xl font-light tracking-normal text-[#171717] [text-wrap:balance] sm:text-6xl">
          {processOverview.title}
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#686864]">
          {processOverview.intro}
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
        <div className="grid gap-px overflow-hidden border border-black/10 bg-black/10 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <article key={step.title} className="bg-[#f8f7f4] p-7">
              <div className="mb-10 text-sm text-[#9c968d]">
                {String(index + 1).padStart(2, '0')}
              </div>
              <h2 className="text-xl font-medium tracking-normal text-[#171717]">
                {step.title}
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#686864]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-10 text-center text-lg font-medium text-[#171717]">
          {processOverview.closingLine}
        </p>
      </section>

      <section className="border-y border-black/10 bg-white/55 px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1fr]">
          <SectionHeader eyebrow="Delivery" title="What stays visible">
            <p>
              Every engagement is shaped around the outcome you need, the systems
              it has to connect to, and the next step it should make possible.
            </p>
          </SectionHeader>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              'A prioritised view of where AI pays off',
              'A tightly scoped first build',
              'Connections to your real tools and data',
              'Guardrails, logging, and human review',
              'A clear path to launch and iteration',
              'Plain-language handover notes',
            ].map((item) => (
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

      <ContactSection />
    </>
  )
}
