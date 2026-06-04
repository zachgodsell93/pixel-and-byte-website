import Image from 'next/image'
import Link from 'next/link'

import { footer, footerColumns, siteConfig } from '@/content/site'

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-black/10 bg-[#f8f7f4]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src={siteConfig.mark}
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
              <p className="text-sm font-semibold text-[#171717]">
                {siteConfig.name}
              </p>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-6 text-[#686864]">
              {footer.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerColumns.map((column) => (
              <nav key={column.title} aria-label={`${column.title} links`}>
                <p className="text-xs font-semibold uppercase tracking-normal text-[#8a847a]">
                  {column.title}
                </p>
                <ul className="mt-4 flex flex-col gap-3 text-sm font-medium text-[#686864]">
                  {column.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="transition hover:text-[#171717]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-black/10 pt-6 text-sm text-[#77736d] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {siteConfig.legalName} · {siteConfig.location}
          </p>
          <p>{footer.bottomLine}</p>
        </div>
      </div>
    </footer>
  )
}
