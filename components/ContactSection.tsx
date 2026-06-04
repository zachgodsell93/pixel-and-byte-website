import { Button } from '@/components/Button'
import { ContactCards } from '@/components/ContactCards'
import { SectionHeader } from '@/components/SectionHeader'
import { siteConfig } from '@/content/site'

export function ContactSection() {
  return (
    <section id="contact" className="bg-[#171717] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <SectionHeader
            eyebrow="Contact"
            title={
              <>
                Ready to build something that{' '}
                <span className="font-serif italic">ships?</span>
              </>
            }
            className="[&_*]:text-white"
          >
            <p className="text-white/65">
              Start with a $2k AI MVP sprint, or send through the app or system
              you want to build.
            </p>
          </SectionHeader>
          <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
            <Button href={siteConfig.primaryCta.href} invert>
              {siteConfig.primaryCta.label}
            </Button>
            <Button
              href={siteConfig.secondaryCta.href}
              variant="secondary"
              className="border-white/20 text-white hover:border-white hover:text-white"
            >
              {siteConfig.secondaryCta.label}
            </Button>
          </div>
        </div>
        <div className="mt-10 [&_a]:bg-white/5 [&_a]:text-white [&_a]:hover:border-white/25 [&_div]:text-white">
          <ContactCards />
        </div>
      </div>
    </section>
  )
}
