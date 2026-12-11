export type RouteId = 'route-a' | 'route-b' | 'route-c'

export type BrainRoute = {
  id: RouteId
  code: string
  title: string
  subtitle: string
  description: string
  examples: readonly string[]
  exampleTask: string
  stages: readonly string[]
  inputLabel: string
  outputLabel: string
  mechanismTag: string
  accent: 'forest' | 'crimson'
}

export const BRAIN_ROUTES: readonly BrainRoute[] = [
  {
    id: 'route-a',
    code: 'ROUTE A',
    title: 'Instant Intelligence',
    subtitle: 'ZERO-OVERHEAD DIRECT EXECUTION',
    description:
      'Handles immediate tasks without unnecessarily creating a new persistent agent project.',
    examples: [
      'One-off analysis',
      'Code review',
      'Web research',
      'Knowledge retrieval',
      'Image generation',
    ],
    exampleTask: '“Summarize Q4 vendor variance across our uploaded ledger PDF with citations.”',
    stages: ['Intent Parsed', 'Grounded RAG Lookup', 'Deterministic Policy Check', 'Direct Output'],
    inputLabel: 'One-shot query or artifact request',
    outputLabel: 'Cited answer or generated asset in seconds',
    mechanismTag: 'Single-turn Studio Response',
    accent: 'forest',
  },
  {
    id: 'route-b',
    code: 'ROUTE B',
    title: 'Semantic Agent Discovery',
    subtitle: 'REUSE EXISTING VERIFIED TEAMS',
    description:
      'Searches the live generated-agent registry using discover_agents and routes tasks via @agent_id with conversation continuity.',
    examples: [
      'Semantic registry lookup via discover_agents',
      'Direct delegation to @agent_id specialists',
      'Preserved memory & thread continuity',
      'Zero redundant scaffolding',
    ],
    exampleTask: '“@invoice_desk reconcile November supplier statements against MSA terms.”',
    stages: ['Semantic Embedding', 'discover_agents Match', '@invoice_desk Wakeup', 'Continued Run'],
    inputLabel: 'Recurring domain task matching registered team',
    outputLabel: 'Contextual delegation with intact SQLite memory',
    mechanismTag: 'discover_agents + @agent_id',
    accent: 'forest',
  },
  {
    id: 'route-c',
    code: 'ROUTE C',
    title: 'Autonomous & Guided Agent Builder',
    subtitle: 'FULL 7-STAGE ADK PROJECT SYNTHESIS',
    description:
      'Detects missing capabilities or stateful workflow requirements and scaffolds a complete, verified multi-agent project.',
    examples: [
      'Custom Python tools generation',
      'Multi-agent topology allocation',
      'Persistent SQLite storage & memory',
      'Architecture & dual-critic verification',
    ],
    exampleTask: '“AUTOPILOT: Build a financial reconciliation & invoice audit team.”',
    stages: ['Discovery & Schema', 'Architecture & Modules', 'Governance & Critics', 'ADK Codegen'],
    inputLabel: 'New stateful workflow requiring specialist roles',
    outputLabel: 'Verified multi-agent project + 3D Studio deployment',
    mechanismTag: 'Autopilot 7-Stage Pipeline',
    accent: 'crimson',
  },
] as const

export type ConnectorGroup = {
  id: string
  name: string
  status: 'implemented' | 'planned'
  statusLabel: string
  capabilities: readonly string[]
  note: string
}

