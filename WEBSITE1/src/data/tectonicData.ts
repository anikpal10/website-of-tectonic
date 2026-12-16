type LaunchChip = {
  id: string
  prompt: string
  projectSlug: string
  agentsCount: number
  summary: string
}

export const QUICK_PROMPT_CHIPS: readonly LaunchChip[] = [
  {
    id: 'attendance',
    prompt: 'I want to make an attendance manager agent',
    projectSlug: 'attendance_manager',
    agentsCount: 1,
    summary: 'Compiled 1 Coordinator · 7 Tools · 9 Files · AST Verified.',
  },
  {
    id: 'expense-pii',
    prompt: 'Build an expense tracker that extracts PII safely',
    projectSlug: 'pii_expense_auditor',
    agentsCount: 3,
    summary: 'Compiled 3 Specialists · PII Masking Enforced · SHA-256 Audit.',
  },
  {
    id: 'rag-research',
    prompt: 'Design a multi-agent RAG research assistant',
    projectSlug: 'agentic_rag_researcher',
    agentsCount: 4,
    summary: 'Compiled 4 Specialists · Multi-hop Cited RAG · 50 GB Store.',
  },
] as const

type LivingOfficeChapter = {
  index: string
  id: 'router' | 'requirements' | 'process' | 'memory' | 'guardrails' | 'agent_card' | 'code_generator'
  title: string
  shortLabel: string
  description: string
  badge: string
  agentHandle: string
  agentStatus: 'Active' | 'Thinking' | 'Calling tool' | 'Ready' | 'Error'
  logLine: string
  position3D: readonly [number, number, number]
  hotspot: readonly [number, number]
  accentHex: string
}

export const LIVING_OFFICE_CHAPTERS: readonly LivingOfficeChapter[] = [
  {
    index: '01 / 07',
    id: 'router',
    title: 'Smart Router',
    shortLabel: '● Central Orchestrator',
    description:
      'Chooses the fastest execution path via ROUTE A (direct answer), ROUTE B (semantic agent discovery), or ROUTE C (full Autopilot multi-agent build).',
    badge: 'Tri-Route Dispatch · Zero Overhead',
    agentHandle: 'alex · agent_builder',
    agentStatus: 'Active',
    logLine: '[10:16:40] alex · agent_builder → Tri-Route dispatch locked ROUTE C',
    position3D: [0.4, 0, 1.3],
    hotspot: [53, 63],
    accentHex: '#F59E0B',
  },
  {
    index: '02 / 07',
    id: 'requirements',
    title: 'Requirements',
    shortLabel: '● Requirements',
    description:
      'Locks unambiguous domain rules, resource boundaries, data sources, and typed Pydantic I/O contracts before generating a line of code.',
    badge: 'Schema Lock · Pydantic I/O',
    agentHandle: 'liam · requirement_understanding',
    agentStatus: 'Thinking',
    logLine: '[10:16:42] liam · requirement_understanding → Locked typed I/O contracts',
    position3D: [-1.4, 0, -0.4],
    hotspot: [36, 41],
    accentHex: '#F59E0B',
  },
  {
    index: '03 / 07',
    id: 'process',
    title: 'Process Studio',
    shortLabel: '● Process Studio',
    description:
      'Runs a 7-step architecture pipeline with Idea Provider planning, dual adversarial AI critics scoring 9.5/10+, and automated AST self-repair.',
    badge: 'Dual Critic 9.5/10 · AST Repair',
    agentHandle: 'clara · code_generator',
    agentStatus: 'Thinking',
    logLine: '[10:16:44] clara · code_generator → Dual-critic review passed (9.6/10)',
    position3D: [6.4, 0, -0.4],
    hotspot: [86, 44],
    accentHex: '#8B5CF6',
  },
  {
    index: '04 / 07',
    id: 'memory',
    title: 'Memory Infrastructure',
    shortLabel: '● Short-Term Memory',
    description:
      'Pairs cited multi-hop Agentic RAG retrieval over 50 GB shared stores with persistent SQLite episodic and procedural agent recall.',
    badge: 'SQLite + 50 GB Vector Store',
    agentHandle: 'leo · office_runner',
    agentStatus: 'Active',
    logLine: '[10:16:46] leo · office_runner → Seeded persistent SQLite + vector recall',
    position3D: [3.2, 0, -4.6],
    hotspot: [66, 24],
    accentHex: '#06B6D4',
  },
  {
    index: '05 / 07',
    id: 'guardrails',
    title: 'Guardrails & Vault',
    shortLabel: '● Guardrails',
    description:
      'Enforces zero-LLM deterministic runtime checks, monthly FinOps spend caps, PII redaction, and SHA-256 hash-chained audit logs.',
    badge: '0-LLM Guardrails · FinOps Caps',
    agentHandle: 'fiona · intent_detection',
    agentStatus: 'Ready',
    logLine: '[10:16:48] fiona · intent_detection → PII scrubbing & SSRF gate APPROVED',
    position3D: [-0.8, 0, -5.2],
    hotspot: [47, 14],
    accentHex: '#10B981',
  },
  {
    index: '06 / 07',
    id: 'agent_card',
    title: 'Tool Orchestration & Agent Card',
    shortLabel: '● Tool Orchestration',
    description:
      'Compiles machine-readable capability manifests, specialist tool bindings, A2A discovery records, and hierarchical delegation graphs.',
    badge: 'A2A Cards · Tool Manifests',
    agentHandle: 'alex · agent_builder',
    agentStatus: 'Calling tool',
    logLine: '[10:16:50] alex · agent_builder → Compiled @specialist cards & tool calls',
    position3D: [4.2, 0, 4.6],
    hotspot: [77, 76],
    accentHex: '#3B82F6',
  },
  {
    index: '07 / 07',
    id: 'code_generator',
    title: 'Code Generator & Content Studio',
    shortLabel: '● Content Studio MCP',
    description:
      'Outputs verified Python multi-agent repositories complete with AST import scans, visual studio integration, and deployment manifests.',
    badge: 'Verified Python ADK Output',
    agentHandle: 'clara · code_generator',
    agentStatus: 'Ready',
    logLine: '[10:16:52] clara · code_generator → Build verified · Ready to deploy',
    position3D: [-5.6, 0, -2.4],
    hotspot: [17, 23],
    accentHex: '#10B981',
  },
] as const

