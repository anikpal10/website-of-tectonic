'use client'

import { useState } from 'react'
import {
  Activity,
  BarChart3,
  BookOpen,
  Check,
  Database,
  DollarSign,
  GitCompare,
  Globe,
  Megaphone,
  Network,
  RotateCcw,
  Shield,
  ShieldCheck,
  Terminal,
} from 'lucide-react'
import {
  BENTO_FLEET_NODES,
  FINOPS_BUDGET_CAPS,
  MCP_INTEGRATION_TILES,
} from '../data/landingData'

const RAG_STAGES = [
  {
    id: 'route',
    pill: '1. Query Route',
    summary: 'Routes question between SQLite episodic memory and 50 GB shared Company Docs vector index.',
    trace: 'query_router -> selected: company_playbooks_v4 (hybrid BM25 + dense)',
  },
  {
    id: 'correct',
    pill: '2. Self-Correct',
    summary: 'Evaluates chunk relevance adversarially and re-queries if grounding confidence drops below 0.85.',
    trace: 'relevance_critic -> score 0.94 >= 0.85 threshold · zero fallback needed',
  },
  {
    id: 'cite',
    pill: '3. Cite Source',
    summary: 'Attaches verifiable document paths, section numbers, and immutable hash IDs to every claim.',
    trace: 'citations -> [refund_sla_2026.pdf §4.2, enterprise_finops_policy.md #L18]',
  },
] as const

