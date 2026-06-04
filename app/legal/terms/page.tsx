import fs from 'fs'
import path from 'path'
import { type Metadata } from 'next'
import { remark } from 'remark'
import html from 'remark-html'

import { ContactSection } from '@/components/ContactSection'

async function MarkdownContent() {
  const filePath = path.join(process.cwd(), 'content/terms.md')
  const fileContent = fs.readFileSync(filePath, 'utf8')
  const processedContent = await remark().use(html).process(fileContent)

  return (
    <div
      className="legal-copy mx-auto max-w-3xl"
      dangerouslySetInnerHTML={{ __html: processedContent.toString() }}
    />
  )
}

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description:
    'The terms under which you may use the Pixel & Byte website and services.',
}

export default function Terms() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 sm:py-28 lg:px-12">
        <p className="mb-4 text-xs font-semibold uppercase tracking-normal text-[#6b766f]">
          Legal
        </p>
        <h1 className="mx-auto max-w-4xl text-5xl font-light tracking-normal text-[#171717] [text-wrap:balance] sm:text-6xl">
          Terms and Conditions
        </h1>
      </section>
      <section className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
        <MarkdownContent />
      </section>
      <ContactSection />
    </>
  )
}
