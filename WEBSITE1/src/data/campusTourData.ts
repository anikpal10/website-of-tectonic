export type CampusZoneId =
  | 'center'
  | 'router'
  | 'discovery'
  | 'process'
  | 'memory'
  | 'governance'
  | 'tools'
  | 'evolution'

export type LegendStatus =
  | 'active'
  | 'thinking'
  | 'calling-tool'
  | 'ready'
  | 'error'

export type TourSlideModule = {
  index: string
  id: Exclude<CampusZoneId, 'center'>
  pillLabel: string
  categoryTag: string
  headlineLine1: string
  headlineAccent: string
  accentTone: 'forest' | 'crimson'
  ghostWord: string
  description: string
  keyStat: string
  statBadgeValue: string
  statBadgeLabel: string
  ringPercent: number
  position: [number, number, number]
  cameraPos: [number, number, number]
  cameraTarget: [number, number, number]
  bridgeFrom?: [number, number, number]
  connectedToCenter: boolean
  miniLogs: readonly string[]
  ctaLabel: string
  slideTheme: 'dark' | 'light'
}

export const TOUR_MODULES: readonly TourSlideModule[] = [
  {
    index: '01',
    id: 'router',
    pillLabel: '● Smart Router',
    categoryTag: 'ARCHITECT · SMART ROUTER',
    headlineLine1: 'Intelligent prompt routing',
    headlineAccent: 'with zero waste.',
    accentTone: 'forest',
    ghostWord: 'Route',
    description:
      'Every prompt enters Tectonic Agent Architect across direct execution, semantic @agent_id discovery, or full multi-agent Autopilot scaffolding.',
    keyStat: '3 Execution Paths · discover_agents',
    statBadgeValue: '9.5/10',
    statBadgeLabel: 'Design Critic',
    ringPercent: 95,
    position: [-6.4, 0.1, -3.0],
    cameraPos: [-11.8, 7.2, 3.0],
    cameraTarget: [-5.8, 0.8, -2.8],
    bridgeFrom: [-3.1, 0.05, -2.0],
    connectedToCenter: true,
    miniLogs: [
      '[router] Classified intent → Route C capability gap detected',
      '[discover_agents] Indexed live registered specialists',
      '[handoff] Triggering Requirements & Schema discovery desk',
    ],
    ctaLabel: 'Explore Tri-Route Inspector',
    slideTheme: 'dark',
  },
  {
    index: '02',
    id: 'discovery',
    pillLabel: '● Requirements',
    categoryTag: 'DISCOVERY · INPUT & OUTPUT',
    headlineLine1: 'Clear schemas and criteria',
    headlineAccent: 'locked first.',
    accentTone: 'crimson',
    ghostWord: 'Schema',
    description:
      'Tailored use-case discovery extracts domain rules, typed input/output data schemas, and measurable acceptance criteria inside the studio office.',
    keyStat: 'Typed I/O · Acceptance Criteria',
    statBadgeValue: '100%',
    statBadgeLabel: 'Typed Schemas',
    ringPercent: 100,
    position: [-1.4, 0.15, -6.2],
    cameraPos: [-6.2, 6.8, -10.8],
    cameraTarget: [-1.2, 0.9, -5.8],
    bridgeFrom: [-0.8, 0.05, -3.1],
    connectedToCenter: true,
    miniLogs: [
      '[discovery] Locked domain contract: InvoiceReconciliationSchema',
      '[criteria] Tolerance variance cap set to 2.0% threshold',
      '[ready] Passing validated spec to Process Studio',
    ],
    ctaLabel: 'View Architecture Spec',
    slideTheme: 'light',
  },
  {
    index: '03',
    id: 'process',
    pillLabel: '● Auditability',
    categoryTag: 'PROCESS STUDIO · PIPELINE',
    headlineLine1: '7 steps from idea',
    headlineAccent: 'to verified code.',
    accentTone: 'crimson',
    ghostWord: 'Pipeline',
    description:
      'Process Studio compiles topologies, runs Idea Provider + Design Critic reviews, and verifies generated Python AST & imports automatically.',
    keyStat: '7-Step Pipeline · AST Auto-Repair',
    statBadgeValue: '9.5/10',
    statBadgeLabel: 'Dual-Critic Gate',
    ringPercent: 95,
    position: [6.8, 0.15, -0.6],
    cameraPos: [12.4, 7.2, 5.2],
    cameraTarget: [6.2, 0.9, -0.6],
    bridgeFrom: [3.1, 0.05, -0.4],
    connectedToCenter: true,
    miniLogs: [
      '[design_critic] Topology graded 9.5/10 (Coordinator + 3 specialists)',
      '[code_critic] AST check caught 1 unimported symbol → auto-repaired',
      '[verified] Agent package cleared for SQLite execution',
    ],
    ctaLabel: 'Inspect ADK Code',
    slideTheme: 'dark',
  },
  {
    index: '04',
    id: 'memory',
    pillLabel: '● Short-Term Memory',
    categoryTag: 'MEMORY INFRASTRUCTURE · RAG',
    headlineLine1: 'Cited multi-hop retrieval',
    headlineAccent: 'and shared recall.',
    accentTone: 'forest',
    ghostWord: 'Memory',
    description:
      'Memory Infrastructure unites short-term and long-term memory server racks with the central holographic RAG retrieval cylinder.',
    keyStat: 'core_knowledge_search · core_recall',
    statBadgeValue: '99.2%',
    statBadgeLabel: 'Grounded Score',
    ringPercent: 99,
    position: [3.4, 0.2, -5.4],
    cameraPos: [8.8, 7.2, -10.8],
    cameraTarget: [3.4, 1.0, -5.0],
    bridgeFrom: [1.6, 0.05, -3.1],
    connectedToCenter: true,
    miniLogs: [
      '[core_knowledge_search] Multi-hop hit: vendor_contracts [Citations #1–#4]',
      '[core_recall] Restored procedural rule across specialist sessions',
      '[core_remember] Committed reconciled ledger note to SQLite store',
    ],
    ctaLabel: 'Explore Memory Specs',
    slideTheme: 'light',
  },
  {
    index: '05',
    id: 'governance',
    pillLabel: '● Governance Vault',
    categoryTag: 'MODULE · GOVERNANCE',
    headlineLine1: 'Zero-LLM guardrails and',
    headlineAccent: 'tamper-evident audit.',
    accentTone: 'crimson',
    ghostWord: 'Audit',
    description:
      'Deterministic guardrails check Request, Design, Code, and Runtime I/O alongside FinOps USD caps and core_verify_audit hash chains.',
    keyStat: '0-LLM Checks · FinOps · SHA-256 Chain',
    statBadgeValue: '100%',
    statBadgeLabel: 'Hash-Chained',
    ringPercent: 100,
    position: [-5.6, 0.15, 2.8],
    cameraPos: [-11.0, 6.8, 8.2],
    cameraTarget: [-5.2, 0.8, 2.6],
    bridgeFrom: [-3.1, 0.05, 1.8],
    connectedToCenter: true,
    miniLogs: [
      '[guardrails] 4-stage deterministic check PASSED (PII masked)',
      '[core_spend_status] Monthly spend $64.20 / $250 USD cap',
      '[core_verify_audit] SHA-256 cryptographic block #88a4f2 verified',
    ],
    ctaLabel: 'Inspect Audit Chain',
    slideTheme: 'dark',
  },
  {
    index: '06',
    id: 'tools',
    pillLabel: '● Tool Orchestration',
    categoryTag: 'TOOL ORCHESTRATION · CONNECTORS',
    headlineLine1: 'Grounded tools wired',
    headlineAccent: 'with paused safeguards.',
    accentTone: 'forest',
    ghostWord: 'Connect',
    description:
      'Dual server banks flanking a central Core Cube orchestrate Web Search, Image Generation, GA4 Analytics, and PAUSED-safe Meta Ads connectors.',
    keyStat: 'Web Search · Image Gen · Meta Ads / GA4',
    statBadgeValue: '4 SETS',
    statBadgeLabel: 'Typed Connectors',
    ringPercent: 90,
    position: [2.8, 0.15, 6.6],
    cameraPos: [8.4, 7.2, 12.2],
    cameraTarget: [2.6, 0.9, 6.2],
    bridgeFrom: [1.3, 0.05, 3.1],
    connectedToCenter: true,
    miniLogs: [
      '[web_search] Studio tool retrieved live documentation citations',
      '[image_gen] Multimodal asset workflow completed inside Studio',
      '[meta_ads] Staging guardrail armed: PAUSED status enforced',
    ],
    ctaLabel: 'Filter Tool Registry',
    slideTheme: 'light',
  },
  {
    index: '07',
    id: 'evolution',
    pillLabel: '● Live Evolution',
    categoryTag: 'EVOLUTION · AGENT SURGERY',
    headlineLine1: 'Modify live agents and roll',
    headlineAccent: 'back instantaneously.',
    accentTone: 'crimson',
    ghostWord: 'Evolve',
    description:
      'Edit any live agent in plain English, re-verify Python AST imports automatically, and revert safely with one-click undo_agent_edit.',
    keyStat: 'edit_agent · undo_agent_edit',
    statBadgeValue: '1-CLICK',
    statBadgeLabel: 'Instant Rollback',
    ringPercent: 96,
    position: [-2.4, 0.15, 6.2],
    cameraPos: [-7.2, 6.8, 11.4],
    cameraTarget: [-2.2, 0.8, 5.8],
    bridgeFrom: [-1.4, 0.05, 3.1],
    connectedToCenter: true,
    miniLogs: [
      '[edit_agent] Injecting 3-day expiry threshold & CSV exporter',
      '[ast_check] Imports cleanly re-verified',
      '[undo_agent_edit] Checkpoint snapshot rev_01 stored safely',
    ],
    ctaLabel: 'Try Surgery Diff',
    slideTheme: 'dark',
  },
] as const

