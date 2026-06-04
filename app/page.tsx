import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/Button'
import { ContactSection } from '@/components/ContactSection'
import { SectionHeader } from '@/components/SectionHeader'
import { WorkScroller } from '@/components/WorkScroller'
import {
  hero,
  pillars,
  platformStrip,
  processOverview,
  processSteps,
  selectedWork,
  servicesOverview,
  whyUs,
} from '@/content/site'
import { services } from '@/content/services'

export const metadata: Metadata = {
  description:
    'Pixel & Byte is an AI development studio on the Gold Coast. We build AI agents, workflows, integrations, and custom software for Australian SMEs — built to be used, not just demoed.',
}

function Pillars() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <SectionHeader eyebrow={pillars.eyebrow} title={pillars.title} />
      <div className="mt-12 grid gap-px overflow-hidden border border-black/10 bg-black/10 lg:grid-cols-3">
        {pillars.items.map((item) => (
          <article key={item.title} className="bg-[#f8f7f4] p-7">
            <h3 className="text-xl font-medium tracking-normal text-[#171717]">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#686864]">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

function PlatformStrip() {
  return (
    <section className="bg-[#eeece6] px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-normal text-[#8a847a]">
            {platformStrip.label}
          </p>
          <p className="mt-1 text-lg font-medium tracking-normal text-[#171717]">
            {platformStrip.value}
          </p>
        </div>
        <div className="flex gap-8 overflow-x-auto pb-2 [scrollbar-width:none] lg:flex-wrap lg:justify-end lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
          {platformStrip.logos.map((logo) => (
            <div
              key={logo.name}
              className="flex h-9 flex-none items-center opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
            >
              <Image
                src={logo.image}
                alt={logo.name}
                width={120}
                height={36}
                className="h-full w-auto object-contain opacity-45 brightness-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section className="border-y border-black/10 bg-white/55 px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
        <SectionHeader eyebrow={whyUs.eyebrow} title={whyUs.title}>
          <p>{whyUs.body}</p>
        </SectionHeader>
        <div className="divide-y divide-black/10 border-y border-black/10">
          {whyUs.points.map((point) => (
            <div key={point.title} className="py-5">
              <h3 className="text-base font-semibold text-[#171717]">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#686864]">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServicesOverview() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeader
          eyebrow={servicesOverview.eyebrow}
          title={servicesOverview.title}
        />
        <Button href="/services" variant="secondary" className="self-start">
          {servicesOverview.cardCta}
        </Button>
      </div>

      <div className="mt-12 grid overflow-hidden border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="group bg-[#f8f7f4] p-7 transition hover:bg-white"
          >
            <div className="mb-10 text-sm text-[#9c968d]">
              {String(index + 1).padStart(2, '0')}
            </div>
            <h3 className="text-xl font-medium tracking-normal text-[#171717]">
              {service.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#686864]">
              {service.shortDescription}
            </p>
            <div className="mt-6 text-sm font-semibold text-[#2f6f5e]">
              Learn more{' '}
              <span className="inline-block transition group-hover:translate-x-1">
                -&gt;
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

function SelectedWork() {
  return (
    <section id="work" className="border-y border-black/10 bg-white/55 px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow={selectedWork.eyebrow} title={selectedWork.title} />
        <div className="mt-10">
          <WorkScroller />
        </div>
      </div>
    </section>
  )
}

function ProcessTeaser() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeader eyebrow={processOverview.eyebrow} title={processOverview.title}>
          <p>{processOverview.intro}</p>
        </SectionHeader>
        <Button href="/process" variant="secondary" className="self-start">
          See the full process
        </Button>
      </div>
      <div className="mt-12 grid gap-px overflow-hidden border border-black/10 bg-black/10 lg:grid-cols-4">
        {processSteps.map((step, index) => (
          <article key={step.title} className="bg-[#f8f7f4] p-7">
            <div className="mb-8 text-sm text-[#9c968d]">
              {String(index + 1).padStart(2, '0')}
            </div>
            <h3 className="text-lg font-medium tracking-normal text-[#171717]">
              {step.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#686864]">
              {step.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <section className="mx-auto flex min-h-[64vh] max-w-7xl flex-col items-center justify-center overflow-hidden px-5 py-16 text-center sm:px-8 sm:py-20 lg:px-12">
        <div className="w-full animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-normal text-[#6b766f]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2f6f5e]" />
            {hero.badge}
          </span>
          <h1 className="mx-auto mt-7 max-w-5xl text-5xl font-light tracking-normal text-[#171717] [text-wrap:balance] sm:text-7xl lg:text-8xl">
            {hero.title}
            <br />
            <span className="font-serif italic">{hero.titleAccent}</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#686864] sm:text-xl">
            {hero.subtitle}
          </p>
          <div className="mx-auto mt-10 flex w-full max-w-sm flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
            <Button href={hero.ctas[0].href} className="w-full sm:w-auto">
              {hero.ctas[0].label}
            </Button>
            <Button href={hero.ctas[1].href} variant="secondary" className="w-full sm:w-auto">
              {hero.ctas[1].label}
            </Button>
          </div>
          <p className="mt-5 text-sm text-[#8a847a]">{hero.microcopy}</p>
        </div>
        <div className="mt-14 grid w-full max-w-3xl grid-cols-1 gap-8 border-t border-black/10 pt-10 sm:grid-cols-3">
          {hero.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-medium tracking-normal text-[#171717]">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-normal text-[#8a847a]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Pillars />
      <PlatformStrip />
      <WhyUs />
      <ServicesOverview />
      <SelectedWork />
      <ProcessTeaser />
      <ContactSection />
    </>
  )
}
