export type NavLinkItem = {
  label: string
  href: string
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Platform', href: '#platform' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Integrations', href: '#integrations' },
  { label: 'FinOps & Security', href: '#finops-security' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Docs', href: '#docs' },
] as const

export const HERO_HIGHLIGHT_CARDS = [
  {
    id: 'zero-coding',
    title: 'Zero Coding',
    description: 'Built by chatting in your own word.',
    badge: 'ARCHITECT AI',
  },
  {
    id: 'live-3d-view',
    title: 'Live 3D View',
    description: 'Watch & debug in 3D office monitoring.',
    badge: 'REALTIME TRACE',
  },
  {
    id: 'website-api-key',
    title: 'Website API Key',
    description: 'Plug protected keys into any site.',
    badge: 'EDGE READY',
  },
  {
    id: 'client-sdk',
    title: 'Client SDK',
    description: 'Install locally inside your own env.',
    badge: 'PYTHON + TS',
  },
] as const

export type OfficeStation = {
  id: string
  name: string
  role: string
  zone: 'Main Desk' | 'Bridge' | 'Support Station'
  x: number
  y: number
  status: 'Working' | 'Verifying' | 'Standby' | 'Calling Tool'
  accent: string
  metric: string
  logLine: string
}

export const OFFICE_STATIONS: readonly OfficeStation[] = [
  {
    id: 'orchestrator-desk',
    name: 'Alex · Lead Coordinator',
    role: 'Central ADK Orchestrator',
    zone: 'Main Desk',
    x: 52,
    y: 62,
    status: 'Working',
    accent: 'var(--tectonic-primary)',
    metric: '1.2k tok/s · Route C',
    logLine: '[ADK] alex.dispatch() -> Delegated 3 sub-tasks across data & review bridges',
  },
  {
    id: 'requirements-desk',
    name: 'Liam · Schema Architect',
    role: 'Typed Pydantic Contracts',
    zone: 'Main Desk',
    x: 36,
    y: 41,
    status: 'Working',
    accent: 'var(--tectonic-secondary-node)',
    metric: 'AST 100% Valid',
    logLine: '[SCHEMA] liam.lock_contracts() -> Validated strict JSON & tool signatures',
  },
  {
    id: 'content-station',
    name: 'Content Studio MCP',
    role: 'Visual & Asset Pipeline',
    zone: 'Support Station',
    x: 16,
    y: 23,
    status: 'Standby',
    accent: 'var(--tectonic-secondary)',
    metric: 'MCP Connected',
    logLine: '[MCP] content_studio.sync() -> Rendered 4 campaign deliverables',
  },
  {
    id: 'guardrails-station',
    name: 'Guardrails & Privacy Vault',
    role: '0-LLM Policy & PII Shield',
    zone: 'Support Station',
    x: 47,
    y: 14,
    status: 'Verifying',
    accent: 'var(--tectonic-status-pass)',
    metric: '0 Violations',
    logLine: '[GUARD] input_policy_check() -> ALLOW · PII scrubbed in 4.2ms',
  },
  {
    id: 'memory-station',
    name: 'Memory & RAG Store',
    role: 'SQLite + Cited Vector Index',
    zone: 'Support Station',
    x: 67,
    y: 23,
    status: 'Calling Tool',
    accent: 'var(--tectonic-secondary-node)',
    metric: '50 GB Store · Top-5',
    logLine: '[RAG] vector_memory.cite() -> Grounded 5 internal SOP snippets',
  },
  {
    id: 'process-station',
    name: 'Process & Dual-Critic Lab',
    role: 'Adversarial Critic Gate (98/100)',
    zone: 'Support Station',
    x: 86,
    y: 44,
    status: 'Verifying',
    accent: 'var(--tectonic-primary)',
    metric: 'Critic 98/100',
    logLine: '[CRITIC] dual_critic_gate() -> Zero hallucinated tool calls confirmed',
  },
  {
    id: 'tools-station',
    name: 'Tool Orchestration Hub',
    role: 'SQL / Meta Ads / GA4 / REST',
    zone: 'Support Station',
    x: 76,
    y: 77,
    status: 'Calling Tool',
    accent: 'var(--tectonic-bridge)',
    metric: '4 Connectors Live',
    logLine: '[TOOLS] mcp_gateway.exec() -> Postgres + GA4 query returned 200 OK',
  },
  {
    id: 'finops-bridge',
    name: 'FinOps Quota Telemetry',
    role: 'Hard Budget Cap Sentinel',
    zone: 'Bridge',
    x: 62,
    y: 48,
    status: 'Working',
    accent: 'var(--tectonic-status-pass)',
    metric: '$4.20 / $10.00',
    logLine: '[FINOPS] finops_quota_guard() -> OK · Monthly spend at 42% cap',
  },
] as const

export const QUICK_START_AGENTS = [
  {
    id: 'revops',
    title: 'Revenue Ops Analyst',
    subtitle: 'Postgres + GA4 + Weekly Exec Brief',
    prompt: 'Build an ADK team that audits GA4 conversions and Postgres MRR weekly with FinOps caps.',
    agents: ['Lead Coordinator', 'SQL Analyst', 'GA4 Scout', 'Critic Reviewer'],
    estCost: '$0.02 / run',
  },
  {
    id: 'support',
    title: 'Tier-2 Support Triage',
    subtitle: 'PII Shield + Order Lookup + Escalation',
    prompt: 'Create a customer support fleet that redacts PII and resolves order issues from company docs.',
    agents: ['Triage Lead', 'RAG Policy Agent', 'Order Verifier', 'Guardrail Gate'],
    estCost: '$0.01 / run',
  },
  {
    id: 'growth',
    title: 'Meta Ads Optimizer',
    subtitle: 'ROAS Monitor + Creative Critic',
    prompt: 'Design a Meta Ads performance team that flags ROAS drops and drafts compliant copy variants.',
    agents: ['Campaign Lead', 'Meta Ads MCP', 'Copywriter', 'Brand Critic'],
    estCost: '$0.03 / run',
  },
] as const

export const SANDBOX_MESSAGES = [
  {
    role: 'user' as const,
    raw: 'Check refund status for order #ORD-99412 from alice.mercer@acme.io (Visa ending 4421).',
    redacted:
      'Check refund status for order [REDACTED_ORDER] from [REDACTED_EMAIL] ([REDACTED_CARD]).',
    timestamp: '14:02:11.084',
  },
  {
    role: 'guardrail' as const,
    raw: 'input_policy_check() -> ALLOW | 3 PII tokens masked before LLM context injection.',
    redacted: 'input_policy_check() -> ALLOW | 3 PII tokens masked before LLM context injection.',
    timestamp: '14:02:11.088',
  },
  {
    role: 'assistant' as const,
    raw: 'Refund for [REDACTED_ORDER] was approved on Dec 14 via Stripe batch #882. Notification dispatched safely to [REDACTED_EMAIL] using policy-verified template.',
    redacted:
      'Refund for [REDACTED_ORDER] was approved on Dec 14 via Stripe batch #882. Notification dispatched safely to [REDACTED_EMAIL] using policy-verified template.',
    timestamp: '14:02:11.612',
  },
] as const

export const SANDBOX_ADK_CODE = `from google.adk.agents import LlmAgent
from tectonic_guardrails import PiiShield, FinOpsCap

pii_shield = PiiShield(
    mask_patterns=["ORDER_ID", "EMAIL", "CREDIT_CARD"],
    replacement_tokens={
        "ORDER_ID": "[REDACTED_ORDER]",
        "EMAIL": "[REDACTED_EMAIL]",
    },
)

support_coordinator = LlmAgent(
    name="tectonic_support_coordinator",
    model="gemini-4-argon",
    instruction="Verify refund eligibility via RAG docs. Never expose raw PII.",
    tools=[lookup_order_status, cite_refund_policy],
    before_model_callback=pii_shield.redact_request,
    after_tool_callback=FinOpsCap(monthly_limit_usd=10.00).track,
)`

export type AdkPresetId = 'marketing' | 'sql' | 'support'

export type AdkNodeSpec = {
  id: string
  name: string
  summary: string
  tool: string
}

export type AdkPreset = {
  id: AdkPresetId
  label: string
  userInput: string
  coordinatorNode: AdkNodeSpec
  subAgents: readonly AdkNodeSpec[]
  verifyChecks: readonly string[]
  adkCode: string
}

export const ADK_BUILDER_PRESETS: readonly AdkPreset[] = [
  {
    id: 'marketing',
    label: 'Marketing Fleet',
    userInput:
      '"Build me a marketing analysis agent team that reviews Meta Ads, GA4 conversions, and alerts me on Slack."',
    coordinatorNode: {
      id: 'lead-architect',
      name: 'Lead Architect',
      summary: 'Orchestrates paid channel pulls, conversion math & alerts',
      tool: 'adk.route_workflow',
    },
    subAgents: [
      {
        id: 'meta-ads',
        name: 'Meta Ads Specialist',
        summary: 'ROAS & CPA anomalies',
        tool: 'meta_ads_insights',
      },
      {
        id: 'ga4-analyst',
        name: 'GA4 Data Analyst',
        summary: 'Funnel attribution & UTM cohorts',
        tool: 'ga4_run_report',
      },
      {
        id: 'slack-alert',
        name: 'Slack Alert Bot',
        summary: 'Verified executive digest delivery',
        tool: 'slack_post_brief',
      },
    ],
    verifyChecks: [
      'Topology: Hierarchical Leader/Worker',
      'Critic Score: 98/100 (Safety & Schema Approved)',
      'FinOps Budget Cap: Set to $10/mo',
      'Status: Live & Ready in Sandbox',
    ],
    adkCode: `from google.adk.agents import LlmAgent
from tectonic_guardrails import FinOpsCap

marketing_lead = LlmAgent(
    name="lead_architect",
    model="gemini-4-argon",
    sub_agents=[meta_ads_specialist, ga4_data_analyst, slack_alert_bot],
    after_tool_callback=FinOpsCap(monthly_limit_usd=10.00).track,
)`,
  },
  {
    id: 'sql',
    label: 'SQL Revenue Ops',
    userInput:
      '"Query Postgres subscription tables for net dollar retention by segment and alert Finance on anomalies >12%."',
    coordinatorNode: {
      id: 'revops-lead',
      name: 'RevOps Coordinator',
      summary: 'AST-guarded SQL orchestration & anomaly variance routing',
      tool: 'adk.dispatch_revops',
    },
    subAgents: [
      {
        id: 'sql-readonly',
        name: 'ReadOnly SQL Agent',
        summary: 'AST-checked SELECT-only Postgres queries',
        tool: 'postgres_readonly',
      },
      {
        id: 'variance-analyst',
        name: 'Variance Analyst',
        summary: 'Cohort NDR & MRR churn deltas',
        tool: 'calc_ndr_variance',
      },
      {
        id: 'finance-guard',
        name: 'FinOps Guard',
        summary: 'PII column masking & quota enforcement',
        tool: 'finops_quota_guard',
      },
    ],
    verifyChecks: [
      'Topology: ReadOnly SQL + Guardrail Gate',
      'Critic Score: 99/100 (AST Select-Only Verified)',
      'FinOps Budget Cap: Set to $10/mo',
      'Status: Live & Ready in Sandbox',
    ],
    adkCode: `from google.adk.agents import LlmAgent
from tectonic_guardrails import ReadOnlySqlPolicy, FinOpsCap

revops_lead = LlmAgent(
    name="revops_coordinator",
    model="gemini-4-argon",
    sub_agents=[readonly_sql_agent, variance_analyst, finops_guard],
    before_tool_callback=ReadOnlySqlPolicy().verify_ast,
    after_tool_callback=FinOpsCap(monthly_limit_usd=10.00).track,
)`,
  },
  {
    id: 'support',
    label: 'Support Escalation',
    userInput:
      '"Triage urgent customer tickets, mask order numbers and emails, cite SLA docs, and escalate billing bugs."',
    coordinatorNode: {
      id: 'triage-lead',
      name: 'Escalation Lead',
      summary: 'Routes sanitized tickets to RAG SLA lookup & engineering',
      tool: 'adk.triage_ticket',
    },
    subAgents: [
      {
        id: 'pii-shield',
        name: 'PII Privacy Shield',
        summary: 'Zero-LLM [REDACTED_ORDER] & email masking',
        tool: 'redact_pii_tokens',
      },
      {
        id: 'sop-rag',
        name: 'SOP RAG Retriever',
        summary: 'Multi-hop cited Refund SLA v4.2 grounding',
        tool: 'rag_cite_source',
      },
      {
        id: 'jira-escalator',
        name: 'Jira Escalator',
        summary: 'Priority P1 engineering handoff',
        tool: 'mcp_jira_escalate',
      },
    ],
    verifyChecks: [
      'Topology: 0-LLM PII Shield + Cited RAG',
      'Critic Score: 98/100 (Zero PII Leak Verified)',
      'FinOps Budget Cap: Set to $10/mo',
      'Status: Live & Ready in Sandbox',
    ],
    adkCode: `from google.adk.agents import LlmAgent
from tectonic_guardrails import PiiShield, FinOpsCap

escalation_lead = LlmAgent(
    name="escalation_lead",
    model="gemini-4-argon",
    sub_agents=[pii_privacy_shield, sop_rag_retriever, jira_escalator],
    before_model_callback=PiiShield(redact=["ORDER_ID", "EMAIL"]).run,
    after_tool_callback=FinOpsCap(monthly_limit_usd=10.00).track,
)`,
  },
] as const

export const KEY_METRICS = [
  { value: '10x', label: 'Faster Multi-Agent Prototyping' },
  { value: '0%', label: 'Hallucinated Tool Calls (Critic-Verified)' },
  { value: '100%', label: 'Production Google ADK Python Code Export' },
  { value: '$0', label: 'Unexpected Cloud Overages (Built-in FinOps)' },
] as const

export type WorkspaceBreakdownItem = {
  step: string
  title: string
  detail: string
  stationIds: readonly string[]
}

export const WORKSPACE_3D_BREAKDOWN: readonly WorkspaceBreakdownItem[] = [
  {
    step: '1',
    title: 'Main Office Desks',
    detail:
      'Watch the Lead Coordinator, Intent Parser, and Schema Architect sit at live workstations—lighting up as prompts decompose into typed contracts.',
    stationIds: ['orchestrator-desk', 'requirements-desk'],
  },
  {
    step: '2',
    title: 'Glowing Bridges & Banners',
    detail:
      'Animated telemetry bridges visualize real-time A2A handoffs, token throughput, and FinOps budget pulses across every connected sub-agent.',
    stationIds: ['finops-bridge'],
  },
  {
    step: '3',
    title: 'Five Support Stations',
    detail:
      'Inspect Content Studio MCP, Guardrails Vault, Memory & RAG Store, Process & Dual-Critic Lab, and Tool Orchestration Hub on dedicated wings.',
    stationIds: ['content-station', 'guardrails-station', 'memory-station', 'process-station', 'tools-station'],
  },
] as const

export const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Describe your own word',
    badge: '+ Autopilot',
    description:
      'Type what your business needs in one sentence. Tectonic Architect decomposes intent, locks schemas, and assigns specialist ADK roles automatically.',
    previewTag: 'PROMPT → TEAM BLUEPRINT',
    previewSnippet: '"Create a weekly Meta Ads + GA4 analyst team with $10/mo FinOps cap."',
  },
  {
    number: '02',
    title: 'Privacy Shield & Dual-Critic Gate',
    badge: '0-LLM + Critic 98/100',
    description:
      'Automatic deterministic redaction strips sensitive identifiers like [REDACTED_EMAIL] before prompts hit any model, while dual critics verify tool schemas.',
    previewTag: 'PII REDACTION ACTIVE',
    previewSnippet: 'customer: [REDACTED_EMAIL] · order: [REDACTED_ORDER] · policy: ALLOW',
  },
  {
    number: '03',
    title: 'Test Safely & Edit by Chat',
    badge: '+ 1-Click Undo',
    description:
      'Simulate multi-agent runs in an isolated sandbox, tweak agent instructions via natural chat, and roll back any prompt revision in one click.',
    previewTag: 'PROMPTOPS SAFE ROLLBACK',
    previewSnippet: 'v1.5 Candidate → Instant revert to v1.4 Active (Critic 98/100)',
  },
] as const