export type TriRouteOption = {
  id: 'A' | 'B' | 'C'
  code: string
  title: string
  summary: string
  targetZone: Exclude<CampusZoneId, 'center'>
  steps: readonly string[]
  examplePrompt: string
}

export const TRI_ROUTE_OPTIONS: readonly TriRouteOption[] = [
  {
    id: 'A',
    code: 'ROUTE A',
    title: 'Direct Execution',
    summary:
      'One-off analysis, code review, web search, RAG, memory, file reading, and image generation without scaffolding overhead.',
    targetZone: 'tools',
    steps: ['Intent Parsed', 'core_knowledge_search / Search', 'Guardrails Pass', 'Direct Output'],
    examplePrompt: '“Review this settlement SQL query and surface index gaps with citations.”',
  },
  {
    id: 'B',
    code: 'ROUTE B',
    title: 'Agent Discovery & Reuse',
    summary:
      'Searches the live generated-agent registry via discover_agents and delegates to @agent_id with conversation continuity.',
    targetZone: 'memory',
    steps: ['Semantic Lookup', 'discover_agents Match', '@invoice_desk Dispatch', 'Thread Restored'],
    examplePrompt: '“@invoice_desk compare November freight billing against MSA Schedule B.”',
  },
  {
    id: 'C',
    code: 'ROUTE C',
    title: 'Autonomous & Guided Builder',
    summary:
      '7-step interview or hands-free Autopilot generating full multi-agent Python repositories backed by SQLite.',
    targetZone: 'process',
    steps: ['Discovery & I/O', 'Topology Plan', 'Dual-Critic + AST', 'SQLite ADK Project'],
    examplePrompt: '“AUTOPILOT: Build a financial reconciliation & invoice audit team.”',
  },
] as const