export const SYNTHESIS_PIPELINE_PILLS = [
  'Orchestrator',
  'Intent',
  'Requirements',
  'Idea Provider',
  'Critic',
  'Guardrails',
  'Agent Card',
  'Code Generator',
] as const

export const TRI_ROUTE_DETAILS = {
  A: {
    code: 'ROUTE A',
    label: 'Instant Execution',
    flow: 'Prompt -> Search / RAG -> Guardrails -> Answer',
  },
  B: {
    code: 'ROUTE B',
    label: 'Semantic Reuse',
    flow: 'Prompt -> discover_agents -> @specialist -> Resumed',
  },
  C: {
    code: 'ROUTE C',
    label: 'Autopilot Build',
    flow: 'Prompt -> 7-Step Architect -> Dual Critics -> Python ADK',
  },
} as const

type DiscoveryCheckpoint = {
  id: string
  title: string
  description: string
  roomLabel: string
}

export const DISCOVERY_CHECKPOINTS: readonly DiscoveryCheckpoint[] = [
  {
    id: 'intent_scope',
    title: 'Intent & scope',
    description: 'Confirm the problem, users and success criteria',
    roomLabel: '01 Smart Router',
  },
  {
    id: 'inputs_outputs',
    title: 'Inputs & outputs',
    description: 'Data sources, tools, output formats / channels',
    roomLabel: '02 Requirements',
  },
  {
    id: 'architecture_topology',
    title: 'Architecture & topology',
    description: 'Single agent vs. sequential / hierarchical / parallel team',
    roomLabel: '03 Process Studio',
  },
  {
    id: 'sub_agent_allocation',
    title: 'Sub-agent allocation',
    description: 'Which specialist sub-agents are included',
    roomLabel: '06 Agent Card',
  },
  {
    id: 'tooling_modules',
    title: 'Tooling & pre-built modules',
    description: 'Pre-built modules: RAG, memory, guardrails & integrations',
    roomLabel: '04 Memory Infra',
  },
  {
    id: 'guardrails_budget',
    title: 'Guardrails, data & budget',
    description: 'Storage, approvals, PII handling and monthly budget',
    roomLabel: '05 Guardrails',
  },
  {
    id: 'final_compilation',
    title: 'Final compilation',
    description: 'Review the final specification before anything is built',
    roomLabel: '07 Code Generator',
  },
] as const

