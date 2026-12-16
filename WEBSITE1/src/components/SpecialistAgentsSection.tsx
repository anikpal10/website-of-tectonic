'use client'

import {
  ArrowRight,
  Bot,
  Code2,
  FileCheck2,
  Lightbulb,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

type SpecialistAgentsSectionProps = {
  onSelectAgentChapter: (chapterIdx: number) => void
  onInspectStudio: () => void
}

const SPECIALIST_AGENT_CARDS = [
  {
    id: 'orchestrator',
    name: 'Orchestrator',
    status: 'Thinking',
    station: 'Central Orchestrator',
    chapterIdx: 0,
    description:
      'Routes goals, allocates specialists, and coordinates execution across all stations.',
  },
  {
    id: 'intent',
    name: 'Intent Agent',
    status: 'Calling tool',
    station: 'Intent Classifier',
    chapterIdx: 0,
    description:
      'Extracts scope, user entities, target channels, and latency expectations from plain text.',
  },
  {
    id: 'requirements',
    name: 'Requirements Agent',
    status: 'Calling tool',
    station: 'Requirements Desk',
    chapterIdx: 1,
    description:
      'Locks strict data schemas, domain constraints, and acceptance tests prior to build.',
  },
  {
    id: 'idea-provider',
    name: 'Idea Provider',
    status: 'Thinking',
    station: 'Process Studio',
    chapterIdx: 2,
    description:
      'Recommends multi-agent topologies, tool signatures, and UX enhancements before codegen.',
  },
  {
    id: 'critic',
    name: 'Critic',
    status: 'Calling tool',
    station: 'Critic & Memory Lab',
    chapterIdx: 3,
    description:
      'Scores design specs adversarially and catches brittle logic before compilation.',
  },
  {
    id: 'guardrails',
    name: 'Guardrails',
    status: 'Ready',
    station: 'Guardrails Vault',
    chapterIdx: 4,
    description:
      'Enforces deterministic security rules, PII protection, and budget caps with zero drift.',
  },
  {
    id: 'code-generator',
    name: 'Code Generator',
    status: 'Ready',
    station: 'Code Studio',
    chapterIdx: 6,
    description:
      'Generates verified production modules, tests, and runtime manifests ready to ship.',
  },
] as const

function renderAgentIcon(id: (typeof SPECIALIST_AGENT_CARDS)[number]['id']) {
  switch (id) {
    case 'orchestrator':
      return <Bot className="h-4 w-4 text-[#2563EB]" />
    case 'intent':
      return <Sparkles className="h-4 w-4 text-[#2563EB]" />
    case 'requirements':
      return <FileCheck2 className="h-4 w-4 text-[#2563EB]" />
    case 'idea-provider':
      return <Lightbulb className="h-4 w-4 text-[#2563EB]" />
    case 'critic':
      return <Scale className="h-4 w-4 text-[#2563EB]" />
    case 'guardrails':
      return <ShieldCheck className="h-4 w-4 text-[#2563EB]" />
    case 'code-generator':
      return <Code2 className="h-4 w-4 text-[#2563EB]" />
  }
}

export function SpecialistAgentsSection({
  onSelectAgentChapter,
  onInspectStudio,
}: SpecialistAgentsSectionProps) {
  return (
    <section
      id="agents"
      className="relative overflow-hidden border-b border-[#E2E8F0] px-4 py-16 sm:px-6 lg:px-10 lg:py-20"
    >
      {/* Tectonic 3D Office Picture Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <img
          src="/images/tectonic-office-clean-light.webp"
          alt=""
          className="h-full w-full scale-[1.02] object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-[#F8FAFC]/46 backdrop-blur-[1px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px]">
        <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-white/80 bg-white/80 px-6 py-5 shadow-xs backdrop-blur-md">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
              SPECIALIST TEAM
            </span>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">
              Seven autonomous agents inside every workspace
            </h2>
          </div>

          <button
            type="button"
            onClick={onInspectStudio}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0B1120] shadow-2xs transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            <span>Inspect in Live Studio</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SPECIALIST_AGENT_CARDS.map((agent) => (
            <button
              key={agent.id}
              type="button"
              onClick={() => onSelectAgentChapter(agent.chapterIdx)}
              className="group flex flex-col justify-between rounded-2xl border border-white/85 bg-white/90 p-5 text-left shadow-sm backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-[#2563EB] hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF6FF]">
                    {renderAgentIcon(agent.id)}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600 transition-colors group-hover:bg-[#EFF6FF] group-hover:text-[#2563EB]">
                    {agent.status}
                  </span>
                </div>

                <h3 className="mt-4 font-sans text-base font-bold text-[#0B1120]">
                  {agent.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {agent.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 font-mono text-[10.5px] text-slate-500 transition-colors group-hover:text-[#2563EB]">
                <span>{agent.station}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