export const BENTO_FLEET_NODES = [
  {
    id: 'coordinator',
    name: 'Lead Coordinator',
    role: 'Google ADK Root Orchestrator',
    x: 50,
    y: 18,
    tools: ['route_intent', 'delegate_task', 'aggregate_brief'],
    summary: 'Decomposes business goals, enforces FinOps caps, and routes sub-tasks deterministically.',
  },
  {
    id: 'researcher',
    name: 'Researcher',
    role: 'Cited RAG & Web Scout',
    x: 14,
    y: 74,
    tools: ['rag_cite_source', 'web_grounding'],
    summary: 'Queries internal playbooks and market intelligence with strict citation provenance.',
  },
  {
    id: 'analyst',
    name: 'Data Analyst',
    role: 'SQL & Attribution Specialist',
    x: 38,
    y: 74,
    tools: ['postgres_readonly', 'ga4_metrics'],
    summary: 'Runs read-only AST-verified queries across Postgres, SQLite, and Google Analytics 4.',
  },
  {
    id: 'coder',
    name: 'Coder',
    role: 'Python ADK & Tool Builder',
    x: 62,
    y: 74,
    tools: ['ast_verify', 'pydantic_codegen'],
    summary: 'Synthesizes clean modular Python Google ADK tools, Pydantic I/O schemas, and unit tests.',
  },
  {
    id: 'reviewer',
    name: 'Reviewer',
    role: 'Dual-Critic & Policy Gate',
    x: 86,
    y: 74,
    tools: ['dual_critic_score', 'pii_verify'],
    summary: 'Adversarially audits every output against schemas and safety policies before delivery.',
  },
] as const