export function BentoPlatformSection() {
  // Card 1: Fleet Node state
  const [selectedNodeId, setSelectedNodeId] = useState<string>('coordinator')

  // Card 2: Guardrail check pulse
  const [guardCheckTick, setGuardCheckTick] = useState(0)

  // Card 3: FinOps Monthly Cap selector
  const [budgetCap, setBudgetCap] = useState<number>(10)
  const currentSpend = 4.2
  const spendPct = Math.min(100, Math.round((currentSpend / budgetCap) * 100))
  const isNearLimit = spendPct >= 80

  // Card 4: Active MCP Tile
  const [activeMcpId, setActiveMcpId] = useState<string>(MCP_INTEGRATION_TILES[0].id)

  // Card 5: Active RAG pill
  const [activeRagIdx, setActiveRagIdx] = useState<number>(0)

  // Card 6: PromptOps rollback state
  const [rolledBack, setRolledBack] = useState(true)

  const selectedNode =
    BENTO_FLEET_NODES.find((n) => n.id === selectedNodeId) ?? BENTO_FLEET_NODES[0]
  const activeMcp =
    MCP_INTEGRATION_TILES.find((t) => t.id === activeMcpId) ?? MCP_INTEGRATION_TILES[0]
  const activeRag = RAG_STAGES[activeRagIdx] ?? RAG_STAGES[0]

  const renderMcpIcon = (id: string) => {
    switch (id) {
      case 'meta-ads':
        return <Megaphone className="h-4 w-4 text-indigo-400" />
      case 'ga4':
        return <BarChart3 className="h-4 w-4 text-cyan-400" />
      case 'postgres':
        return <Database className="h-4 w-4 text-emerald-400" />
      default:
        return <Globe className="h-4 w-4 text-violet-400" />
    }
  }

  return (
    <section
      id="finops-security"
      className="scroll-mt-20 border-b border-[var(--tectonic-border)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            CORE PLATFORM ARCHITECTURE
          </span>
          <h2 className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-[var(--tectonic-text)] sm:text-4xl lg:text-[2.65rem]">
            Engineered for Autonomous Reliability &amp; Cost Control
          </h2>
        </div>

        {/* 12-Column Asymmetric Bento Grid */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* CARD 1 (Wide): Hierarchical Leader & Worker Fleets */}
          <article className="tectonic-glass-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-indigo-400">
                  <Network className="h-3.5 w-3.5" />
                  HIERARCHICAL TOPOLOGY
                </span>
                <h3 className="mt-1.5 font-sans text-xl font-bold text-[var(--tectonic-text)]">
                  Hierarchical Leader &amp; Worker Fleets
                </h3>
              </div>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-[10px] font-bold text-cyan-300">
                Click any agent node
              </span>
            </div>

            {/* Interactive SVG + Node Diagram */}
            <div className="relative mt-5 overflow-hidden rounded-2xl border border-[var(--tectonic-border)] bg-[#050812] p-4">
              <div className="relative h-[220px] w-full">
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  {BENTO_FLEET_NODES.slice(1).map((worker) => {
                    const isEdgeActive =
                      selectedNodeId === 'coordinator' || selectedNodeId === worker.id
                    return (
                      <line
                        key={worker.id}
                        x1="50"
                        y1="22"
                        x2={worker.x}
                        y2={worker.y}
                        stroke={isEdgeActive ? '#06B6D4' : '#334155'}
                        strokeWidth={isEdgeActive ? 0.75 : 0.4}
                        strokeDasharray="2 1.5"
                        className={isEdgeActive ? 'animate-dash-flow' : ''}
                      />
                    )
                  })}
                </svg>

                {BENTO_FLEET_NODES.map((node) => {
                  const active = node.id === selectedNodeId
                  const isLeader = node.id === 'coordinator'
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      style={{ left: `${node.x}%`, top: `${node.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border px-3 py-2 text-center transition-all ${
                        active
                          ? 'z-20 border-cyan-400 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-[0_0_24px_rgba(6,182,212,0.45)]'
                          : isLeader
                            ? 'z-10 border-indigo-400/50 bg-[#0F1629] text-white hover:border-cyan-400'
                            : 'z-10 border-white/15 bg-[#0F1629] text-slate-200 hover:border-indigo-400'
                      }`}
                    >
                      <div className="font-sans text-[11px] font-bold whitespace-nowrap">
                        {node.name}
                      </div>
                      <div className="hidden font-mono text-[9px] text-cyan-200/80 sm:block">
                        {isLeader ? 'Root' : 'Sub-agent'}
                      </div>
                    </button>
                  )
                })}
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                <div className="text-xs text-slate-300">
                  <strong className="font-mono text-cyan-300">{selectedNode.name}:</strong>{' '}
                  {selectedNode.summary}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedNode.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-indigo-500/20 px-2 py-0.5 font-mono text-[10px] text-indigo-200"
                    >
                      {t}()
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* CARD 2: Deterministic Guardrails & Safety */}
          <article className="tectonic-glass-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-emerald-400">
                  <Shield className="h-3.5 w-3.5" />
                  ZERO-LLM RUNTIME GATE
                </span>
                <h3 className="mt-1.5 font-sans text-xl font-bold text-[var(--tectonic-text)]">
                  Deterministic Guardrails &amp; Safety
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setGuardCheckTick((t) => t + 1)}
                className="rounded-lg border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-300 hover:bg-emerald-500/20"
              >
                Re-verify #{guardCheckTick + 1}
              </button>
            </div>

            {/* Visual 3D Shield Graphic */}
            <div className="my-4 flex items-center justify-center rounded-2xl border border-[var(--tectonic-border)] bg-gradient-to-b from-[#0B1021] to-[#050812] py-5">
              <div className="relative flex items-center justify-center">
                <div className="absolute h-24 w-24 rounded-full bg-gradient-to-tr from-indigo-500/35 to-cyan-400/35 blur-xl" />
                <svg
                  width="88"
                  height="96"
                  viewBox="0 0 88 96"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="relative drop-shadow-[0_0_18px_rgba(16,185,129,0.45)]"
                >
                  <defs>
                    <linearGradient id="shield3d" x1="12" y1="8" x2="76" y2="88" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#6366F1" />
                      <stop offset="50%" stopColor="#06B6D4" />
                      <stop offset="100%" stopColor="#10B981" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M44 6L78 20V46C78 67.5 63.4 85.2 44 91C24.6 85.2 10 67.5 10 46V20L44 6Z"
                    fill="#0F1629"
                    stroke="url(#shield3d)"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M44 13L71 24.2V45.6C71 63.1 59.3 77.7 44 82.8V13Z"
                    fill="url(#shield3d)"
                    fillOpacity="0.18"
                  />
                  <path
                    d="M32 47L40 55L57 38"
                    stroke="#34D399"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Terminal Policy Check Log */}
            <div className="space-y-2 rounded-2xl border border-white/10 bg-[#050812] p-3.5 font-mono text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">input_policy_check()</span>
                <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                  ALLOW
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">redact_pii_schema_validate()</span>
                <span className="rounded bg-cyan-500/20 px-2 py-0.5 text-[10px] font-bold text-cyan-300">
                  PASS
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">finops_quota_guard()</span>
                <span className="rounded bg-indigo-500/25 px-2 py-0.5 text-[10px] font-bold text-indigo-300">
                  OK
                </span>
              </div>
            </div>
          </article>

          {/* CARD 3: Enterprise FinOps Protection */}
          <article className="tectonic-glass-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-cyan-400">
                <DollarSign className="h-3.5 w-3.5" />
                HARD SPEND ENFORCEMENT
              </span>
              <h3 className="mt-1.5 font-sans text-xl font-bold text-[var(--tectonic-text)]">
                Enterprise FinOps Protection
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--tectonic-text-muted)]">
                Select a hard monthly budget ceiling. Tectonic triggers alerts at 80% and enforces
                a strict circuit-breaker at 100%.
              </p>
            </div>

            {/* Interactive Monthly Budget Cap Selector */}
            <div className="mt-5">
              <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--tectonic-text-muted)]">
                Monthly Budget Cap
              </div>
              <div className="grid grid-cols-4 gap-2">
                {FINOPS_BUDGET_CAPS.map((cap) => {
                  const active = cap === budgetCap
                  return (
                    <button
                      key={cap}
                      type="button"
                      onClick={() => setBudgetCap(cap)}
                      className={`rounded-xl border py-2 font-mono text-xs font-bold transition-all ${
                        active
                          ? 'border-cyan-400 bg-gradient-to-r from-[#6366F1] to-[#06B6D4] text-white shadow-md'
                          : 'border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-elevated)] text-[var(--tectonic-text-secondary)] hover:border-indigo-400/50'
                      }`}
                    >
                      ${cap}/mo
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Visual Progress Bar */}
            <div className="mt-5 rounded-2xl border border-[var(--tectonic-border)] bg-[#050812] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="font-bold text-white">
                  ${currentSpend.toFixed(2)} / ${budgetCap.toFixed(2)} Monthly
                </span>
                <span className={isNearLimit ? 'text-amber-400' : 'text-emerald-400'}>
                  Hard Block at ${budgetCap.toFixed(2)}
                </span>
              </div>

              <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isNearLimit
                      ? 'bg-gradient-to-r from-amber-400 to-rose-500'
                      : 'bg-gradient-to-r from-[#6366F1] to-[#06B6D4]'
                  }`}
                  style={{ width: `${spendPct}%` }}
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-slate-400">
                <span>Utilization: {spendPct}%</span>
                <span>{isNearLimit ? '⚠ 80% Alert Triggered' : '✓ Within Safe Runway'}</span>
              </div>
            </div>
          </article>

          {/* CARD 4 (Wide): Connect Any App (MCP), Meta Ads, GA4 & Visual Studio */}
          <article
            id="integrations"
            className="tectonic-glass-card scroll-mt-24 flex flex-col justify-between rounded-3xl p-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-indigo-400">
                  <Activity className="h-3.5 w-3.5" />
                  MODEL CONTEXT PROTOCOL (MCP)
                </span>
                <h3 className="mt-1.5 font-sans text-xl font-bold text-[var(--tectonic-text)]">
                  Connect Any App (MCP), Meta Ads, GA4 &amp; Visual Studio
                </h3>
              </div>
              <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 font-mono text-[10px] font-semibold text-indigo-300">
                4 Native Connectors
              </span>
            </div>

            {/* 4 Integration Tiles */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {MCP_INTEGRATION_TILES.map((tile) => {
                const active = tile.id === activeMcpId
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => setActiveMcpId(tile.id)}
                    className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? 'border-cyan-400/70 bg-gradient-to-b from-indigo-500/20 to-cyan-500/10 shadow-md'
                        : 'border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] hover:border-indigo-400/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#060913]">
                          {renderMcpIcon(tile.id)}
                        </span>
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      </div>
                      <div className="mt-3 font-sans text-sm font-bold text-[var(--tectonic-text)]">
                        {tile.name}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-[var(--tectonic-text-muted)]">
                        {tile.category}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Selected MCP Tile Inspector Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#050812] px-4 py-3 font-mono text-[11px]">
              <span className="text-cyan-300">{activeMcp.endpoint}</span>
              <div className="flex flex-wrap gap-1.5">
                {activeMcp.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] text-slate-300"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* CARD 5: Company Docs (RAG) & Memory */}
          <article className="tectonic-glass-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-cyan-400">
                <BookOpen className="h-3.5 w-3.5" />
                GROUNDED KNOWLEDGE + SQLITE
              </span>
              <h3 className="mt-1.5 font-sans text-xl font-bold text-[var(--tectonic-text)]">
                Company Docs (RAG) &amp; Memory
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--tectonic-text-muted)]">
                Self-correcting multi-hop RAG over 50 GB shared stores paired with persistent SQLite
                session memory.
              </p>
            </div>

            {/* Feature Pills: 1. Query Route, 2. Self-Correct, 3. Cite Source */}
            <div className="mt-5 flex flex-wrap gap-2">
              {RAG_STAGES.map((stage, idx) => {
                const active = idx === activeRagIdx
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveRagIdx(idx)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-bold transition-all ${
                      active
                        ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300'
                        : 'border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-elevated)] text-[var(--tectonic-text-secondary)] hover:border-indigo-400/50'
                    }`}
                  >
                    {stage.pill}
                  </button>
                )
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-[#050812] p-4">
              <p className="text-xs leading-relaxed text-slate-300">{activeRag.summary}</p>
              <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-2.5 font-mono text-[10.5px] text-emerald-300">
                <Terminal className="h-3 w-3 shrink-0 text-cyan-400" />
                <span className="truncate">{activeRag.trace}</span>
              </div>
            </div>
          </article>

          {/* CARD 6 (Wide): In-Place Editing, PromptOps & 1-Click Undo */}
          <article className="tectonic-glass-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-violet-400">
                  <GitCompare className="h-3.5 w-3.5" />
                  PROMPTOPS &amp; SAFE ROLLBACKS
                </span>
                <h3 className="mt-1.5 font-sans text-xl font-bold text-[var(--tectonic-text)]">
                  In-Place Editing, PromptOps &amp; 1-Click Undo
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setRolledBack((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3.5 py-1.5 font-mono text-[11px] font-bold text-cyan-300 transition-colors hover:bg-cyan-500/25"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {rolledBack ? '1-Click Undo Ready (v1.4 Active)' : 'Promote v1.5 Candidate'}
              </button>
            </div>

            {/* Side-by-Side Diff Viewer */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div
                className={`rounded-2xl border p-4 font-mono text-[11px] transition-all ${
                  rolledBack
                    ? 'border-emerald-400/50 bg-[#050812] ring-1 ring-emerald-400/25'
                    : 'border-white/10 bg-[#050812]/70 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-bold text-emerald-300">
                    v1.4 - Active (Critic Score: 98/100)
                  </span>
                  {rolledBack ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : null}
                </div>
                <pre className="mt-3 overflow-x-auto leading-relaxed text-slate-300">
{`+ pii_shield: STRICT_REDACT
+ budget_cap_usd: 10.00
+ max_tool_retries: 2
+ require_rag_citation: true`}
                </pre>
              </div>

              <div
                className={`rounded-2xl border p-4 font-mono text-[11px] transition-all ${
                  !rolledBack
                    ? 'border-cyan-400/60 bg-[#050812] ring-1 ring-cyan-400/30'
                    : 'border-white/10 bg-[#050812]/80'
                }`}
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-bold text-amber-300">v1.5 - Candidate</span>
                  <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[9.5px] text-amber-300">
                    Critic: 89/100
                  </span>
                </div>
                <pre className="mt-3 overflow-x-auto leading-relaxed text-slate-400">
{`  pii_shield: STRICT_REDACT
~ budget_cap_usd: 25.00
- max_tool_retries: 5
~ require_rag_citation: optional`}
                </pre>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-[var(--tectonic-text-muted)]">
              <span>
                Status:{' '}
                <strong className="text-emerald-400">
                  {rolledBack
                    ? 'v1.4 Restored via 1-Click Rollback • Zero Downtime'
                    : 'Previewing v1.5 Candidate • Rollback available in 1 click'}
                </strong>
              </span>
              <span className="text-cyan-400">SHA-256 Revision History</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
