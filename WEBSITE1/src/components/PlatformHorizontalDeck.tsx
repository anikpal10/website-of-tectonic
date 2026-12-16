'use client'

import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Cpu,
  CreditCard,
  FolderTree,
  KeyRound,
  PauseCircle,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react'
import {
  COMPARISON_ROWS,
  DISCOVERY_CHECKPOINTS,
  GENERATED_PROJECTS,
  MODEL_CATALOG,
  PRICING_PLANS,
  type CurrencyCode,
  type ShowcaseProject,
} from '../data/tectonicData'

gsap.registerPlugin(ScrollTrigger)

export type RouteModeChoice = 'tectonic-default' | 'tectonic-chosen' | 'user-chosen'

export type PlatformDeckHandle = {
  scrollToSlide: (idx: number) => void
}

type PlatformHorizontalDeckProps = {
  deckRef: React.RefObject<PlatformDeckHandle | null>
  routeMode: RouteModeChoice
  selectedModelId: string
  inspectedSlug: string | null
  onChangeRouteMode: (mode: RouteModeChoice) => void
  onSelectModel: (modelId: string) => void
  onInspectSlug: (slug: string | null) => void
  onOpenStudio: () => void
}

const SLIDE_TABS = [
  { idx: 0, code: '01', label: 'Topology & Features' },
  { idx: 1, code: '02', label: 'Human-in-the-Loop' },
  { idx: 2, code: '03', label: 'Model Choosing' },
  { idx: 3, code: '04', label: 'Projects' },
  { idx: 4, code: '05', label: 'Pricing' },
] as const

const CORE_PLATFORM_FEATURES = [
  { tag: 'SAFETY', title: '0-LLM Guardrails', detail: 'Request, AST & SSRF verification before execution.' },
  { tag: 'FINOPS', title: 'Budget Guard', detail: 'Hard monthly USD limits with spend telemetry.' },
  { tag: 'RAG', title: 'Agentic RAG · 50 GB', detail: 'Multi-hop cited search across team knowledge.' },
  { tag: 'MEMORY', title: 'Shared SQLite Memory', detail: 'Persistent episodic and semantic specialist recall.' },
  { tag: 'PROMPTS', title: 'PromptOps Registry', detail: 'Versioned system instructions & A/B drafts.' },
  { tag: 'EVOLVE', title: 'Live Surgery', detail: 'Plain-English agent edits with 1-click undo.' },
] as const

const CURRENCY_CONFIG: Record<CurrencyCode, { symbol: string; multiplier: number; label: string }> = {
  USD: { symbol: '$', multiplier: 1, label: '$ USD' },
  GBP: { symbol: '£', multiplier: 0.79, label: '£ GBP' },
  INR: { symbol: '₹', multiplier: 84, label: '₹ INR' },
}

const TOPOLOGY_HUBS = [
  { x: 0.5, y: 0.52, label: 'Orchestrator' },
  { x: 0.24, y: 0.26, label: 'Intent Parser' },
  { x: 0.76, y: 0.26, label: 'Idea & Tools' },
  { x: 0.22, y: 0.76, label: 'Guardrails' },
  { x: 0.78, y: 0.76, label: 'Codegen AST' },
  { x: 0.5, y: 0.16, label: 'Agentic RAG' },
] as const