export const EXTERNAL_CONNECTORS: readonly ConnectorGroup[] = [
  {
    id: 'web-search',
    name: 'Live Web Search',
    status: 'implemented',
    statusLabel: 'IMPLEMENTED IN STUDIO',
    capabilities: ['External information retrieval', 'Grounded research workflows', 'Citation extraction'],
    note: 'Operational inside Studio research and instant intelligence workflows.',
  },
  {
    id: 'image-gen',
    name: 'Multimodal Image Generation',
    status: 'implemented',
    statusLabel: 'IMPLEMENTED IN STUDIO',
    capabilities: ['Brand visual assets', 'Poster & campaign creative', 'Guardrail-screened prompts'],
    note: 'Verified visual creation module observed generating brand posters inside Studio.',
  },
  {
    id: 'meta-ads',
    name: 'Meta Ads Connector',
    status: 'planned',
    statusLabel: 'PLANNED ROADMAP',
    capabilities: [
      'Campaign insights ingestion',
      'ROAS & pacing analysis',
      'Human-in-the-loop campaign staging',
      'PAUSED campaign safeguards',
    ],
    note: 'Designed with mandatory PAUSED staging guarantees; planned outside current Studio runtime.',
  },
  {
    id: 'ga4',
    name: 'Google Analytics 4',
    status: 'planned',
    statusLabel: 'PLANNED ROADMAP',
    capabilities: ['Traffic analytics', 'Attribution modeling', 'Conversion funnels'],
    note: 'Architected for marketing analyst teams; planned roadmap connector.',
  },
] as const

export const SURGERY_BEFORE_CODE = `def check_inventory_item(item_name: str, qty: int) -> dict:
    """Validate basic pantry stock quantities."""
    status = "OK" if qty > 2 else "REORDER"
    return {
        "item": item_name,
        "qty": qty,
        "status": status,
    }`

export const SURGERY_AFTER_CODE = `def check_inventory_item(item_name: str, qty: int, days_to_expiry: int) -> dict:
    """Validate stock levels, 3-day expiry risk, and CSV export readiness."""
    if days_to_expiry <= 3:
        status = "EXPIRING_SOON"
    elif qty <= 2:
        status = "REORDER"
    else:
        status = "OK"
    return {"item": item_name, "qty": qty, "days_to_expiry": days_to_expiry, "status": status}

def export_pantry_csv(items: list[dict], output_path: str = "pantry_report.csv") -> str:
    """Write audited inventory rows cleanly to CSV."""
    import csv
    with open(output_path, "w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=["item", "qty", "days_to_expiry", "status"])
        writer.writeheader()
        writer.writerows(items)
    return output_path`

export const CODE_INSPECTOR_SPEC = `{
  "project_id": "invoice_desk_v2",
  "engine": "google-adk-python",
  "topology": "coordinator",
  "lead_agent": {
    "id": "@invoice_desk",
    "role": "Lead Coordinator Agent",
    "route": "Route C · Autonomous Builder"
  },
  "sub_agents": [
    {
      "id": "invoice_extraction_agent",
      "tools": ["parse_invoice_pdf", "extract_line_items"],
      "namespace": "finance_invoices"
    },
    {
      "id": "contract_verification_agent",
      "tools": ["core_knowledge_search", "compare_msa_terms"],
      "namespace": "vendor_contracts"
    },
    {
      "id": "financial_reconciliation_agent",
      "tools": ["compute_variance", "flag_discrepancies", "core_remember"],
      "namespace": "reconciliation_ledger"
    }
  ],
  "enterprise_modules": {
    "agentic_rag": { "enabled": true, "multi_hop": true, "citations": "numbered" },
    "memory": { "durable": true, "shared_team_context": true },
    "finops": { "monthly_usd_cap": 250, "alert_pct": 80, "block_on_limit": true },
    "guardrails": { "pii_masking": true, "runtime_io_check": true },
    "audit_trail": { "hash_chain": "sha256", "verify_tool": "core_verify_audit" }
  }
}`

export const CODE_INSPECTOR_AGENT_PY = `from google.adk.agents import LlmAgent
from google.adk.runners import Runner
from google.adk.sessions import DatabaseSessionService
from .custom_tools import (
    parse_invoice_pdf,
    compare_msa_terms,
    compute_variance,
    core_knowledge_search,
    core_remember,
    core_verify_audit,
)

invoice_extractor = LlmAgent(
    name="invoice_extraction_agent",
    model="gemini-2.5-pro",
    instruction="Extract structured vendor, SKU, quantity, and tax lines from incoming invoices.",
    tools=[parse_invoice_pdf],
)

contract_verifier = LlmAgent(
    name="contract_verification_agent",
    model="gemini-2.5-pro",
    instruction="Verify billed rates and discount tiers against indexed MSA contracts.",
    tools=[core_knowledge_search, compare_msa_terms],
)

reconciliation_agent = LlmAgent(
    name="financial_reconciliation_agent",
    model="gemini-2.5-pro",
    instruction="Compute variance totals, surface anomalies, and persist vendor notes to team memory.",
    tools=[compute_variance, core_remember],
)

root_agent = LlmAgent(
    name="invoice_desk",
    model="gemini-2.5-pro",
    instruction="Coordinate extraction, contract verification, and reconciliation with audit checks.",
    sub_agents=[invoice_extractor, contract_verifier, reconciliation_agent],
    tools=[core_verify_audit],
)

session_service = DatabaseSessionService(db_url="sqlite:///./tectonic_sessions.db")
runner = Runner(agent=root_agent, app_name="invoice_desk_v2", session_service=session_service)`

