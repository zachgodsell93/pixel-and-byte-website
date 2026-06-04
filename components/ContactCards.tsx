import Link from 'next/link'

import { contactOptions, type ContactOption } from '@/content/site'

const iconPath: Record<ContactOption['icon'], string> = {
  calendar:
    'M8 2v4m8-4v4M3 10h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z',
  mail: 'M4 6h16v12H4V6Zm0 0 8 7 8-7',
  map: 'M12 21s7-4.35 7-11a7 7 0 1 0-14 0c0 6.65 7 11 7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  roadmap:
    'M4 6h6v12H4V6Zm10 0h6v12h-6V6ZM10 9h4m-4 6h4',
}

export function ContactCards({
  options = contactOptions,
}: {
  options?: ContactOption[]
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {options.map((option) => (
        <Link
          key={option.label}
          href={option.href}
          className="group rounded-lg border border-black/10 bg-white p-5 text-left transition hover:-translate-y-1 hover:border-[#2d5a4a]/50 hover:shadow-xl hover:shadow-black/5"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="mb-5 h-6 w-6 text-[#2d5a4a]"
          >
            <path
              d={iconPath[option.icon]}
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </svg>
          <div className="text-xs font-semibold uppercase tracking-normal text-[#8a847a]">
            {option.label}
          </div>
          <div className="mt-1 text-sm font-semibold text-[#171717]">
            {option.value}
          </div>
        </Link>
      ))}
    </div>
  )
}
