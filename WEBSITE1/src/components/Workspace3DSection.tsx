'use client'

import { useState } from 'react'
import { ArrowUpRight, Cpu, Layers, Moon, Network, Sun } from 'lucide-react'
import { OFFICE_STATIONS, WORKSPACE_3D_BREAKDOWN } from '../data/landingData'

type OfficeViewMode = 'daylight' | 'obsidian' | 'topology'

type Workspace3DSectionProps = {
  onOpenBlueprintModal: () => void
}

export function Workspace3DSection({ onOpenBlueprintModal }: Workspace3DSectionProps) {
  const [mode, setMode] = useState<OfficeViewMode>('obsidian')
  const [activeBreakdownIdx, setActiveBreakdownIdx] = useState(0)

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
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-300">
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
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface)] p-1.5"
          >
            <button
              type="button"
              onClick={() => setMode('daylight')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[11px] font-semibold transition-all ${
                mode === 'daylight'
                  ? 'bg-amber-400 text-[#060913] shadow-sm'
                  : 'text-[var(--tectonic-text-muted)] hover:text-[var(--tectonic-text)]'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
              Bright Daylight Mode
            </button>

            <button
              type="button"
              onClick={() => setMode('obsidian')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[11px] font-semibold transition-all ${
                mode === 'obsidian'
                  ? 'bg-gradient-to-r from-[#6366F1] to-[#06B6D4] text-white shadow-sm'
                  : 'text-[var(--tectonic-text-muted)] hover:text-[var(--tectonic-text)]'
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
              Obsidian Dark Mode
            </button>

            <button
              type="button"
              onClick={() => setMode('topology')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[11px] font-semibold transition-all ${
                mode === 'topology'
                  ? 'bg-cyan-500 text-[#060913] shadow-sm'
                  : 'text-[var(--tectonic-text-muted)] hover:text-[var(--tectonic-text)]'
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
          <div className="relative flex min-h-[360px] flex-col overflow-hidden rounded-2xl border border-[var(--tectonic-border-strong)] bg-[#060913] sm:min-h-[440px] lg:col-span-7">
            {mode === 'topology' ? (
              <div className="tectonic-grid-bg relative flex h-full flex-1 flex-col justify-between p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                    COORDINATOR TOPOLOGY GRAPH
                  </span>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                    ADK Edges Verified
                  </span>
                </div>

                {/* SVG Interactive Topology Overlay */}
                <svg viewBox="0 0 640 360" className="my-auto h-full max-h-[340px] w-full">
                  <polygon
                    points="320,26 596,180 320,334 44,180"
                    fill="#0F1629"
                    fillOpacity="0.9"
                    stroke="rgba(99, 102, 241, 0.4)"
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
                          stroke={highlighted ? '#06B6D4' : '#475569'}
                          strokeWidth={highlighted ? 2.5 : 1.3}
                          strokeDasharray="6 4"
                          className={highlighted ? 'animate-dash-flow' : ''}
                        />
                        <circle
                          cx={sx}
                          cy={sy}
                          r={highlighted ? 11 : 7}
                          fill={highlighted ? station.accent : '#131B31'}
                          stroke={station.accent}
                          strokeWidth="2"
                        />
                        <text
                          x={sx}
                          y={sy - 16}
                          textAnchor="middle"
                          fill="#E2E8F0"
                          fontSize="10"
                          fontFamily="monospace"
                          fontWeight="600"
                        >
                          {station.name.split('·')[0].trim()}
                        </text>
                      </g>
                    )
                  })}
                  {/* Central Coordinator Node */}
                  <circle cx="329" cy="215" r="15" fill="#6366F1" stroke="#06B6D4" strokeWidth="3" />
                  <text
                    x="329"
                    y="246"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="700"
                  >
                    Lead Coordinator
                  </text>
                </svg>

                <div className="flex items-center justify-between font-mono text-[10.5px] text-slate-400">
                  <span>Click breakdown cards on the right to highlight active wings</span>
                  <span className="text-cyan-300">8 Nodes Synchronized</span>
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

                {/* Glowing Bridges & Highlighted Station Pins */}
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
                        stroke={isHighlighted ? '#06B6D4' : '#6366F1'}
                        strokeOpacity={isHighlighted ? 0.95 : 0.3}
                        strokeWidth={isHighlighted ? 0.7 : 0.35}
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
                          ? 'animate-tectonic-beacon z-20 border-cyan-400 bg-[#060913]/95 text-white shadow-lg'
                          : 'z-10 border-white/15 bg-[#060913]/65 text-slate-300 opacity-75'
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

                <div className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#060913]/90 px-3 py-1.5 font-mono text-[10.5px] text-slate-200 backdrop-blur-md">
                  <Cpu className="h-3.5 w-3.5 text-cyan-400" />
                  <span>
                    {mode === 'daylight' ? 'Bright Daylight Mode' : 'Obsidian Dark Mode'} ·{' '}
                    <strong className="text-cyan-300">{activeGroup.title}</strong>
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
                        ? 'border-cyan-400/60 bg-gradient-to-r from-indigo-500/15 to-cyan-500/10 shadow-md'
                        : 'border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] hover:border-indigo-400/40'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                          active
                            ? 'bg-gradient-to-br from-[#6366F1] to-[#06B6D4] text-white'
                            : 'border border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface)] text-[var(--tectonic-text-muted)]'
                        }`}
                      >
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-sans text-base font-bold text-[var(--tectonic-text)]">
                          {item.step}. {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--tectonic-text-muted)]">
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
