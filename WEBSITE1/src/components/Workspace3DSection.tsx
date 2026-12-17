'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Layers,
  Monitor,
  Moon,
  Network,
  Radio,
  Sun,
  Workflow,
} from 'lucide-react'
import { OFFICE_STATIONS, WORKSPACE_3D_BREAKDOWN } from '../data/landingData'

type OfficeViewMode = 'daylight' | 'obsidian' | 'topology'

type Workspace3DSectionProps = {
  theme: 'light' | 'dark'
  onOpenBlueprintModal: () => void
}

const STEP_DETAILS = [
  {
    step: '01',
    shortTitle: 'Desks',
    title: 'Main Office Desks',
    subtitle: 'Central Command & Typed Schemas',
    detail:
      'Watch the Lead Coordinator, Intent Parser, and Schema Architect sit at live workstations—lighting up as your own word prompts decompose into strict Pydantic contracts.',
    highlights: ['Alex · Lead Coordinator', 'Liam · Schema Architect', 'AST Contract Lock'],
    telemetry: '[DESK-01] alex.decompose() -> 3 specialist workflows locked in 140ms',
  },
  {
    step: '02',
    shortTitle: 'Bridges',
    title: 'Glowing Bridges & Banners',
    subtitle: 'Real-Time Delegation & FinOps Pulses',
    detail:
      'Animated telemetry bridges trace every inter-agent handoff, token throughput spike, and FinOps budget quota pulse across connected wings.',
    highlights: ['A2A Courier Packets', 'FinOps Quota Pulse', 'Zero-Drift Routing'],
    telemetry: '[BRIDGE] courier.handoff() -> 1.2k tok/s · Monthly cap at 42% ($4.20/$10)',
  },
  {
    step: '03',
    shortTitle: 'Stations',
    title: 'Five Support Stations',
    subtitle: 'Dedicated Guardrails, Memory & MCP Wings',
    detail:
      'Inspect Content Studio MCP, Guardrails & Privacy Vault, Memory & RAG Store, Process & Dual-Critic Lab, and Tool Orchestration Hub on dedicated wings.',
    highlights: [
      'Guardrails Vault',
      '50 GB RAG Memory',
      'Dual-Critic Lab',
      'MCP Tool Hub',
      'Content Studio',
    ],
    telemetry: '[STATIONS] dual_critic_gate() -> 98/100 score · 0 hallucinated tool calls',
  },
] as const

