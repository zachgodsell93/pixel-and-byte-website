import { type Metadata } from 'next'

import { Button } from '@/components/Button'
import { ContactSection } from '@/components/ContactSection'
import { SectionHeader } from '@/components/SectionHeader'
import { processSteps } from '@/content/site'

export const metadata: Metadata = {
  title: 'Process',
  description:
    'How Pixel & Byte scopes, builds, ships, and scales apps and AI systems.',
}

export default function Process() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 sm:py-28 lg:px-12">
        <p className="mb-4 text-xs font-semibold uppercase tracking-normal text-[#6b766f]">
          Process
        </p>
        <h1 className="mx-auto max-w-4xl text-5xl font-light tracking-normal text-[#171717] [text-wrap:balance] sm:text-6xl">
          A clear path from idea to shipped product
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#686864]">
          Product builds fail when the first version tries to do too much. This
          process keeps the scope tight, the core flow obvious, and the build
          focused on getting something useful into users&apos; hands.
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
      </section>

      <section className="border-y border-black/10 bg-white/55 px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1fr]">
          <SectionHeader eyebrow="Delivery" title="What stays visible">
            <p>
              Each engagement is shaped around the product you need to test, the
              systems it needs to connect to, and the next release it should
              make possible.
            </p>
          </SectionHeader>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              'Product scope and user flow',
              'Interface and backend requirements',
              'AI model and integration plan',
              '5-day MVP or staged build roadmap',
              'Testing, launch, and iteration path',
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

      <section className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-20 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div>
          <h2 className="text-3xl font-medium tracking-normal text-[#171717]">
            Start with the map.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#686864]">
            The $2k AI MVP sprint gives you the first working version before
            any larger implementation commitment.
          </p>
        </div>
        <Button href="/mvp">Get Your MVP</Button>
      </section>

      <ContactSection />
    </>
  )
}
