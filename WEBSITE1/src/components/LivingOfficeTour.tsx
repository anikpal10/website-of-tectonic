'use client'

import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Box,
  Cpu,
  Image as ImageIcon,
  Map as MapIcon,
  Pause,
  Play,
  RotateCw,
  Tag,
  Terminal,
  Video,
} from 'lucide-react'
import {
  LIVING_OFFICE_CHAPTERS,
  SYNTHESIS_PIPELINE_PILLS,
  TRI_ROUTE_DETAILS,
} from '../data/tectonicData'

gsap.registerPlugin(ScrollTrigger)

const ThreeLivingOffice = dynamic(() => import('./ThreeLivingOffice'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#F1EFEA]/85 font-mono text-xs text-slate-500">
      Initializing 360° 3D Orbit...
    </div>
  ),
})

export type LivingOfficeTourHandle = {
  jumpToChapter: (idx: number) => void
}

type LivingOfficeTourProps = {
  tourRef?: React.RefObject<LivingOfficeTourHandle | null>
  autoTourActive: boolean
  onSetAutoTour: (next: boolean) => void
}

// Per-chapter 3D diorama pose angles for the Original Tectonic 3D Office
const CHAPTER_3D_POSES: readonly { rotX: number; rotY: number; rotZ: number }[] = [
  { rotX: 4, rotY: 0, rotZ: 0 }, // 01 Smart Router (center-bottom)
  { rotX: 8, rotY: -13, rotZ: -2.2 }, // 02 Requirements (mid-left)
  { rotX: 6, rotY: 14, rotZ: 2.6 }, // 03 Process Studio (far-right)
  { rotX: 11, rotY: 11, rotZ: -2 }, // 04 Memory Infrastructure (top-right)
  { rotX: 12, rotY: -6, rotZ: 1.5 }, // 05 Guardrails (top-center)
  { rotX: -5, rotY: 14, rotZ: 3 }, // 06 Tool Orchestration (bottom-right)
  { rotX: 10, rotY: -15, rotZ: -3 }, // 07 Content Studio MCP (top-left)
]

function lerpPose(progress: number) {
  const scaled = Math.max(0, Math.min(1, progress)) * (CHAPTER_3D_POSES.length - 1)
  const i = Math.min(CHAPTER_3D_POSES.length - 2, Math.floor(scaled))
  const frac = scaled - i
  const a = CHAPTER_3D_POSES[i]
  const b = CHAPTER_3D_POSES[i + 1]
  return {
    rotX: a.rotX + (b.rotX - a.rotX) * frac,
    rotY: a.rotY + (b.rotY - a.rotY) * frac,
    rotZ: a.rotZ + (b.rotZ - a.rotZ) * frac,
  }
}