export function Workspace3DSection({ theme, onOpenBlueprintModal }: Workspace3DSectionProps) {
  const [modeSelection, setModeSelection] = useState<{
    themeAtPick: 'light' | 'dark'
    mode: OfficeViewMode
  } | null>(null)
  const [activeStep, setActiveStep] = useState(0)
  const [isDesktop, setIsDesktop] = useState(false)

  const scrollTrackRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ['start end', 'end end'],
  })

  // Side-by-side entrance motion: left 3D office glides in from left, right deck glides in from right
  const leftEnterX = useTransform(scrollYProgress, [0, 0.24], [-44, 0])
  const rightEnterX = useTransform(scrollYProgress, [0, 0.24], [44, 0])
  const stageOpacity = useTransform(scrollYProgress, [0, 0.18], [0.35, 1])

  // Scrub horizontal track across the 3 breakdown cards while sticky section scrolls (0.3 -> 0.95)
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!isDesktop) return
    if (latest < 0.28) return
    const normalized = Math.min(1, Math.max(0, (latest - 0.28) / 0.64))
    const idx = Math.min(STEP_DETAILS.length - 1, Math.floor(normalized * STEP_DETAILS.length))
    setActiveStep((prev) => (prev === idx ? prev : idx))
  })

  const mode: OfficeViewMode =
    modeSelection && (modeSelection.mode === 'topology' || modeSelection.themeAtPick === theme)
      ? modeSelection.mode
      : theme === 'light'
        ? 'daylight'
        : 'obsidian'

  const selectMode = (next: OfficeViewMode) => {
    setModeSelection({ themeAtPick: theme, mode: next })
  }

  const jumpToStep = (idx: number) => {
    const clamped = Math.max(0, Math.min(STEP_DETAILS.length - 1, idx))
    setActiveStep(clamped)
    if (isDesktop && scrollTrackRef.current) {
      const rect = scrollTrackRef.current.getBoundingClientRect()
      const trackTop = window.scrollY + rect.top
      const scrollable = Math.max(1, scrollTrackRef.current.offsetHeight - window.innerHeight)
      const targetProgress = 0.34 + (clamped / (STEP_DETAILS.length - 1)) * 0.56
      window.scrollTo({
        top: trackTop + scrollable * targetProgress,
        behavior: 'smooth',
      })
    }
  }

  const activeInfo = STEP_DETAILS[activeStep] ?? STEP_DETAILS[0]
  const activeGroup = WORKSPACE_3D_BREAKDOWN[activeStep] ?? WORKSPACE_3D_BREAKDOWN[0]

  const renderStepIcon = (idx: number) => {
    if (idx === 0) return <Monitor className="h-4 w-4 text-[var(--tectonic-primary)]" />
    if (idx === 1) return <Workflow className="h-4 w-4 text-[var(--tectonic-secondary-node)]" />
    return <Radio className="h-4 w-4 text-[var(--tectonic-status-pass)]" />
  }

  return (
    <section
      id="architecture"
      ref={scrollTrackRef}
      className="relative border-b border-[var(--tectonic-border)] lg:min-h-[210vh]"
    >
      <div className="lg:sticky lg:top-16 lg:flex lg:min-h-[calc(100vh-4rem)] lg:items-center">
        <div className="mx-auto w-full max-w-[1380px] px-4 py-16 sm:px-6 lg:px-10 lg:py-12">
          {/* Top Editorial Header + Mode Toggles */}
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--tectonic-primary)]">
                <Layers className="h-3.5 w-3.5" />
                3D WORKSPACE OBSERVABILITY
              </span>
              <h2 className="mt-3 font-sans text-3xl font-extrabold tracking-tight text-[var(--tectonic-text)] sm:text-4xl lg:text-[2.65rem]">
                Watch Your AI Team Work in a Simple, Live 3D Office
              </h2>
            </div>

            <div
              role="group"
              aria-label="3D Office Visualization Modes"
              className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface)] p-1.5 backdrop-blur-[16px]"
            >
              <button
                type="button"
                onClick={() => selectMode('daylight')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[11px] font-semibold transition-all ${
                  mode === 'daylight'
                    ? 'tectonic-btn-gradient'
                    : 'text-[var(--tectonic-text-secondary)] hover:text-[var(--tectonic-text)]'
                }`}
              >
                <Sun className="h-3.5 w-3.5" />
                Bright Daylight Mode
              </button>

              <button
                type="button"
                onClick={() => selectMode('obsidian')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[11px] font-semibold transition-all ${
                  mode === 'obsidian'
                    ? 'tectonic-btn-gradient'
                    : 'text-[var(--tectonic-text-secondary)] hover:text-[var(--tectonic-text)]'
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                Obsidian Dark Mode
              </button>

              <button
                type="button"
                onClick={() => selectMode('topology')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[11px] font-semibold transition-all ${
                  mode === 'topology'
                    ? 'tectonic-btn-gradient'
                    : 'text-[var(--tectonic-text-secondary)] hover:text-[var(--tectonic-text)]'
                }`}
              >
                <Network className="h-3.5 w-3.5" />
                Coordinator Topology
              </button>
            </div>
          </div>

          {/* Side-by-Side Scroll Stage */}
          <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
            {/* LEFT PANEL: Cleanly Framed Live 3D Office GIF / Topology */}
            <motion.div
              style={isDesktop ? { x: leftEnterX, opacity: stageOpacity } : undefined}
              className="tectonic-highlighted-card flex flex-col overflow-hidden rounded-3xl lg:col-span-7"
            >
              {/* Sleek Studio Window Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] px-4 py-2.5">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[var(--tectonic-text-secondary)]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--tectonic-status-pass)]" />
                  <span>LIVE 3D OFFICE STREAM</span>
                </div>
                <span className="rounded-full border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[var(--tectonic-primary)]">
                  {activeInfo.step} / 03 · {activeInfo.title}
                </span>
              </div>

              <div className="relative flex min-h-[300px] flex-1 flex-col overflow-hidden bg-[var(--tectonic-diagram-bg)] sm:min-h-[380px]">
                {mode === 'topology' ? (
                  <div className="tectonic-grid-bg relative flex h-full flex-1 flex-col justify-between p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--tectonic-primary)]">
                        COORDINATOR TOPOLOGY GRAPH
                      </span>
                      <span className="rounded-full border border-[var(--tectonic-status-pass-border)] bg-[var(--tectonic-status-pass-bg)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--tectonic-status-pass)]">
                        ADK Edges Verified
                      </span>
                    </div>

                    <svg viewBox="0 0 640 360" className="my-auto h-full max-h-[300px] w-full">
                      <polygon
                        points="320,26 596,180 320,334 44,180"
                        style={{
                          fill: 'var(--tectonic-surface-solid)',
                          stroke: 'var(--tectonic-highlight-border)',
                        }}
                        fillOpacity="0.92"
                        strokeWidth="1.5"
                      />
                      {OFFICE_STATIONS.slice(1).map((station) => {
                        const sx = 64 + station.x * 5.1
                        const sy = 26 + station.y * 3.05
                        const highlighted = activeGroup.stationIds.includes(station.id)
                        return (
                          <g key={station.id}>
                            <line
                              x1="329"
                              y1="215"
                              x2={sx}
                              y2={sy}
                              style={{
                                stroke: highlighted
                                  ? 'var(--tectonic-bridge-active)'
                                  : 'var(--tectonic-bridge-idle)',
                              }}
                              strokeWidth={highlighted ? 2.5 : 1.3}
                              strokeDasharray="6 4"
                              className={highlighted ? 'animate-dash-flow' : ''}
                            />
                            <circle
                              cx={sx}
                              cy={sy}
                              r={highlighted ? 11 : 7}
                              style={{
                                fill: highlighted ? station.accent : 'var(--tectonic-diagram-node)',
                                stroke: station.accent,
                              }}
                              strokeWidth="2"
                            />
                            <text
                              x={sx}
                              y={sy - 16}
                              textAnchor="middle"
                              style={{ fill: 'var(--tectonic-text)' }}
                              fontSize="10"
                              fontFamily="monospace"
                              fontWeight="600"
                            >
                              {station.name.split('·')[0].trim()}
                            </text>
                          </g>
                        )
                      })}
                      <circle
                        cx="329"
                        cy="215"
                        r="15"
                        style={{
                          fill: 'var(--tectonic-primary)',
                          stroke: 'var(--tectonic-secondary)',
                        }}
                        strokeWidth="3"
                      />
                      <text
                        x="329"
                        y="246"
                        textAnchor="middle"
                        style={{ fill: 'var(--tectonic-text)' }}
                        fontSize="11"
                        fontFamily="monospace"
                        fontWeight="700"
                      >
                        Lead Coordinator
                      </text>
                    </svg>
                  </div>
                ) : (
                  <div className="relative h-full w-full flex-1 overflow-hidden">
                    <img
                      src="/images/tectonic-office-3d.gif"
                      alt={
                        mode === 'daylight'
                          ? 'Tectonic Bright Daylight 3D Office live simulation'
                          : 'Tectonic Obsidian Dark 3D Office live simulation'
                      }
                      className={`h-full w-full object-cover object-center transition-all duration-500 ${
                        mode === 'daylight' ? 'brightness-110 contrast-95 saturate-105' : ''
                      }`}
                    />
                  </div>
                )}
              </div>

              {/* Clean Telemetry Footer Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)] px-4 py-2.5 font-mono text-[10.5px]">
                <span className="flex items-center gap-2 text-[#CBD5E1]">
                  <Cpu className="h-3.5 w-3.5 text-[var(--tectonic-terminal-mint)]" />
                  {mode === 'daylight'
                    ? 'Daylight Render'
                    : mode === 'obsidian'
                      ? 'Obsidian Render'
                      : 'Topology View'}
                </span>
                <span className="truncate text-[var(--tectonic-terminal-code)]">
                  {activeInfo.telemetry}
                </span>
              </div>
            </motion.div>

            {/* RIGHT PANEL: Side-by-Side Horizontal Scroll Feature Deck */}
            <motion.div
              style={isDesktop ? { x: rightEnterX, opacity: stageOpacity } : undefined}
              className="tectonic-glass-card flex flex-col justify-between rounded-3xl p-5 sm:p-6 lg:col-span-5"
            >
              <div>
                {/* Step Controls & Progress */}
                <div className="flex items-center justify-between gap-2 border-b border-[var(--tectonic-border)] pb-4">
                  <div className="flex items-center gap-1.5">
                    {STEP_DETAILS.map((item, idx) => {
                      const active = idx === activeStep
                      return (
                        <button
                          key={item.step}
                          type="button"
                          onClick={() => jumpToStep(idx)}
                          className={`rounded-full px-3 py-1 font-mono text-[10.5px] font-bold transition-all ${
                            active
                              ? 'tectonic-btn-gradient'
                              : 'border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] text-[var(--tectonic-text-secondary)] hover:border-[var(--tectonic-highlight-border)]'
                          }`}
                        >
                          {item.step} · {item.shortTitle}
                        </button>
                      )
                    })}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous 3D office feature"
                      onClick={() => jumpToStep(activeStep - 1)}
                      disabled={activeStep === 0}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-elevated)] text-[var(--tectonic-text)] disabled:opacity-35"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next 3D office feature"
                      onClick={() => jumpToStep(activeStep + 1)}
                      disabled={activeStep === STEP_DETAILS.length - 1}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-elevated)] text-[var(--tectonic-text)] disabled:opacity-35"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Horizontal Side-by-Side Card Track */}
                <div className="mt-5 overflow-hidden">
                  <div
                    className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ transform: `translateX(-${activeStep * 100}%)` }}
                  >
                    {STEP_DETAILS.map((card, idx) => (
                      <article key={card.step} className="w-full shrink-0 pr-1">
                        <div className="rounded-2xl border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-surface-elevated)] p-5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="tectonic-gradient-text font-mono text-3xl font-extrabold">
                              {card.step}
                            </span>
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-solid)]">
                              {renderStepIcon(idx)}
                            </span>
                          </div>

                          <div className="mt-3 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[var(--tectonic-primary)]">
                            {card.subtitle}
                          </div>
                          <h3 className="mt-1 font-sans text-xl font-extrabold text-[var(--tectonic-text)]">
                            {idx + 1}. {card.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[var(--tectonic-text-secondary)]">
                            {card.detail}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {card.highlights.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-solid)] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--tectonic-text-secondary)]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Scroll Indicator + CTA */}
              <div className="mt-5 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--tectonic-text-muted)]">
                    Scroll Progress
                  </span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--tectonic-border)]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${((activeStep + 1) / STEP_DETAILS.length) * 100}%`,
                        background: 'var(--tectonic-progress-fill)',
                      }}
                    />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-[var(--tectonic-primary)]">
                    {activeInfo.step} / 03
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onOpenBlueprintModal}
                  className="tectonic-btn-gradient inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold"
                >
                  <span>Open 3D Office &amp; Blueprint</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
