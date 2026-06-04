import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8 lg:px-12">
      <p className="text-sm font-semibold uppercase tracking-normal text-[#6b766f]">
        404
      </p>
      <h1 className="mt-4 text-5xl font-light tracking-normal text-[#171717]">
        Page not found
      </h1>
      <p className="mt-5 max-w-lg text-base leading-7 text-[#686864]">
        The page may have moved during the site overhaul.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-lg bg-[#2d5a4a] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#24483c]"
      >
        Go home
      </Link>
    </section>
  )
}