type ModelOption = {
  id: string
  provider: 'Google Gemini' | 'Anthropic Claude'
  name: string
  price: string
  badge: string
  costPerRun: number
  latencyMs: number
  tokensPerRun: string
}

export const MODEL_CATALOG: readonly ModelOption[] = [
  {
    id: 'gemini-4-carbon',
    provider: 'Google Gemini',
    name: 'Gemini 4 Carbon',
    price: '$2 / $10 per 1M',
    badge: 'Most Capable',
    costPerRun: 0.048,
    latencyMs: 490,
    tokensPerRun: '240k',
  },
  {
    id: 'gemini-4-argon',
    provider: 'Google Gemini',
    name: 'Gemini 4 Argon',
    price: '$2 / $10 per 1M',
    badge: 'Efficient Reasoning',
    costPerRun: 0.036,
    latencyMs: 310,
    tokensPerRun: '185k',
  },
  {
    id: 'gemini-4-neon',
    provider: 'Google Gemini',
    name: 'Gemini 4 Neon',
    price: '$1.50 / $7.50 per 1M',
    badge: 'Balanced',
    costPerRun: 0.029,
    latencyMs: 265,
    tokensPerRun: '170k',
  },
  {
    id: 'gemini-4-hydrogen',
    provider: 'Google Gemini',
    name: 'Gemini 4 Hydrogen',
    price: '$0.75 / $3.75 per 1M',
    badge: 'Fast',
    costPerRun: 0.015,
    latencyMs: 175,
    tokensPerRun: '140k',
  },
  {
    id: 'gemini-3.8-flash',
    provider: 'Google Gemini',
    name: 'Gemini 3.8 Flash',
    price: '$0.75 / $3.75 per 1M',
    badge: 'Multimodal',
    costPerRun: 0.014,
    latencyMs: 150,
    tokensPerRun: '150k',
  },
  {
    id: 'gemini-3.5-flash-lite',
    provider: 'Google Gemini',
    name: 'Gemini 3.5 Flash-Lite',
    price: '$0.30 / $2.50 per 1M',
    badge: 'Low Latency',
    costPerRun: 0.008,
    latencyMs: 95,
    tokensPerRun: '110k',
  },
  {
    id: 'claude-fable-5.2',
    provider: 'Anthropic Claude',
    name: 'Claude Fable 5.2',
    price: '$8 / $40 per 1M',
    badge: 'Most Capable',
    costPerRun: 0.142,
    latencyMs: 640,
    tokensPerRun: '290k',
  },
  {
    id: 'claude-opus-5.5',
    provider: 'Anthropic Claude',
    name: 'Claude Opus 5.5',
    price: '$4 / $20 per 1M',
    badge: 'Recommended',
    costPerRun: 0.074,
    latencyMs: 510,
    tokensPerRun: '220k',
  },
  {
    id: 'claude-sonnet-5.5',
    provider: 'Anthropic Claude',
    name: 'Claude Sonnet 5.5',
    price: '$2 / $10 per 1M',
    badge: 'Balanced',
    costPerRun: 0.038,
    latencyMs: 330,
    tokensPerRun: '180k',
  },
  {
    id: 'claude-haiku-5.5',
    provider: 'Anthropic Claude',
    name: 'Claude Haiku 5.5',
    price: '$0.10 / $0.50 per 1M',
    badge: 'Fastest',
    costPerRun: 0.004,
    latencyMs: 120,
    tokensPerRun: '95k',
  },
] as const

export type ShowcaseProject = {
  slug: string
  agents: number
  subAgents: number
  tools: number
  files: number
  featured?: boolean
  summary: string
  fileTree: readonly string[]
  sampleCode: string
}

