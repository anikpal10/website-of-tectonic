import { useState } from 'react'
import { ArrowUpRight, BookOpen, Plus } from 'lucide-react'
import { API_DOCS_URL, DEPLOYED_PRODUCT_URL } from '../config/siteConfig'
import {
  COMPACT_FAQ,
  EXPLORE_MENU_ROWS,
  WHO_ITS_FOR,
  type PlatformExploreCategory,
} from '../data/siteContent'
import { cn } from '../utils/classNames'

const MENU_FILTERS: readonly PlatformExploreCategory[] = [
  'All',
  'Architect',
  'Pipeline',
  'Memory',
  'Governance',
  'Tools',
  'Evolution',
] as const

export function EndingSection() {
  const [filter, setFilter] = useState<PlatformExploreCategory>('All')
  const rows =
    filter === 'All'
      ? EXPLORE_MENU_ROWS
      : EXPLORE_MENU_ROWS.filter((r) => r.cat === filter)

  return (
    <div id="explore-ending">
      {/* Menu-style list: Explore the platform */}
      <section className="border-t border-zinc-200 bg-white py-20 text-zinc-950 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-50 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                PLATFORM INDEX
              </span>
              <h2 className="mt-3 font-serif text-4xl leading-none sm:text-5xl">
                Explore the <em className="italic text-zinc-500 dark:text-zinc-400">platform.</em>
              </h2>
            </div>

            <div role="tablist" aria-label="Filter Platform Categories" className="flex flex-wrap gap-1.5">
              {MENU_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] transition-colors',
                    filter === cat
                      ? 'border-zinc-950 bg-zinc-950 text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600',
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {rows.map((r) => (
              <div
                key={r.id}
                className="grid items-center gap-4 py-5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/50 sm:px-3 md:grid-cols-12"
              >
                <div className="md:col-span-5">
                  <h3 className="font-serif text-2xl sm:text-3xl">{r.title}</h3>
                </div>
                <div className="md:col-span-5">
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{r.line}</p>
                  <span className="mt-1.5 inline-block rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                    {r.chip}
                  </span>
                </div>
                <div className="md:col-span-2 md:text-right">
                  <span className="font-mono text-sm font-bold">{r.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for strip (4 cards) */}
      <section className="border-t border-zinc-200 bg-zinc-50 py-20 text-zinc-950 dark:border-zinc-800 dark:bg-[#111113] dark:text-zinc-50 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
            WHO IT&apos;S FOR
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
            Built for accountable <em className="italic text-zinc-500 dark:text-zinc-400">teams.</em>
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHO_ITS_FOR.map((item) => (
              <article
                key={item.role}
                className="rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <h3 className="font-serif text-2xl">{item.role}</h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{item.line}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Compact FAQ */}
      <section className="border-t border-zinc-200 bg-white py-20 text-zinc-950 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-50 sm:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
              FAQ
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
              Quick <em className="italic text-zinc-500 dark:text-zinc-400">answers.</em>
            </h2>
          </div>

          <div className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800 lg:col-span-8">
            {COMPACT_FAQ.map((item, idx) => (
              <details key={item.q} className="group py-4 sm:py-5" open={idx === 0}>
                <summary className="flex cursor-pointer items-center justify-between gap-4">
                  <span className="font-serif text-xl sm:text-2xl">{item.q}</span>
                  <Plus className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-open:rotate-45 dark:text-zinc-400" />
                </summary>
                <p className="mt-2.5 text-sm text-zinc-600 dark:text-zinc-400">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="studio-grid-bg border-t border-zinc-200 bg-zinc-50 py-24 text-zinc-950 dark:border-zinc-800 dark:bg-[#111113] dark:text-zinc-50 sm:py-32">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <span className="inline-flex rounded-full border border-zinc-300 bg-white px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            TECTONIC STUDIO
          </span>

          <h2 className="mt-7 font-serif text-4xl leading-[1.04] sm:text-5xl lg:text-6xl">
            Stop writing glue code. Start orchestrating{' '}
            <em className="italic text-zinc-500 dark:text-zinc-400">governed agent teams.</em>
          </h2>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={DEPLOYED_PRODUCT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.1em] text-zinc-50 transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <span>Launch Tectonic Studio</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={API_DOCS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.1em] text-zinc-950 hover:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:border-zinc-400"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>View Docs</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
