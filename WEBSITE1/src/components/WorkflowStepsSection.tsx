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
      className="border-b border-[var(--tectonic-border)] py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--tectonic-primary)]">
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
                          ? 'border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] text-[var(--tectonic-primary)]'
                          : 'border-[var(--tectonic-border-strong)] bg-[var(--tectonic-surface-elevated)] text-[var(--tectonic-text-muted)]'
                      }`}
                    >
                      <Sparkles className="h-3 w-3" />
                      {autopilotOn ? '+ Autopilot ON' : 'Manual Gates'}
                    </button>
                  ) : step.number === '02' ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--tectonic-status-pass-border)] bg-[var(--tectonic-status-pass-bg)] px-3 py-1 font-mono text-[10.5px] font-bold text-[var(--tectonic-status-pass)]">
                      <ShieldCheck className="h-3 w-3" />
                      {step.badge}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setUndoReverted((u) => !u)}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-3 py-1 font-mono text-[10.5px] font-bold text-[var(--tectonic-secondary-node)] transition-opacity hover:opacity-85"
                    >
                      <RotateCcw className="h-3 w-3" />
                      {undoReverted ? 'Restored v1.4 ✓' : step.badge}
                    </button>
                  )}
                </div>

                <h3 className="mt-5 font-sans text-xl font-bold text-[var(--tectonic-text)]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--tectonic-text-secondary)]">
                  {step.description}
                </p>
              </div>

              {/* High-Contrast Terminal Preview */}
              <div className="mt-6 rounded-2xl border border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)] p-3.5 font-mono text-[11px] text-[#CBD5E1]">
                <div className="mb-1.5 flex items-center justify-between text-[9.5px] uppercase tracking-wider text-[var(--tectonic-terminal-muted)]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--tectonic-terminal-code)]">
                    <Terminal className="h-3 w-3" />
                    {step.previewTag}
                  </span>
                  <span className="text-[var(--tectonic-terminal-mint)]">LIVE</span>
                </div>

                {step.number === '02' ? (
                  <p className="leading-relaxed">
                    customer:{' '}
                    <span className="rounded bg-white/10 px-1.5 py-0.5 text-[var(--tectonic-terminal-mint)]">
                      [REDACTED_EMAIL]
                    </span>{' '}
                    · order:{' '}
                    <span className="rounded bg-white/10 px-1.5 py-0.5 text-[var(--tectonic-terminal-code)]">
                      [REDACTED_ORDER]
                    </span>{' '}
                    · policy: ALLOW
                  </p>
                ) : step.number === '03' ? (
                  <p className="leading-relaxed text-[var(--tectonic-terminal-mint)]">
                    {undoReverted
                      ? '✓ Rolled back safely to v1.4 - Active (Critic Score: 98/100)'
                      : step.previewSnippet}
                  </p>
                ) : (
                  <p className="leading-relaxed text-[var(--tectonic-terminal-code)]">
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
