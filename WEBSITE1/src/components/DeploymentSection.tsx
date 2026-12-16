'use client'

import { useState } from 'react'
import { ArrowRight, Check, Code2, Copy, KeyRound, Terminal } from 'lucide-react'
import { DEPLOY_CURL_SNIPPET, DEPLOY_PYTHON_SNIPPET, DEPLOY_STEPS } from '../data/landingData'

export function DeploymentSection() {
  const [copiedTarget, setCopiedTarget] = useState<'curl' | 'python' | null>(null)

  const copyCode = async (target: 'curl' | 'python', text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedTarget(target)
      window.setTimeout(() => setCopiedTarget(null), 1600)
    } catch {
      setCopiedTarget(null)
    }
  }

  return (
    <section
      aria-label="Deployment via API Key and Client SDK"
      className="border-b border-[var(--tectonic-border)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--tectonic-primary)]">
            <Terminal className="h-3.5 w-3.5" />
            DEPLOY ANYWHERE IN SECONDS
          </span>
          <h2 className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-[var(--tectonic-text)] sm:text-4xl lg:text-[2.65rem]">
            Plug Into Any Website &amp; Install Our Client SDK
          </h2>
        </div>

        {/* Two Side-by-Side Terminal Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Left USP #1: Website API Key */}
          <article className="tectonic-glass-card flex flex-col justify-between overflow-hidden rounded-3xl p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-3 py-1 font-mono text-[10.5px] font-bold text-[var(--tectonic-primary)]">
                  <KeyRound className="h-3.5 w-3.5" />
                  USP #1 • PROTECTED API KEY
                </span>
                <span className="font-mono text-[10px] font-semibold text-[var(--tectonic-secondary-node)]">
                  CORS + Origin Locked
                </span>
              </div>
              <h3 className="mt-4 font-sans text-xl font-bold text-[var(--tectonic-text)]">
                Connect Any Website with a Protected API Key
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--tectonic-text-secondary)]">
                Embed domain-scoped API keys directly into React, Next.js, Webflow, or internal
                dashboards with built-in PII scrubbing and spend quotas.
              </p>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)]">
              <div className="flex items-center justify-between border-b border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-header)] px-4 py-2.5">
                <span className="font-mono text-[11px] text-[var(--tectonic-terminal-code)]">
                  POST /v1/agents/invoke
                </span>
                <button
                  type="button"
                  onClick={() => copyCode('curl', DEPLOY_CURL_SNIPPET)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#F8FAFC] hover:border-[var(--tectonic-terminal-mint)]"
                >
                  {copiedTarget === 'curl' ? (
                    <>
                      <Check className="h-3 w-3 text-[var(--tectonic-terminal-mint)]" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy cURL
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[11.5px] leading-relaxed text-[var(--tectonic-terminal-mint)]">
                <code>{DEPLOY_CURL_SNIPPET}</code>
              </pre>
            </div>
          </article>

          {/* Right USP #2: Client SDK */}
          <article className="tectonic-glass-card flex flex-col justify-between overflow-hidden rounded-3xl p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tectonic-highlight-border)] bg-[var(--tectonic-highlight-tint)] px-3 py-1 font-mono text-[10.5px] font-bold text-[var(--tectonic-secondary-node)]">
                  <Code2 className="h-3.5 w-3.5" />
                  USP #2 • PYTHON &amp; TS SDK
                </span>
                <span className="font-mono text-[10px] font-semibold text-[var(--tectonic-status-pass)]">
                  pip install tectonic-sdk
                </span>
              </div>
              <h3 className="mt-4 font-sans text-xl font-bold text-[var(--tectonic-text)]">
                Install Tectonic&apos;s Client SDK Inside Your Systems
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--tectonic-text-secondary)]">
                Run verified Google ADK agent fleets inside your own VPC, microservices, or CI
                pipelines while streaming live telemetry back to your 3D Office.
              </p>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-bg)]">
              <div className="flex items-center justify-between border-b border-[var(--tectonic-terminal-border)] bg-[var(--tectonic-terminal-header)] px-4 py-2.5">
                <span className="font-mono text-[11px] text-[var(--tectonic-terminal-mint)]">
                  run_fleet.py
                </span>
                <button
                  type="button"
                  onClick={() => copyCode('python', DEPLOY_PYTHON_SNIPPET)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#F8FAFC] hover:border-[var(--tectonic-terminal-mint)]"
                >
                  {copiedTarget === 'python' ? (
                    <>
                      <Check className="h-3 w-3 text-[var(--tectonic-terminal-mint)]" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy Python
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[11.5px] leading-relaxed text-[var(--tectonic-terminal-code)]">
                <code>{DEPLOY_PYTHON_SNIPPET}</code>
              </pre>
            </div>
          </article>
        </div>

        {/* 4-Step Horizontal Deployment Bar */}
        <div className="tectonic-glass-card mt-8 grid gap-3 rounded-2xl p-4 sm:grid-cols-2 lg:grid-cols-4">
          {DEPLOY_STEPS.map((step, idx) => (
            <div
              key={step.num}
              className="flex items-center justify-between gap-3 rounded-xl border border-[var(--tectonic-border)] bg-[var(--tectonic-surface-elevated)] px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="tectonic-btn-gradient flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold">
                  {step.num}
                </span>
                <span className="font-sans text-xs font-bold text-[var(--tectonic-text)] sm:text-sm">
                  {step.num}. {step.label}
                </span>
              </div>
              {idx < DEPLOY_STEPS.length - 1 ? (
                <ArrowRight className="hidden h-4 w-4 text-[var(--tectonic-primary)] lg:block" />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
