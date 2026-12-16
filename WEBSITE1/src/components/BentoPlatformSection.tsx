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
  const [selectedNodeId, setSelectedNodeId] = useState<string>('coordinator')
  const [guardCheckTick, setGuardCheckTick] = useState(0)
  const [budgetCap, setBudgetCap] = useState<number>(10)
  const currentSpend = 4.2
  const spendPct = Math.min(100, Math.round((currentSpend / budgetCap) * 100))
  const isNearLimit = spendPct >= 80
  const [activeMcpId, setActiveMcpId] = useState<string>(MCP_INTEGRATION_TILES[0].id)
  const [activeRagIdx, setActiveRagIdx] = useState<number>(0)
  const [rolledBack, setRolledBack] = useState(true)

  const selectedNode =
    BENTO_FLEET_NODES.find((n) => n.id === selectedNodeId) ?? BENTO_FLEET_NODES[0]
  const activeMcp =
    MCP_INTEGRATION_TILES.find((t) => t.id === activeMcpId) ?? MCP_INTEGRATION_TILES[0]
  const activeRag = RAG_STAGES[activeRagIdx] ?? RAG_STAGES[0]

  const renderMcpIcon = (id: string) => {
    switch (id) {
      case 'meta-ads':
        return <Megaphone className="h-4 w-4 text-[var(--tectonic-primary)]" />
      case 'ga4':
        return <BarChart3 className="h-4 w-4 text-[var(--tectonic-secondary-node)]" />
      case 'postgres':
        return <Database className="h-4 w-4 text-[var(--tectonic-status-pass)]" />
      default:
        return <Globe className="h-4 w-4 text-[var(--tectonic-secondary)]" />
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
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--tectonic-primary)]">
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
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--tectonic-primary)]">
                  <Network className="h-3.5 w-3.5" />
                  HIERARCHICAL TOPOLOGY
                </span>
                <h3 className="mt-1.5 font-sans text-xl font-bold text-[var(--tectonic-text)]">
                  Hierarchical Leader &amp; Worker Fleets
                </h3>
              </div>
              <span className="rounded-full border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-3 py-1 font-mono text-[10px] font-bold text-[var(--tectonic-primary)]">
                Click any agent node
              </span>
            </div>

            <div className="relative mt-5 overflow-hidden rounded-2xl border border-[var(--tectonic-border)] bg-[var(--tectonic-diagram-bg)] p-4">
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
                        style={{
                          stroke: isEdgeActive
                            ? 'var(--tectonic-bridge-active)'
                            : 'var(--tectonic-bridge-idle)',
                        }}
                        strokeWidth={isEdgeActive ? 0.8 : 0.42}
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
                          ? 'tectonic-btn-gradient z-20 border-transparent'
                          : isLeader
                            ? 'z-10 border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-diagram-node)] text-[var(--tectonic-text)] hover:border-[var(--tectonic-primary)]'
                            : 'z-10 border-[var(--tectonic-border-strong)] bg-[var(--tectonic-diagram-node)] text-[var(--tectonic-text-secondary)] hover:border-[var(--tectonic-secondary-node)] hover:text-[var(--tectonic-text)]'
                      }`}
                    >
                      <div className="font-sans text-[11px] font-bold whitespace-nowrap">
                        {node.name}
                      </div>
                      <div
                        className={`hidden font-mono text-[9px] sm:block ${
                          active
                            ? 'opacity-85'
                            : isLeader
                              ? 'text-[var(--tectonic-primary)]'
                              : 'text-[var(--tectonic-secondary-node)]'
                        }`}
                      >
                        {isLeader ? 'Root' : 'Sub-agent'}
                      </div>
                    </button>
                  )
                })}
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)] px-3.5 py-2.5">
                <div className="text-xs text-[#CBD5E1]">
                  <strong className="font-mono text-[var(--tectonic-terminal-mint)]">
                    {selectedNode.name}:
                  </strong>{' '}
                  {selectedNode.summary}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedNode.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-[var(--tectonic-terminal-code)]"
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
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--tectonic-status-pass)]">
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
                className="rounded-lg border border-[var(--tectonic-status-pass-border)] bg-[var(--tectonic-status-pass-bg)] px-2.5 py-1 font-mono text-[10px] font-bold text-[var(--tectonic-status-pass)] hover:opacity-90"
              >
                Re-verify #{guardCheckTick + 1}
              </button>
            </div>

            {/* Visual 3D Shield Graphic */}
            <div className="my-4 flex items-center justify-center rounded-2xl border border-[var(--tectonic-border)] bg-[var(--tectonic-diagram-bg)] py-5">
              <div className="relative flex items-center justify-center">
                <div
                  className="absolute h-24 w-24 rounded-full opacity-35 blur-xl"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--tectonic-primary) 0%, var(--tectonic-secondary) 100%)',
                  }}
                />
                <svg
                  width="88"
                  height="96"
                  viewBox="0 0 88 96"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="relative"
                >
                  <path
                    d="M44 6L78 20V46C78 67.5 63.4 85.2 44 91C24.6 85.2 10 67.5 10 46V20L44 6Z"
                    style={{
                      fill: 'var(--tectonic-surface-solid)',
                      stroke: 'var(--tectonic-primary)',
                    }}
                    strokeWidth="2.5"
                  />
                  <path
                    d="M44 13L71 24.2V45.6C71 63.1 59.3 77.7 44 82.8V13Z"
                    style={{ fill: 'var(--tectonic-secondary)' }}
                    fillOpacity="0.16"
                  />
                  <path
                    d="M32 47L40 55L57 38"
                    style={{ stroke: 'var(--tectonic-status-pass)' }}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Terminal Policy Check Log */}
            <div className="space-y-2 rounded-2xl border border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)] p-3.5 font-mono text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-[#CBD5E1]">input_policy_check()</span>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[var(--tectonic-terminal-mint)]">
                  ALLOW
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#CBD5E1]">redact_pii_schema_validate()</span>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[var(--tectonic-terminal-mint)]">
                  PASS
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#CBD5E1]">finops_quota_guard()</span>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[var(--tectonic-terminal-code)]">
                  OK
                </span>
              </div>
            </div>
          </article>

          {/* CARD 3: Enterprise FinOps Protection */}
          <article className="tectonic-glass-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--tectonic-primary)]">
                <DollarSign className="h-3.5 w-3.5" />
                HARD SPEND ENFORCEMENT
              </span>
              <h3 className="mt-1.5 font-sans text-xl font-bold text-[var(--tectonic-text)]">
                Enterprise FinOps Protection
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--tectonic-text-secondary)]">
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
                          ? 'tectonic-btn-gradient border-transparent'
                          : 'border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-elevated)] text-[var(--tectonic-text-secondary)] hover:border-[var(--tectonic-highlight-border)]'
                      }`}
                    >
                      ${cap}/mo
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Visual Progress Bar */}
            <div className="mt-5 rounded-2xl border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="font-bold text-[var(--tectonic-text)]">
                  ${currentSpend.toFixed(2)} / ${budgetCap.toFixed(2)} Monthly
                </span>
                <span
                  className="font-semibold"
                  style={{
                    color: isNearLimit
                      ? 'var(--tectonic-status-fail)'
                      : 'var(--tectonic-status-pass)',
                  }}
                >
                  Hard Block at ${budgetCap.toFixed(2)}
                </span>
              </div>

              <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[var(--tectonic-border)]">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${spendPct}%`,
                    background: isNearLimit
                      ? 'var(--tectonic-progress-warn)'
                      : 'var(--tectonic-progress-fill)',
                  }}
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-[var(--tectonic-text-muted)]">
                <span>Utilization: {spendPct}%</span>
                <span
                  className="font-semibold"
                  style={{
                    color: isNearLimit
                      ? 'var(--tectonic-status-fail)'
                      : 'var(--tectonic-status-pass)',
                  }}
                >
                  {isNearLimit ? '⚠ 80% Alert Triggered' : '✓ Within Safe Runway'}
                </span>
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
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--tectonic-secondary-node)]">
                  <Activity className="h-3.5 w-3.5" />
                  MODEL CONTEXT PROTOCOL (MCP)
                </span>
                <h3 className="mt-1.5 font-sans text-xl font-bold text-[var(--tectonic-text)]">
                  Connect Any App (MCP), Meta Ads, GA4 &amp; Visual Studio
                </h3>
              </div>
              <span className="rounded-full border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-3 py-1 font-mono text-[10px] font-semibold text-[var(--tectonic-primary)]">
                4 Native Connectors
              </span>
            </div>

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
                        ? 'tectonic-highlighted-card'
                        : 'border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] hover:border-[var(--tectonic-highlight-border)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-solid)]">
                          {renderMcpIcon(tile.id)}
                        </span>
                        <span className="h-2 w-2 rounded-full bg-[var(--tectonic-status-pass)]" />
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

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)] px-4 py-3 font-mono text-[11px]">
              <span className="text-[var(--tectonic-terminal-mint)]">{activeMcp.endpoint}</span>
              <div className="flex flex-wrap gap-1.5">
                {activeMcp.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] text-[#CBD5E1]"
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
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--tectonic-primary)]">
                <BookOpen className="h-3.5 w-3.5" />
                GROUNDED KNOWLEDGE + SQLITE
              </span>
              <h3 className="mt-1.5 font-sans text-xl font-bold text-[var(--tectonic-text)]">
                Company Docs (RAG) &amp; Memory
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--tectonic-text-secondary)]">
                Self-correcting multi-hop RAG over 50 GB shared stores paired with persistent SQLite
                session memory.
              </p>
            </div>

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
                        ? 'tectonic-btn-gradient border-transparent'
                        : 'border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-elevated)] text-[var(--tectonic-text-secondary)] hover:border-[var(--tectonic-highlight-border)]'
                    }`}
                  >
                    {stage.pill}
                  </button>
                )
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)] p-4">
              <p className="text-xs leading-relaxed text-[#CBD5E1]">{activeRag.summary}</p>
              <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-2.5 font-mono text-[10.5px] text-[var(--tectonic-terminal-mint)]">
                <Terminal className="h-3 w-3 shrink-0 text-[var(--tectonic-terminal-code)]" />
                <span className="truncate">{activeRag.trace}</span>
              </div>
            </div>
          </article>

          {/* CARD 6 (Wide): In-Place Editing, PromptOps & 1-Click Undo */}
          <article className="tectonic-glass-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--tectonic-secondary-node)]">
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
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-3.5 py-1.5 font-mono text-[11px] font-bold text-[var(--tectonic-primary)] transition-opacity hover:opacity-85"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {rolledBack ? '1-Click Undo Ready (v1.4 Active)' : 'Promote v1.5 Candidate'}
              </button>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div
                className={`rounded-2xl border bg-[var(--tectonic-terminal-bg)] p-4 font-mono text-[11px] transition-all ${
                  rolledBack
                    ? 'border-[var(--tectonic-status-pass)] ring-1 ring-[var(--tectonic-status-pass-border)]'
                    : 'border-[var(--tectonic-terminal-border)] opacity-75'
                }`}
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-bold text-[var(--tectonic-terminal-mint)]">
                    v1.4 - Active (Critic Score: 98/100)
                  </span>
                  {rolledBack ? (
                    <Check className="h-3.5 w-3.5 text-[var(--tectonic-terminal-mint)]" />
                  ) : null}
                </div>
                <pre className="mt-3 overflow-x-auto leading-relaxed text-[var(--tectonic-terminal-mint)]">
{`+ pii_shield: STRICT_REDACT
+ budget_cap_usd: 10.00
+ max_tool_retries: 2
+ require_rag_citation: true`}
                </pre>
              </div>

              <div
                className={`rounded-2xl border bg-[var(--tectonic-terminal-bg)] p-4 font-mono text-[11px] transition-all ${
                  !rolledBack
                    ? 'border-[var(--tectonic-terminal-code)] ring-1 ring-[var(--tectonic-highlight-border)]'
                    : 'border-[var(--tectonic-terminal-border)] opacity-85'
                }`}
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-bold text-[var(--tectonic-terminal-code)]">
                    v1.5 - Candidate
                  </span>
                  <span
                    className="rounded px-2 py-0.5 text-[9.5px] font-bold"
                    style={{
                      backgroundColor: 'var(--tectonic-status-fail-bg)',
                      color: 'var(--tectonic-status-fail)',
                    }}
                  >
                    Critic: 89/100
                  </span>
                </div>
                <pre className="mt-3 overflow-x-auto leading-relaxed text-[#94A3B8]">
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
                <strong className="text-[var(--tectonic-status-pass)]">
                  {rolledBack
                    ? 'v1.4 Restored via 1-Click Rollback • Zero Downtime'
                    : 'Previewing v1.5 Candidate • Rollback available in 1 click'}
                </strong>
              </span>
              <span className="text-[var(--tectonic-secondary-node)]">SHA-256 Revision History</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
