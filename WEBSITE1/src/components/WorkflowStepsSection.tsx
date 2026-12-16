'use client'

import { useState } from 'react'
import { RotateCcw, ShieldCheck, Sparkles, Terminal } from 'lucide-react'
import { WORKFLOW_STEPS } from '../data/landingData'

export function WorkflowStepsSection() {
  const [autopilotOn, setAutopilotOn] = useState(true)
  const [undoReverted, setUndoReverted] = useState(false)

  return (
    <section
      aria-label="Three-Step Agent Synthesis Workflow"
      className="border-b border-[var(--tectonic-border)] bg-[var(--tectonic-bg-alt)] py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-400">
            FROM IDEA TO PRODUCTION ADK
          </span>
          <h2 className="mt-3 font-sans text-3xl font-extrabold tracking-tight text-[var(--tectonic-text)] sm:text-4xl">
            Three Steps to a Governed Multi-Agent Team
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {WORKFLOW_STEPS.map((step) => (
            <article
              key={step.number}
              className="tectonic-glass-card flex flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="tectonic-gradient-text font-mono text-3xl font-extrabold">
                    {step.number}
                  </span>

                  {step.number === '01' ? (
                    <button
                      type="button"
                      onClick={() => setAutopilotOn((v) => !v)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10.5px] font-bold transition-all ${
                        autopilotOn
                          ? 'border-indigo-400/50 bg-indigo-500/20 text-indigo-300'
                          : 'border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-elevated)] text-[var(--tectonic-text-muted)]'
                      }`}
                    >
                      <Sparkles className="h-3 w-3" />
                      {autopilotOn ? '+ Autopilot ON' : 'Manual Gates'}
                    </button>
                  ) : step.number === '02' ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-[10.5px] font-bold text-emerald-300">
                      <ShieldCheck className="h-3 w-3" />
                      {step.badge}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setUndoReverted((u) => !u)}
                      className="inline-flex items-center gap-1 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 font-mono text-[10.5px] font-bold text-cyan-300 transition-colors hover:bg-cyan-500/25"
                    >
                      <RotateCcw className="h-3 w-3" />
                      {undoReverted ? 'Restored v1.4 ✓' : step.badge}
                    </button>
                  )}
                </div>

                <h3 className="mt-5 font-sans text-xl font-bold text-[var(--tectonic-text)]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--tectonic-text-muted)]">
                  {step.description}
                </p>
              </div>

              {/* Micro Interactive Terminal Preview */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-[#050812] p-3.5 font-mono text-[11px] text-slate-300">
                <div className="mb-1.5 flex items-center justify-between text-[9.5px] uppercase tracking-wider text-slate-400">
                  <span className="inline-flex items-center gap-1.5 text-cyan-400">
                    <Terminal className="h-3 w-3" />
                    {step.previewTag}
                  </span>
                  <span className="text-emerald-400">LIVE</span>
                </div>

                {step.number === '02' ? (
                  <p className="leading-relaxed">
                    customer:{' '}
                    <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-emerald-300">
                      [REDACTED_EMAIL]
                    </span>{' '}
                    · order:{' '}
                    <span className="rounded bg-cyan-500/20 px-1.5 py-0.5 text-cyan-300">
                      [REDACTED_ORDER]
                    </span>{' '}
                    · policy: ALLOW
                  </p>
                ) : step.number === '03' ? (
                  <p className="leading-relaxed text-indigo-200">
                    {undoReverted
                      ? '✓ Rolled back safely to v1.4 - Active (Critic Score: 98/100)'
                      : step.previewSnippet}
                  </p>
                ) : (
                  <p className="leading-relaxed text-indigo-200">
                    {autopilotOn
                      ? step.previewSnippet
                      : 'Human Checkpoint paused at Step 2: Schema Review'}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
