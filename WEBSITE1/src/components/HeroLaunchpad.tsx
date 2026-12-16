'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Send,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { QUICK_PROMPT_CHIPS, SYNTHESIS_PIPELINE_PILLS } from '../data/tectonicData'

type HeroLaunchpadProps = {
  autopilot: boolean
  activeRouteLabel: string
  onToggleAutopilot: (next: boolean) => void
  onOpenModelSelector: () => void
}

export function HeroLaunchpad({
  autopilot,
  activeRouteLabel,
  onToggleAutopilot,
  onOpenModelSelector,
}: HeroLaunchpadProps) {
  const [promptValue, setPromptValue] = useState('')
  const [simulatingPrompt, setSimulatingPrompt] = useState<string | null>(null)
  const [simStepIdx, setSimStepIdx] = useState(-1)
  const [simComplete, setSimComplete] = useState(false)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const launchPreviewRun = (text: string) => {
    const clean = text.trim()
    if (!clean) return
    setPromptValue(clean)
    setSimulatingPrompt(clean)
    setSimComplete(false)
    setSimStepIdx(0)

    SYNTHESIS_PIPELINE_PILLS.forEach((_, idx) => {
      window.setTimeout(() => {
        setSimStepIdx(idx)
        if (idx === SYNTHESIS_PIPELINE_PILLS.length - 1) {
          window.setTimeout(() => setSimComplete(true), 320)
        }
      }, idx * 280)
    })
  }

  return (
    <section
      id="launchpad"
      className="relative flex min-h-[82vh] flex-col justify-between overflow-hidden border-b border-[#E2E8F0] bg-[#ECEAE4] px-4 pt-14 pb-14 sm:px-6 lg:px-10 lg:pt-18 lg:pb-16"
    >
      {/* Full-Bleed Authentic Tectonic 3D Office Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <img
          src="/images/tectonic-office-clean-light.webp"
          alt="Tectonic 3D Living Office architectural background"
          className="h-full w-full scale-[1.02] object-cover object-center opacity-95"
        />
        {/* Soft top & bottom readability washes leaving center 3D Office crisp and open */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 62% 34% at 50% 14%, rgba(248, 250, 252, 0.94) 0%, rgba(248, 250, 252, 0.45) 60%, transparent 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/72 via-transparent to-[#F8FAFC]/82" />
      </div>

      {/* Giant Architectural Background Watermark Text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-8 z-0 flex justify-center overflow-hidden select-none"
      >
        <span className="whitespace-nowrap font-serif text-[14vw] leading-none tracking-[-0.04em] text-[#020617]/[0.09]">
          TECTONIC STUDIO
        </span>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between gap-28 sm:gap-40 lg:gap-48">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0891B2]/40 bg-white/95 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0369A1] shadow-sm backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#0891B2]" />
            Autonomous Multi-Agent Synthesis Platform
          </span>

          <h1 className="mt-5 font-serif text-6xl leading-[0.98] tracking-[-0.02em] text-[#020617] [text-shadow:0_2px_20px_rgba(255,255,255,0.98),0_1px_4px_rgba(255,255,255,0.95)] sm:text-7xl lg:text-[5.5rem]">
            Hello,{' '}
            <em className="italic text-[#0284C7] [text-shadow:0_0_26px_rgba(6,182,212,0.34),0_2px_14px_rgba(255,255,255,0.98)]">
              Architect.
            </em>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl rounded-2xl border border-white/95 bg-white/90 px-6 py-2.5 text-base font-semibold leading-relaxed text-[#020617] shadow-sm backdrop-blur-md sm:text-lg">
            Describe a goal in plain English—Tectonic coordinates specialist agents live inside the
            3D office below.
          </p>
        </motion.div>

        {/* Interactive Prompt Bar & Quick Chips */}
        <div className="mx-auto w-full max-w-4xl">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              launchPreviewRun(promptValue)
            }}
            className="rounded-2xl border border-white/85 bg-white/86 p-3 shadow-lg backdrop-blur-xl focus-within:border-[#06B6D4] focus-within:ring-2 focus-within:ring-[#06B6D4]/20"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex flex-1 items-center gap-3 px-2">
                <span className="rounded-md bg-[#0B1120] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#06B6D4]">
                  agent_builder
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={promptValue}
                  onChange={(e) => setPromptValue(e.target.value)}
                  placeholder="Describe any multi-agent system in one sentence..."
                  aria-label="Agent builder one-line prompt"
                  className="w-full bg-transparent text-sm font-medium text-[#020617] placeholder:text-slate-600 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={onOpenModelSelector}
                  className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-700 transition-colors hover:border-[#06B6D4]"
                >
                  {activeRouteLabel}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleAutopilot(!autopilot)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-bold transition-colors ${
                    autopilot
                      ? 'bg-[#10B981]/15 text-emerald-700 ring-1 ring-[#10B981]/40'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      autopilot ? 'bg-[#10B981]' : 'bg-slate-400'
                    }`}
                  />
                  AUTOPILOT {autopilot ? 'ON' : 'OFF'}
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1120] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#06B6D4] hover:text-[#0B1120]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Synthesize</span>
                </button>
              </div>
            </div>
          </form>

          {/* Clickable Prompt Chips */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {QUICK_PROMPT_CHIPS.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => launchPreviewRun(chip.prompt)}
                className="rounded-full border border-white/95 bg-white/92 px-3.5 py-1.5 text-xs font-semibold text-[#020617] shadow-sm backdrop-blur-md transition-all hover:border-[#0284C7] hover:bg-white"
              >
                &ldquo;{chip.prompt}&rdquo;
              </button>
            ))}
          </div>

          {/* Live Simulated Synthesis Ribbon */}
          {simulatingPrompt ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 rounded-2xl border border-slate-800 bg-[#0B1120] p-4 text-white shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-[#06B6D4]">
                  {simComplete ? (
                    <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                  ) : (
                    <Loader2 className="h-4 w-4 animate-spin text-[#F59E0B]" />
                  )}
                  <span>
                    {simComplete
                      ? 'SYNTHESIS VERIFIED · PYTHON ADK + AST SAFE'
                      : `SYNTHESIZING "${simulatingPrompt}"`}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-slate-400">
                  Route C · {activeRouteLabel}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {SYNTHESIS_PIPELINE_PILLS.map((stage, idx) => {
                  const done = simComplete || idx < simStepIdx
                  const running = !simComplete && idx === simStepIdx
                  return (
                    <span
                      key={stage}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold transition-all ${
                        done
                          ? 'bg-[#10B981]/20 text-[#10B981]'
                          : running
                            ? 'bg-[#F59E0B]/20 text-[#F59E0B] ring-1 ring-[#F59E0B]/40'
                            : 'bg-white/5 text-slate-400'
                      }`}
                    >
                      <Terminal className="h-2.5 w-2.5" />
                      {stage}
                    </span>
                  )
                })}
              </div>

              {simComplete ? (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 font-mono text-[11px] text-emerald-300">
                  <span>
                    ✓ Generated multi-agent topology, schemas &amp; AST guardrails ready to inspect.
                  </span>
                  <a
                    href="#living-office"
                    className="inline-flex items-center gap-1 text-[#06B6D4] hover:underline"
                  >
                    Watch inside 3D Office <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              ) : null}
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
