import Link from 'next/link'
import clsx from 'clsx'

type ButtonProps = {
  invert?: boolean
  variant?: 'primary' | 'secondary' | 'ghost'
} & (
  | React.ComponentPropsWithoutRef<typeof Link>
  | (React.ComponentPropsWithoutRef<'button'> & { href?: undefined })
)

export function Button({
  invert = false,
  variant,
  className,
  children,
  ...props
}: ButtonProps) {
  let resolvedVariant = variant ?? 'primary'

  className = clsx(
    'inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition',
    resolvedVariant === 'primary' &&
      invert &&
      'bg-white text-[#171717] shadow-sm shadow-black/10 hover:-translate-y-0.5 hover:bg-[#f1eee8]',
    resolvedVariant === 'primary' &&
      !invert &&
      'bg-[#2f6f5e] text-white shadow-sm shadow-[#2f6f5e]/20 hover:-translate-y-0.5 hover:bg-[#265948] hover:shadow-lg hover:shadow-[#2f6f5e]/25',
    resolvedVariant === 'secondary' &&
      'border border-black/15 bg-transparent text-[#171717] hover:-translate-y-0.5 hover:border-[#2f6f5e] hover:text-[#2f6f5e]',
    resolvedVariant === 'ghost' &&
      'px-0 py-0 text-[#2f6f5e] hover:text-[#265948]',
    className,
  )

  let inner = <span>{children}</span>

  if (typeof props.href === 'undefined') {
    return (
      <button className={className} {...props}>
        {inner}
      </button>
    )
  }

  return (
    <Link className={className} {...props}>
      {inner}
    </Link>
  )
}