export const GENERATED_PROJECTS: readonly ShowcaseProject[] = [
  {
    slug: 'social_media_content_ideation',
    agents: 6,
    subAgents: 5,
    tools: 19,
    files: 28,
    featured: true,
    summary:
      'Multi-agent creative team coordinating trend research, hook ideation, brand guardrails, visual asset prompts, and channel formatting.',
    fileTree: [
      'social_media_content_ideation/',
      '├── agent.py',
      '├── schemas/campaign_io.py',
      '├── sub_agents/trend_scout.py',
      '├── sub_agents/caption_writer.py',
      '├── sub_agents/visual_director.py',
      '├── tools/social_connectors.py',
      '└── guardrails/brand_safety.yaml',
    ],
    sampleCode: `from pydantic import BaseModel, Field
from tectonic.adk import CoordinatorAgent, SubAgent, GuardrailPolicy

class CampaignBrief(BaseModel):
    topic: str = Field(..., min_length=4)
    channels: list[str]
    require_human_approval: bool = True

social_ideation_team = CoordinatorAgent(
    name="social_media_content_ideation",
    model="gemini-4-argon",
    sub_agents=[trend_scout, hook_architect, visual_director, qa_reviewer, scheduler],
    guardrails=GuardrailPolicy(pii_redaction=True, brand_tone_check=True),
)`,
  },
  {
    slug: 'attendance_manager',
    agents: 1,
    subAgents: 0,
    tools: 7,
    files: 9,
    summary:
      'Focused single-coordinator assistant tracking team check-ins, leave balances, anomaly notifications, and SQLite rollups.',
    fileTree: [
      'attendance_manager/',
      '├── agent.py',
      '├── schemas/roster_io.py',
      '├── tools/checkin_ledger.py',
      '├── tools/leave_balance.py',
      '└── db/attendance.sqlite',
    ],
    sampleCode: `from pydantic import BaseModel
from tectonic.adk import Agent, SQLiteMemory

class AttendanceRecord(BaseModel):
    member_id: str
    status: str
    verified_source: str

attendance_agent = Agent(
    name="attendance_manager",
    model="gemini-4-hydrogen",
    memory=SQLiteMemory("attendance_ledger"),
    tools=[log_checkin, export_weekly_summary, flag_missing_checkin],
)`,
  },
  {
    slug: 'tectonic_master_video_generator',
    agents: 4,
    subAgents: 3,
    tools: 5,
    files: 18,
    summary:
      'Pipeline synthesizing scripts, shot lists, voiceover timings, and synchronized storyboard renders under strict token budgets.',
    fileTree: [
      'tectonic_master_video_generator/',
      '├── agent.py',
      '├── schemas/storyboard_io.py',
      '├── sub_agents/script_architect.py',
      '├── sub_agents/scene_composer.py',
      '├── sub_agents/render_verifier.py',
      '└── tools/timeline_muxer.py',
    ],
    sampleCode: `from pydantic import BaseModel
from tectonic.adk import SequentialPipeline, BudgetGuard

class VideoBlueprint(BaseModel):
    concept: str
    duration_sec: int = 45
    aspect_ratio: str = "16:9"

video_pipeline = SequentialPipeline(
    name="tectonic_master_video_generator",
    stages=[script_architect, scene_composer, render_verifier],
    budget_guard=BudgetGuard(max_tokens_per_run=350_000),
)`,
  },
  {
    slug: 'smart_culinary_companion',
    agents: 4,
    subAgents: 3,
    tools: 15,
    files: 17,
    summary:
      'Adaptive meal planning swarm indexing pantry inventory, allergy constraints, expiry checks, and CSV shopping exports.',
    fileTree: [
      'smart_culinary_companion/',
      '├── agent.py',
      '├── schemas/pantry_io.py',
      '├── sub_agents/nutrition_guard.py',
      '├── sub_agents/recipe_matcher.py',
      '└── tools/csv_exporter.py',
    ],
    sampleCode: `from pydantic import BaseModel
from tectonic.adk import HierarchicalSwarm, GuardrailPolicy

class PantryQuery(BaseModel):
    ingredients: list[str]
    allergens_blocked: list[str]
    expiry_window_days: int = 3

culinary_team = HierarchicalSwarm(
    name="smart_culinary_companion",
    sub_agents=[inventory_tracker, nutrition_guard, recipe_matcher],
    guardrails=GuardrailPolicy(strict_allergen_block=True),
)`,
  },
  {
    slug: 'website_content_analyzer',
    agents: 1,
    subAgents: 0,
    tools: 5,
    files: 9,
    summary:
      'Lightweight SSRF-guarded crawler inspecting semantic structure, metadata completeness, and readability scores.',
    fileTree: [
      'website_content_analyzer/',
      '├── agent.py',
      '├── schemas/audit_io.py',
      '├── tools/safe_fetch.py',
      '└── guardrails/ssrf_rules.yaml',
    ],
    sampleCode: `from pydantic import BaseModel, HttpUrl
from tectonic.adk import Agent, GuardrailPolicy

class PageAuditInput(BaseModel):
    target_url: HttpUrl
    include_schema_check: bool = True

analyzer_agent = Agent(
    name="website_content_analyzer",
    model="gemini-3.8-flash",
    tools=[fetch_dom_tree, score_headings, verify_meta_tags],
    guardrails=GuardrailPolicy(ssrf_private_ip_block=True),
)`,
  },
] as const