export function PlatformHorizontalDeck({
  deckRef,
  routeMode,
  selectedModelId,
  inspectedSlug,
  onChangeRouteMode,
  onSelectModel,
  onInspectSlug,
  onOpenStudio,
}: PlatformHorizontalDeckProps) {
  const [activeSlide, setActiveSlide] = useState(0)
  const [scrollPct, setScrollPct] = useState(20)

  // Slide 2: Human-in-the-Loop state
  const [aiDecideAll, setAiDecideAll] = useState(true)
  const [selectedGates, setSelectedGates] = useState<string[]>([
    'inputs_outputs',
    'guardrails_budget',
  ])

  // Slide 3: BYOK input
  const [byokKey, setByokKey] = useState('')

  // Slide 4: Copy state inside drawer
  const [copiedSlug, setCopiedSlug] = useState(false)

  // Slide 5: Pricing state
  const [currency, setCurrency] = useState<CurrencyCode>('USD')
  const [annualBilling, setAnnualBilling] = useState(false)
  const [showCompareModal, setShowCompareModal] = useState(false)

  const pinSectionRef = useRef<HTMLElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null)

  // Horizontal GSAP ScrollTrigger pinning across all 5 Platform + Pricing + Model panels
  useEffect(() => {
    const section = pinSectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const getScrollDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 64)

      const tween = gsap.to(track, {
        x: () => -getScrollDist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(getScrollDist(), 2400)}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.65,
          anticipatePin: 1,
          refreshPriority: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setScrollPct(Math.round(Math.max(0.08, self.progress) * 100))
            const nextIdx = Math.min(
              SLIDE_TABS.length - 1,
              Math.floor(self.progress * SLIDE_TABS.length),
            )
            setActiveSlide((prev) => (prev === nextIdx ? prev : nextIdx))
          },
        },
      })

      scrollTriggerRef.current = tween.scrollTrigger ?? null
      ScrollTrigger.refresh()

      return () => {
        scrollTriggerRef.current = null
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    })

    return () => {
      mm.revert()
    }
  }, [])

  // Animated Topology Canvas inside Slide 01
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const particles = Array.from({ length: 84 }, (_, i) => {
      const hub = TOPOLOGY_HUBS[i % TOPOLOGY_HUBS.length]
      const angle = (i / 84) * Math.PI * 2 * 3
      const radius = 0.045 + (i % 4) * 0.01
      return {
        tx: hub.x + Math.cos(angle) * radius,
        ty: hub.y + Math.sin(angle) * radius,
        r: i % 3 === 0 ? 3 : 2,
        isCyan: i % 2 === 0,
        phase: i * 0.45,
      }
    })

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    let rafId = 0
    const render = (timeMs: number) => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      const t = timeMs * 0.0012
      ctx.clearRect(0, 0, w, h)

      const center = TOPOLOGY_HUBS[0]
      ctx.lineWidth = 1.4
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.55)'
      TOPOLOGY_HUBS.slice(1).forEach((hub) => {
        ctx.beginPath()
        ctx.moveTo(center.x * w, center.y * h)
        ctx.lineTo(hub.x * w, hub.y * h)
        ctx.stroke()
      })

      for (const pt of particles) {
        const x = pt.tx * w + Math.sin(t + pt.phase) * 3.5
        const y = pt.ty * h + Math.cos(t + pt.phase) * 3.5
        ctx.beginPath()
        ctx.arc(x, y, pt.r, 0, Math.PI * 2)
        ctx.fillStyle = pt.isCyan ? '#06B6D4' : '#64748B'
        ctx.fill()
      }

      ctx.font = '600 10.5px monospace'
      ctx.textAlign = 'center'
      for (const hub of TOPOLOGY_HUBS) {
        const hx = hub.x * w
        const hy = hub.y * h
        ctx.beginPath()
        ctx.arc(hx, hy, 6.5, 0, Math.PI * 2)
        ctx.fillStyle = '#0B1120'
        ctx.fill()
        ctx.strokeStyle = '#06B6D4'
        ctx.lineWidth = 2
        ctx.stroke()
        ctx.fillStyle = '#F8FAFC'
        ctx.fillText(hub.label, hx, hy - 12)
      }

      rafId = window.requestAnimationFrame(render)
    }

    rafId = window.requestAnimationFrame(render)
    return () => {
      window.removeEventListener('resize', resize)
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  const scrollToSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(SLIDE_TABS.length - 1, idx))
    setActiveSlide(clamped)

    const st = scrollTriggerRef.current
    if (st && window.innerWidth >= 1024) {
      const p = clamped / Math.max(1, SLIDE_TABS.length - 1)
      const targetY = st.start + (st.end - st.start) * p
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    } else {
      pinSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  useImperativeHandle(deckRef, () => ({ scrollToSlide }))

  const toggleGate = (id: string) => {
    setAiDecideAll(false)
    setSelectedGates((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const effectiveModelId =
    routeMode === 'tectonic-default'
      ? 'gemini-4-hydrogen'
      : routeMode === 'tectonic-chosen'
        ? 'gemini-4-argon'
        : selectedModelId

  const activeModel =
    MODEL_CATALOG.find((m) => m.id === effectiveModelId) ?? MODEL_CATALOG[1]
  const geminiModels = MODEL_CATALOG.filter((m) => m.provider === 'Google Gemini')
  const claudeModels = MODEL_CATALOG.filter((m) => m.provider === 'Anthropic Claude')

  const selectedProject: ShowcaseProject | null =
    GENERATED_PROJECTS.find((p) => p.slug === inspectedSlug) ?? null

  useEffect(() => {
    if (!selectedProject && !showCompareModal) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onInspectSlug(null)
        setShowCompareModal(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedProject, showCompareModal, onInspectSlug])

  const formatPlanPrice = (usdMonthly: number | null, fallback: string) => {
    if (usdMonthly === null) return fallback
    const { symbol, multiplier } = CURRENCY_CONFIG[currency]
    if (usdMonthly === 0) return `${symbol}0`
    const discounted = annualBilling ? usdMonthly * 0.8 : usdMonthly
    const raw = Math.round(discounted * multiplier)
    return `${symbol}${raw.toLocaleString()}`
  }

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopiedSlug(true)
      window.setTimeout(() => setCopiedSlug(false), 1500)
    } catch {
      setCopiedSlug(false)
    }
  }

  return (
    <>
      <section
        id="platform-suite"
        ref={pinSectionRef}
        className="relative flex min-h-screen flex-col justify-between overflow-x-clip border-b border-[#E2E8F0] pt-14 pb-4 lg:pt-16 lg:pb-5"
      >
        {/* Full-Bleed Tectonic 3D Office Background Across All Horizontal Panels */}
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

        {/* Full-Width Kinetic Typography Ticker */}
        <div className="relative z-10 w-full overflow-hidden border-y border-white/75 bg-white/75 py-2.5 backdrop-blur-md">
          <div className="animate-tectonic-ticker flex w-max items-center gap-8 whitespace-nowrap">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-8">
                <span className="font-serif text-2xl italic text-[#0B1120] sm:text-3xl">
                  PROMPT TO PRODUCTION
                </span>
                <span className="font-mono text-lg text-[#06B6D4]">✦</span>
                <span className="ticker-outline font-sans text-xl font-extrabold uppercase tracking-tight sm:text-2xl">
                  ZERO BOILERPLATE
                </span>
                <span className="font-mono text-lg text-[#06B6D4]">✦</span>
                <span className="font-serif text-2xl italic text-[#0B1120] sm:text-3xl">
                  TRI-ROUTE BRAIN
                </span>
                <span className="font-mono text-lg text-[#06B6D4]">✦</span>
                <span className="ticker-outline font-sans text-xl font-extrabold uppercase tracking-tight sm:text-2xl">
                  DETERMINISTIC GUARDRAILS
                </span>
                <span className="font-mono text-lg text-[#06B6D4]">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* Suite Top Navigation Bar */}
        <div className="relative z-10 mx-auto mt-3 flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-2.5 rounded-full border border-white/80 bg-white/80 px-3.5 py-1 shadow-2xs backdrop-blur-md">
            <span className="font-serif text-2xl leading-none text-[#0B1120] sm:text-3xl">
              {SLIDE_TABS[activeSlide]?.code} / 05
            </span>
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0891B2]">
              · {SLIDE_TABS[activeSlide]?.label}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-full border border-white/80 bg-white/84 p-1 shadow-2xs backdrop-blur-md">
            {SLIDE_TABS.map((tab) => {
              const active = activeSlide === tab.idx
              return (
                <button
                  key={tab.code}
                  type="button"
                  onClick={() => scrollToSlide(tab.idx)}
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-bold transition-all ${
                    active
                      ? 'bg-[#0B1120] text-white'
                      : 'text-slate-600 hover:text-[#0B1120]'
                  }`}
                >
                  {tab.code} {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Horizontal Side-by-Side Track: Topology + Human Loop + Model Choosing + Projects + Pricing */}
        <div className="relative z-10 my-auto w-full overflow-x-auto px-4 py-2.5 lg:overflow-hidden lg:px-10">
          <div ref={trackRef} className="flex w-max items-stretch gap-6 lg:gap-8">
            {/* PANEL 01: SCROLL-ASSEMBLED TOPOLOGY + CORE FEATURES */}
            <div className="grid w-[90vw] max-w-[1340px] shrink-0 items-stretch gap-5 rounded-3xl border border-white/80 bg-white/80 p-5 shadow-lg backdrop-blur-xl lg:grid-cols-12">
              <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1120]/90 p-5 text-white lg:col-span-6">
                <img
                  src="/images/tectonic-office-clean-dark.webp"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
                />
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#06B6D4]">
                    SCROLL-ASSEMBLED TOPOLOGY GRAPH
                  </span>
                  <span className="font-mono text-[10px] text-slate-300">
                    Deterministic multi-agent edges
                  </span>
                </div>
                <canvas ref={canvasRef} className="relative z-10 h-[260px] w-full sm:h-[310px]" />
              </div>

              <div className="flex flex-col justify-between gap-3 lg:col-span-6">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#06B6D4]">
                    01 / CORE ARCHITECTURE FEATURES
                  </span>
                  <h3 className="mt-1 font-serif text-3xl text-[#0B1120] sm:text-4xl">
                    Governed primitives built into every run.
                  </h3>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {CORE_PLATFORM_FEATURES.map((feat) => (
                    <div
                      key={feat.title}
                      className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5"
                    >
                      <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#0891B2]">
                        {feat.tag}
                      </span>
                      <div className="mt-1 font-sans text-sm font-bold text-[#0B1120]">
                        {feat.title}
                      </div>
                      <p className="mt-1 text-xs text-slate-600">{feat.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* PANEL 02: INTERACTIVE HUMAN-IN-THE-LOOP DISCOVERY */}
            <div
              id="human-loop"
              className="grid w-[90vw] max-w-[1340px] shrink-0 items-stretch gap-5 rounded-3xl border border-white/80 bg-white/80 p-5 shadow-lg backdrop-blur-xl lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between gap-3 lg:col-span-7">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#06B6D4]">
                    02 / HUMAN-IN-THE-LOOP DISCOVERY
                  </span>
                  <h3 className="mt-1 font-serif text-3xl text-[#0B1120] sm:text-4xl">
                    Step 1: Which steps do you want to{' '}
                    <em className="italic text-[#06B6D4]">decide yourself?</em>
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setAiDecideAll(true)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left transition-all ${
                    aiDecideAll
                      ? 'border-[#10B981] bg-emerald-50/80 ring-1 ring-[#10B981]/30'
                      : 'border-[#E2E8F0] bg-[#F8FAFC]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Sparkles
                      className={`h-4 w-4 shrink-0 ${
                        aiDecideAll ? 'text-[#10B981]' : 'text-slate-400'
                      }`}
                    />
                    <span className="text-xs font-bold text-[#0B1120]">
                      None: Let the AI decide everything (AI Recommended)
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase ${
                      aiDecideAll
                        ? 'bg-[#10B981] text-white'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {aiDecideAll ? 'AI AUTO' : 'ENABLE'}
                  </span>
                </button>

                <div className="grid gap-2 sm:grid-cols-2">
                  {DISCOVERY_CHECKPOINTS.map((cp) => {
                    const paused = !aiDecideAll && selectedGates.includes(cp.id)
                    return (
                      <button
                        key={cp.id}
                        type="button"
                        onClick={() => toggleGate(cp.id)}
                        className={`flex items-start gap-2.5 rounded-xl border p-2.5 text-left transition-all ${
                          paused
                            ? 'border-[#F59E0B] bg-amber-50/75'
                            : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-slate-300'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${
                            paused
                              ? 'border-[#F59E0B] bg-[#F59E0B] text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {paused ? <Check className="h-2.5 w-2.5" /> : null}
                        </span>
                        <div>
                          <div className="text-xs font-bold text-[#0B1120]">{cp.title}</div>
                          <p className="text-[10.5px] text-slate-500">{cp.description}</p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1120]/90 p-5 text-white lg:col-span-5">
                <img
                  src="/images/tectonic-office-clean-dark.webp"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
                />
                <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-[#06B6D4]">
                    <UserCheck className="h-4 w-4" />
                    <span>3D OFFICE CHECKPOINT MAP</span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-300">
                    {aiDecideAll ? '0 pauses' : `${selectedGates.length} gates`}
                  </span>
                </div>

                <div className="relative z-10 mt-3 grid gap-2">
                  {DISCOVERY_CHECKPOINTS.map((cp) => {
                    const isHumanPause = !aiDecideAll && selectedGates.includes(cp.id)
                    return (
                      <div
                        key={cp.id}
                        className={`flex items-center justify-between rounded-lg border px-3 py-2 font-mono text-[11px] ${
                          isHumanPause
                            ? 'border-[#F59E0B]/60 bg-[#F59E0B]/15 text-amber-200'
                            : 'border-white/10 bg-white/[0.04] text-slate-300'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className={`h-2 w-2 rounded-full ${
                              isHumanPause ? 'animate-pulse bg-[#F59E0B]' : 'bg-[#10B981]'
                            }`}
                          />
                          {cp.roomLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold">
                          {isHumanPause ? (
                            <>
                              <PauseCircle className="h-3 w-3 text-[#F59E0B]" />
                              HUMAN PAUSE
                            </>
                          ) : (
                            'AUTO PASS'
                          )}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* PANEL 03: TECTONIC MODEL CHOOSING (TRI-ROUTE BRAIN & BYOK) */}
            <div
              id="tri-route"
              className="flex w-[90vw] max-w-[1340px] shrink-0 flex-col justify-between gap-3.5 rounded-3xl border border-white/80 bg-white/80 p-5 shadow-lg backdrop-blur-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#06B6D4]">
                    03 / TECTONIC MODEL CHOOSING · TRI-ROUTE BRAIN
                  </span>
                  <h3 className="mt-0.5 font-serif text-3xl text-[#0B1120]">
                    Per-task routing or explicit BYOK model override.
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    { mode: 'tectonic-default' as const, label: 'Tectonic Default (Hydrogen)' },
                    { mode: 'tectonic-chosen' as const, label: 'Tectonic Chosen (Auto-Route)' },
                    { mode: 'user-chosen' as const, label: 'User Chosen (BYOK Override)' },
                  ].map((opt) => (
                    <button
                      key={opt.mode}
                      type="button"
                      onClick={() => onChangeRouteMode(opt.mode)}
                      className={`rounded-full border px-3 py-1.5 font-mono text-[10.5px] font-bold transition-all ${
                        routeMode === opt.mode
                          ? 'border-[#06B6D4] bg-[#06B6D4] text-[#0B1120]'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {routeMode === 'user-chosen' ? (
                <div className="flex items-center gap-3 rounded-xl border border-[#06B6D4]/40 bg-[#ECFEFF] px-4 py-2">
                  <KeyRound className="h-4 w-4 shrink-0 text-[#0891B2]" />
                  <input
                    type="password"
                    value={byokKey}
                    onChange={(e) => setByokKey(e.target.value)}
                    placeholder="Optional BYOK API key (sk-... or AIza...)"
                    aria-label="BYOK Override Key"
                    className="w-full bg-transparent font-mono text-xs text-[#0B1120] placeholder:text-slate-500 focus:outline-none"
                  />
                </div>
              ) : null}

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                  <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-600">
                    Google Gemini (6 models)
                  </div>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {geminiModels.map((m) => {
                      const active = activeModel.id === m.id
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            onChangeRouteMode('user-chosen')
                            onSelectModel(m.id)
                          }}
                          className={`rounded-xl border p-2.5 text-left transition-all ${
                            active
                              ? 'border-[#06B6D4] bg-white ring-1 ring-[#06B6D4]'
                              : 'border-[#E2E8F0] bg-white/80 hover:border-slate-300'
                          }`}
                        >
                          <div className="text-xs font-bold text-[#0B1120]">{m.name}</div>
                          <div className="mt-0.5 font-mono text-[9.5px] font-semibold text-[#0891B2]">
                            {m.badge}
                          </div>
                          <div className="mt-1 font-mono text-[10px] text-slate-600">{m.price}</div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                  <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-600">
                    Anthropic Claude (4 models)
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {claudeModels.map((m) => {
                      const active = activeModel.id === m.id
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            onChangeRouteMode('user-chosen')
                            onSelectModel(m.id)
                          }}
                          className={`rounded-xl border p-2.5 text-left transition-all ${
                            active
                              ? 'border-[#8B5CF6] bg-white ring-1 ring-[#8B5CF6]'
                              : 'border-[#E2E8F0] bg-white/80 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-bold text-[#0B1120]">{m.name}</span>
                            <span className="font-mono text-[9px] font-bold text-[#8B5CF6]">
                              {m.badge}
                            </span>
                          </div>
                          <div className="mt-1 font-mono text-[10px] text-slate-600">{m.price}</div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-800 bg-[#0B1120] px-5 py-3 text-white sm:grid-cols-5">
                <div>
                  <span className="block font-mono text-[9px] text-slate-400">EST. TOKENS / RUN</span>
                  <span className="font-mono text-base font-bold text-[#06B6D4]">
                    {activeModel.tokensPerRun}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-slate-400">CONTEXT WINDOW</span>
                  <span className="font-mono text-base font-bold">512k</span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-slate-400">KNOWLEDGE STORE</span>
                  <span className="font-mono text-base font-bold text-[#10B981]">50 GB</span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-slate-400">EST. LATENCY</span>
                  <span className="font-mono text-base font-bold text-[#F59E0B]">
                    {activeModel.latencyMs} ms
                  </span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="block font-mono text-[9px] text-slate-400">EST. COST</span>
                  <span className="flex items-center gap-1 font-mono text-base font-bold">
                    <Cpu className="h-3.5 w-3.5 text-[#06B6D4]" />${activeModel.costPerRun.toFixed(3)}
                  </span>
                </div>
              </div>
            </div>

            {/* PANEL 04: GENERATED PROJECTS BENTO SHOWCASE */}
            <div
              id="projects"
              className="flex w-[90vw] max-w-[1340px] shrink-0 flex-col justify-between gap-4 rounded-3xl border border-white/80 bg-white/80 p-5 shadow-lg backdrop-blur-xl"
            >
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#06B6D4]">
                    04 / GENERATED PROJECTS BENTO
                  </span>
                  <h3 className="mt-0.5 font-serif text-3xl text-[#0B1120]">
                    Synthesized multi-agent systems, ready to inspect.
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-slate-500">
                  Click any card for file tree &amp; Pydantic code
                </span>
              </div>

              <div className="grid gap-3.5 md:grid-cols-6">
                {GENERATED_PROJECTS.map((proj, idx) => {
                  const colSpan = idx < 2 ? 'md:col-span-3' : 'md:col-span-2'
                  return (
                    <button
                      key={proj.slug}
                      type="button"
                      onClick={() => onInspectSlug(proj.slug)}
                      className={`${colSpan} group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-left transition-all hover:-translate-y-0.5 hover:border-[#06B6D4] hover:bg-white hover:shadow-md`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[9.5px] font-bold text-emerald-700 ring-1 ring-[#10B981]/30">
                            <CheckCircle2 className="h-3 w-3 text-[#10B981]" />
                            Within plan
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#06B6D4]" />
                        </div>
                        <div className="mt-2.5 font-mono text-sm font-bold text-[#0B1120]">
                          {proj.slug}
                        </div>
                        <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-600">
                          {proj.summary}
                        </p>
                      </div>

                      <div className="mt-3 grid grid-cols-4 gap-1.5 border-t border-slate-200 pt-2.5 font-mono text-[10px]">
                        <div>
                          <span className="block text-[8.5px] text-slate-400">Agents</span>
                          <span className="font-bold text-[#0B1120]">{proj.agents}</span>
                        </div>
                        <div>
                          <span className="block text-[8.5px] text-slate-400">Subs</span>
                          <span className="font-bold text-[#0B1120]">{proj.subAgents}</span>
                        </div>
                        <div>
                          <span className="block text-[8.5px] text-slate-400">Tools</span>
                          <span className="font-bold text-[#06B6D4]">{proj.tools}</span>
                        </div>
                        <div>
                          <span className="block text-[8.5px] text-slate-400">Files</span>
                          <span className="font-bold text-[#8B5CF6]">{proj.files}</span>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* PANEL 05: TRANSPARENT MULTI-CURRENCY PRICING */}
            <div
              id="pricing"
              className="flex w-[90vw] max-w-[1340px] shrink-0 flex-col justify-between gap-3.5 rounded-3xl border border-white/80 bg-white/80 p-5 shadow-lg backdrop-blur-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#06B6D4]">
                    05 / PRICING · STRIPE &amp; RAZORPAY
                  </span>
                  <h3 className="mt-0.5 font-serif text-3xl text-[#0B1120]">
                    Four plans. <em className="italic text-[#06B6D4]">Zero migration.</em>
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-0.5">
                    {(['USD', 'GBP', 'INR'] as const).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setCurrency(code)}
                        className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold ${
                          currency === code ? 'bg-[#0B1120] text-white' : 'text-slate-600'
                        }`}
                      >
                        {CURRENCY_CONFIG[code].label}
                      </button>
                    ))}
                  </div>

                  <div className="inline-flex rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-0.5">
                    <button
                      type="button"
                      onClick={() => setAnnualBilling(false)}
                      className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold ${
                        !annualBilling ? 'bg-[#06B6D4] text-[#0B1120]' : 'text-slate-600'
                      }`}
                    >
                      Monthly
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnnualBilling(true)}
                      className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold ${
                        annualBilling ? 'bg-[#10B981] text-white' : 'text-slate-600'
                      }`}
                    >
                      Annual -20%
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowCompareModal(true)}
                    className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 font-mono text-[10px] font-bold text-[#0B1120] hover:border-[#06B6D4]"
                  >
                    Compare Features
                  </button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {PRICING_PLANS.map((plan) => {
                  const isBusiness = plan.id === 'business'
                  return (
                    <article
                      key={plan.id}
                      className={`flex flex-col justify-between rounded-2xl border p-4 ${
                        isBusiness
                          ? 'border-[#06B6D4] bg-[#0B1120] text-white shadow-lg ring-2 ring-[#06B6D4]/25'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0B1120]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-sans text-base font-bold">{plan.name}</span>
                          {plan.badge ? (
                            <span className="rounded-full bg-[#10B981] px-2 py-0.5 font-mono text-[9px] font-bold text-white">
                              {plan.badge}
                            </span>
                          ) : null}
                        </div>

                        <div className="mt-2.5 flex items-baseline gap-1">
                          <span className="font-serif text-4xl leading-none">
                            {formatPlanPrice(plan.usdMonthly, plan.periodLabel)}
                          </span>
                          {plan.usdMonthly !== null ? (
                            <span
                              className={`font-mono text-[10px] ${
                                isBusiness ? 'text-slate-400' : 'text-slate-500'
                              }`}
                            >
                              {plan.usdMonthly === 0 ? '/ 7d' : '/ mo'}
                            </span>
                          ) : null}
                        </div>

                        <p
                          className={`mt-1 font-mono text-[10px] ${
                            isBusiness ? 'text-[#06B6D4]' : 'text-[#0891B2]'
                          }`}
                        >
                          {plan.tokenLimit}
                        </p>

                        <ul className="mt-3 space-y-1.5 border-t border-current/10 pt-3 text-[11px]">
                          {plan.highlights.map((feat) => (
                            <li key={feat} className="flex items-start gap-1.5">
                              <Check
                                className={`mt-0.5 h-3 w-3 shrink-0 ${
                                  isBusiness ? 'text-[#10B981]' : 'text-[#06B6D4]'
                                }`}
                              />
                              <span className={isBusiness ? 'text-slate-200' : 'text-slate-600'}>
                                {feat}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={onOpenStudio}
                        className={`mt-4 w-full rounded-xl py-2 font-mono text-[11px] font-bold transition-colors ${
                          isBusiness
                            ? 'bg-[#06B6D4] text-[#0B1120] hover:bg-[#0891B2] hover:text-white'
                            : 'border border-[#E2E8F0] bg-white text-[#0B1120] hover:border-[#06B6D4]'
                        }`}
                      >
                        {plan.id === 'enterprise' ? 'Contact Sales' : `Start ${plan.name}`}
                      </button>
                    </article>
                  )
                })}
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 font-mono text-[10.5px] text-slate-600">
                <span className="inline-flex items-center gap-2">
                  <CreditCard className="h-3.5 w-3.5 text-[#06B6D4]" />
                  Stripe &amp; Razorpay enabled across USD, GBP &amp; INR
                </span>
                <span className="hidden sm:inline">Scroll once more to explore FAQ below ↓</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Horizontal Progress Bar & Arrows */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-white/70 bg-white/75 px-4 pt-2.5 pb-2 backdrop-blur-md sm:px-6 lg:rounded-b-2xl lg:px-10">
          <div className="flex min-w-[200px] flex-1 items-center gap-3">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
              SCROLL SIDE BY SIDE (TOPOLOGY → HUMAN LOOP → MODELS → PROJECTS → PRICING)
            </span>
            <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-[#06B6D4] transition-[width] duration-150"
                style={{ width: `${Math.max(scrollPct, 16)}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous platform panel"
              onClick={() => scrollToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-slate-700 hover:border-[#06B6D4] disabled:opacity-40"
            >
              <ArrowLeft className="h-3 w-3" />
            </button>
            <button
              type="button"
              aria-label="Next platform panel"
              onClick={() => scrollToSlide(activeSlide + 1)}
              disabled={activeSlide === SLIDE_TABS.length - 1}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-slate-700 hover:border-[#06B6D4] disabled:opacity-40"
            >
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </section>

      {/* Slide-Over Project Code & File Tree Drawer */}
      {selectedProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
          onClick={() => onInspectSlug(null)}
        >
          <div
            className="flex h-full w-full max-w-2xl flex-col justify-between overflow-hidden border-l border-slate-800 bg-[#0B1120] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#10B981]">
                  ✓ Within plan · {selectedProject.agents} Agents · {selectedProject.files} Files
                </span>
                <h3
                  id="drawer-project-title"
                  className="mt-2 font-mono text-xl font-bold text-white"
                >
                  {selectedProject.slug}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onInspectSlug(null)}
                aria-label="Close project code drawer"
                className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              <p className="text-sm leading-relaxed text-slate-300">{selectedProject.summary}</p>

              <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#06B6D4]">
                  <FolderTree className="h-3.5 w-3.5" />
                  <span>Synthesized File Tree ({selectedProject.files} files)</span>
                </div>
                <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-300">
                  {selectedProject.fileTree.join('\n')}
                </pre>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/50">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                  <span className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#8B5CF6]">
                    <Code2 className="h-3.5 w-3.5" />
                    agent.py (Pydantic + Coordinator)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(selectedProject.sampleCode)}
                    className="rounded border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-white hover:bg-white/10"
                  >
                    {copiedSlug ? 'Copied!' : 'Copy snippet'}
                  </button>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-emerald-300">
                  {selectedProject.sampleCode}
                </pre>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Pricing Comparison Modal */}
      {showCompareModal ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-plans-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
          onClick={() => setShowCompareModal(false)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
              <h3 id="compare-plans-title" className="font-serif text-2xl text-[#0B1120]">
                Plan Feature Matrix
              </h3>
              <button
                type="button"
                onClick={() => setShowCompareModal(false)}
                aria-label="Close comparison table"
                className="rounded-lg border border-[#E2E8F0] bg-white p-1.5 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-x-auto p-6">
              <table className="w-full text-left font-mono text-xs">
                <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-slate-600">
                  <tr>
                    <th className="px-4 py-2.5 font-bold">Capability</th>
                    <th className="px-4 py-2.5 font-bold">Starter</th>
                    <th className="px-4 py-2.5 font-bold">Pro</th>
                    <th className="px-4 py-2.5 font-bold text-[#0891B2]">Business</th>
                    <th className="px-4 py-2.5 font-bold">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td className="px-4 py-2.5 font-sans font-semibold text-[#0B1120]">
                        {row.feature}
                      </td>
                      <td className="px-4 py-2.5 text-slate-600">{row.starter}</td>
                      <td className="px-4 py-2.5 text-slate-600">{row.pro}</td>
                      <td className="px-4 py-2.5 font-semibold text-[#0B1120]">{row.business}</td>
                      <td className="px-4 py-2.5 text-slate-600">{row.enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