export const FINOPS_BUDGET_CAPS = [5, 10, 25, 50] as const

export const MCP_INTEGRATION_TILES = [
  {
    id: 'meta-ads',
    name: 'Meta Ads',
    category: 'Paid Growth MCP',
    endpoint: 'mcp://tectonic/meta-ads-v21',
    capabilities: ['Campaign ROAS Pull', 'Ad Set Pause Guard', 'Creative Fatigue Check'],
    accent: '#34D399',
  },
  {
    id: 'ga4',
    name: 'Google Analytics 4',
    category: 'Product Telemetry MCP',
    endpoint: 'mcp://tectonic/ga4-reporting',
    capabilities: ['Funnel Cohorts', 'Attribution Paths', 'Realtime Conversions'],
    accent: '#38BDF8',
  },
  {
    id: 'postgres',
    name: 'Postgres / SQLite',
    category: 'Database MCP',
    endpoint: 'mcp://tectonic/sql-readonly',
    capabilities: ['AST Read-Only Guard', 'Schema Introspection', 'PII Column Masking'],
    accent: '#10B981',
  },
  {
    id: 'rest',
    name: 'Custom REST APIs',
    category: 'OpenAPI / Webhook MCP',
    endpoint: 'mcp://tectonic/openapi-bridge',
    capabilities: ['OAuth2 Vault', 'SSRF IP Blocking', 'Typed Retry Policies'],
    accent: '#2DD4BF',
  },
] as const

