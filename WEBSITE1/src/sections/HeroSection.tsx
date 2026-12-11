import { ArrowDown, ArrowUpRight, Play } from 'lucide-react'
import { DEPLOYED_PRODUCT_URL } from '../config/siteConfig'
import type { StudioTheme } from '../hooks/useStudioTheme'

type HeroSectionProps = {
  theme: StudioTheme
  reducedMotion: boolean
  isMobile: boolean
  onStartScenario: () => void
}

export function HeroSection({
  theme: _theme,
  reducedMotion,
  isMobile: _isMobile,
  onStartScenario,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-zinc-50 pt-28 pb-10 text-zinc-950 dark:bg-[#09090B] dark:text-zinc-50"
    >
      {/* Full-screen hero image using the original Tectonic office visual */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <img
          src="/assets/images/tectonic-office-3d-light.webp"
          alt="Tectonic Studio isometric office showing central workstations, memory platforms, process studio, and tool orchestration"
          className="h-full w-full object-cover object-center opacity-95"
        />
        <div className="absolute inset-0 bg-zinc-50/16 dark:bg-[#09090B]/32" />
      </div>

      {/* Contrast veil adapting across Light & Dark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-zinc-50 via-zinc-50/88 to-zinc-50/45 dark:from-[#09090B] dark:via-[#09090B]/82 dark:to-[#09090B]/38"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-zinc-50 via-transparent to-zinc-50/18 dark:from-[#09090B] dark:via-transparent dark:to-[#09090B]/18"
      />

      <div className="relative z-20 mx-auto my-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white/90 px-4 py-1.5 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/90">
            <span className="h-2 w-2 rounded-full bg-zinc-950 dark:bg-zinc-50" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-700 dark:text-zinc-300">
              Built on Google ADK
            </span>
          </div>

          <h1 className="mt-7 font-serif text-[2.9rem] leading-[1.03] tracking-[-0.02em] sm:text-[4.25rem] lg:text-[5rem]">
            Describe an Agent. Tectonic Builds, Verifies and{' '}
            <em className="italic text-zinc-500 dark:text-zinc-400">Governs</em> It.
          </h1>

          <p className="mt-5 text-lg font-medium text-zinc-600 dark:text-zinc-400 sm:text-xl">
            Plain English in. Governed multi-agent systems out.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={DEPLOYED_PRODUCT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.1em] text-zinc-50 shadow-lg transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <span>Launch Tectonic Studio</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#tour"
              onClick={() => onStartScenario()}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white/90 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-zinc-950 transition-colors hover:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-50 dark:hover:border-zinc-400"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Play a scenario</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Hint */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#tour"
          className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
          From Natural Language to Governed Multi-Agent Systems — In One Turn.
        </span>
      </div>
    </section>
  )
}
