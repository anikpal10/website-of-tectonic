'use client'

import { useState } from 'react'
import { ArrowUpRight, Cpu, Layers, Moon, Network, Sun } from 'lucide-react'
import { OFFICE_STATIONS, WORKSPACE_3D_BREAKDOWN } from '../data/landingData'

type OfficeViewMode = 'daylight' | 'obsidian' | 'topology'

type Workspace3DSectionProps = {
  theme: 'light' | 'dark'
  onOpenBlueprintModal: () => void
}

export function Workspace3DSection({ theme, onOpenBlueprintModal }: Workspace3DSectionProps) {
  const [modeSelection, setModeSelection] = useState<{
    themeAtPick: 'light' | 'dark'
    mode: OfficeViewMode
  } | null>(null)
  const [activeBreakdownIdx, setActiveBreakdownIdx] = useState(0)

  const mode: OfficeViewMode =
    modeSelection && (modeSelection.mode === 'topology' || modeSelection.themeAtPick === theme)
      ? modeSelection.mode
      : theme === 'light'
        ? 'daylight'
        : 'obsidian'

  const selectMode = (next: OfficeViewMode) => {
    setModeSelection({ themeAtPick: theme, mode: next })
  }

  const activeGroup = WORKSPACE_3D_BREAKDOWN[activeBreakdownIdx] ?? WORKSPACE_3D_BREAKDOWN[0]

  return (
    <section
      id="architecture"
      className="relative overflow-hidden border-b border-[var(--tectonic-border)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--tectonic-primary)]">
              <Layers className="h-3.5 w-3.5" />
              3D WORKSPACE OBSERVABILITY
            </span>
            <h2 className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-[var(--tectonic-text)] sm:text-4xl lg:text-[2.65rem]">
              Watch Your AI Team Work in a Simple, Live 3D Office
            </h2>
          </div>

          {/* Mode Toggles */}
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

        {/* Interactive Container */}
        <div className="tectonic-glass-card mt-10 grid items-stretch gap-6 rounded-3xl p-4 sm:p-6 lg:grid-cols-12">
          {/* Left: Interactive 3D Isometric Office Visualization */}
          <div className="relative flex min-h-[360px] flex-col overflow-hidden rounded-2xl border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-diagram-bg)] sm:min-h-[440px] lg:col-span-7">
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

                <svg viewBox="0 0 640 360" className="my-auto h-full max-h-[340px] w-full">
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
                    style={{ fill: 'var(--tectonic-primary)', stroke: 'var(--tectonic-secondary)' }}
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

                <div className="flex items-center justify-between font-mono text-[10.5px] text-[var(--tectonic-text-muted)]">
                  <span>Click breakdown cards on the right to highlight active wings</span>
                  <span className="font-semibold text-[var(--tectonic-secondary-node)]">
                    8 Nodes Synchronized
                  </span>
                </div>
              </div>
            ) : (
              <>
                <img
                  src={
                    mode === 'daylight'
                      ? '/images/tectonic-office-clean-light.webp'
                      : '/images/tectonic-office-clean-dark.webp'
                  }
                  alt={
                    mode === 'daylight'
                      ? 'Tectonic Bright Daylight 3D Office view'
                      : 'Tectonic Obsidian Dark 3D Office view'
                  }
                  className="h-full w-full object-cover object-center transition-all duration-500"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      mode === 'daylight'
                        ? 'radial-gradient(circle at 50% 50%, transparent 56%, rgba(15, 23, 42, 0.14) 100%)'
                        : 'radial-gradient(circle at 50% 50%, transparent 48%, rgba(10, 13, 16, 0.45) 100%)',
                  }}
                />

                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  {OFFICE_STATIONS.slice(1).map((st) => {
                    const isHighlighted = activeGroup.stationIds.includes(st.id)
                    return (
                      <line
                        key={st.id}
                        x1="52"
                        y1="62"
                        x2={st.x}
                        y2={st.y}
                        style={{
                          stroke: isHighlighted
                            ? 'var(--tectonic-bridge-active)'
                            : 'var(--tectonic-bridge)',
                        }}
                        strokeOpacity={isHighlighted ? 0.95 : 0.32}
                        strokeWidth={isHighlighted ? 0.72 : 0.36}
                        strokeDasharray="1.8 1.4"
                        className={isHighlighted ? 'animate-dash-flow' : ''}
                      />
                    )
                  })}
                </svg>

                {OFFICE_STATIONS.map((station) => {
                  const isHighlighted = activeGroup.stationIds.includes(station.id)
                  return (
                    <div
                      key={station.id}
                      style={{ left: `${station.x}%`, top: `${station.y}%` }}
                      className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-bold whitespace-nowrap backdrop-blur-md transition-all ${
                        isHighlighted
                          ? 'animate-tectonic-beacon z-20 border-[var(--tectonic-primary)] bg-[var(--tectonic-terminal-bg)] text-[#F8FAFC] shadow-lg'
                          : 'z-10 border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface)] text-[var(--tectonic-text)] opacity-85'
                      }`}
                    >
                      <span
                        className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: station.accent }}
                      />
                      {station.name.split('·')[0].trim()}
                    </div>
                  )
                })}

                <div className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-2 rounded-full border border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)]/92 px-3 py-1.5 font-mono text-[10.5px] text-[#CBD5E1] backdrop-blur-md">
                  <Cpu className="h-3.5 w-3.5 text-[var(--tectonic-terminal-mint)]" />
                  <span>
                    {mode === 'daylight' ? 'Bright Daylight Mode' : 'Obsidian Dark Mode'} ·{' '}
                    <strong className="text-[var(--tectonic-terminal-code)]">
                      {activeGroup.title}
                    </strong>
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Right: Numbered Feature Breakdown + CTA */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="space-y-3.5">
              {WORKSPACE_3D_BREAKDOWN.map((item, idx) => {
                const active = idx === activeBreakdownIdx
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveBreakdownIdx(idx)}
                    className={`w-full rounded-2xl border p-4.5 text-left transition-all ${
                      active
                        ? 'tectonic-highlighted-card'
                        : 'border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] hover:border-[var(--tectonic-highlight-border)]'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                          active
                            ? 'tectonic-btn-gradient'
                            : 'border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-solid)] text-[var(--tectonic-text-muted)]'
                        }`}
                      >
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-sans text-base font-bold text-[var(--tectonic-text)]">
                          {item.step}. {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--tectonic-text-secondary)]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </button>
                )
              })}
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
        </div>
      </div>
    </section>
  )
}
