import type { CampusZoneId } from './campusTourData'

export type TourSlide3D = {
  counter: string
  id: Exclude<CampusZoneId, 'center'>
  categoryTag: string
  line1: string
  accentWord: string
  accentTone: 'crimson' | 'forest'
  ghostWord: string
  description: string
  statRow: string
  statRingValue: string
  statRingLabel: string
  ringPercent: number
  theme: 'dark' | 'light'
  chips: readonly string[]
  routes?: readonly { code: string; name: string; detail: string }[]
}

export const SECTION_2_SLIDES: readonly TourSlide3D[] = [
  {
    counter: '01 / 03',
    id: 'router',
    categoryTag: 'ARCHITECT · SMART ROUTER',
    line1: 'Chooses the fastest',
    accentWord: 'execution path.',
    accentTone: 'forest',
    ghostWord: 'Route',
    description:
      'Every prompt routes automatically through direct execution, agent reuse, or 7-step building.',
    statRow: 'Tri-Route Dispatch · Zero Overhead',
    statRingValue: '3 PATHS',
    statRingLabel: 'Smart Router',
    ringPercent: 94,
    theme: 'dark',
    chips: ['Route A Direct', 'Route B Discovery', 'Route C Builder'],
    routes: [
      {
        code: 'Route A',
        name: 'Direct Execution',
        detail: 'Web search, RAG, memory, file reading, image generation.',
      },
      {
        code: 'Route B',
        name: 'Agent Discovery & Reuse',
        detail: 'Finds registered specialists and delegates with memory.',
      },
      {
        code: 'Route C',
        name: 'Autonomous & Guided Building',
        detail: '7-step interview or hands-free Autopilot build.',
      },
    ],
  },
  {
    counter: '02 / 03',
    id: 'process',
    categoryTag: 'PROCESS STUDIO · PIPELINE',
    line1: '7 steps from idea',
    accentWord: 'to verified code.',
    accentTone: 'crimson',
    ghostWord: 'Verify',
    description:
      'Architect synthesizes topology, critiques design specs, scans Python ASTs, and repairs blockers.',
    statRow: '9.5/10 Design Critic',
    statRingValue: '9.5/10',
    statRingLabel: 'Design Critic',
    ringPercent: 95,
    theme: 'light',
    chips: ['Design Critic', 'Code Critic', 'Auto-repair'],
  },
  {
    counter: '03 / 03',
    id: 'governance',
    categoryTag: 'MODULE · GOVERNANCE VAULT',
    line1: 'Safety enforced before',
    accentWord: 'every tool runs.',
    accentTone: 'crimson',
    ghostWord: 'Audit',
    description:
      'Deterministic guardrails, monthly USD FinOps caps, and hash-chained audit logs govern runtime runs.',
    statRow: '100% Hash-Chained Audit',
    statRingValue: '100%',
    statRingLabel: 'Governed',
    ringPercent: 100,
    theme: 'dark',
    chips: ['Guardrails', 'Audit Trail', 'FinOps Budget Guard'],
  },
] as const

export type InsideCard = {
  num: string
  title: string
  summary: string
  chips: readonly string[]
  ghost: string
  lightTheme: boolean
}

export const INSIDE_TECTONIC_CARDS: readonly InsideCard[] = [
  {
    num: '01',
    title: 'Agent Architect',
    summary: 'Answer, reuse, or build—automatically from one prompt.',
    chips: ['Tri-Route Brain', 'Fastest Path'],
    ghost: 'Architect',
    lightTheme: false,
  },
  {
    num: '02',
    title: 'Discovery',
    summary: 'Captures domain rules, typed inputs, outputs, and acceptance criteria.',
    chips: ['I/O Schemas', 'Acceptance Criteria'],
    ghost: 'Discover',
    lightTheme: true,
  },
  {
    num: '03',
    title: 'Architecture Research',
    summary: 'Picks Single, Leader/Worker, Sequential, Parallel, or Critic/Loop patterns.',
    chips: ['ADK Playbook', 'Past Blueprints'],
    ghost: 'Topology',
    lightTheme: false,
  },
  {
    num: '04',
    title: 'Dual AI Critics',
    summary: 'Design Critic scores 0–10; Code Critic blocks bugs and unsafe results.',
    chips: ['Idea Provider', 'Code Critic'],
    ghost: 'Critics',
    lightTheme: true,
  },
  {
    num: '05',
    title: 'Code Gen & Verify',
    summary: 'Generates runnable ADK code with AST scans, import checks, and tool tests.',
    chips: ['AST Safety', 'Import Verify'],
    ghost: 'Codegen',
    lightTheme: false,
  },
  {
    num: '06',
    title: 'Provisioning',
    summary: 'Attaches FinOps budget, knowledge base, PromptOps templates, and audit logs.',
    chips: ['FinOps', 'PromptOps', 'Audit'],
    ghost: 'Provision',
    lightTheme: true,
  },
  {
    num: '07',
    title: 'Live Editing',
    summary: 'Update any deployed agent in plain English with one-click undo rollback.',
    chips: ['edit_agent', '1-Click Undo'],
    ghost: 'Evolve',
    lightTheme: false,
  },
  {
    num: '08',
    title: 'Studio Workspace',
    summary: 'Live Sandbox, generated file inspector, and saved session restore.',
    chips: ['Live Sandbox', 'Session Save'],
    ghost: 'Studio',
    lightTheme: true,
  },
] as const

