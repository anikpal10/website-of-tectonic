'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Cpu,
  Eye,
  KeyRound,
  MessageSquare,
  Moon,
  Network,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
  Wallet,
} from 'lucide-react'
import {
  ADK_BUILDER_PRESETS,
  HERO_HIGHLIGHT_CARDS,
  OFFICE_STATIONS,
  QUICK_START_AGENTS,
  SANDBOX_ADK_CODE,
  SANDBOX_MESSAGES,
  type AdkPresetId,
} from '../data/landingData'

export type StudioTabId = 'office' | 'generation' | 'sandbox' | 'builder'

const STUDIO_TABS: readonly { id: StudioTabId; label: string; scrollTarget: number }[] = [
  { id: 'office', label: 'Live 3D Office', scrollTarget: 0.03 },
  { id: 'generation', label: 'Agent Generation', scrollTarget: 0.305 },
  { id: 'sandbox', label: 'Sandbox & Privacy', scrollTarget: 0.595 },
  { id: 'builder', label: 'Interactive ADK Builder', scrollTarget: 0.88 },
]

const subscribeViewport = (onChange: () => void) => {
  window.addEventListener('resize', onChange, { passive: true })
  return () => window.removeEventListener('resize', onChange)
}
const getIsDesktopSnapshot = () => window.innerWidth >= 1024 && window.innerHeight >= 640
const getIsDesktopServerSnapshot = () => false

type HeroShowcaseProps = {
  theme: 'light' | 'dark'
  activeStudioTab: StudioTabId
  onChangeStudioTab: (tab: StudioTabId) => void
  onStartBuilding: () => void
  onLaunchSandbox: () => void
}

