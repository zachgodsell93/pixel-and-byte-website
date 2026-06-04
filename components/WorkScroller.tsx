'use client'

import { useRef, useState } from 'react'
import clsx from 'clsx'

import { workItems } from '@/content/work'

function ArrowLeft() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        d="M15 18l-6-6 6-6"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  )
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        d="M9 18l6-6-6-6"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  )
}

export function WorkScroller() {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  function updateScrollState() {
    const node = scrollerRef.current
    if (!node) return

    setAtStart(node.scrollLeft <= 4)
    setAtEnd(node.scrollLeft + node.clientWidth >= node.scrollWidth - 4)
  }

  function scroll(direction: 'left' | 'right') {
    const node = scrollerRef.current
    if (!node) return

    node.scrollBy({
      left: direction === 'left' ? -340 : 340,
      behavior: 'smooth',
    })
  }

  return (
    <div>
      <div className="mb-8 flex justify-end gap-2">
        <button
          type="button"
          aria-label="Scroll work cards left"
          disabled={atStart}
          onClick={() => scroll('left')}
          className={clsx(
            'flex h-10 w-10 items-center justify-center rounded-lg border border-black/20 bg-white text-[#171717] transition',
            atStart
              ? 'cursor-not-allowed opacity-30'
              : 'hover:border-[#171717] hover:bg-[#171717] hover:text-white',
          )}
        >
          <ArrowLeft />
        </button>
        <button
          type="button"
          aria-label="Scroll work cards right"
          disabled={atEnd}
          onClick={() => scroll('right')}
          className={clsx(
            'flex h-10 w-10 items-center justify-center rounded-lg border border-black/20 bg-white text-[#171717] transition',
            atEnd
              ? 'cursor-not-allowed opacity-30'
              : 'hover:border-[#171717] hover:bg-[#171717] hover:text-white',
          )}
        >
          <ArrowRight />
        </button>
      </div>
      <div
        ref={scrollerRef}
        onScroll={updateScrollState}
        className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12 [&::-webkit-scrollbar]:hidden"
      >
        {workItems.map((item) => (
          <article
            key={item.title}
            className="flex w-[18rem] flex-none snap-start flex-col border-b border-black/10 py-6 sm:w-[21rem]"
          >
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-lg bg-[#ece9e2] text-sm font-semibold text-[#2f6f5e]">
              {item.title.charAt(0)}
            </div>
            <h3 className="text-xl font-medium tracking-normal text-[#171717]">
              {item.title}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-semibold uppercase tracking-normal text-[#8a847a]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-[#686864]">
              {item.description}
            </p>
            <p className="mt-6 text-sm font-medium leading-6 text-[#2f6f5e]">
              {item.outcome}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}