export const FEATURES_TRACK_1 = [
  {
    tag: 'SAFETY',
    title: 'Deterministic Guardrails',
    summary: 'Input, design, code, and output checks catching PII/SSRF with zero LLM latency.',
    chip: '0-LLM Checks',
  },
  {
    tag: 'FINOPS',
    title: 'FinOps Budget Guard',
    summary: 'Monthly caps, real-time spend forecasts, and threshold alert or block enforcement.',
    chip: 'USD Caps',
  },
  {
    tag: 'PROMPTS',
    title: 'PromptOps',
    summary: 'Versioned system instructions, A/B drafts, and structured feedback loops.',
    chip: 'Version Ledger',
  },
  {
    tag: 'RETRIEVAL',
    title: 'Agentic RAG',
    summary: 'Multi-hop, self-correcting retrieval returning numbered source citations.',
    chip: 'Cited RAG',
  },
  {
    tag: 'MEMORY',
    title: 'Long-Term Memory',
    summary: 'Fact, episodic, semantic, and procedural memory shared across specialists.',
    chip: 'Cross-Agent State',
  },
  {
    tag: 'LINEAGE',
    title: 'Tamper-Evident Audit Trail',
    summary: 'Cryptographically hash-chained logs that detect any record tampering.',
    chip: 'SHA-256 Chain',
  },
] as const

export const BENEFITS_TRACK_2 = [
  'Build faster from plain English',
  'Safer by design',
  'Full traceability',
  'Predictable cost',
  'No boilerplate glue code',
] as const

export const THIRTY_ONE_MODULES_CHIPS = [
  'MCP',
  'A2A',
  'Human Oversight',
  'Identity & Access',
  'Multi-Tenancy',
  'Observability',
  'LLM Gateway',
  'Workflow Engine',
  'Evaluation Framework',
  'Vector DB',
  'Agentic RAG',
  'FinOps Guard',
  'PromptOps',
  'SHA-256 Audit',
  'AST Scanner',
  'SQLite Sessions',
  'Schema Lock',
  'Live Surgery',
] as const

export type PlatformExploreCategory =
  | 'All'
  | 'Architect'
  | 'Pipeline'
  | 'Memory'
  | 'Governance'
  | 'Tools'
  | 'Evolution'

export const EXPLORE_MENU_ROWS: readonly {
  id: string
  cat: Exclude<PlatformExploreCategory, 'All'>
  title: string
  line: string
  chip: string
  value: string
}[] = [
  {
    id: 'em-1',
    cat: 'Architect',
    title: 'Tri-Route Agent Architect',
    line: 'Dispatches across Direct Execution, Agent Discovery, or 7-Step Autopilot.',
    chip: 'Fastest Path',
    value: '3 ROUTES',
  },
  {
    id: 'em-2',
    cat: 'Pipeline',
    title: '7-Step Process Studio',
    line: 'Discovery, topology research, dual AI critics, and verified codegen.',
    chip: 'AST + Critic Gate',
    value: '9.5/10',
  },
  {
    id: 'em-3',
    cat: 'Memory',
    title: 'Agentic RAG & Shared Memory',
    line: 'Cited multi-hop search paired with fact, episodic, and procedural recall.',
    chip: 'SQLite Backed',
    value: 'CITED',
  },
  {
    id: 'em-4',
    cat: 'Governance',
    title: 'Guardrails, FinOps & Audit Chain',
    line: 'Zero-LLM checks, USD caps, PromptOps, and SHA-256 tamper detection.',
    chip: '0-LLM Checks',
    value: '100% AUDITED',
  },
  {
    id: 'em-5',
    cat: 'Tools',
    title: 'Safe Data Connectors',
    line: 'Meta Ads (PAUSED staging), GA4 insights, live search, and image gen.',
    chip: 'No Tokens in Chat',
    value: '4 SUITES',
  },
  {
    id: 'em-6',
    cat: 'Evolution',
    title: 'Live Agent Surgery',
    line: 'Edit deployed agents in English, auto-verify imports, and revert in 1 click.',
    chip: 'edit_agent',
    value: '1-CLICK UNDO',
  },
] as const

export const WHO_ITS_FOR = [
  { role: 'Finance & Ops Teams', line: 'Reconciliation, invoice auditing, and budget-capped workflows.' },
  { role: 'Marketing & Analytics Teams', line: 'ROAS insights, GA4 attribution, and PAUSED campaign dry-runs.' },
  { role: 'Platform & AI Engineers', line: 'Clean Google ADK Python output with zero boilerplate glue.' },
  { role: 'Compliance & Risk Teams', line: 'Deterministic guardrails, PII redaction, and tamper-proof audit logs.' },
] as const

export const COMPACT_FAQ = [
  {
    q: 'What is Autopilot?',
    a: 'Hands-free multi-agent building that completes discovery, topology, coding, and verification from one sentence.',
  },
  {
    q: 'Can I edit a live agent?',
    a: 'Yes—describe changes in plain English, imports re-verify automatically, and one-click undo restores prior code.',
  },
  {
    q: 'How is spend controlled?',
    a: 'FinOps Budget Guard tracks monthly USD limits with live spend forecasts and alert or block thresholds.',
  },
  {
    q: 'Is the audit trail tamper-proof?',
    a: 'Every build, edit, and runtime event links into a cryptographic hash chain verified by core_verify_audit.',
  },
  {
    q: 'Which tools can I connect?',
    a: 'Meta Ads (with PAUSED dry-run previews), Google Analytics 4, Live Web Search, and Image/SVG Generation.',
  },
] as const