export type CurrencyCode = 'USD' | 'GBP' | 'INR'

type PlanCardSpec = {
  id: 'starter' | 'pro' | 'business' | 'enterprise'
  name: string
  badge?: string
  usdMonthly: number | null
  periodLabel: string
  tokenLimit: string
  highlights: readonly string[]
}

export const PRICING_PLANS: readonly PlanCardSpec[] = [
  {
    id: 'starter',
    name: 'Starter',
    usdMonthly: 0,
    periodLabel: '$0 / 7d',
    tokenLimit: '500k tokens/month · 50k per run',
    highlights: [
      '1 AI assistant',
      'Basic economy models',
      'Short-term memory',
      '500k tokens/month · 50k per run',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    usdMonthly: 29,
    periodLabel: '/ mo',
    tokenLimit: '5M tokens/month · 200k per run',
    highlights: [
      '10 AI assistants',
      'All flagship AI models',
      'Use your own AI key (BYOK)',
      'Long-term memory & data connections',
      'Top-up when you run out',
      '5M tokens/month · 200k per run',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    badge: 'Current Plan',
    usdMonthly: 99,
    periodLabel: '/ mo',
    tokenLimit: '50M tokens/month · 500k per run',
    highlights: [
      '500 AI assistants',
      'Up to preview models',
      '100 team seats & roles',
      'Shared team knowledge (50 GB)',
      'Human approvals & priority handling',
      '50M tokens/month · 500k per run',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    usdMonthly: null,
    periodLabel: 'Custom',
    tokenLimit: 'Unlimited assistants & tokens',
    highlights: [
      'Unlimited assistants & tokens',
      'SSO & role-based access control',
      'Private VPC / self-hosted deployment',
      'Dedicated compute capacity',
      'Full cryptographic audit export',
    ],
  },
] as const

export const COMPARISON_ROWS = [
  { feature: 'AI Assistants Included', starter: '1', pro: '10', business: '500', enterprise: 'Unlimited' },
  { feature: 'Monthly Token Allowance', starter: '500k', pro: '5M', business: '50M', enterprise: 'Unlimited' },
  { feature: 'Max Tokens / Run', starter: '50k', pro: '200k', business: '500k', enterprise: 'Custom' },
  { feature: 'Model Tier Access', starter: 'Economy', pro: 'Flagship', business: 'Up to Preview', enterprise: 'Dedicated' },
  { feature: 'BYOK (Bring Your Own Key)', starter: '—', pro: 'Included', business: 'Included', enterprise: 'Included' },
  { feature: 'Shared Knowledge Store', starter: 'Session', pro: '5 GB', business: '50 GB', enterprise: 'Unlimited' },
  { feature: 'Human-in-the-Loop Approvals', starter: '—', pro: 'Optional', business: 'Full Gates', enterprise: 'Custom SLA' },
  { feature: '3D Living Office Telemetry', starter: 'Included', pro: 'Included', business: 'Priority', enterprise: 'Private Cluster' },
] as const

export const FOOTER_FAQ = [
  {
    q: 'How does Tectonic convert a 1-sentence prompt into runnable multi-agent software?',
    a: 'Every prompt enters the 7-room Living Office: Smart Router selects Route C, Requirements locks typed Pydantic contracts, Process Studio runs dual adversarial critics (9.5/10+ threshold), and Code Generator compiles clean Python modules with AST verification.',
  },
  {
    q: 'Can I bring my own OpenAI, Gemini, or Anthropic API keys?',
    a: 'Yes. Starting on Pro and Business plans, you can switch between Tectonic Default, Tectonic Chosen per-task auto-routing, or User Chosen BYOK override with full encrypted secret isolation.',
  },
  {
    q: 'What does Human-in-the-Loop decide in Step 1?',
    a: 'Before building begins, you can either let Autopilot handle everything automatically or freeze explicit checkpoints—such as schema approval, sub-agent allocation, FinOps budget limits, or final code compilation.',
  },
  {
    q: 'Are Stripe and Razorpay both supported across currencies?',
    a: 'Yes. Pricing seamlessly supports USD ($), GBP (£), and INR (₹) across Stripe and Razorpay with zero migration required when upgrading your assistant fleet.',
  },
] as const
