import Image from 'next/image'
import { notFound } from 'next/navigation'

import { Button } from '@/components/Button'
import { ContactSection } from '@/components/ContactSection'
import { SectionHeader } from '@/components/SectionHeader'
import { getServiceBySlug } from '@/content/services'

export function ServiceDetailPage({ slug }: { slug: string }) {
  const service = getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:px-12">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-normal text-[#6b766f]">
            {service.eyebrow}
          </p>
          <h1 className="max-w-4xl text-5xl font-light tracking-normal text-[#171717] [text-wrap:balance] sm:text-6xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#686864]">
            {service.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg bg-[#2d5a4a]/10 px-3 py-1 text-xs font-semibold uppercase tracking-normal text-[#2d5a4a]"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/mvp">Get Your MVP</Button>
            <Button href="/services" variant="secondary">
              View all services
            </Button>
          </div>
        </div>
        <div className="overflow-hidden rounded-lg bg-[#ece9e2]">
          <Image
            src={service.image}
            alt=""
            sizes="(min-width: 1024px) 38rem, 100vw"
            className="aspect-[4/3] w-full object-cover grayscale"
          />
        </div>
      </section>

      <section className="border-y border-black/10 bg-white/55">
        <div className="mx-auto grid max-w-7xl gap-1 px-5 py-1 sm:px-8 lg:grid-cols-3 lg:px-12">
          {service.outcomes.map((outcome) => (
            <div key={outcome} className="bg-[#f8f7f4] px-6 py-8">
              <p className="text-sm font-medium leading-6 text-[#171717]">
                {outcome}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <SectionHeader eyebrow="How it works" title="Designed around real operations">
          <p>
            Each service is scoped around the workflow, data, and business result
            that needs to improve.
          </p>
        </SectionHeader>
        <div className="mt-12 grid gap-px overflow-hidden border border-black/10 bg-black/10 lg:grid-cols-3">
          {service.sections.map((section, index) => (
            <article key={section.title} className="bg-[#f8f7f4] p-7">
              <div className="mb-8 text-sm text-[#9c968d]">
                {String(index + 1).padStart(2, '0')}
              </div>
              <h2 className="text-xl font-medium tracking-normal text-[#171717]">
                {section.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#686864]">
                {section.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <ContactSection />
    </>
  )
}
