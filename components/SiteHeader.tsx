'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { navigation, siteConfig } from '@/content/site'

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-5 w-5" aria-hidden="true">
      <span
        className={clsx(
          'absolute left-0 top-1 h-px w-5 bg-current transition',
          open && 'top-2.5 rotate-45',
        )}
      />
      <span
        className={clsx(
          'absolute left-0 top-2.5 h-px w-5 bg-current transition',
          open && 'opacity-0',
        )}
      />
      <span
        className={clsx(
          'absolute left-0 top-4 h-px w-5 bg-current transition',
          open && 'top-2.5 -rotate-45',
        )}
      />
    </span>
  )
}

export function SiteHeader() {
  const [announcementVisible, setAnnouncementVisible] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {announcementVisible && (
        <div className="overflow-hidden bg-[#171717] px-5 py-2 text-sm text-[#f8f7f4]">
          <div className="relative mx-auto flex max-w-7xl items-center justify-center gap-3 pr-7 sm:pr-0">
            <Link
              href={siteConfig.announcement.href}
              className="group flex max-w-full min-w-0 items-center gap-2 font-medium"
            >
              <span className="rounded bg-[#2d5a4a] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-normal text-white">
                {siteConfig.announcement.badge}
              </span>
              <span className="min-w-0 truncate text-white/85">
                {siteConfig.announcement.text}
              </span>
              <span className="hidden text-white/60 transition group-hover:translate-x-0.5 sm:inline">
                -&gt;
              </span>
            </Link>
            <button
              type="button"
              aria-label="Dismiss announcement"
              onClick={() => setAnnouncementVisible(false)}
              className="absolute right-0 text-white/50 transition hover:text-white sm:right-0"
            >
              x
            </button>
          </div>
        </div>
      )}
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f8f7f4]/90 backdrop-blur">
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            aria-label={`${siteConfig.name} home`}
            className="flex items-center gap-3"
          >
            <Image
              src={siteConfig.logo}
              alt={siteConfig.name}
              width={170}
              height={48}
              priority
              className="h-9 w-auto object-contain"
            />
          </Link>

          <ul className="hidden items-center gap-9 text-sm font-medium text-[#686864] lg:flex">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-[#171717]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href={siteConfig.primaryCta.href}
              className="rounded-lg bg-[#2d5a4a] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-[#2d5a4a]/20 transition hover:-translate-y-0.5 hover:bg-[#24483c]"
            >
              {siteConfig.primaryCta.label}
            </Link>
          </div>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-lg border border-black/10 p-2 text-[#171717] lg:hidden"
          >
            <MenuIcon open={menuOpen} />
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-black/10 bg-[#f8f7f4] px-5 py-5 shadow-xl lg:hidden">
            <ul className="flex flex-col divide-y divide-black/10 text-base font-medium text-[#171717]">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-4"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={siteConfig.primaryCta.href}
              onClick={() => setMenuOpen(false)}
              className="mt-5 flex justify-center rounded-lg bg-[#2d5a4a] px-4 py-3 text-sm font-semibold text-white"
            >
              {siteConfig.primaryCta.label}
            </Link>
          </div>
        )}
      </header>
    </>
  )
}
