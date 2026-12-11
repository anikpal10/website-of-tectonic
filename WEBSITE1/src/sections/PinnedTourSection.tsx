import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  Play,
  RotateCcw,
  ShieldAlert,
  Square,
  X,
} from 'lucide-react'
import {
  SCENARIO_SEQUENCE,
  TOUR_MODULES,
  TRI_ROUTE_OPTIONS,
  type CampusZoneId,
  type LegendStatus,
} from '../data/campusTourData'
import { SECTION_2_SLIDES } from '../data/siteContent'
import { DEPLOYED_PRODUCT_URL } from '../config/siteConfig'
import type { StudioTheme } from '../hooks/useStudioTheme'
import type { CampusCameraRequest } from '../components/DigitalCampus3D/CampusCanvas'
import { Campus2DFallback } from '../components/DigitalCampus3D/Campus2DFallback'
import { CampusLoadingOverlay } from '../components/DigitalCampus3D/CampusLoadingOverlay'
import { WebGlErrorBoundary } from '../components/IsometricWorld/WebGlErrorBoundary'
import { cn } from '../utils/classNames'

gsap.registerPlugin(ScrollTrigger)

const CampusCanvas = lazy(() => import('../components/DigitalCampus3D/CampusCanvas'))

type PinnedTourSectionProps = {
  theme: StudioTheme
  scenarioStepIndex: number | null
  isScenarioPlaying: boolean
  onPlayScenario: () => void
  onStopScenario: () => void
  reducedMotion: boolean
  isMobile: boolean
}

const LEGEND_ITEMS: readonly { id: LegendStatus | 'courier-d' | 'courier-m'; label: string }[] = [
  { id: 'active', label: 'Active highlight & link' },
  { id: 'thinking', label: 'Thinking' },
  { id: 'calling-tool', label: 'Calling tool' },
  { id: 'ready', label: 'Ready' },
  { id: 'error', label: 'Error' },
  { id: 'courier-d', label: 'Courier–delegation' },
  { id: 'courier-m', label: 'Courier–module call' },
] as const

