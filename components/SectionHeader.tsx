import clsx from 'clsx'

export function SectionHeader({
  eyebrow,
  title,
  children,
  centered = false,
  className,
}: {
  eyebrow?: string
  title: React.ReactNode
  children?: React.ReactNode
  centered?: boolean
  className?: string
}) {
  return (
    <div
      className={clsx(
        'max-w-2xl',
        centered && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-normal text-[#6b766f]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-medium tracking-normal text-[#171717] [text-wrap:balance] sm:text-4xl">
        {title}
      </h2>
      {children && (
        <div className="mt-4 text-base leading-7 text-[#686864]">{children}</div>
      )}
    </div>
  )
}