export const DEPLOY_CURL_SNIPPET = `curl -X POST "https://tectonic-cli-gateway.run.app/v1/agents/revops-fleet/invoke" \\
  -H "Authorization: Bearer tec_live_9f8a2c41e7b0..." \\
  -H "Content-Type: application/json" \\
  -H "X-Tectonic-Origin: https://app.yourcompany.com" \\
  -d '{
    "message": "Audit Q4 funnel drop-off and cite GA4 metrics",
    "redact_pii": true,
    "max_budget_usd": 0.25
  }'`

export const DEPLOY_PYTHON_SNIPPET = `from tectonic_sdk import TectonicClient

client = TectonicClient(
    api_key="tec_live_9f8a2c41e7b0...",
    workspace="enterprise-prod",
    strict_pii_shield=True,
)

result = client.run(
    agent="revops-fleet",
    prompt="Summarize Postgres MRR churn by tier",
    budget_cap_usd=10.00,
)
print(result.output, result.critic_score)`

export const DEPLOY_STEPS = [
  { num: '1', label: 'Build in Studio' },
  { num: '2', label: 'Generate Key or SDK' },
  { num: '3', label: 'Plug Into Site / Env' },
  { num: '4', label: 'Monitor Everything' },
] as const

export const COMPARISON_TABLE_ROWS = [
  {
    capability: 'Getting Started',
    hardWay: 'Weeks wiring brittle prompt chains, boilerplate SDKs, and custom schemas by hand.',
    tectonicWay: 'Describe your goal in your own word—verified Google ADK agent team compiled in minutes.',
  },
  {
    capability: 'Team Reuse',
    hardWay: 'Siloed scripts per project with duplicated tool wrappers and inconsistent memory.',
    tectonicWay: 'Automatic semantic agent discovery, shared 50 GB RAG store, and reusable A2A Agent Cards.',
  },
  {
    capability: 'Clarity & Monitoring',
    hardWay: 'Opaque JSON stdout logs that hide why a sub-agent stalled or looped.',
    tectonicWay: 'Live 3D Isometric Office visualizing every desk, bridge handoff, and tool call in real time.',
  },
  {
    capability: 'Safety & Spend Control',
    hardWay: 'Runaway token bills, leaked customer emails in prompts, and silent hallucinations.',
    tectonicWay: 'Zero-LLM PII redaction ([REDACTED_EMAIL]), Dual-Critic gate, and hard monthly FinOps caps.',
  },
  {
    capability: 'Updates & Fixes',
    hardWay: 'Risky manual code edits and re-deploys that break production workflows.',
    tectonicWay: 'In-place PromptOps editing by chat with critic score diffs and 1-click instant rollback.',
  },
  {
    capability: 'Go Live Anywhere',
    hardWay: 'Manual API gateway auth, rate limiting, and custom client wrappers from scratch.',
    tectonicWay: 'One-click Protected Website API Key or native Python/TS Client SDK inside your own env.',
  },
] as const