export function PinnedTourSection({
  theme,
  scenarioStepIndex,
  isScenarioPlaying,
  onPlayScenario,
  onStopScenario,
  reducedMotion,
  isMobile,
}: PinnedTourSectionProps) {
  const pinContainerRef = useRef<HTMLElement | null>(null)
  const touchStartX = useRef<number | null>(null)

  const [slideIdx, setSlideIdx] = useState(0)
  const [campusReady, setCampusReady] = useState(false)
  const [showOverlay, setShowOverlay] = useState(true)
  const [hoveredZone, setHoveredZone] = useState<CampusZoneId | null>(null)
  const [selectedDrawerZone, setSelectedDrawerZone] = useState<CampusZoneId | null>(null)
  const [triRouteId, setTriRouteId] = useState<'A' | 'B' | 'C'>('C')
  const [cameraRequest, setCameraRequest] = useState<CampusCameraRequest>({
    nonce: 0,
    zone: SECTION_2_SLIDES[0].id,
  })

  const currentSlide = SECTION_2_SLIDES[slideIdx] ?? SECTION_2_SLIDES[0]
  const currentScenario =
    scenarioStepIndex !== null ? SCENARIO_SEQUENCE[scenarioStepIndex] ?? null : null

  const activeZone: CampusZoneId = currentScenario ? currentScenario.zone : currentSlide.id
  const activeLegendStatus: LegendStatus = currentScenario ? currentScenario.status : 'active'

  const goSlide = useCallback((nextIdx: number) => {
    const safeIdx = (nextIdx + SECTION_2_SLIDES.length) % SECTION_2_SLIDES.length
    setSlideIdx(safeIdx)
    setCameraRequest((prev) => ({ nonce: prev.nonce + 1, zone: SECTION_2_SLIDES[safeIdx].id }))
  }, [])

  const handleZoneSelect = useCallback((zone: CampusZoneId) => {
    setSelectedDrawerZone(zone)
    setCameraRequest((prev) => ({ nonce: prev.nonce + 1, zone }))
    const slideMatch = SECTION_2_SLIDES.findIndex((s) => s.id === zone)
    if (slideMatch >= 0) {
      setSlideIdx(slideMatch)
    }
  }, [])

  const handleResetView = useCallback(() => {
    onStopScenario()
    setSelectedDrawerZone(null)
    setCameraRequest((prev) => ({ nonce: prev.nonce + 1, zone: 'center' }))
  }, [onStopScenario])

  useEffect(() => {
    const container = pinContainerRef.current
    if (!container || reducedMotion) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: '+=2200',
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          if (isScenarioPlaying) return
          const next = Math.min(
            Math.floor(self.progress * SECTION_2_SLIDES.length),
            SECTION_2_SLIDES.length - 1,
          )
          setSlideIdx((prev) => {
            if (prev === next) return prev
            setCameraRequest((req) => ({
              nonce: req.nonce + 1,
              zone: SECTION_2_SLIDES[next].id,
            }))
            return next
          })
        },
      })
    })

    return () => mm.revert()
  }, [isScenarioPlaying, reducedMotion])

  useEffect(() => {
    if (!currentScenario) return
    const timer = window.setTimeout(() => {
      setCameraRequest((prev) => ({ nonce: prev.nonce + 1, zone: currentScenario.zone }))
    }, 15)
    return () => window.clearTimeout(timer)
  }, [currentScenario])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = pinContainerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      if (rect.top > window.innerHeight * 0.5 || rect.bottom < window.innerHeight * 0.3) return
      if (e.key === 'ArrowRight') goSlide(slideIdx + 1)
      if (e.key === 'ArrowLeft') goSlide(slideIdx - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goSlide, slideIdx])

  const progressPct = Math.round(((slideIdx + 1) / SECTION_2_SLIDES.length) * 100)
  const radius = 34
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - currentSlide.ringPercent / 100)
  const activeTriRoute = TRI_ROUTE_OPTIONS.find((r) => r.id === triRouteId) ?? TRI_ROUTE_OPTIONS[2]
  const drawerModule =
    selectedDrawerZone && selectedDrawerZone !== 'center'
      ? TOUR_MODULES.find((m) => m.id === selectedDrawerZone) ?? null
      : null
  const hoveredModule =
    hoveredZone && hoveredZone !== 'center'
      ? TOUR_MODULES.find((m) => m.id === hoveredZone) ?? null
      : null

  return (
    <section
      id="tour"
      ref={pinContainerRef}
      aria-label="Pinned 3D Tectonic Tour"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-zinc-50 text-zinc-950 dark:bg-[#09090B] dark:text-zinc-50"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return
        const diff = e.changedTouches[0]?.clientX - touchStartX.current
        if (Math.abs(diff) > 55) {
          goSlide(diff < 0 ? slideIdx + 1 : slideIdx - 1)
        }
        touchStartX.current = null
      }}
    >
      {/* Background 3D Scene */}
      <div className="absolute inset-0 z-0">
        {!isMobile ? <CampusLoadingOverlay ready={campusReady} /> : null}
        {isMobile ? (
          <Campus2DFallback activeZone={activeZone} onSelectZone={handleZoneSelect} />
        ) : (
          <WebGlErrorBoundary
            fallback={<Campus2DFallback activeZone={activeZone} onSelectZone={handleZoneSelect} />}
          >
            <Suspense fallback={null}>
              <CampusCanvas
                theme={theme}
                activeZone={activeZone}
                hoveredZone={hoveredZone}
                cameraRequest={cameraRequest}
                scenarioCourierMode={currentScenario?.courierMode ?? null}
                hasErrorState={activeLegendStatus === 'error'}
                showLabels
                reducedMotion={reducedMotion}
                isMobile={false}
                onHover={setHoveredZone}
                onSelect={handleZoneSelect}
                onReady={() => setCampusReady(true)}
              />
            </Suspense>
          </WebGlErrorBoundary>
        )}
      </div>

      {/* Giant Faded GHOST WORD */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex select-none items-center justify-center overflow-hidden"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={currentSlide.ghostWord}
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: theme === 'dark' ? 0.055 : 0.06, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="font-serif text-[7rem] italic leading-none text-zinc-950 dark:text-zinc-50 sm:text-[12rem] lg:text-[15rem]"
          >
            {currentSlide.ghostWord}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Top HUD Controls */}
      <div className="pointer-events-none relative z-20 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 pt-24 sm:px-8 lg:px-12">
        <div className="pointer-events-auto flex items-center gap-3">
          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset camera view to center office"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 bg-white/92 text-zinc-950 backdrop-blur-md transition-colors hover:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900/92 dark:text-zinc-50 dark:hover:border-zinc-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em]">
            <span className="h-2 w-2 rounded-full bg-zinc-950 dark:bg-zinc-50" aria-hidden="true" />
            TECTONIC
          </span>

          {hoveredModule ? (
            <div className="hidden rounded-full border border-zinc-300 bg-white/95 px-3 py-1 font-mono text-[10px] text-zinc-800 backdrop-blur-md dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200 sm:block">
              {hoveredModule.index} · {hoveredModule.pillLabel.replace('● ', '')} — Click for
              details
            </div>
          ) : null}
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={isScenarioPlaying ? onStopScenario : onPlayScenario}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] backdrop-blur-md transition-colors',
              isScenarioPlaying
                ? 'border-zinc-950 bg-zinc-950 text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950'
                : 'border-zinc-300 bg-white/90 text-zinc-950 hover:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-50 dark:hover:border-zinc-400',
            )}
          >
            {isScenarioPlaying ? <Square className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{isScenarioPlaying ? 'Stop Scenario' : 'Play a scenario'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowOverlay((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white/90 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-900 backdrop-blur-md hover:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:border-zinc-400"
          >
            <Layers className="h-3 w-3" aria-hidden="true" />
            <span>{showOverlay ? 'Free Orbit' : 'Show Slide'}</span>
          </button>

          <button
            type="button"
            onClick={handleResetView}
            className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-white/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-900 backdrop-blur-md hover:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:border-zinc-400"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset view</span>
          </button>
        </div>
      </div>

      {/* Main 3-Slide Showcase Overlay */}
      {showOverlay ? (
        <div className="pointer-events-none relative z-20 mx-auto my-auto grid w-full max-w-[1440px] items-center gap-6 px-5 py-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          {/* LEFT SLIDE CARD */}
          <div className="pointer-events-auto lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="rounded-[24px] border border-zinc-200 bg-white/94 p-6 text-zinc-950 shadow-2xl backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/94 dark:text-zinc-50 sm:p-7"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-serif text-4xl leading-none text-zinc-950 dark:text-zinc-50 sm:text-5xl">
                    {currentSlide.counter}
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                    {currentSlide.categoryTag}
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-3xl leading-[1.06] sm:text-4xl">
                  {currentSlide.line1}
                  <br />
                  <em className="italic text-zinc-500 dark:text-zinc-400">
                    {currentSlide.accentWord}
                  </em>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {currentSlide.description}
                </p>

                {currentSlide.routes ? (
                  <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="flex gap-1.5">
                      {TRI_ROUTE_OPTIONS.map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => setTriRouteId(r.id)}
                          className={cn(
                            'flex-1 rounded-lg px-2 py-1 font-mono text-[10px] font-bold transition-colors',
                            triRouteId === r.id
                              ? 'bg-zinc-950 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950'
                              : 'bg-zinc-200/70 text-zinc-600 hover:text-zinc-950 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100',
                          )}
                        >
                          {r.code}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 font-mono text-[10px] text-zinc-700 dark:text-zinc-300">
                      {activeTriRoute.title}: {activeTriRoute.steps.join(' → ')}
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {currentSlide.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[10px] font-semibold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between border-t border-zinc-200 pt-4 font-mono text-xs font-semibold dark:border-zinc-800">
                  <span>{currentSlide.statRow}</span>
                  <a
                    href={DEPLOYED_PRODUCT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold underline underline-offset-4 hover:opacity-75"
                  >
                    <span>SEE IT LIVE</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center Scenario Banner */}
          <div className="hidden lg:col-span-4 lg:flex lg:items-end lg:justify-center">
            {currentScenario ? (
              <div className="pointer-events-auto rounded-2xl border border-zinc-300 bg-white/95 px-4 py-3 text-center shadow-lg backdrop-blur-md dark:border-zinc-700 dark:bg-zinc-900/95">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-zinc-950 dark:text-zinc-50">
                  {currentScenario.status === 'error' ? (
                    <ShieldAlert className="h-3.5 w-3.5" />
                  ) : null}
                  <span>{currentScenario.label}</span>
                </span>
                <p className="mt-1 font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                  {currentScenario.log}
                </p>
              </div>
            ) : null}
          </div>

          {/* RIGHT STAT RING + MODULES INDEX */}
          <div className="pointer-events-auto flex flex-col gap-3 lg:col-span-3">
            <div className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white/92 p-4 shadow-sm backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/92">
              <div className="relative h-20 w-20 shrink-0">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 84 84">
                  <circle
                    cx="42"
                    cy="42"
                    r={radius}
                    fill="none"
                    className="stroke-zinc-200 dark:stroke-zinc-800"
                    strokeWidth="4.5"
                  />
                  <circle
                    cx="42"
                    cy="42"
                    r={radius}
                    fill="none"
                    className="stroke-zinc-950 transition-[stroke-dashoffset] duration-500 dark:stroke-zinc-50"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-mono text-[11px] font-bold">{currentSlide.statRingValue}</span>
                </div>
              </div>

              <div className="px-2">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                  {currentSlide.statRingLabel}
                </p>
                <p className="mt-1 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                  Campus Station
                </p>
              </div>

              <div className="hidden h-14 w-14 shrink-0 sm:block" aria-hidden="true">
                <svg viewBox="0 0 100 100" className="animate-stamp-rotate h-full w-full">
                  <defs>
                    <path
                      id="tourStampPathTheme"
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    />
                  </defs>
                  <text
                    className="fill-zinc-500 dark:fill-zinc-400"
                    fontSize="8.2"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    <textPath href="#tourStampPathTheme">
                      BUILT ON GOOGLE ADK · GOVERNED BY DESIGN ·
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white/92 p-4 shadow-sm backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/92">
              <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                MODULES
              </p>
              <div className="space-y-1">
                {SECTION_2_SLIDES.map((s, idx) => {
                  const selected = idx === slideIdx
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => goSlide(idx)}
                      className={cn(
                        'flex w-full items-center justify-between border-b py-2 text-left font-mono text-[11px]',
                        selected
                          ? 'border-zinc-950 font-bold text-zinc-950 dark:border-zinc-50 dark:text-zinc-50'
                          : 'border-zinc-200 text-zinc-500 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100',
                      )}
                    >
                      <span>{s.categoryTag}</span>
                      <span
                        className={cn(
                          'h-1.5 w-1.5 rounded-full',
                          selected ? 'bg-zinc-950 dark:bg-zinc-50' : 'bg-zinc-300 dark:bg-zinc-700',
                        )}
                      />
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Side Platform Drawer */}
      {drawerModule ? (
        <div className="pointer-events-auto absolute right-5 top-32 z-30 w-80 rounded-2xl border border-zinc-300 bg-white/95 p-5 shadow-2xl backdrop-blur-lg dark:border-zinc-700 dark:bg-zinc-900/95">
          <div className="flex items-start justify-between">
            <span className="font-mono text-[10px] font-bold uppercase text-zinc-500 dark:text-zinc-400">
              {drawerModule.index} · {drawerModule.pillLabel.replace('● ', '')}
            </span>
            <button
              type="button"
              aria-label="Close panel"
              onClick={() => setSelectedDrawerZone(null)}
              className="text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 font-serif text-2xl">{drawerModule.headlineLine1}</p>
          <p className="mt-1.5 text-xs text-zinc-600 dark:text-zinc-400">{drawerModule.keyStat}</p>
          <div className="mt-3 space-y-1 rounded-xl border border-zinc-200 bg-zinc-50 p-3 font-mono text-[10px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
            {drawerModule.miniLogs.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          <a
            href={DEPLOYED_PRODUCT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-4 py-2 font-mono text-[11px] font-bold text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <span>{drawerModule.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      ) : null}

      {/* Bottom Progress & Status Legend */}
      <div className="pointer-events-auto relative z-20 mx-auto w-full max-w-[1440px] px-5 pb-4 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-3">
          <div className="flex flex-1 items-center gap-4">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
              SCROLL TO EXPLORE THE NEXT MODULE
            </span>
            <div className="h-[2px] flex-1 bg-zinc-200 dark:bg-zinc-800">
              <div
                className="h-full bg-zinc-950 transition-[width] duration-300 dark:bg-zinc-50"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => goSlide(slideIdx - 1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-900 hover:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-400"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => goSlide(slideIdx + 1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-900 hover:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-400"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white/92 px-4 py-2 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/92">
          <div className="flex flex-wrap items-center gap-4">
            {LEGEND_ITEMS.map((item) => (
              <div
                key={item.id}
                className={cn(
                  'inline-flex items-center gap-1.5 font-mono text-[10px]',
                  item.id === activeLegendStatus
                    ? 'font-bold text-zinc-950 dark:text-zinc-50'
                    : 'text-zinc-500 dark:text-zinc-400',
                )}
              >
                {item.id === 'active' ? (
                  <span className="h-2 w-2 rounded-full bg-zinc-950 dark:bg-zinc-50" />
                ) : item.id === 'thinking' ? (
                  <span className="h-2 w-2 animate-pulse rounded-full bg-zinc-400" />
                ) : item.id === 'calling-tool' ? (
                  <span className="h-2 w-2 rounded-full border border-zinc-950 dark:border-zinc-50" />
                ) : item.id === 'ready' ? (
                  <span className="h-2 w-2 rounded-full bg-zinc-600 dark:bg-zinc-300" />
                ) : item.id === 'error' ? (
                  <span className="h-2 w-2 rotate-45 border border-zinc-950 bg-zinc-400 dark:border-zinc-50" />
                ) : item.id === 'courier-d' ? (
                  <span className="h-2 w-2 bg-zinc-950 dark:bg-zinc-50" />
                ) : (
                  <span className="h-2 w-2 border border-zinc-500 bg-transparent" />
                )}
                <span>{item.label}</span>
              </div>
            ))}
          </div>
          <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
            Orbit · Pan · Zoom · Click Any Station
          </span>
        </div>
      </div>
    </section>
  )
}
