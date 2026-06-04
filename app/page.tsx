import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/Button'
import { ContactSection } from '@/components/ContactSection'
import { SectionHeader } from '@/components/SectionHeader'
import { WorkScroller } from '@/components/WorkScroller'
import { about, hero, platformStrip, processSteps } from '@/content/site'
import { services } from '@/content/services'

export const metadata: Metadata = {
  description:
    'Pixel & Byte builds web apps, mobile apps, and AI systems, including $2k AI MVPs delivered in 5 days.',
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

function ServicesPreview() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <SectionHeader
        eyebrow="Services"
        title={
          <>
            Built to <span className="font-serif italic">ship</span>
          </>
        }
      >
        <p>
          Apps, AI-powered products, prototypes, and migrations for teams that
          need to get from idea to production.
        </p>
      </SectionHeader>

      <div className="mt-12 grid overflow-hidden border border-black/10 bg-black/10 lg:grid-cols-3">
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
            <div className="mt-6 text-sm font-semibold text-[#2d5a4a]">
              Learn more <span className="transition group-hover:translate-x-1">-&gt;</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

function AboutPreview() {
  return (
    <section id="about" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:px-12">
      <div className="overflow-hidden rounded-lg bg-[#ece9e2]">
        <Image
          src={about.image}
          alt=""
          sizes="(min-width: 1024px) 34rem, 100vw"
          className="aspect-[4/5] h-full w-full object-cover grayscale"
        />
      </div>
      <div>
        <SectionHeader eyebrow={about.eyebrow} title={about.title}>
          <p>{about.intro}</p>
        </SectionHeader>
        <p className="mt-6 max-w-3xl text-lg font-light leading-8 text-[#686864]">
          {about.body}
        </p>
        <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
          {about.details.map((detail) => (
            <div
              key={detail.label}
              className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr]"
            >
              <div className="text-xs font-semibold uppercase tracking-normal text-[#8a847a]">
                {detail.label}
              </div>
              <div className="font-medium text-[#171717]">{detail.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProcessPreview() {
  return (
    <section className="border-y border-black/10 bg-white/55 px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Process"
          title={
            <>
              Calm delivery, <span className="font-serif italic">clear steps</span>
            </>
          }
        >
          <p>
            The same lightweight delivery rhythm applies whether the output is a
            5-day MVP, full product build, AI system, or scale-ready migration.
          </p>
        </SectionHeader>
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
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <section className="mx-auto flex min-h-[68vh] max-w-7xl flex-col items-center justify-center overflow-hidden px-5 py-16 text-center sm:px-8 sm:py-20 lg:px-12">
        <div className="w-full animate-fade-up">
          <h1 className="mx-auto max-w-5xl text-5xl font-light tracking-normal text-[#171717] [text-wrap:balance] sm:text-7xl lg:text-8xl">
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

      <PlatformStrip />

      <section id="work" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeader
            eyebrow="Work"
            title="Thoughtful AI meets real-world operations"
          >
            <p>
              A snapshot of the apps, AI systems, prototypes, and product
              rebuilds Pixel & Byte can design and ship.
            </p>
          </SectionHeader>
        </div>
        <div className="mt-10">
          <WorkScroller />
        </div>
      </section>

      <ServicesPreview />
      <AboutPreview />
      <ProcessPreview />
      <ContactSection />
    </>
  )
}