export const CODE_INSPECTOR_TOOLS_PY = `import sqlite3
from dataclasses import dataclass

@dataclass
class VarianceResult:
    invoice_id: str
    billed_total: float
    contract_total: float
    variance: float
    requires_escalation: bool

def parse_invoice_pdf(document_id: str) -> dict:
    """Simulated adapter: extract structured invoice header and line items."""
    return {
        "document_id": document_id,
        "vendor": "Northbridge Logistics",
        "line_count": 14,
        "billed_total": 18420.00,
    }

def compare_msa_terms(vendor_name: str, billed_rate: float) -> dict:
    """Compare billed unit prices against contractual MSA schedules stored in SQLite."""
    with sqlite3.connect("./tectonic_ledger.db") as conn:
        conn.execute(
            "CREATE TABLE IF NOT EXISTS msa_rates (vendor TEXT PRIMARY KEY, max_rate REAL)"
        )
        row = conn.execute(
            "SELECT max_rate FROM msa_rates WHERE vendor = ?", (vendor_name,)
        ).fetchone()
    agreed_rate = float(row[0]) if row else billed_rate
    return {"vendor": vendor_name, "agreed_rate": agreed_rate, "within_terms": billed_rate <= agreed_rate}

def compute_variance(invoice_id: str, billed_total: float, contract_total: float) -> dict:
    """Flag variance exceeding 2% policy threshold for human review."""
    diff = round(billed_total - contract_total, 2)
    threshold = max(contract_total * 0.02, 1.0)
    return {
        "invoice_id": invoice_id,
        "variance": diff,
        "requires_escalation": abs(diff) > threshold,
    }`

export const CODE_INSPECTOR_TRACE = [
  {
    id: 'run_01J_001',
    ts: '14:22:01.104',
    agent: '@invoice_desk',
    event: 'REQUEST RECEIVED',
    detail: 'Audit November batch (12 invoices) & reconcile against active MSA contracts',
    status: 'ok' as const,
  },
  {
    id: 'run_01J_002',
    ts: '14:22:01.340',
    agent: 'guardrails',
    event: 'INPUT VALIDATION',
    detail: 'PII redaction scan complete · schema & FinOps allowance confirmed',
    status: 'ok' as const,
  },
  {
    id: 'run_01J_003',
    ts: '14:22:02.018',
    agent: 'invoice_extraction_agent',
    event: 'CALLING TOOL · parse_invoice_pdf',
    detail: 'Extracted 12 vendor packets · 168 line items normalized to ledger schema',
    status: 'ok' as const,
  },
  {
    id: 'run_01J_004',
    ts: '14:22:03.412',
    agent: 'contract_verification_agent',
    event: 'CALLING TOOL · core_knowledge_search',
    detail: 'Matched 3 vendor MSAs in namespace vendor_contracts [citations #1–#4]',
    status: 'ok' as const,
  },
  {
    id: 'run_01J_005',
    ts: '14:22:04.889',
    agent: 'financial_reconciliation_agent',
    event: 'POLICY VARIANCE DETECTED',
    detail: 'INV-2026-114 billed $18,420 vs $17,100 MSA cap (+7.7%) — escalation flagged',
    status: 'alert' as const,
  },
  {
    id: 'run_01J_006',
    ts: '14:22:05.302',
    agent: 'core_verify_audit',
    event: 'AUDIT HASH CHAIN WRITTEN',
    detail: 'Trace committed with SHA-256 chain block #88a4f2 · final report ready',
    status: 'ok' as const,
  },
] as const
