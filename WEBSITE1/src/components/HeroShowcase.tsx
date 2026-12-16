'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  Bot,
  Check,
  Code2,
  Copy,
  Cpu,
  Eye,
  KeyRound,
  Moon,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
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
  const [customAdkInput, setCustomAdkInput] = useState<string>(ADK_BUILDER_PRESETS[0].userInput)
  const [visibleLogsCount, setVisibleLogsCount] = useState(5)
  const [adkRunning, setAdkRunning] = useState(false)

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
      setVisibleLogsCount((c) => {
        if (c >= 5) {
          setAdkRunning(false)
          return 5
        }
        return c + 1
      })
    }, 450)
    return () => window.clearInterval(timer)
  }, [adkRunning])

  const activeStation = OFFICE_STATIONS[activeStationIdx] ?? OFFICE_STATIONS[0]
  const activeQuickAgent = QUICK_START_AGENTS[selectedQuickIdx] ?? QUICK_START_AGENTS[0]
  const activePreset = ADK_BUILDER_PRESETS.find((p) => p.id === presetId) ?? ADK_BUILDER_PRESETS[0]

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
    if (found) setCustomAdkInput(found.userInput)
    setVisibleLogsCount(1)
    setAdkRunning(true)
  }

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
      className="relative overflow-hidden border-b border-[var(--tectonic-border)] pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-24"
    >
      {/* Subtle Radial Ambient Light Washes (Light: soft sky-blue/slate | Dark: muted sage/slate) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 z-0 h-[500px] w-[880px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(ellipse at center, var(--tectonic-radial-1) 0%, var(--tectonic-radial-2) 55%, transparent 80%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-52 -right-24 z-0 h-[420px] w-[420px] rounded-full blur-[130px]"
        style={{
          background: 'radial-gradient(circle, var(--tectonic-radial-2) 0%, transparent 72%)',
        }}
      />
      <div aria-hidden="true" className="tectonic-grid-bg pointer-events-none absolute inset-0 z-0 opacity-60" />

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
            Ship Verified AI Agent Teams{' '}
            <span className="tectonic-gradient-text">From Plain English.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[var(--tectonic-text-secondary)] sm:text-lg">
            Describe what your team needs in plain English. Tectonic designs verified Google ADK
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

        {/* Interactive Studio Preview Container */}
        <div
          id="platform"
          className="tectonic-highlighted-card mt-10 overflow-hidden rounded-3xl"
        >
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
              {(
                [
                  { id: 'office', label: 'Live 3D Office' },
                  { id: 'generation', label: 'Agent Generation' },
                  { id: 'sandbox', label: 'Sandbox & Privacy' },
                  { id: 'builder', label: 'Interactive ADK Builder' },
                ] as const
              ).map((tab) => {
                const active = activeStudioTab === tab.id
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => onChangeStudioTab(tab.id)}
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

          {/* TAB 1: LIVE 3D OFFICE */}
          {activeStudioTab === 'office' ? (
            <div className="p-4 sm:p-6">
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
              <div className="relative h-[360px] w-full overflow-hidden rounded-2xl border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-diagram-bg)] sm:h-[460px]">
                <img
                  src={
                    officeDayMode
                      ? '/images/tectonic-office-clean-light.webp'
                      : '/images/tectonic-office-clean-dark.webp'
                  }
                  alt="Tectonic Live 3D Isometric Virtual Office showing agent desks, glowing data bridges, and support stations"
                  className="h-full w-full object-cover object-center transition-all duration-500"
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
          ) : null}

          {/* TAB 2: AGENT GENERATION */}
          {activeStudioTab === 'generation' ? (
            <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-12">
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
                    src={
                      theme === 'light'
                        ? '/images/tectonic-office-clean-light.webp'
                        : '/images/tectonic-office-clean-dark.webp'
                    }
                    alt="Live 3D Office Mini-View"
                    className="h-full w-full object-cover opacity-95"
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
                    onClick={() => onChangeStudioTab('office')}
                    className="inline-flex items-center gap-1 font-bold text-[var(--tectonic-primary)] hover:underline"
                  >
                    Expand Full 3D Office <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          {/* TAB 3: SANDBOX & PRIVACY */}
          {activeStudioTab === 'sandbox' ? (
            <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-12">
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
                <pre className="flex-1 overflow-x-auto p-4 font-mono text-[11.5px] leading-relaxed text-[var(--tectonic-terminal-mint)]">
                  <code>{SANDBOX_ADK_CODE}</code>
                </pre>
              </div>
            </div>
          ) : null}

          {/* TAB 4: INTERACTIVE ADK BUILDER */}
          {activeStudioTab === 'builder' ? (
            <div className="p-4 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--tectonic-text-muted)]">
                    Presets:
                  </span>
                  {ADK_BUILDER_PRESETS.map((preset) => {
                    const active = preset.id === presetId
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSwitchPreset(preset.id)}
                        className={`rounded-full border px-3.5 py-1 font-mono text-[11px] font-bold transition-all ${
                          active
                            ? 'tectonic-btn-gradient border-transparent'
                            : 'border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-elevated)] text-[var(--tectonic-text-secondary)] hover:border-[var(--tectonic-highlight-border)]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    )
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setVisibleLogsCount(1)
                    setAdkRunning(true)
                  }}
                  className="tectonic-btn-gradient inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-mono text-[11px] font-bold"
                >
                  <Play className="h-3 w-3" />
                  {adkRunning ? 'Running ADK...' : 'Simulate Workflow'}
                </button>
              </div>

              {/* 3-Column Interactive View */}
              <div className="grid gap-4 lg:grid-cols-12">
                <div className="flex flex-col justify-between rounded-2xl border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] p-4 lg:col-span-3">
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--tectonic-primary)]">
                      1. User Input
                    </div>
                    <textarea
                      rows={5}
                      value={customAdkInput}
                      onChange={(e) => setCustomAdkInput(e.target.value)}
                      aria-label="ADK workflow user input"
                      className="mt-2.5 w-full resize-none rounded-xl border border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)] p-3 text-xs leading-relaxed text-[#F8FAFC] focus:border-[var(--tectonic-primary)] focus:outline-none"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[var(--tectonic-border)] pt-2.5 font-mono text-[10px] text-[var(--tectonic-text-muted)]">
                    <span>Google ADK Runtime</span>
                    <span className="font-semibold text-[var(--tectonic-status-pass)]">FinOps Cap OK</span>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] p-4 lg:col-span-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--tectonic-secondary-node)]">
                      2. Agent Topology Graph
                    </span>
                    <span className="font-mono text-[10px] text-[var(--tectonic-text-muted)]">
                      Coordinator → Sub-agents
                    </span>
                  </div>

                  <div className="my-3 flex flex-col items-center gap-3">
                    <div className="flex items-center gap-2 rounded-xl border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-4 py-2 font-mono text-xs font-bold text-[var(--tectonic-text)] shadow-sm">
                      <Cpu className="h-3.5 w-3.5 text-[var(--tectonic-primary)]" />
                      {activePreset.coordinator}
                    </div>

                    <div className="grid w-full grid-cols-3 gap-2">
                      {activePreset.subAgents.map((sub, sIdx) => (
                        <div key={sub.name} className="flex flex-col items-center">
                          <div
                            className="h-4 w-0.5 transition-colors"
                            style={{
                              backgroundColor:
                                visibleLogsCount > sIdx
                                  ? 'var(--tectonic-secondary)'
                                  : 'var(--tectonic-border-strong)',
                            }}
                          />
                          <div className="w-full rounded-xl border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-solid)] p-2.5 text-center">
                            <div className="font-sans text-[11px] font-bold text-[var(--tectonic-text)]">
                              {sub.name}
                            </div>
                            <div className="mt-0.5 text-[10px] text-[var(--tectonic-text-muted)]">
                              {sub.role}
                            </div>
                            <div className="mt-1.5 truncate rounded bg-[var(--tectonic-terminal-bg)] px-1.5 py-0.5 font-mono text-[9px] text-[var(--tectonic-terminal-code)]">
                              {sub.tool}
                            </div>
                            <div className="mt-1 font-mono text-[9px] font-bold text-[var(--tectonic-status-pass)]">
                              {sub.status}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)] p-4 text-[#CBD5E1] lg:col-span-4">
                  <div>
                    <div className="flex items-center justify-between border-b border-[var(--tectonic-terminal-border)] pb-2">
                      <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--tectonic-terminal-mint)]">
                        <Terminal className="h-3.5 w-3.5" />
                        3. System Terminal
                      </span>
                      <span className="font-mono text-[9.5px] text-[#94A3B8]">stdout • adk-cli</span>
                    </div>

                    <div className="mt-3 space-y-2 font-mono text-[10.5px] leading-relaxed">
                      {activePreset.terminalLogs.slice(0, visibleLogsCount).map((line, i) => (
                        <div key={i} className="text-[#CBD5E1]">
                          <span className="mr-1.5 text-[var(--tectonic-terminal-code)]">$</span>
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 border-t border-[var(--tectonic-terminal-border)] pt-2 font-mono text-[10px] text-[var(--tectonic-terminal-mint)]">
                    ✓ Critic Verified · 0 Hallucinated Tool Calls
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
