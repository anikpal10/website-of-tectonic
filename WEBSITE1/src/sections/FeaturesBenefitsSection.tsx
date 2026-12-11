import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  BENEFITS_TRACK_2,
  FEATURES_TRACK_1,
  THIRTY_ONE_MODULES_CHIPS,
} from '../data/siteContent'

gsap.registerPlugin(ScrollTrigger)

export function FeaturesBenefitsSection({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const track1Ref = useRef<HTMLDivElement | null>(null)
  const track2Ref = useRef<HTMLDivElement | null>(null)
  const [pct, setPct] = useState(15)

  useEffect(() => {
    const section = sectionRef.current
    const t1 = track1Ref.current
    const t2 = track2Ref.current
    if (!section || !t1 || !t2 || reducedMotion) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const dist1 = () => -(t1.scrollWidth - window.innerWidth + 140)
      const dist2 = () => -(t2.scrollWidth - window.innerWidth + 140)

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(Math.abs(dist1()), 1650)}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          onUpdate: (self) => setPct(Math.round(self.progress * 100)),
        },
      })

      tl.to(t1, { x: dist1, ease: 'none' }, 0)
      tl.to(t2, { x: dist2, ease: 'none' }, 0)
    })

    return () => mm.revert()
  }, [reducedMotion])

  return (
    <section
      id="features-benefits"
      ref={sectionRef}
      aria-labelledby="features-benefits-heading"
      className="studio-grid-bg relative flex min-h-screen flex-col justify-between overflow-hidden bg-zinc-100 py-16 text-zinc-950 dark:bg-[#09090B] dark:text-zinc-50"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-end justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
            FEATURES &amp; BENEFITS · TWO TRACKS
          </span>
          <h2
            id="features-benefits-heading"
            className="mt-2 font-serif text-4xl leading-none sm:text-5xl"
          >
            Governed features. <em className="italic text-zinc-500 dark:text-zinc-400">Real velocity.</em>
          </h2>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
          6 FEATURES + 5 BENEFITS + 31 MODULES
        </span>
      </div>

      {/* Two Synchronized Horizontal Tracks */}
      <div className="my-auto space-y-6 overflow-x-auto px-5 py-4 sm:px-8 lg:overflow-visible lg:px-12">
        {/* Track 1: 6 Core Features */}
        <div ref={track1Ref} className="flex w-max gap-5">
          {FEATURES_TRACK_1.map((feat) => (
            <article
              key={feat.title}
              className="flex w-[300px] shrink-0 flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-400 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600 sm:w-[350px]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                    {feat.tag}
                  </span>
                  <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[9px] font-bold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200">
                    {feat.chip}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl">{feat.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {feat.summary}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Track 2: 5 One-Line Benefits + 31 Platform Modules Counter Card */}
        <div ref={track2Ref} className="flex w-max items-stretch gap-5">
          {BENEFITS_TRACK_2.map((benefit, idx) => (
            <article
              key={benefit}
              className="flex w-[260px] shrink-0 flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-950 transition-all hover:-translate-y-1 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 sm:w-[290px]"
            >
              <span className="font-mono text-[10px] font-bold uppercase text-zinc-500 dark:text-zinc-400">
                BENEFIT 0{idx + 1}
              </span>
              <h3 className="mt-3 font-serif text-2xl leading-snug">{benefit}</h3>
            </article>
          ))}

          {/* 31 Platform Modules Counter & Chip Cloud */}
          <article className="flex w-[440px] shrink-0 flex-col justify-between rounded-2xl border border-zinc-300 bg-white p-6 text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 sm:w-[540px]">
            <div className="flex items-baseline justify-between">
              <h3 className="font-serif text-3xl">
                <span className="underline decoration-2 underline-offset-4">31</span> platform modules
              </h3>
              <span className="font-mono text-[10px] font-bold uppercase text-zinc-500 dark:text-zinc-400">
                ENTERPRISE CORE
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {THIRTY_ONE_MODULES_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[10px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                >
                  {chip}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>

      {/* Bottom Thin Progress Bar */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
            FEATURES &amp; BENEFITS TRACK
          </span>
          <div className="h-[2px] flex-1 bg-zinc-200 dark:bg-zinc-800">
            <div
              className="h-full bg-zinc-950 transition-[width] duration-150 dark:bg-zinc-50"
              style={{ width: `${Math.max(pct, 10)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
