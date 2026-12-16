'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { ArrowRight, Box, CheckCircle2, Lock, Map as MapIcon, RotateCw, X } from 'lucide-react'
import { LIVING_OFFICE_CHAPTERS } from '../data/tectonicData'
import { TectonicLogo } from './TectonicLogo'

const ThreeLivingOffice = dynamic(() => import('./ThreeLivingOffice'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[var(--tectonic-diagram-bg)] font-mono text-xs text-[var(--tectonic-primary)]">
      Initializing Interactive 3D Office Canvas...
    </div>
  ),
})

export type StudioModalMode = 'studio' | 'sandbox' | 'blueprint' | null

type StudioModalProps = {
  theme: 'light' | 'dark'
  mode: StudioModalMode
  onClose: () => void
  onJumpToSandbox: () => void
}

export function StudioModal({ theme, mode, onClose, onJumpToSandbox }: StudioModalProps) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [activeStationIdx, setActiveStationIdx] = useState(0)
  const [orbit360, setOrbit360] = useState(true)
  const [blueprintView, setBlueprintView] = useState<'3d' | '2d'>('3d')
  const scrollProgressRef = useRef(0.15)

  useEffect(() => {
    if (!mode) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mode, onClose])

  if (!mode) return null

  const isDark = theme === 'dark'

  if (mode === 'blueprint') {
    const activeChapter = LIVING_OFFICE_CHAPTERS[activeStationIdx] ?? LIVING_OFFICE_CHAPTERS[0]
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="blueprint-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-md"
        onClick={onClose}
      >
        <div
          className="tectonic-highlighted-card flex h-[84vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl text-[var(--tectonic-text)]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] px-6 py-4">
            <div className="flex items-center gap-3">
              <TectonicLogo size="sm" />
              <span
                id="blueprint-modal-title"
                className="rounded-full border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-3 py-1 font-mono text-[11px] font-bold text-[var(--tectonic-primary)]"
              >
                Live 3D Office &amp; ADK Blueprint
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setBlueprintView('3d')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-bold ${
                  blueprintView === '3d'
                    ? 'tectonic-btn-gradient'
                    : 'border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-solid)] text-[var(--tectonic-text-secondary)]'
                }`}
              >
                <Box className="h-3.5 w-3.5" />
                3D Orbit
              </button>
              <button
                type="button"
                onClick={() => setBlueprintView('2d')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-bold ${
                  blueprintView === '2d'
                    ? 'tectonic-btn-gradient'
                    : 'border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-solid)] text-[var(--tectonic-text-secondary)]'
                }`}
              >
                <MapIcon className="h-3.5 w-3.5" />
                2D Blueprint
              </button>
              {blueprintView === '3d' ? (
                <button
                  type="button"
                  onClick={() => setOrbit360((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-bold ${
                    orbit360
                      ? 'border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] text-[var(--tectonic-primary)]'
                      : 'border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-solid)] text-[var(--tectonic-text-secondary)]'
                  }`}
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  {orbit360 ? 'Spinning' : 'Paused'}
                </button>
              ) : null}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close 3D blueprint modal"
                className="rounded-lg border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-solid)] p-2 text-[var(--tectonic-text-secondary)] hover:border-[var(--tectonic-highlight-border)] hover:text-[var(--tectonic-text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid flex-1 overflow-hidden lg:grid-cols-12">
            <div className="relative h-full min-h-[300px] bg-[var(--tectonic-diagram-bg)] lg:col-span-8">
              {blueprintView === '3d' ? (
                <ThreeLivingOffice
                  activeIdx={activeStationIdx}
                  scrollProgressRef={scrollProgressRef}
                  orbit360={orbit360}
                  labelsMode="all"
                  hasErrorPulse={false}
                  darkMode={isDark}
                  onSelectStation={setActiveStationIdx}
                  fallback2D={
                    <img
                      src={
                        isDark
                          ? '/images/tectonic-office-clean-dark.webp'
                          : '/images/tectonic-office-clean-light.webp'
                      }
                      alt="3D Office Fallback"
                      className="h-full w-full object-cover"
                    />
                  }
                />
              ) : (
                <div className="tectonic-grid-bg flex h-full items-center justify-center p-6">
                  <svg viewBox="0 0 640 400" className="h-full max-h-[380px] w-full">
                    <polygon
                      points="320,30 600,195 320,365 40,195"
                      style={{
                        fill: 'var(--tectonic-surface-solid)',
                        stroke: 'var(--tectonic-highlight-border)',
                      }}
                      strokeWidth="1.5"
                    />
                    {LIVING_OFFICE_CHAPTERS.map((ch, idx) => {
                      const sx = 64 + ch.hotspot[0] * 5.1
                      const sy = 30 + ch.hotspot[1] * 3.35
                      const isCurr = idx === activeStationIdx
                      return (
                        <g
                          key={ch.id}
                          onClick={() => setActiveStationIdx(idx)}
                          className="cursor-pointer"
                        >
                          <line
                            x1="335"
                            y1="235"
                            x2={sx}
                            y2={sy}
                            style={{
                              stroke: isCurr
                                ? 'var(--tectonic-bridge-active)'
                                : 'var(--tectonic-bridge-idle)',
                            }}
                            strokeWidth={isCurr ? 2.5 : 1.2}
                            strokeDasharray="5 4"
                          />
                          <circle
                            cx={sx}
                            cy={sy}
                            r={isCurr ? 12 : 8}
                            style={{
                              fill: isCurr
                                ? 'var(--tectonic-primary)'
                                : 'var(--tectonic-diagram-node)',
                              stroke: 'var(--tectonic-primary)',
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
                          >
                            {ch.shortLabel.replace('● ', '')}
                          </text>
                        </g>
                      )
                    })}
                  </svg>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between border-t border-[var(--tectonic-border)] bg-[var(--tectonic-surface-solid)] p-5 lg:col-span-4 lg:border-t-0 lg:border-l">
              <div className="space-y-2.5 overflow-y-auto">
                <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--tectonic-primary)]">
                  Interactive Stations (Click to Focus)
                </div>
                {LIVING_OFFICE_CHAPTERS.map((ch, idx) => {
                  const active = idx === activeStationIdx
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setActiveStationIdx(idx)}
                      className={`w-full rounded-xl border p-3 text-left transition-all ${
                        active
                          ? 'tectonic-highlighted-card'
                          : 'border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] hover:border-[var(--tectonic-highlight-border)]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[11px] font-bold text-[var(--tectonic-text)]">
                        <span>{ch.title}</span>
                        <span className="text-[var(--tectonic-primary)]">{ch.index}</span>
                      </div>
                      <p className="mt-1 text-[11px] text-[var(--tectonic-text-secondary)]">
                        {ch.badge}
                      </p>
                    </button>
                  )
                })}
              </div>

              <div className="mt-4 rounded-xl border border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)] p-3 font-mono text-[11px] text-[var(--tectonic-terminal-mint)]">
                {activeChapter.logLine}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="tectonic-highlighted-card w-full max-w-md overflow-hidden rounded-3xl p-6 text-[var(--tectonic-text)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--tectonic-border)] pb-4">
          <TectonicLogo size="sm" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-elevated)] p-1.5 text-[var(--tectonic-text-secondary)] hover:border-[var(--tectonic-highlight-border)] hover:text-[var(--tectonic-text)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h3 id="studio-modal-title" className="mt-5 font-sans text-2xl font-extrabold text-[var(--tectonic-text)]">
          {mode === 'sandbox'
            ? 'Launch Live ADK Sandbox'
            : 'Start Building in Tectonic Studio'}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-[var(--tectonic-text-secondary)]">
          Provision your enterprise multi-agent workspace with built-in PII redaction, FinOps
          hard budget caps, and 100% Google ADK Python export.
        </p>

        {submitted ? (
          <div className="mt-5 rounded-2xl border border-[var(--tectonic-status-pass-border)] bg-[var(--tectonic-status-pass-bg)] p-4 text-xs text-[var(--tectonic-text)]">
            <div className="flex items-center gap-2 font-bold text-[var(--tectonic-status-pass)]">
              <CheckCircle2 className="h-4 w-4 text-[var(--tectonic-status-pass)]" />
              <span>Workspace provisioned for {email}</span>
            </div>
            <p className="mt-1.5 text-[var(--tectonic-text-secondary)]">
              Your interactive Tectonic Agent Studio session is ready—explore the Live 3D Office
              and ADK Sandbox below.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (email.trim()) setSubmitted(true)
            }}
            className="mt-5 space-y-3"
          >
            <div className="flex items-center gap-2 rounded-xl border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-elevated)] px-3.5 py-2.5 focus-within:border-[var(--tectonic-primary)]">
              <Lock className="h-4 w-4 text-[var(--tectonic-text-muted)]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="architect@company.com"
                className="w-full bg-transparent text-xs text-[var(--tectonic-text)] placeholder:text-[var(--tectonic-text-muted)] focus:outline-none"
              />
            </div>

            <button type="submit" className="tectonic-btn-gradient w-full rounded-xl py-3 text-xs font-bold">
              Continue Free with Work Email →
            </button>
          </form>
        )}

        <div className="mt-4 border-t border-[var(--tectonic-border)] pt-4">
          <button
            type="button"
            onClick={() => {
              onClose()
              onJumpToSandbox()
            }}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] py-2.5 font-mono text-xs font-bold text-[var(--tectonic-primary)] transition-opacity hover:opacity-85"
          >
            <span>Open Live Sandbox &amp; ADK Builder Now</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
