import Image from 'next/image'
import Link from 'next/link'

import { footerLinks, siteConfig } from '@/content/site'

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-black/10 bg-[#f8f7f4]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div className="flex items-center gap-3">
          <Image
            src={siteConfig.mark}
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
          />
          <div>
            <p className="text-sm font-semibold text-[#171717]">
              {siteConfig.name}
            </p>
            <p className="text-sm text-[#77736d]">
              &copy; {currentYear} {siteConfig.legalName}
            </p>
          </div>
        </div>
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#686864]">
            {footerLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-[#171717]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