function redactInputText(input: string): string {
  return input
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[REDACTED_EMAIL]')
    .replace(/#?ORD-\d{3,}/gi, '[REDACTED_ORDER]')
    .replace(/\b\d{4}[-\s]?\d{4}[-\s]?\d{4}[-\s]?\d{4}\b/g, '[REDACTED_CARD]')
}

export function HeroShowcase({
  theme,
  activeStudioTab,
  onChangeStudioTab,
  onStartBuilding,
  onLaunchSandbox,
}: HeroShowcaseProps) {
  // Sync local 3D office lighting with global theme while allowing manual preview override
  const [officeDayOverride, setOfficeDayOverride] = useState<{
    themeAtPick: 'light' | 'dark'
    isDay: boolean
  } | null>(null)
  const officeDayMode =
    officeDayOverride && officeDayOverride.themeAtPick === theme
      ? officeDayOverride.isDay
      : theme === 'light'

  const [simAmbient, setSimAmbient] = useState(true)
  const [simRunning, setSimRunning] = useState(false)
  const [workingCount, setWorkingCount] = useState(2)
  const [activeStationIdx, setActiveStationIdx] = useState(0)

  const [genPrompt, setGenPrompt] = useState<string>(QUICK_START_AGENTS[0].prompt)
  const [selectedQuickIdx, setSelectedQuickIdx] = useState(0)
  const [genPulseStep, setGenPulseStep] = useState(4)

  const [sandboxInput, setSandboxInput] = useState('')
  const [customMessages, setCustomMessages] = useState<
    { role: 'user' | 'assistant' | 'guardrail'; text: string; time: string }[]
  >([])
  const [copiedAdk, setCopiedAdk] = useState(false)

  const [presetId, setPresetId] = useState<AdkPresetId>('marketing')
  const [selectedAdkNodeId, setSelectedAdkNodeId] = useState<string>(
    ADK_BUILDER_PRESETS[0].subAgents[0].id,
  )
  const [terminalViewMode, setTerminalViewMode] = useState<'verify' | 'code'>('verify')
  const [visibleChecksCount, setVisibleChecksCount] = useState(4)
  const [adkRunning, setAdkRunning] = useState(false)
  const [copiedPresetCode, setCopiedPresetCode] = useState(false)

  const studioTrackRef = useRef<HTMLDivElement>(null)
  const activeTabRef = useRef<StudioTabId>(activeStudioTab)
  const isDesktop = useSyncExternalStore(
    subscribeViewport,
    getIsDesktopSnapshot,
    getIsDesktopServerSnapshot,
  )

  useEffect(() => {
    activeTabRef.current = activeStudioTab
  }, [activeStudioTab])

  const { scrollYProgress } = useScroll({
    target: studioTrackRef,
    offset: ['start 80px', 'end end'],
  })

  const horizontalTrackX = useTransform(
    scrollYProgress,
    [0, 0.08, 0.25, 0.36, 0.54, 0.65, 0.82, 1],
    ['0%', '0%', '-100%', '-100%', '-200%', '-200%', '-300%', '-300%'],
  )

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!getIsDesktopSnapshot()) return
    const nextTab: StudioTabId =
      latest < 0.165
        ? 'office'
        : latest < 0.45
          ? 'generation'
          : latest < 0.735
            ? 'sandbox'
            : 'builder'
    if (nextTab !== activeTabRef.current) {
      activeTabRef.current = nextTab
      onChangeStudioTab(nextTab)
    }
  })

  const scrollToStudioTab = useCallback(
    (tabId: StudioTabId) => {
      onChangeStudioTab(tabId)
      const track = studioTrackRef.current
      if (!track) return
      if (!getIsDesktopSnapshot()) {
        track.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      const rect = track.getBoundingClientRect()
      const scrollStart = window.scrollY + rect.top - 80
      const scrollEnd = window.scrollY + rect.bottom - window.innerHeight
      const totalRange = Math.max(1, scrollEnd - scrollStart)
      const targetSpec = STUDIO_TABS.find((t) => t.id === tabId) ?? STUDIO_TABS[0]
      const targetY = scrollStart + targetSpec.scrollTarget * totalRange
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    },
    [onChangeStudioTab],
  )

  useEffect(() => {
    const handleExternalStudioTab = (event: Event) => {
      const customEvent = event as CustomEvent<StudioTabId>
      if (customEvent.detail) {
        scrollToStudioTab(customEvent.detail)
      }
    }
    window.addEventListener('tectonic:scroll-studio-tab', handleExternalStudioTab)
    return () => window.removeEventListener('tectonic:scroll-studio-tab', handleExternalStudioTab)
  }, [scrollToStudioTab])

  useEffect(() => {
    if (!simRunning) return
    let step = 0
    const timer = window.setInterval(() => {
      step += 1
      const nextStation = step % OFFICE_STATIONS.length
      setActiveStationIdx(nextStation)
      setWorkingCount(Math.min(8, 2 + ((step * 2) % 7)))
      if (step >= 8) {
        setWorkingCount(8)
        setSimRunning(false)
      }
    }, 950)
    return () => window.clearInterval(timer)
  }, [simRunning])

  useEffect(() => {
    if (genPulseStep >= 4) return
    const t = window.setTimeout(() => setGenPulseStep((s) => s + 1), 420)
    return () => window.clearTimeout(t)
  }, [genPulseStep])

  useEffect(() => {
    if (!adkRunning) return
    const timer = window.setInterval(() => {
      setVisibleChecksCount((c) => {
        if (c >= 4) {
          setAdkRunning(false)
          return 4
        }
        return c + 1
      })
    }, 340)
    return () => window.clearInterval(timer)
  }, [adkRunning])

  const activeStation = OFFICE_STATIONS[activeStationIdx] ?? OFFICE_STATIONS[0]
  const activeQuickAgent = QUICK_START_AGENTS[selectedQuickIdx] ?? QUICK_START_AGENTS[0]
  const activePreset = ADK_BUILDER_PRESETS.find((p) => p.id === presetId) ?? ADK_BUILDER_PRESETS[0]
  const allPresetNodes = [activePreset.coordinatorNode, ...activePreset.subAgents]
  const inspectedNode =
    allPresetNodes.find((n) => n.id === selectedAdkNodeId) ?? activePreset.subAgents[0]

  const handleResetOffice = () => {
    setSimRunning(false)
    setSimAmbient(false)
    setWorkingCount(2)
    setActiveStationIdx(0)
  }

  const handleTriggerSimulate = () => {
    setSimAmbient(true)
    setWorkingCount(4)
    setActiveStationIdx(0)
    setSimRunning(true)
  }

  const handleSelectQuickCard = (idx: number) => {
    setSelectedQuickIdx(idx)
    setGenPrompt(QUICK_START_AGENTS[idx].prompt)
    setGenPulseStep(1)
  }

  const handleSendSandboxTest = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = sandboxInput.trim()
    if (!trimmed) return
    const redacted = redactInputText(trimmed)
    const now = new Date().toTimeString().slice(0, 8)
    setCustomMessages((prev) => [
      ...prev,
      { role: 'user', text: redacted, time: now },
      {
        role: 'guardrail',
        text: `redact_pii_schema_validate() -> PASS · Masking applied before Google ADK invocation`,
        time: now,
      },
      {
        role: 'assistant',
        text: `Verified ADK response for sanitized input: "${redacted}". Zero raw PII exposed.`,
        time: now,
      },
    ])
    setSandboxInput('')
  }

  const handleCopyAdkCode = async () => {
    try {
      await navigator.clipboard.writeText(SANDBOX_ADK_CODE)
      setCopiedAdk(true)
      window.setTimeout(() => setCopiedAdk(false), 1600)
    } catch {
      setCopiedAdk(false)
    }
  }

  const handleSwitchPreset = (id: AdkPresetId) => {
    setPresetId(id)
    const found = ADK_BUILDER_PRESETS.find((p) => p.id === id)
    if (found) setSelectedAdkNodeId(found.subAgents[0].id)
    setVisibleChecksCount(1)
    setAdkRunning(true)
  }

  const handleReplayPreset = () => {
    setVisibleChecksCount(1)
    setAdkRunning(true)
  }

  const handleCopyPresetAdk = async () => {
    try {
      await navigator.clipboard.writeText(activePreset.adkCode)
      setCopiedPresetCode(true)
      window.setTimeout(() => setCopiedPresetCode(false), 1600)
    } catch {
      setCopiedPresetCode(false)
    }
  }

  const activeTabIdx = Math.max(
    0,
    STUDIO_TABS.findIndex((t) => t.id === activeStudioTab),
  )
  const activeTabInfo = STUDIO_TABS[activeTabIdx] ?? STUDIO_TABS[0]

  const renderHighlightIcon = (id: (typeof HERO_HIGHLIGHT_CARDS)[number]['id']) => {
    switch (id) {
      case 'zero-coding':
        return <Sparkles className="h-4 w-4 text-[var(--tectonic-primary)]" />
      case 'live-3d-view':
        return <Eye className="h-4 w-4 text-[var(--tectonic-secondary-node)]" />
      case 'website-api-key':
        return <KeyRound className="h-4 w-4 text-[var(--tectonic-secondary)]" />
      case 'client-sdk':
        return <Terminal className="h-4 w-4 text-[var(--tectonic-status-pass)]" />
    }
  }

  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b border-[var(--tectonic-border)] pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-24"
    >
      {/* Subtle Radial Ambient Light Washes (Light: soft sky-blue/slate | Dark: muted sage/slate) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute -top-28 left-1/2 h-[500px] w-[880px] -translate-x-1/2 rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(ellipse at center, var(--tectonic-radial-1) 0%, var(--tectonic-radial-2) 55%, transparent 80%)',
          }}
        />
        <div
          className="absolute top-52 -right-24 h-[420px] w-[420px] rounded-full blur-[130px]"
          style={{
            background: 'radial-gradient(circle, var(--tectonic-radial-2) 0%, transparent 72%)',
          }}
        />
        <div className="tectonic-grid-bg absolute inset-0 opacity-60" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Hero Copy Block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--tectonic-primary)] backdrop-blur-[16px]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--tectonic-primary)]" />
            TECTONIC AGENT STUDIO • ENTERPRISE GOOGLE ADK WORKSPACE
          </div>

          <h1 className="mt-6 font-sans text-4xl font-extrabold tracking-[-0.03em] text-[var(--tectonic-text)] sm:text-6xl lg:text-[4.2rem] lg:leading-[1.06]">
            If you say AI do nothing.{' '}
            <span className="tectonic-gradient-text">use tectonic</span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[var(--tectonic-text-secondary)] sm:text-lg">
            Describe what your team needs in your own word. Tectonic designs verified Google ADK
            agent teams, visualizes every step in a live 3D Office, and connects via Website API
            Key or Client SDK.
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onStartBuilding}
              className="tectonic-btn-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold tracking-tight"
            >
              <span>Start Building Free →</span>
            </button>

            <button
              type="button"
              onClick={onLaunchSandbox}
              className="tectonic-glass-card inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-[var(--tectonic-text)] hover:border-[var(--tectonic-highlight-border)]"
            >
              <span>🚀 Launch Live Sandbox</span>
            </button>
          </div>
        </motion.div>

        {/* 4-Card Feature Highlight Strip */}
        <div className="mt-12 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_HIGHLIGHT_CARDS.map((card) => (
            <div key={card.id} className="tectonic-glass-card group rounded-2xl p-4.5">
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)]">
                  {renderHighlightIcon(card.id)}
                </span>
                <span className="rounded-full border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-[var(--tectonic-primary)]">
                  {card.badge}
                </span>
              </div>
              <h2 className="mt-3.5 font-sans text-sm font-bold text-[var(--tectonic-text)]">
                {card.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[var(--tectonic-text-secondary)]">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Studio Preview Container — Side-by-Side Horizontal Scroll Showcase on Desktop */}
        <div
          id="platform"
          ref={studioTrackRef}
          className={`mt-10 scroll-mt-20 ${isDesktop ? 'lg:min-h-[280vh]' : ''}`}
        >
          <div className="lg:sticky lg:top-20">
            <div className="tectonic-highlighted-card overflow-hidden rounded-3xl">
              {/* Studio Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2.5 font-mono text-xs font-semibold text-[var(--tectonic-text-secondary)]">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--tectonic-status-pass)] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--tectonic-status-pass)]" />
                  </span>
                  <span>● Tectonic Agent Studio • Real Product &amp; ADK Runtime</span>
                </div>

                {/* 4 Interactive Switcher Tabs */}
                <div
                  role="tablist"
                  aria-label="Interactive Studio Modes"
                  className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--tectonic-border)] bg-[var(--tectonic-bg-alt)] p-1"
                >
                  {STUDIO_TABS.map((tab) => {
                    const active = activeStudioTab === tab.id
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => scrollToStudioTab(tab.id)}
                        className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-semibold transition-all ${
                          active
                            ? 'tectonic-btn-gradient'
                            : 'text-[var(--tectonic-text-secondary)] hover:text-[var(--tectonic-text)]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Side-by-Side Horizontal Track Viewport */}
              <div className="overflow-hidden">
                <motion.div
                  style={
                    isDesktop
                      ? { x: horizontalTrackX }
                      : {
                          transform: `translateX(-${activeTabIdx * 100}%)`,
                          transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                        }
                  }
                  className="flex items-stretch will-change-transform"
                >
                  {/* SLIDE 1: LIVE 3D OFFICE */}
                  <div
                    aria-hidden={activeStudioTab !== 'office'}
                    className="w-full shrink-0 border-r border-[var(--tectonic-border)] p-4 sm:p-5"
                  >
              {/* Top Controls Bar */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] px-4 py-2.5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--tectonic-status-pass-border)] bg-[var(--tectonic-status-pass-bg)] px-3 py-1 font-mono text-[11px] font-bold text-[var(--tectonic-status-pass)]">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--tectonic-status-pass)]" />
                    {workingCount} / 8 agents working
                  </span>
                  <span className="hidden font-mono text-[11px] text-[var(--tectonic-text-muted)] md:inline">
                    Active focus:{' '}
                    <strong className="text-[var(--tectonic-text)]">{activeStation.name}</strong>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetOffice}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-solid)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--tectonic-text-secondary)] hover:border-[var(--tectonic-highlight-border)]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setOfficeDayOverride({ themeAtPick: theme, isDay: !officeDayMode })
                    }
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      officeDayMode
                        ? 'border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] text-[var(--tectonic-primary)]'
                        : 'border-[var(--tectonic-border)] bg-[var(--tectonic-surface-solid)] text-[var(--tectonic-text-secondary)]'
                    }`}
                  >
                    {officeDayMode ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
                    Day
                  </button>

                  <button
                    type="button"
                    onClick={() => setSimAmbient((s) => !s)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      simAmbient
                        ? 'border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] text-[var(--tectonic-primary)]'
                        : 'border-[var(--tectonic-border)] bg-[var(--tectonic-surface-solid)] text-[var(--tectonic-text-secondary)]'
                    }`}
                  >
                    <Activity className="h-3 w-3" />
                    Sim
                  </button>

                  <button
                    type="button"
                    onClick={handleTriggerSimulate}
                    className="tectonic-btn-gradient inline-flex items-center gap-1 rounded-lg px-3 py-1 font-mono text-[11px] font-bold"
                  >
                    <Play className="h-3 w-3" />
                    {simRunning ? 'Simulating...' : 'Simulate'}
                  </button>
                </div>
              </div>

              {/* Isometric 3D Virtual Office Workspace */}
              <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-diagram-bg)] sm:h-[385px] lg:h-[395px]">
                <img
                  src="/images/tectonic-office-3d.gif"
                  alt="Tectonic Live 3D Isometric Virtual Office animated simulation showing AI agent desks, glowing data bridges, and support stations"
                  className={`h-full w-full object-cover object-center transition-all duration-500 ${
                    officeDayMode ? 'brightness-115 contrast-95 saturate-105' : ''
                  }`}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: officeDayMode
                      ? 'radial-gradient(circle at 50% 50%, transparent 56%, rgba(15, 23, 42, 0.14) 100%)'
                      : 'radial-gradient(circle at 50% 50%, transparent 45%, rgba(10, 13, 16, 0.52) 100%)',
                  }}
                />

                {/* Glowing Data Bridges SVG */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  {OFFICE_STATIONS.slice(1).map((station) => {
                    const isFocused = station.id === activeStation.id
                    return (
                      <line
                        key={station.id}
                        x1="52"
                        y1="62"
                        x2={station.x}
                        y2={station.y}
                        style={{
                          stroke: isFocused
                            ? 'var(--tectonic-bridge-active)'
                            : 'var(--tectonic-bridge)',
                        }}
                        strokeOpacity={isFocused ? 0.95 : simAmbient ? 0.55 : 0.24}
                        strokeWidth={isFocused ? 0.68 : 0.36}
                        strokeDasharray="1.8 1.4"
                        className={simAmbient || isFocused ? 'animate-dash-flow' : ''}
                      />
                    )
                  })}
                </svg>

                {/* Interactive Agent Desks & Support Stations */}
                {OFFICE_STATIONS.map((station, idx) => {
                  const isActive = idx === activeStationIdx
                  return (
                    <button
                      key={station.id}
                      type="button"
                      onClick={() => setActiveStationIdx(idx)}
                      style={{ left: `${station.x}%`, top: `${station.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold shadow-lg backdrop-blur-md transition-all ${
                        isActive
                          ? 'animate-tectonic-beacon z-20 border-[var(--tectonic-primary)] bg-[var(--tectonic-terminal-bg)] text-[#F8FAFC]'
                          : 'z-10 border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface)] text-[var(--tectonic-text)] hover:border-[var(--tectonic-primary)]'
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: station.accent }}
                      />
                      <span className="hidden sm:inline">{station.name}</span>
                      <span className="sm:hidden">{station.zone}</span>
                    </button>
                  )
                })}

                {/* Bottom Station Live Inspector Overlay */}
                <div className="absolute inset-x-3 bottom-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)]/95 px-4 py-2.5 backdrop-blur-xl">
                  <div className="flex items-center gap-2.5 font-mono text-[11px] text-[#CBD5E1]">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: activeStation.accent }}
                    />
                    <span className="font-bold text-[#F8FAFC]">{activeStation.name}</span>
                    <span className="hidden text-[#94A3B8] sm:inline">• {activeStation.role}</span>
                    <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] text-[var(--tectonic-terminal-mint)]">
                      {activeStation.metric}
                    </span>
                  </div>
                  <div className="truncate font-mono text-[10.5px] text-[var(--tectonic-terminal-code)]">
                    {activeStation.logLine}
                  </div>
                </div>
              </div>
                  </div>

                  {/* SLIDE 2: AGENT GENERATION */}
                  <div
                    aria-hidden={activeStudioTab !== 'generation'}
                    className="grid w-full shrink-0 gap-5 border-r border-[var(--tectonic-border)] p-4 sm:p-6 lg:grid-cols-12"
                  >
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] p-5 lg:col-span-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[var(--tectonic-primary)]">
                      <Bot className="h-4 w-4" />
                      TECTONIC ARCHITECT PROMPT
                    </span>
                    <span className="rounded-full bg-[var(--tectonic-status-pass-bg)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--tectonic-status-pass)]">
                      Autopilot Enabled
                    </span>
                  </div>

                  <h3 className="mt-3 font-sans text-2xl font-bold text-[var(--tectonic-text)]">
                    Hello, Architect.
                  </h3>
                  <p className="mt-1 text-xs text-[var(--tectonic-text-secondary)]">
                    Describe your multi-agent workflow or click a quick-start blueprint below.
                  </p>

                  {/* Quick-Start Agent Cards */}
                  <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                    {QUICK_START_AGENTS.map((agent, idx) => {
                      const active = idx === selectedQuickIdx
                      return (
                        <button
                          key={agent.id}
                          type="button"
                          onClick={() => handleSelectQuickCard(idx)}
                          className={`rounded-xl border p-3 text-left transition-all ${
                            active
                              ? 'tectonic-highlighted-card'
                              : 'border-[var(--tectonic-border)] bg-[var(--tectonic-surface-solid)] hover:border-[var(--tectonic-highlight-border)]'
                          }`}
                        >
                          <div className="font-sans text-xs font-bold text-[var(--tectonic-text)]">
                            {agent.title}
                          </div>
                          <div className="mt-1 text-[11px] text-[var(--tectonic-text-muted)]">
                            {agent.subtitle}
                          </div>
                          <div className="mt-2 font-mono text-[10px] font-semibold text-[var(--tectonic-primary)]">
                            {agent.estCost}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    setGenPulseStep(1)
                  }}
                  className="rounded-xl border border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)] p-3"
                >
                  <textarea
                    rows={2}
                    value={genPrompt}
                    onChange={(e) => setGenPrompt(e.target.value)}
                    aria-label="Architect prompt input"
                    className="w-full resize-none bg-transparent text-xs leading-relaxed text-[#F8FAFC] focus:outline-none"
                  />
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      {activeQuickAgent.agents.map((role, rIdx) => (
                        <span
                          key={role}
                          className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold transition-all ${
                            genPulseStep > rIdx
                              ? 'bg-white/10 text-[var(--tectonic-terminal-mint)] ring-1 ring-white/20'
                              : 'bg-white/5 text-[#94A3B8]'
                          }`}
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                    <button
                      type="submit"
                      className="tectonic-btn-gradient inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-mono text-[11px] font-bold"
                    >
                      <Send className="h-3 w-3" />
                      Synthesize Team
                    </button>
                  </div>
                </form>
              </div>

              {/* Right Split: Live 3D Office Mini-View */}
              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] p-4 lg:col-span-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--tectonic-primary)]">
                    Live 3D Office Mini-View
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-[var(--tectonic-status-pass)]">
                    {genPulseStep >= 4 ? 'AST Verified · Ready' : 'Compiling ADK...'}
                  </span>
                </div>

                <div className="relative h-[220px] overflow-hidden rounded-xl border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-diagram-bg)]">
                  <img
                    src="/images/tectonic-office-3d.gif"
                    alt="Live 3D Office Mini-View animated simulation"
                    className={`h-full w-full object-cover opacity-95 transition-all duration-500 ${
                      theme === 'light' ? 'brightness-110' : ''
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {OFFICE_STATIONS.slice(0, 4).map((st, idx) => (
                      <span
                        key={st.id}
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9.5px] font-bold backdrop-blur-md ${
                          genPulseStep > idx
                            ? 'border border-[var(--tectonic-primary)] bg-[var(--tectonic-terminal-bg)]/90 text-[var(--tectonic-terminal-mint)]'
                            : 'border border-white/15 bg-[var(--tectonic-terminal-bg)]/70 text-[#94A3B8]'
                        }`}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: st.accent }}
                        />
                        {st.zone}
                      </span>
                    ))}
                  </div>
                  <div className="absolute inset-x-3 bottom-3 rounded-lg border border-white/15 bg-[var(--tectonic-terminal-bg)]/92 px-3 py-2 font-mono text-[10px] text-[#CBD5E1]">
                    ✓ Synthesized <strong className="text-[#F8FAFC]">{activeQuickAgent.title}</strong> ({activeQuickAgent.agents.length} Google ADK nodes)
                  </div>
                </div>

                <div className="flex items-center justify-between font-mono text-[10.5px] text-[var(--tectonic-text-muted)]">
                  <span>Dual-Critic Score: 98/100</span>
                  <button
                    type="button"
                    onClick={() => scrollToStudioTab('office')}
                    className="inline-flex items-center gap-1 font-bold text-[var(--tectonic-primary)] hover:underline"
                  >
                    Expand Full 3D Office <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
                  </div>

                  {/* SLIDE 3: SANDBOX & PRIVACY */}
                  <div
                    aria-hidden={activeStudioTab !== 'sandbox'}
                    className="grid w-full shrink-0 gap-5 border-r border-[var(--tectonic-border)] p-4 sm:p-6 lg:grid-cols-12"
                  >
              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] p-4 lg:col-span-6">
                <div className="flex items-center justify-between border-b border-[var(--tectonic-border)] pb-2.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-[var(--tectonic-status-pass)]">
                    <ShieldCheck className="h-4 w-4" />
                    <span>PRIVACY SHIELD SANDBOX</span>
                  </div>
                  <span className="rounded-full bg-[var(--tectonic-status-pass-bg)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--tectonic-status-pass)]">
                    [REDACTED_ORDER] Active
                  </span>
                </div>

                <div className="max-h-[250px] space-y-2.5 overflow-y-auto pr-1">
                  {SANDBOX_MESSAGES.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`rounded-xl border p-3 text-xs ${
                        msg.role === 'guardrail'
                          ? 'border-[var(--tectonic-status-pass-border)] bg-[var(--tectonic-status-pass-bg)] font-mono text-[11px] text-[var(--tectonic-status-pass)]'
                          : msg.role === 'user'
                            ? 'border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] text-[var(--tectonic-text)]'
                            : 'border-[var(--tectonic-border)] bg-[var(--tectonic-surface-solid)] text-[var(--tectonic-text-secondary)]'
                      }`}
                    >
                      <div className="mb-1 flex items-center justify-between font-mono text-[9.5px] uppercase text-[var(--tectonic-text-muted)]">
                        <span>{msg.role === 'guardrail' ? '0-LLM PII Filter' : msg.role}</span>
                        <span>{msg.timestamp}</span>
                      </div>
                      <p className="leading-relaxed">{msg.redacted}</p>
                    </div>
                  ))}

                  {customMessages.map((msg, idx) => (
                    <div
                      key={`custom-${idx}`}
                      className={`rounded-xl border p-3 text-xs ${
                        msg.role === 'guardrail'
                          ? 'border-[var(--tectonic-status-pass-border)] bg-[var(--tectonic-status-pass-bg)] font-mono text-[11px] text-[var(--tectonic-status-pass)]'
                          : msg.role === 'user'
                            ? 'border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] text-[var(--tectonic-text)]'
                            : 'border-[var(--tectonic-border)] bg-[var(--tectonic-surface-solid)] text-[var(--tectonic-text-secondary)]'
                      }`}
                    >
                      <div className="mb-1 flex items-center justify-between font-mono text-[9.5px] uppercase text-[var(--tectonic-text-muted)]">
                        <span>{msg.role}</span>
                        <span>{msg.time}</span>
                      </div>
                      <p className="leading-relaxed">{msg.text}</p>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleSendSandboxTest}
                  className="flex items-center gap-2 rounded-xl border border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)] px-3 py-2"
                >
                  <input
                    type="text"
                    value={sandboxInput}
                    onChange={(e) => setSandboxInput(e.target.value)}
                    placeholder="Try typing: Refund #ORD-7821 for john@acme.com..."
                    aria-label="Test PII redaction in sandbox"
                    className="w-full bg-transparent font-mono text-[11px] text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="tectonic-btn-gradient rounded-lg px-3 py-1.5 font-mono text-[10.5px] font-bold"
                  >
                    Test PII
                  </button>
                </form>
              </div>

              {/* Right Split: Live Python ADK Code Editor */}
              <div className="flex flex-col overflow-hidden rounded-2xl border border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)] text-[#CBD5E1] lg:col-span-6">
                <div className="flex items-center justify-between border-b border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-header)] px-4 py-2.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[var(--tectonic-terminal-code)]">
                    <Code2 className="h-3.5 w-3.5" />
                    <span>support_coordinator/agent.py</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[9.5px] font-bold text-[var(--tectonic-terminal-mint)]">
                      AST Verified
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyAdkCode}
                      className="inline-flex items-center gap-1 rounded border border-white/15 bg-white/5 px-2 py-1 font-mono text-[10px] text-[#F8FAFC] hover:border-[var(--tectonic-terminal-mint)]"
                    >
                      {copiedAdk ? <Check className="h-3 w-3 text-[var(--tectonic-terminal-mint)]" /> : <Copy className="h-3 w-3" />}
                      {copiedAdk ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
                <pre className="max-h-[310px] flex-1 overflow-x-auto overflow-y-auto p-4 font-mono text-[11.5px] leading-relaxed text-[var(--tectonic-terminal-mint)]">
                  <code>{SANDBOX_ADK_CODE}</code>
                </pre>
              </div>
                  </div>

                  {/* SLIDE 4: INTERACTIVE ADK BUILDER */}
                  <div
                    aria-hidden={activeStudioTab !== 'builder'}
                    className="w-full shrink-0"
                  >
              {/* Sub-header Bar with Presets & Replay */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] px-4 py-3 sm:px-6">
                <p className="text-xs text-[var(--tectonic-text-secondary)]">
                  Choose a sample workflow preset to inspect topology &amp; ADK Python:
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  {ADK_BUILDER_PRESETS.map((preset) => {
                    const active = preset.id === presetId
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSwitchPreset(preset.id)}
                        className={`rounded-xl border px-3.5 py-1.5 font-sans text-xs font-semibold transition-all ${
                          active
                            ? 'tectonic-highlighted-card text-[var(--tectonic-primary)]'
                            : 'border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-solid)] text-[var(--tectonic-text-secondary)] hover:border-[var(--tectonic-highlight-border)] hover:text-[var(--tectonic-text)]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    )
                  })}

                  <button
                    type="button"
                    onClick={handleReplayPreset}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-solid)] px-3.5 py-1.5 font-sans text-xs font-semibold text-[var(--tectonic-text-secondary)] transition-colors hover:border-[var(--tectonic-highlight-border)] hover:text-[var(--tectonic-text)]"
                  >
                    <RotateCcw className={`h-3.5 w-3.5 ${adkRunning ? 'animate-spin' : ''}`} />
                    Replay
                  </button>
                </div>
              </div>

              {/* 3-Column Interactive View */}
              <div className="grid divide-y divide-[var(--tectonic-border)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                {/* COLUMN 1: 01 · USER INTENT + SELECTED NODE INSPECTOR */}
                <div className="flex flex-col justify-between gap-4 p-5 lg:col-span-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--tectonic-secondary-node)]">
                        <MessageSquare className="h-3.5 w-3.5" />
                        01 · USER INTENT
                      </span>
                      <span className="rounded-full border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--tectonic-primary)]">
                        Own Word
                      </span>
                    </div>

                    <div className="rounded-2xl border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] p-4">
                      <p className="font-sans text-xs italic leading-relaxed text-[var(--tectonic-text)] sm:text-[13px]">
                        {activePreset.userInput}
                      </p>
                    </div>

                    {/* Selected Node Inspector */}
                    <div className="rounded-2xl border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] p-4">
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--tectonic-text-muted)]">
                        SELECTED NODE INSPECTOR
                      </div>
                      <div className="mt-2 font-sans text-sm font-bold text-[var(--tectonic-text)]">
                        {inspectedNode.name}
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--tectonic-text-secondary)]">
                        {inspectedNode.summary}
                      </p>
                      <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-terminal-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--tectonic-terminal-code)]">
                        <Cpu className="h-3 w-3 text-[var(--tectonic-terminal-mint)]" />
                        tool: {inspectedNode.tool}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tectonic-border)] pt-3 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--tectonic-status-pass)]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Guardrails Active
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--tectonic-primary)]">
                      <Wallet className="h-3.5 w-3.5" />
                      FinOps Enforced
                    </span>
                  </div>
                </div>

                {/* COLUMN 2: 02 · AGENT TOPOLOGY GRAPH (Horizontal Left-to-Right Tree) */}
                <div className="flex flex-col justify-between gap-4 p-5 lg:col-span-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--tectonic-primary)]">
                      <Network className="h-3.5 w-3.5" />
                      02 · AGENT TOPOLOGY GRAPH
                    </span>
                    <span className="font-mono text-[10px] text-[var(--tectonic-text-muted)]">
                      Click node to inspect
                    </span>
                  </div>

                  <div className="my-auto flex items-center justify-between gap-2 py-2">
                    {/* Left Root Node: Coordinator */}
                    <button
                      type="button"
                      onClick={() => setSelectedAdkNodeId(activePreset.coordinatorNode.id)}
                      className={`w-[42%] shrink-0 rounded-2xl border p-3.5 text-left transition-all ${
                        selectedAdkNodeId === activePreset.coordinatorNode.id
                          ? 'tectonic-highlighted-card'
                          : 'border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-surface-elevated)] hover:border-[var(--tectonic-primary)]'
                      }`}
                    >
                      <div className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[var(--tectonic-primary)]">
                        COORDINATOR
                      </div>
                      <div className="mt-1 font-sans text-xs font-extrabold text-[var(--tectonic-text)] sm:text-sm">
                        {activePreset.coordinatorNode.name}
                      </div>
                    </button>

                    {/* Curved SVG Dashed Bridges */}
                    <svg
                      viewBox="0 0 60 190"
                      className="h-[190px] w-10 shrink-0 sm:w-12"
                      aria-hidden="true"
                    >
                      {[30, 95, 160].map((targetY, idx) => (
                        <g key={targetY}>
                          <path
                            d={`M 2 95 C 28 95, 30 ${targetY}, 56 ${targetY}`}
                            fill="none"
                            style={{
                              stroke:
                                selectedAdkNodeId === activePreset.subAgents[idx]?.id ||
                                selectedAdkNodeId === activePreset.coordinatorNode.id
                                  ? 'var(--tectonic-bridge-active)'
                                  : 'var(--tectonic-bridge)',
                            }}
                            strokeWidth="2"
                            strokeDasharray="4 4"
                            className="animate-dash-flow"
                          />
                          <circle
                            cx="56"
                            cy={targetY}
                            r="3"
                            style={{ fill: 'var(--tectonic-status-pass)' }}
                          />
                        </g>
                      ))}
                      <circle cx="2" cy="95" r="3" style={{ fill: 'var(--tectonic-primary)' }} />
                    </svg>

                    {/* Right Specialist Nodes */}
                    <div className="flex flex-1 flex-col gap-3">
                      {activePreset.subAgents.map((sub) => {
                        const selected = selectedAdkNodeId === sub.id
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => setSelectedAdkNodeId(sub.id)}
                            className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition-all ${
                              selected
                                ? 'tectonic-highlighted-card'
                                : 'border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-solid)] hover:border-[var(--tectonic-highlight-border)]'
                            }`}
                          >
                            <span className="truncate font-sans text-xs font-bold text-[var(--tectonic-text)]">
                              {sub.name}
                            </span>
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: 'var(--tectonic-status-pass)' }}
                            />
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* COLUMN 3: 03 · SYSTEM TERMINAL (Verify | </> ADK.py Toggle) */}
                <div className="flex flex-col justify-between gap-4 p-5 lg:col-span-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--tectonic-text-secondary)]">
                        <Terminal className="h-3.5 w-3.5 text-[var(--tectonic-primary)]" />
                        03 · SYSTEM TERMINAL
                      </span>

                      <div className="inline-flex items-center rounded-lg border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-elevated)] p-0.5 font-mono text-[10.5px] font-bold">
                        <button
                          type="button"
                          onClick={() => setTerminalViewMode('verify')}
                          className={`rounded-md px-2.5 py-1 transition-all ${
                            terminalViewMode === 'verify'
                              ? 'tectonic-btn-gradient'
                              : 'text-[var(--tectonic-text-muted)] hover:text-[var(--tectonic-text)]'
                          }`}
                        >
                          Verify
                        </button>
                        <button
                          type="button"
                          onClick={() => setTerminalViewMode('code')}
                          className={`rounded-md px-2.5 py-1 transition-all ${
                            terminalViewMode === 'code'
                              ? 'tectonic-btn-gradient'
                              : 'text-[var(--tectonic-text-muted)] hover:text-[var(--tectonic-text)]'
                          }`}
                        >
                          &lt;/&gt; ADK.py
                        </button>
                      </div>
                    </div>

                    {terminalViewMode === 'verify' ? (
                      <div className="mt-4 space-y-2.5">
                        {activePreset.verifyChecks.slice(0, visibleChecksCount).map((checkLine) => (
                          <div
                            key={checkLine}
                            className="flex items-start gap-2.5 rounded-xl border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] px-3.5 py-2.5 font-mono text-xs text-[var(--tectonic-text)]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tectonic-status-pass)]" />
                            <span>{checkLine}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-4 overflow-hidden rounded-xl border border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)]">
                        <div className="flex items-center justify-between border-b border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-header)] px-3 py-2">
                          <span className="font-mono text-[10.5px] text-[var(--tectonic-terminal-code)]">
                            {activePreset.id}_team.py
                          </span>
                          <button
                            type="button"
                            onClick={handleCopyPresetAdk}
                            className="inline-flex items-center gap-1 rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-[#F8FAFC] hover:border-[var(--tectonic-terminal-mint)]"
                          >
                            {copiedPresetCode ? (
                              <Check className="h-3 w-3 text-[var(--tectonic-terminal-mint)]" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                            {copiedPresetCode ? 'Copied' : 'Copy'}
                          </button>
                        </div>
                        <pre className="max-h-[225px] overflow-x-auto overflow-y-auto p-3 font-mono text-[10.5px] leading-relaxed text-[var(--tectonic-terminal-mint)]">
                          <code>{activePreset.adkCode}</code>
                        </pre>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tectonic-border)] pt-3 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setTerminalViewMode('code')}
                      className="inline-flex items-center gap-1 text-[var(--tectonic-text-secondary)] transition-colors hover:text-[var(--tectonic-primary)]"
                    >
                      <span>Google ADK (Python)</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToStudioTab('sandbox')}
                      className="inline-flex items-center gap-1.5 font-semibold text-[var(--tectonic-status-pass)] hover:underline"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--tectonic-status-pass)]" />
                      <span>Open Real Sandbox</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
                  </div>
                </motion.div>
              </div>

              {/* Bottom Horizontal Scroll Sync & Mode Rail */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] px-4 py-2.5 sm:px-6">
                <div className="flex items-center gap-2.5 font-mono text-[11px]">
                  <span className="font-bold text-[var(--tectonic-primary)]">
                    0{activeTabIdx + 1} / 0{STUDIO_TABS.length}
                  </span>
                  <span className="font-semibold text-[var(--tectonic-text)]">
                    {activeTabInfo.label}
                  </span>
                  <span className="hidden text-[var(--tectonic-text-muted)] md:inline">
                    • Scroll down to slide side by side
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-28 overflow-hidden rounded-full bg-[var(--tectonic-border-strong)] sm:w-40">
                    {isDesktop ? (
                      <motion.div
                        className="h-full w-full origin-left rounded-full"
                        style={{
                          scaleX: scrollYProgress,
                          background:
                            'linear-gradient(90deg, var(--tectonic-primary), var(--tectonic-secondary))',
                        }}
                      />
                    ) : (
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${((activeTabIdx + 1) / STUDIO_TABS.length) * 100}%`,
                          background:
                            'linear-gradient(90deg, var(--tectonic-primary), var(--tectonic-secondary))',
                        }}
                      />
                    )}
                  </div>

                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      disabled={activeTabIdx === 0}
                      onClick={() =>
                        scrollToStudioTab(STUDIO_TABS[Math.max(0, activeTabIdx - 1)].id)
                      }
                      aria-label="Previous Studio View"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-solid)] text-[var(--tectonic-text-secondary)] transition-colors hover:border-[var(--tectonic-highlight-border)] hover:text-[var(--tectonic-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={activeTabIdx === STUDIO_TABS.length - 1}
                      onClick={() =>
                        scrollToStudioTab(
                          STUDIO_TABS[Math.min(STUDIO_TABS.length - 1, activeTabIdx + 1)].id,
                        )
                      }
                      aria-label="Next Studio View"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-solid)] text-[var(--tectonic-text-secondary)] transition-colors hover:border-[var(--tectonic-highlight-border)] hover:text-[var(--tectonic-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