export type PricingPlan = {
  id: 'starter' | 'pro' | 'business' | 'enterprise'
  name: string
  badge?: string
  highlighted?: boolean
  monthlyPrice: string
  annualPrice: string
  crossedOutMonthly?: string
  billingNoteMonthly: string
  billingNoteAnnual: string
  subtitle: string
  features: readonly string[]
  ctaLabel: string
}

export const PRICING_PLANS: readonly PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    badge: '7-Day Trial',
    monthlyPrice: '$0',
    annualPrice: '$0',
    billingNoteMonthly: '/ forever free',
    billingNoteAnnual: '/ forever free',
    subtitle: 'For builders exploring Tectonic Agent Studio and launching their first ADK assistant.',
    features: [
      '1 autonomous ADK agent team',
      'Live 3D Office visualization',
      'Deterministic PII & AST guardrails',
      '500k tokens/mo + FinOps hard cap',
      'Full Google ADK Python export',
    ],
    ctaLabel: 'Start Free Trial',
  },
  {
    id: 'pro',
    name: 'Pro',
    badge: 'POPULAR',
    highlighted: true,
    monthlyPrice: '$49',
    annualPrice: '$39',
    crossedOutMonthly: '$49',
    billingNoteMonthly: '/ mo billed monthly',
    billingNoteAnnual: '/ mo billed annually',
    subtitle: 'For founders & engineers shipping multi-agent fleets with API Keys and Client SDK.',
    features: [
      '10 multi-agent fleets (hierarchical)',
      'Protected Website API Key + Client SDK',
      'Meta Ads, GA4 & Postgres MCP connectors',
      'PromptOps version diffs & 1-click undo',
      '5 GB cited RAG & persistent memory',
    ],
    ctaLabel: 'Upgrade to Pro →',
  },
  {
    id: 'business',
    name: 'Business',
    badge: 'Team Tier',
    monthlyPrice: '$149',
    annualPrice: '$119',
    crossedOutMonthly: '$149',
    billingNoteMonthly: '/ mo · 100 seats',
    billingNoteAnnual: '/ mo billed annually · 100 seats',
    subtitle: 'Shared team credits, 100 seats, and human-in-the-loop approval gates at scale.',
    features: [
      'Unlimited sub-agents across 100 seats',
      'Shared team credits & workspace FinOps',
      '50 GB shared Company Docs (RAG)',
      'Dual-Critic gate & compliance approvals',
      'Custom REST API & OAuth2 MCP vault',
    ],
    ctaLabel: 'Start Business Team',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    badge: 'Annual Contract',
    monthlyPrice: 'Custom',
    annualPrice: 'Custom',
    billingNoteMonthly: 'annual contract',
    billingNoteAnnual: 'annual contract',
    subtitle: 'Private hosting, SSO/SAML, and dedicated multi-agent orchestration clusters.',
    features: [
      'Private VPC / self-hosted deployment',
      'Enterprise SSO, RBAC & audit exports',
      'Dedicated ADK throughput & SLA',
      'Custom MCP connector engineering',
      '24/7 solutions architect support',
    ],
    ctaLabel: 'Contact Sales',
  },
] as const