export type MenuFilterCategory =
  | 'All'
  | 'Router'
  | 'Pipeline'
  | 'Memory'
  | 'Governance'
  | 'Tools'
  | 'Evolution'

export type FullMenuRow = {
  id: string
  category: Exclude<MenuFilterCategory, 'All'>
  title: string
  description: string
  chipStat: string
  rightValue: string
}

export const FULL_MENU_ITEMS: readonly FullMenuRow[] = [
  {
    id: 'm1',
    category: 'Router',
    title: 'Direct Intelligence Execution',
    description: 'Handles web search, RAG, memory, file reading, and image creation.',
    chipStat: 'Zero Scaffold Overhead',
    rightValue: 'ROUTE A',
  },
  {
    id: 'm2',
    category: 'Router',
    title: 'Semantic Agent Discovery',
    description: 'Uses discover_agents to route continuing work directly to @agent_id specialists.',
    chipStat: 'SQLite Continuity',
    rightValue: 'ROUTE B',
  },
  {
    id: 'm3',
    category: 'Pipeline',
    title: 'Discovery & Typed Schema Lock',
    description: 'Captures domain constraints, Pydantic schemas, and pass/fail acceptance rules.',
    chipStat: 'Steps 01–02',
    rightValue: 'TYPED I/O',
  },
  {
    id: 'm4',
    category: 'Pipeline',
    title: 'Process Studio Dual-Critic Gate',
    description: 'Coordinator/Sequential/Parallel/Loop compilation verified by Design & Code Critics.',
    chipStat: 'Steps 03–07',
    rightValue: '9.5 / 10',
  },
  {
    id: 'm5',
    category: 'Memory',
    title: 'Multi-Hop Agentic RAG',
    description: 'Self-correcting core_knowledge_search returning numbered citations and groundedness.',
    chipStat: 'core_knowledge_search',
    rightValue: 'CITED RAG',
  },
  {
    id: 'm6',
    category: 'Memory',
    title: 'Shared Episodic & Procedural Recall',
    description: 'Durable team knowledge synchronized cleanly through core_remember and core_recall.',
    chipStat: 'SQLite Memory',
    rightValue: 'PERSISTENT',
  },
  {
    id: 'm7',
    category: 'Governance',
    title: '4-Stage Deterministic Guardrails',
    description: 'Zero-LLM validation gating Request, Design, AST Codegen, and Runtime I/O.',
    chipStat: '0-LLM Checks',
    rightValue: 'APPROVED',
  },
  {
    id: 'm8',
    category: 'Governance',
    title: 'Hash-Chained Audit & FinOps Envelopes',
    description: 'Tamper-evident core_verify_audit logs alongside core_spend_status USD limits.',
    chipStat: 'SHA-256 + USD Caps',
    rightValue: '100% AUDITED',
  },
  {
    id: 'm9',
    category: 'Tools',
    title: 'Tool Orchestration & Connectors',
    description: 'Web search, image tools, GA4 insights, and PAUSED-safe Meta Ads previews.',
    chipStat: 'Implemented + Planned',
    rightValue: '4 SUITES',
  },
  {
    id: 'm10',
    category: 'Evolution',
    title: 'Live Agent Surgery & Undo Checkpoints',
    description: 'Patch agents cleanly in English, re-verify AST imports, and revert via undo_agent_edit.',
    chipStat: 'edit_agent',
    rightValue: '1-CLICK UNDO',
  },
] as const

