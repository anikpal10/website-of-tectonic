import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Check, Copy, Lock, Play } from 'lucide-react'
import {
  CODE_INSPECTOR_AGENT_PY,
  CODE_INSPECTOR_SPEC,
  CODE_INSPECTOR_TOOLS_PY,
} from '../data/agents'
import { SCENARIO_SEQUENCE } from '../data/campusTourData'
import { cn } from '../utils/classNames'

type TryItTab = 'spec' | 'code' | 'trace'

const TRY_IT_PROMPTS = [
  {
    id: 'audit',
    text: 'AUTOPILOT: Build a financial reconciliation and invoice audit team',
    response:
      'Coordinator + 3 specialists built. Verified schemas, matched vendor MSAs, caught +7.7% invoice discrepancy.',
  },
  {
    id: 'surgery',
    text: 'Add CSV export and a 3-day expiry check to the pantry agent',
    response:
      'Patched custom_tools.py via edit_agent, verified Python AST imports, and enabled one-click undo.',
  },
  {
    id: 'analytics',
    text: 'Summarize Q4 GA4 conversions and draft a PAUSED Meta Ads test',
    response:
      'Queried GA4 funnels privately without token exposure; prepared Meta Ads dry-run preview in PAUSED status.',
  },
] as const

export function VerticalStorySection({
  scenarioStepIndex,
  onTriggerScenario,
}: {
  scenarioStepIndex: number | null
  onTriggerScenario: () => void
}) {
  const introSectionRef = useRef<HTMLElement | null>(null)
  const prefersReducedMotion = Boolean(useReducedMotion())
  const { scrollYProgress: introScroll } = useScroll({
    target: introSectionRef,
    offset: ['start 0.82', 'end 0.55'],
  })
  const revealOpacity = useTransform(introScroll, [0, 0.7], [0.28, 1])

  const [tab, setTab] = useState<TryItTab>('trace')
  const [codeFile, setCodeFile] = useState<'agent.py' | 'custom_tools.py'>('agent.py')
  const [promptId, setPromptId] = useState<string>(TRY_IT_PROMPTS[0].id)
  const [copied, setCopied] = useState(false)

  const selectedPrompt = TRY_IT_PROMPTS.find((p) => p.id === promptId) ?? TRY_IT_PROMPTS[0]
  const visibleTraceCount =
    scenarioStepIndex !== null ? scenarioStepIndex + 1 : SCENARIO_SEQUENCE.length

  const payload =
    tab === 'spec'
      ? CODE_INSPECTOR_SPEC
      : tab === 'code'
        ? codeFile === 'agent.py'
          ? CODE_INSPECTOR_AGENT_PY
          : CODE_INSPECTOR_TOOLS_PY
        : SCENARIO_SEQUENCE.slice(0, visibleTraceCount)
            .map((s) => s.log)
            .join('\n')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(payload)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div id="vertical-story" className="bg-white text-zinc-950 dark:bg-[#09090B] dark:text-zinc-50">
      {/* 4a · What is Tectonic Studio? */}
      <section
        ref={introSectionRef}
        className="studio-grid-bg border-b border-zinc-200 py-20 dark:border-zinc-800 sm:py-28"
      >
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <motion.div
            style={prefersReducedMotion ? undefined : { opacity: revealOpacity }}
            className="lg:col-span-6"
          >
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
              WHAT IS TECTONIC STUDIO?
            </span>
            <h2 className="mt-4 font-serif text-4xl leading-[1.06] sm:text-5xl">
              Plain-English goal to <em className="italic text-zinc-500 dark:text-zinc-400">governed team.</em>
            </h2>
            <p className="mt-4 max-w-lg text-base text-zinc-600 dark:text-zinc-400">
              Describe what you need once. Tectonic compiles verified Google ADK Python agents,
              memory, guardrails, and audit records automatically.
            </p>
          </motion.div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                <span className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
                  1. Plain English Goal
                </span>
                <span className="text-zinc-400">→</span>
                <span className="rounded-full border border-zinc-300 bg-zinc-200 px-3.5 py-1.5 font-bold text-zinc-950 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50">
                  2. Agent Architect
                </span>
                <span className="text-zinc-400">→</span>
                <span className="rounded-full bg-zinc-950 px-3.5 py-1.5 font-bold text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950">
                  3. Governed ADK Team
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4b · How it works */}
      <section className="border-b border-zinc-200 bg-zinc-50 py-20 dark:border-zinc-800 dark:bg-[#111113] sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
            HOW IT WORKS
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
            Three steps to <em className="italic text-zinc-500 dark:text-zinc-400">production.</em>
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Describe',
                line: 'Enter one plain-English outcome inside Studio.',
              },
              {
                step: '02',
                title: 'Tectonic designs, critiques & verifies',
                line: 'Dual AI critics score specs and inspect Python AST safety.',
              },
              {
                step: '03',
                title: 'You run and govern',
                line: 'Observe tool execution, spend caps, and hash-chained audits.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <span className="font-serif text-3xl italic text-zinc-400 dark:text-zinc-500">
                  {item.step}
                </span>
                <h3 className="mt-3 font-serif text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{item.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4c · Try it */}
      <section className="border-b border-zinc-200 bg-white py-20 dark:border-zinc-800 dark:bg-[#09090B] sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                TRY IT
              </span>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
                Compact code &amp; trace{' '}
                <em className="italic text-zinc-500 dark:text-zinc-400">inspector.</em>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2 font-mono text-[10px] font-bold">
              <span className="rounded-full border border-zinc-300 bg-zinc-100 px-3 py-1 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
                Design Critic 9.5/10
              </span>
              <span className="rounded-full border border-zinc-300 bg-zinc-100 px-3 py-1 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
                Code Critic: Verified
              </span>
              <span className="rounded-full bg-zinc-950 px-3 py-1 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950">
                Guardrails: APPROVED
              </span>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Clickable Sample Prompts */}
            <div className="space-y-3 lg:col-span-5">
              {TRY_IT_PROMPTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPromptId(p.id)
                    setTab('trace')
                    onTriggerScenario()
                  }}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left font-mono text-xs transition-all',
                    promptId === p.id
                      ? 'border-zinc-950 bg-zinc-950 text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600',
                  )}
                >
                  <span>{p.text}</span>
                  <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              ))}

              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                {selectedPrompt.response}
              </div>
            </div>

            {/* 3-Tab Inspector */}
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'spec' as const, label: 'Architecture Spec' },
                    { id: 'code' as const, label: 'Generated Code' },
                    { id: 'trace' as const, label: 'Live Trace' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTab(t.id)}
                      className={cn(
                        'rounded-full px-3.5 py-1 font-mono text-[10px] font-bold uppercase',
                        tab === t.id
                          ? 'bg-zinc-950 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950'
                          : 'bg-white text-zinc-600 hover:text-zinc-950 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100',
                      )}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-white px-3 py-1 font-mono text-[10px] text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {tab === 'code' ? (
                <div className="flex gap-2 border-b border-zinc-200 bg-white px-4 py-2 font-mono text-[11px] dark:border-zinc-800 dark:bg-zinc-950">
                  {(['agent.py', 'custom_tools.py'] as const).map((file) => (
                    <button
                      key={file}
                      type="button"
                      onClick={() => setCodeFile(file)}
                      className={cn(
                        'rounded px-2 py-0.5',
                        codeFile === file
                          ? 'bg-zinc-950 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950'
                          : 'text-zinc-500 dark:text-zinc-400',
                      )}
                    >
                      {file}
                    </button>
                  ))}
                </div>
              ) : null}

              <pre className="max-h-72 overflow-auto bg-white p-4 font-mono text-[11px] leading-relaxed text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
                {payload}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* 4d · Connected to your data */}
      <section
        id="connectors"
        className="border-b border-zinc-200 bg-zinc-50 py-20 dark:border-zinc-800 dark:bg-[#111113] sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                CONNECTED TO YOUR DATA
              </span>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
                Connect sources without{' '}
                <em className="italic text-zinc-500 dark:text-zinc-400">risking secrets.</em>
              </h2>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-1.5 font-mono text-[11px] font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tokens are never exposed in chat.</span>
            </span>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                name: 'Meta Ads',
                detail:
                  'Account, campaigns & ROAS insights; new campaigns always created PAUSED with dry-run preview.',
                badge: 'ALWAYS PAUSED SAFETY',
              },
              {
                name: 'Google Analytics 4',
                detail: 'Traffic overview, source/medium attribution, conversions & custom reports.',
                badge: 'GA4 INSIGHTS',
              },
              {
                name: 'Live Web Search',
                detail: 'Real-time external search retrieval with traceable URL citations.',
                badge: 'LIVE STUDIO',
              },
              {
                name: 'Image / SVG Generation',
                detail: 'Brand creative and architectural SVG generation screened by guardrails.',
                badge: 'MULTIMODAL',
              },
            ].map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div>
                  <span className="rounded bg-zinc-950 px-2.5 py-0.5 font-mono text-[9px] font-bold text-zinc-50 dark:bg-zinc-800 dark:text-zinc-200">
                    {item.badge}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl">{item.name}</h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