export const PRICING_TRUST_ITEMS = [
  'Zero Surprise Bills',
  'Alert at 80% Usage',
  'Friendly Upgrade Notices',
  '100% Open Google ADK Code Ownership',
] as const

export const FAQ_ITEMS = [
  {
    question: 'What is an autonomous agent team?',
    answer:
      'Instead of relying on a single fragile prompt, an autonomous agent team splits complex work across specialized roles—such as a Lead Coordinator, Researcher, Data Analyst, Coder, and Critic Reviewer—built on verified Google ADK runtime patterns so each step is deterministic, traceable, and grounded in your real tools.',
  },
  {
    question: 'Do I need coding experience to use Tectonic?',
    answer:
      'No coding experience is required. You describe your workflow in your own word, and Tectonic Architect designs the agent hierarchy, wires MCP tools, configures privacy guardrails, and tests everything in a visual 3D Office. Developers can still inspect, edit, or export 100% clean Google ADK Python code anytime.',
  },
  {
    question: 'How does Tectonic stop runaway costs?',
    answer:
      'Every workspace includes deterministic FinOps protection before any model call executes. You set hard monthly dollar caps (such as $5, $10, $25, or $50/mo), receive proactive alerts at 80% usage, and enforce automatic hard blocks at 100% so unexpected cloud overages stay at $0.',
  },
  {
    question: "Can I connect my company's private tools and data?",
    answer:
      'Yes. Tectonic connects natively to Meta Ads, Google Analytics 4, Postgres/SQLite, Company Docs (RAG), and any custom REST API via Model Context Protocol (MCP). Sensitive inputs pass through zero-LLM PII redaction ([REDACTED_EMAIL], [REDACTED_ORDER]) and read-only SQL AST verification.',
  },
] as const
