import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { DEPLOYED_PRODUCT_URL } from '../config/siteConfig'
import { INSIDE_TECTONIC_CARDS } from '../data/siteContent'

gsap.registerPlugin(ScrollTrigger)

export function InsideTectonicSection({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const [scrollPct, setScrollPct] = useState(12.5)
  const [activeCardIdx, setActiveCardIdx] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track || reducedMotion) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 140)
      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(Math.abs(getScrollAmount()), 1600)}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setScrollPct(Math.round(self.progress * 100))
            setActiveCardIdx(
              Math.min(
                Math.floor(self.progress * INSIDE_TECTONIC_CARDS.length),
                INSIDE_TECTONIC_CARDS.length - 1,
              ),
            )
          },
        },
      })
    })

    return () => mm.revert()
  }, [reducedMotion])

  return (
    <section
      id="inside-tectonic"
      ref={sectionRef}
      aria-labelledby="inside-tectonic-heading"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-y border-zinc-200 bg-zinc-100 py-20 text-zinc-950 dark:border-zinc-800 dark:bg-[#111113] dark:text-zinc-50"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-end justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
            INSIDE TECTONIC · 01–08
          </span>
          <h2
            id="inside-tectonic-heading"
            className="mt-3 font-serif text-4xl leading-none tracking-[-0.02em] sm:text-5xl lg:text-6xl"
          >
            Engineered inside every <em className="italic text-zinc-500 dark:text-zinc-400">build turn.</em>
          </h2>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="font-bold">{INSIDE_TECTONIC_CARDS[activeCardIdx].num}</span>
          <span className="text-zinc-500 dark:text-zinc-400">/ 08</span>
        </div>
      </div>

      {/* Horizontal Card Track */}
      <div className="my-auto overflow-x-auto px-5 py-8 sm:px-8 lg:overflow-visible lg:px-12">
        <div ref={trackRef} className="flex w-max gap-6">
          {INSIDE_TECTONIC_CARDS.map((card) => (
            <article
              key={card.num}
              className="relative flex w-[310px] shrink-0 flex-col justify-between overflow-hidden rounded-[24px] border border-zinc-200 bg-white p-7 text-zinc-950 transition-all duration-300 hover:-translate-y-1.5 hover:border-zinc-400 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:border-zinc-600 sm:w-[370px]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 right-3 select-none font-serif text-7xl italic leading-none opacity-[0.06]"
              >
                {card.ghost}
              </span>

              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-4xl leading-none text-zinc-950 dark:text-zinc-50">
                    {card.num}
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                    STEP {card.num}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-3xl leading-tight">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {card.summary}
                </p>
              </div>

              <div className="relative z-10 mt-8">
                <div className="flex flex-wrap gap-1.5">
                  {card.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[10px] font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <a
                  href={DEPLOYED_PRODUCT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold underline underline-offset-4 hover:opacity-75"
                >
                  <span>SEE IT LIVE</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom Thin Progress Bar */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
            HORIZONTAL SCROLL · 01–08
          </span>
          <div className="h-[2px] flex-1 bg-zinc-200 dark:bg-zinc-800">
            <div
              className="h-full bg-zinc-950 transition-[width] duration-150 dark:bg-zinc-50"
              style={{ width: `${Math.max(scrollPct, 10)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