export function LivingOfficeTour({
  tourRef,
  autoTourActive,
  onSetAutoTour,
}: LivingOfficeTourProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [scrollPct, setScrollPct] = useState(14)
  const [viewMode, setViewMode] = useState<'office' | '3d' | 'video' | '2d'>('office')
  const [orbit360, setOrbit360] = useState(false)
  const [zoomFocus, setZoomFocus] = useState(false)
  const [labelsMode, setLabelsMode] = useState<'active' | 'all'>('all')
  const [triRouteKey, setTriRouteKey] = useState<'A' | 'B' | 'C'>('C')
  const [scenarioPlaying, setScenarioPlaying] = useState(false)
  const [hasErrorPulse, setHasErrorPulse] = useState(false)

  const sectionRef = useRef<HTMLElement | null>(null)
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null)
  const scrollProgressRef = useRef(0)
  const officeRenderStageRef = useRef<HTMLDivElement | null>(null)
  const activeIdxRef = useRef(0)

  useEffect(() => {
    activeIdxRef.current = activeIdx
  }, [activeIdx])

  // Pinned ScrollTrigger across 01 / 07 -> 07 / 07:
  // Keeps the split [Description | Original Tectonic 3D Office] stage framed while scrolling
  // advances each description, blinks its matching part on the office, and rotates the 3D office.
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=3200',
        pin: true,
        pinSpacing: true,
        scrub: 0.45,
        anticipatePin: 1,
        refreshPriority: 2,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress

          const stage = officeRenderStageRef.current
          if (stage) {
            const pose = lerpPose(self.progress)
            stage.style.transform = `perspective(1100px) rotateX(${pose.rotX.toFixed(2)}deg) rotateY(${pose.rotY.toFixed(2)}deg) rotateZ(${pose.rotZ.toFixed(2)}deg)`
          }

          setScrollPct(Math.round(Math.max(0.06, self.progress) * 100))
          const nextIdx = Math.min(
            LIVING_OFFICE_CHAPTERS.length - 1,
            Math.floor(self.progress * LIVING_OFFICE_CHAPTERS.length),
          )
          setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx))
        },
      })

      scrollTriggerRef.current = st
      ScrollTrigger.refresh()

      return () => {
        scrollTriggerRef.current = null
        st.kill()
      }
    })

    return () => {
      mm.revert()
    }
  }, [])

  // Keep diorama rotation synced whenever switching back to Original 3D Office view or Auto Tour
  useEffect(() => {
    if (viewMode !== 'office') return
    const stage = officeRenderStageRef.current
    if (!stage) return
    const pose = CHAPTER_3D_POSES[activeIdx] ?? CHAPTER_3D_POSES[0]
    stage.style.transform = `perspective(1100px) rotateX(${pose.rotX.toFixed(2)}deg) rotateY(${pose.rotY.toFixed(2)}deg) rotateZ(${pose.rotZ.toFixed(2)}deg)`
  }, [viewMode, activeIdx])

  const applyProgressForChapter = (idx: number) => {
    const p =
      idx === 0
        ? 0.01
        : idx === LIVING_OFFICE_CHAPTERS.length - 1
          ? 0.99
          : (idx + 0.5) / LIVING_OFFICE_CHAPTERS.length
    scrollProgressRef.current = p

    const stage = officeRenderStageRef.current
    if (stage) {
      const pose = lerpPose(p)
      stage.style.transform = `perspective(1100px) rotateX(${pose.rotX.toFixed(2)}deg) rotateY(${pose.rotY.toFixed(2)}deg) rotateZ(${pose.rotZ.toFixed(2)}deg)`
    }

    return p
  }

  const jumpToChapter = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(LIVING_OFFICE_CHAPTERS.length - 1, nextIdx))
    setActiveIdx(clamped)
    const targetProgress = applyProgressForChapter(clamped)

    const st = scrollTriggerRef.current
    if (st && window.innerWidth >= 1024) {
      const targetY = st.start + (st.end - st.start) * targetProgress
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    } else {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  useImperativeHandle(tourRef, () => ({ jumpToChapter }))

  // 15-second Auto Tour (~2.1s per step 01 -> 07)
  useEffect(() => {
    if (!autoTourActive) return
    let step = activeIdxRef.current
    const interval = window.setInterval(() => {
      step += 1
      if (step >= LIVING_OFFICE_CHAPTERS.length) {
        onSetAutoTour(false)
        setActiveIdx(0)
        applyProgressForChapter(0)
        return
      }
      setActiveIdx(step)
      const p = applyProgressForChapter(step)
      const st = scrollTriggerRef.current
      if (st && window.innerWidth >= 1024) {
        window.scrollTo({ top: st.start + (st.end - st.start) * p, behavior: 'smooth' })
      }
    }, 2140)
    return () => window.clearInterval(interval)
  }, [autoTourActive, onSetAutoTour])

  // Play Scenario demonstration with Guardrails AST error -> repair pulse
  useEffect(() => {
    if (!scenarioPlaying) return
    let step = 0

    const timer = window.setInterval(() => {
      step += 1
      const target = step >= LIVING_OFFICE_CHAPTERS.length ? 6 : step
      if (step === 4) {
        setHasErrorPulse(true)
      } else {
        setHasErrorPulse(false)
      }
      setActiveIdx(target)
      const p = applyProgressForChapter(target)

      const st = scrollTriggerRef.current
      if (st && window.innerWidth >= 1024) {
        window.scrollTo({ top: st.start + (st.end - st.start) * p, behavior: 'smooth' })
      }

      if (step >= LIVING_OFFICE_CHAPTERS.length) {
        setScenarioPlaying(false)
      }
    }, 1150)

    return () => window.clearInterval(timer)
  }, [scenarioPlaying])

  const activeChapter = LIVING_OFFICE_CHAPTERS[activeIdx] ?? LIVING_OFFICE_CHAPTERS[0]
  const [hx, hy] = activeChapter.hotspot
  const activePose = CHAPTER_3D_POSES[activeIdx] ?? CHAPTER_3D_POSES[0]
  const stepLogs = LIVING_OFFICE_CHAPTERS.slice(0, activeIdx + 1)

  const render2DBlueprint = (focusIdx: number) => (
    <div className="architect-grid-bg relative flex h-full w-full items-center justify-center p-4">
      <svg
        viewBox="0 0 640 420"
        className="h-full max-h-[380px] w-full"
        aria-label="2D Interactive Tectonic Office Blueprint"
      >
        <polygon
          points="320,30 600,195 320,375 40,195"
          fill="#FFFFFF"
          fillOpacity="0.92"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        {LIVING_OFFICE_CHAPTERS.map((ch, idx) => {
          const sx = 64 + ch.hotspot[0] * 5.1
          const sy = 30 + ch.hotspot[1] * 3.5
          const isCurr = idx === focusIdx
          return (
            <g key={ch.id} onClick={() => jumpToChapter(idx)} className="cursor-pointer">
              <line
                x1="335"
                y1="245"
                x2={sx}
                y2={sy}
                stroke={isCurr ? '#F59E0B' : '#CBD5E1'}
                strokeWidth={isCurr ? 2.6 : 1.3}
                strokeDasharray={isCurr ? '5 4' : undefined}
              />
              {isCurr ? (
                <circle
                  cx={sx}
                  cy={sy}
                  r="19"
                  fill="none"
                  stroke={ch.accentHex}
                  strokeWidth="2"
                  className="animate-ping"
                />
              ) : null}
              <circle
                cx={sx}
                cy={sy}
                r={isCurr ? 12 : 8}
                fill={isCurr ? ch.accentHex : '#FFFFFF'}
                stroke={ch.accentHex}
                strokeWidth="2"
              />
              <text
                x={sx}
                y={sy - 18}
                textAnchor="middle"
                fill="#0B1120"
                fontSize="10"
                fontWeight="700"
                fontFamily="monospace"
              >
                {ch.shortLabel}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )

  return (
    <section
      id="living-office"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip border-b border-[#E2E8F0] pt-18 pb-5 lg:pt-20 lg:pb-6"
    >
      {/* Full-Bleed Tectonic 3D Office Ambient Background Behind Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <img
          src="/images/tectonic-office-clean-light.webp"
          alt=""
          className="h-full w-full scale-[1.03] object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-[#F8FAFC]/34 backdrop-blur-[1px]" />
      </div>

      {/* Top Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 border-b border-white/70 bg-white/76 px-4 pt-2 pb-3.5 backdrop-blur-md sm:px-6 lg:rounded-t-2xl lg:px-10">
        <div>
          <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#0891B2]">
            ORIGINAL TECTONIC 3D OFFICE · {activeChapter.index}
          </span>
          <h2 className="mt-0.5 font-serif text-3xl text-[#0B1120] sm:text-4xl">
            Written story beside the{' '}
            <em className="italic text-[#06B6D4]">rotating 3D office.</em>
          </h2>
        </div>

        {/* Shared HUD Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode('office')}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
              viewMode === 'office'
                ? 'bg-[#0B1120] text-[#06B6D4]'
                : 'border border-slate-200 bg-white text-slate-600'
            }`}
          >
            <ImageIcon className="h-3 w-3" />
            <span>3D Office</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('video')}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
              viewMode === 'video'
                ? 'bg-[#0B1120] text-white'
                : 'border border-slate-200 bg-white text-slate-600'
            }`}
          >
            <Video className="h-3 w-3" />
            <span>Live Demo</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('3d')}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
              viewMode === '3d'
                ? 'bg-[#0B1120] text-white'
                : 'border border-slate-200 bg-white text-slate-600'
            }`}
          >
            <Box className="h-3 w-3" />
            <span>360° 3D Orbit</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('2d')}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
              viewMode === '2d'
                ? 'bg-[#0B1120] text-white'
                : 'border border-slate-200 bg-white text-slate-600'
            }`}
          >
            <MapIcon className="h-3 w-3" />
            <span>2D Blueprint</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setScenarioPlaying(false)
              onSetAutoTour(!autoTourActive)
            }}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
              autoTourActive
                ? 'bg-[#06B6D4] text-[#0B1120]'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-[#06B6D4]'
            }`}
          >
            {autoTourActive ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>Auto Tour</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onSetAutoTour(false)
              setScenarioPlaying((prev) => {
                const next = !prev
                if (next) jumpToChapter(0)
                setHasErrorPulse(false)
                return next
              })
            }}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
              scenarioPlaying
                ? 'bg-[#8B5CF6] text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-[#8B5CF6]'
            }`}
          >
            <Activity className="h-3 w-3" />
            <span>Play Scenario</span>
          </button>

          {viewMode === 'office' ? (
            <button
              type="button"
              onClick={() => setZoomFocus((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
                zoomFocus
                  ? 'bg-[#F59E0B] text-[#0B1120]'
                  : 'border border-slate-200 bg-white text-slate-700'
              }`}
            >
              <span>{zoomFocus ? 'Focus Zoom' : 'Full Office'}</span>
            </button>
          ) : null}

          {viewMode === '3d' ? (
            <button
              type="button"
              onClick={() => setOrbit360((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
                orbit360
                  ? 'bg-[#0B1120] text-[#06B6D4]'
                  : 'border border-slate-200 bg-white text-slate-700'
              }`}
            >
              <RotateCw className="h-3 w-3" />
              <span>360° Spin</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => setLabelsMode((m) => (m === 'active' ? 'all' : 'active'))}
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-600"
          >
            <Tag className="h-3 w-3" />
            <span>{labelsMode === 'active' ? 'Active Label' : 'All Labels'}</span>
          </button>
        </div>
      </div>

      {/* Main Split Stage: Left Description Carousel (01 -> 07) | Right Rotating & Blinking Original 3D Office */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-4 py-3 sm:px-6 lg:px-10">
        <div className="grid items-stretch gap-5 rounded-3xl border border-white/80 bg-white/76 p-4 shadow-lg backdrop-blur-xl lg:grid-cols-12 lg:p-5">
          {/* LEFT SIDE: Scroll-Driven Written Story Description + Obsidian Synthesizer Log */}
          <div className="flex flex-col justify-between gap-3.5 lg:col-span-5">
            <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-white/85 bg-white/95 p-5 shadow-xs">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChapter.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-1 flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-4xl leading-none text-[#0B1120]">
                        {activeChapter.index}
                      </span>
                      <span
                        className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold"
                        style={{
                          backgroundColor: `${activeChapter.accentHex}18`,
                          color: activeChapter.accentHex,
                        }}
                      >
                        {activeChapter.badge}
                      </span>
                    </div>

                    {/* Synchronized Blinking Indicator tying Left Text -> Blinking Original Office Station */}
                    <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 font-mono text-[10px] font-bold text-[#0B1120]">
                      <span className="relative flex h-2.5 w-2.5">
                        <span
                          className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-80"
                          style={{ backgroundColor: activeChapter.accentHex }}
                        />
                        <span
                          className="relative inline-flex h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: activeChapter.accentHex }}
                        />
                      </span>
                      <span>
                        BLINKING PART: {activeChapter.shortLabel.replace('● ', '')}
                      </span>
                    </div>

                    <h3 className="mt-3 font-sans text-2xl font-bold text-[#0B1120]">
                      {activeChapter.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {activeChapter.description}
                    </p>

                    {activeIdx === 0 ? (
                      <div className="mt-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5">
                        <div className="flex gap-1.5">
                          {(['A', 'B', 'C'] as const).map((r) => (
                            <button
                              key={r}
                              type="button"
                              onClick={() => setTriRouteKey(r)}
                              className={`flex-1 rounded-lg px-2 py-1 font-mono text-[10px] font-bold transition-colors ${
                                triRouteKey === r
                                  ? 'bg-[#06B6D4] text-[#0B1120]'
                                  : 'bg-white text-slate-600 ring-1 ring-slate-200'
                              }`}
                            >
                              {TRI_ROUTE_DETAILS[r].code}
                            </button>
                          ))}
                        </div>
                        <p className="mt-1.5 font-mono text-[10.5px] text-slate-700">
                          {TRI_ROUTE_DETAILS[triRouteKey].label}:{' '}
                          {TRI_ROUTE_DETAILS[triRouteKey].flow}
                        </p>
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 font-mono text-[10px] text-slate-500">
                    <span>{activeChapter.agentHandle}</span>
                    <span className="font-semibold text-[#0B1120]">{activeChapter.agentStatus}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Obsidian Telemetry Log Card */}
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1120] p-3.5 text-white shadow-md">
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#06B6D4]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981]" />
                  ARCHITECT 3D SYNTHESIZING...
                </div>
                <span className="font-mono text-[9.5px] text-slate-400">
                  {activeChapter.agentHandle}
                </span>
              </div>

              <div className="mt-2 flex flex-wrap gap-1">
                {SYNTHESIS_PIPELINE_PILLS.map((pill, pIdx) => {
                  const done = pIdx <= activeIdx
                  const curr = pIdx === activeIdx
                  return (
                    <span
                      key={pill}
                      className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold ${
                        curr
                          ? 'animate-pulse bg-[#F59E0B]/25 text-[#F59E0B] ring-1 ring-[#F59E0B]'
                          : done
                            ? 'bg-[#10B981]/20 text-[#10B981]'
                            : 'bg-white/5 text-slate-500'
                      }`}
                    >
                      {pill}
                    </span>
                  )
                })}
              </div>

              <div className="mt-2 space-y-0.5 font-mono text-[10px] text-slate-300">
                {stepLogs.slice(-2).map((l) => (
                  <div key={l.id} className="truncate">
                    <Terminal className="mr-1 inline h-2.5 w-2.5 text-[#06B6D4]" />
                    {l.logLine}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Rotating & Blinking Original Tectonic 3D Office */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#ECEAE4] shadow-md lg:col-span-7">
            <div className="architect-grid-bg relative flex h-[340px] w-full flex-1 items-center justify-center overflow-hidden p-4 sm:h-[430px] sm:p-5">
              {viewMode === 'office' ? (
                <div
                  ref={officeRenderStageRef}
                  className="relative h-full w-full overflow-hidden rounded-2xl border border-slate-300/90 bg-[#ECEAE4] shadow-2xl ring-2 ring-white/90 will-change-transform"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div
                    className="relative h-full w-full transition-transform duration-700 ease-out"
                    style={{
                      transformOrigin: `${hx}% ${hy}%`,
                      transform: zoomFocus ? 'scale(1.22)' : 'scale(1)',
                    }}
                  >
                    <img
                      src="/images/tectonic-office-clean-light.webp"
                      alt={`Original Tectonic 3D Office highlighting ${activeChapter.title}`}
                      className="h-full w-full object-cover object-center"
                    />

                    {/* Soft Radial Dim Spotlight centering eye on Blinking Part */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-all duration-500"
                      style={{
                        background: `radial-gradient(circle 19% at ${hx}% ${hy}%, transparent 0%, rgba(11, 17, 32, 0.22) 100%)`,
                      }}
                    />

                    {/* Blinking Concentric Beacon Zone Highlight over Active Station */}
                    <div
                      aria-hidden="true"
                      style={{ left: `${hx}%`, top: `${hy}%` }}
                      className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
                    >
                      <span
                        className="absolute -inset-9 animate-ping rounded-full opacity-45"
                        style={{ backgroundColor: hasErrorPulse ? '#EF4444' : activeChapter.accentHex }}
                      />
                      <span
                        className="animate-station-blink block h-14 w-14 rounded-full border-2 shadow-lg"
                        style={{
                          borderColor: hasErrorPulse ? '#EF4444' : activeChapter.accentHex,
                          backgroundColor: `${hasErrorPulse ? '#EF4444' : activeChapter.accentHex}33`,
                        }}
                      />
                    </div>

                    {/* Dotted Conduit Beam from Central Orchestrator Desk to Blinking Wing */}
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                    >
                      <line
                        x1="53"
                        y1="63"
                        x2={hx}
                        y2={hy}
                        stroke={hasErrorPulse ? '#EF4444' : '#F59E0B'}
                        strokeWidth="0.75"
                        strokeDasharray="1.5 1.5"
                      />
                    </svg>

                    {LIVING_OFFICE_CHAPTERS.map((pin, pIdx) => {
                      const isPinActive = pIdx === activeIdx
                      if (labelsMode === 'active' && !isPinActive) return null
                      const dotColor = isPinActive && hasErrorPulse ? '#EF4444' : pin.accentHex

                      return (
                        <button
                          key={pin.id}
                          type="button"
                          onClick={() => jumpToChapter(pIdx)}
                          style={{ left: `${pin.hotspot[0]}%`, top: `${pin.hotspot[1]}%` }}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-bold shadow-md backdrop-blur-md transition-all ${
                            isPinActive
                              ? 'animate-station-blink z-30 border-[#F59E0B] bg-[#0B1120] text-white'
                              : 'z-20 border-slate-300/90 bg-white/80 text-slate-700 hover:bg-white'
                          }`}
                        >
                          <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                            {isPinActive ? (
                              <span
                                className="absolute inline-flex h-5 w-5 animate-ping rounded-full opacity-80"
                                style={{ backgroundColor: dotColor }}
                              />
                            ) : null}
                            <span
                              className="relative h-2 w-2 rounded-full"
                              style={{ backgroundColor: dotColor }}
                            />
                          </span>
                          <span>{pin.shortLabel.replace('● ', '')}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ) : viewMode === 'video' ? (
                <video
                  src="/videos/tectonic-office-3d.mp4"
                  poster="/images/tectonic-office-clean-light.webp"
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="h-full w-full rounded-xl object-cover"
                />
              ) : viewMode === '3d' ? (
                <ThreeLivingOffice
                  activeIdx={activeIdx}
                  scrollProgressRef={scrollProgressRef}
                  orbit360={orbit360}
                  labelsMode={labelsMode}
                  hasErrorPulse={hasErrorPulse}
                  onSelectStation={jumpToChapter}
                  fallback2D={render2DBlueprint(activeIdx)}
                />
              ) : (
                render2DBlueprint(activeIdx)
              )}

              {/* Bottom-Left Focus Badge + Live Angle Telemetry Inside Frame */}
              <div className="pointer-events-none absolute bottom-5 left-5 z-30 flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/95 px-3 py-1 font-mono text-[10px] font-semibold text-[#0B1120] shadow-sm backdrop-blur">
                <span
                  className="h-2 w-2 animate-ping rounded-full"
                  style={{ backgroundColor: activeChapter.accentHex }}
                />
                <span>
                  {activeChapter.index} · {activeChapter.title}
                </span>
                {viewMode === 'office' ? (
                  <span className="hidden text-slate-500 sm:inline">
                    · YAW {activePose.rotY > 0 ? `+${activePose.rotY}` : activePose.rotY}°
                  </span>
                ) : null}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] bg-white px-4 py-2 font-mono text-[9.5px] text-slate-600">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 animate-ping rounded-full bg-[#F59E0B]" />
                  Blinking active part
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
                  Calling tool
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                  Ready
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 bg-[#06B6D4]" />
                  Courier - delegation
                </span>
              </div>
              <span className="hidden items-center gap-1 sm:inline-flex">
                <Cpu className="h-3 w-3 text-[#10B981]" />5 agents · 1 serving
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Stepper & Progress Rail */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-white/70 bg-white/76 px-4 pt-3 pb-2 backdrop-blur-md sm:px-6 lg:rounded-b-2xl lg:px-10">
        <div className="flex flex-wrap items-center gap-1">
          {LIVING_OFFICE_CHAPTERS.map((ch, idx) => {
            const isCurr = idx === activeIdx
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(idx)}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold transition-colors ${
                  isCurr
                    ? 'bg-[#0B1120] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B1120]'
                }`}
              >
                {isCurr ? (
                  <span
                    className="h-1.5 w-1.5 animate-ping rounded-full"
                    style={{ backgroundColor: ch.accentHex }}
                  />
                ) : null}
                <span>0{idx + 1}</span>
              </button>
            )
          })}
        </div>

        <div className="flex min-w-[200px] flex-1 items-center gap-3">
          <span className="hidden font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-600 md:inline">
            SCROLL TO BLINK EACH PART &amp; ROTATE ORIGINAL 3D OFFICE
          </span>
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-[#06B6D4] transition-[width] duration-150"
              style={{
                width: `${Math.max(
                  scrollPct,
                  Math.round(((activeIdx + 1) / LIVING_OFFICE_CHAPTERS.length) * 100),
                )}%`,
              }}
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Previous chapter"
            onClick={() => jumpToChapter(activeIdx - 1)}
            disabled={activeIdx === 0}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-slate-700 hover:border-[#06B6D4] disabled:opacity-40"
          >
            <ArrowLeft className="h-3 w-3" />
          </button>
          <button
            type="button"
            aria-label="Next chapter"
            onClick={() => jumpToChapter(activeIdx + 1)}
            disabled={activeIdx === LIVING_OFFICE_CHAPTERS.length - 1}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-slate-700 hover:border-[#06B6D4] disabled:opacity-40"
          >
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </section>
  )
}
