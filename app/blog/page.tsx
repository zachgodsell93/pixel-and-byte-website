import { type Metadata } from 'next'
import Link from 'next/link'

import { Button } from '@/components/Button'
import { ContactSection } from '@/components/ContactSection'
import { formatDate } from '@/lib/formatDate'
import { loadArticles } from '@/lib/mdx'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Notes from Pixel & Byte on practical AI implementation.',
}

export default async function Blog() {
  const articles = await loadArticles()

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 sm:py-28 lg:px-12">
        <p className="mb-4 text-xs font-semibold uppercase tracking-normal text-[#6b766f]">
          Blog
        </p>
        <h1 className="mx-auto max-w-4xl text-5xl font-light tracking-normal text-[#171717] [text-wrap:balance] sm:text-6xl">
          Notes on building apps and AI systems
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#686864]">
          Practical writing about MVPs, product development, AI features, and
          the work required to get systems into production.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
        {articles.length > 0 ? (
          <div className="divide-y divide-black/10 border-y border-black/10">
            {articles.map((article) => (
              <article key={article.href} className="py-8">
                <time
                  dateTime={article.date}
                  className="text-xs font-semibold uppercase tracking-normal text-[#8a847a]"
                >
                  {formatDate(article.date)}
                </time>
                <h2 className="mt-3 text-2xl font-medium tracking-normal text-[#171717]">
                  <Link href={article.href}>{article.title}</Link>
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#686864]">
                  {article.description}
                </p>
                <Button href={article.href} variant="ghost" className="mt-5">
                  Read note -&gt;
                </Button>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-black/10 bg-white p-8 text-center shadow-xl shadow-black/5">
            <h2 className="text-2xl font-medium tracking-normal text-[#171717]">
              No notes published yet
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#686864]">
              The blog is ready for original Pixel & Byte articles. Add posts
              when you have approved content to publish.
            </p>
            <Button href="/contact" className="mt-6">
              Talk to Pixel & Byte
            </Button>
          </div>
        )}
      </section>

      <ContactSection />
    </>
  )
}