export type ScenarioStep = {
  id: number
  zone: CampusZoneId
  status: LegendStatus
  courierMode: 'delegation' | 'module'
  label: string
  log: string
}

export const SCENARIO_SEQUENCE: readonly ScenarioStep[] = [
  {
    id: 1,
    zone: 'discovery',
    status: 'active',
    courierMode: 'delegation',
    label: '01 · Request arrives at Requirements desk',
    log: '[09:14:01] Requirements Desk locked InvoiceAuditInput schema & 2% tolerance',
  },
  {
    id: 2,
    zone: 'router',
    status: 'thinking',
    courierMode: 'delegation',
    label: '02 · Smart Router selects execution pathway',
    log: '[09:14:02] Agent Architect Thinking → Route C Coordinator topology selected',
  },
  {
    id: 3,
    zone: 'memory',
    status: 'calling-tool',
    courierMode: 'module',
    label: '03 · Short-Term Memory & Agentic RAG lookup',
    log: '[09:14:03] Calling core_knowledge_search("msa_schedules") → 4 cited clauses',
  },
  {
    id: 4,
    zone: 'process',
    status: 'thinking',
    courierMode: 'delegation',
    label: '04 · Process Studio dual-critic planning',
    log: '[09:14:04] Idea Provider + Design Critic scored 9.5/10 · 3 specialists wired',
  },
  {
    id: 5,
    zone: 'tools',
    status: 'calling-tool',
    courierMode: 'module',
    label: '05 · Tool Orchestration parsing & extraction',
    log: '[09:14:05] Calling parse_invoice_pdf & web verification connector',
  },
  {
    id: 6,
    zone: 'governance',
    status: 'error',
    courierMode: 'module',
    label: '06 · Guardrails flagged blocker → AST Auto-Repair',
    log: '[09:14:06] GUARDRAIL ALERT: Missing Decimal import flagged → auto-repaired by Code Critic',
  },
  {
    id: 7,
    zone: 'governance',
    status: 'ready',
    courierMode: 'delegation',
    label: '07 · Audit chain sealed & Team Ready',
    log: '[09:14:07] core_verify_audit sealed SHA-256 block #88a4f2 · Status READY',
  },
] as const
