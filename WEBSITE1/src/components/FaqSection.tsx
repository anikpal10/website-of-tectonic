'use client'

import { useState } from 'react'
import { ChevronDown, BookOpen } from 'lucide-react'
import { FAQ_ITEMS } from '../data/landingData'

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section
      id="docs"
      className="scroll-mt-20 border-b border-[var(--tectonic-border)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[980px] px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--tectonic-primary)]">
            <BookOpen className="h-3.5 w-3.5" />
            DOCS &amp; ARCHITECTURE FAQ
          </span>
          <h2 className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-[var(--tectonic-text)] sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-10 space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl transition-all ${
                  isOpen ? 'tectonic-highlighted-card' : 'tectonic-glass-card'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-sans text-base font-bold text-[var(--tectonic-text)]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--tectonic-primary)] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen ? (
                  <div className="border-t border-[var(--tectonic-border)] px-6 pt-4 pb-5 text-sm leading-relaxed text-[var(--tectonic-text-secondary)]">
                    {item.answer}
                  </div>
                ) : null}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
