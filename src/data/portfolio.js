// Portfolio / capability showcase items.
// While VITE_USE_MOCK_API=true these are returned by GET /portfolio (see src/api/contentApi.js).
// `featured: true` items also appear on the home page.
import aiOrchestratorImage from '@/assets/images/portfolio-ai-orchestrator.webp'
import ledgerTelemetryImage from '@/assets/images/portfolio-ledger-telemetry.webp'
import fieldOperationsImage from '@/assets/images/portfolio-field-operations.webp'

/*
 * Fields
 *   Home page card ─ title, label, labelAccent (optional), image, imageAlt, featured
 *   Portfolio page ─ showcaseTitle (falls back to `title`), domain, summary, tags
 *   Detail pop-up  ─ overview, features (bullet list), stack (full technology list)
 */
export const projects = [
  {
    slug: 'enterprise-ai-orchestrator',
    title: 'Enterprise AI Orchestrator',
    category: 'AI',
    label: 'CAPABILITY DEMO · AI',
    image: aiOrchestratorImage,
    imageAlt: 'Enterprise AI Workflow Orchestrator',
    featured: true,
    showcaseTitle: 'AI Workflow Orchestrator',
    domain: 'AI & Automation',
    summary:
      'Multi-agent LLM orchestration layer with deterministic tool-calling guardrails, document ingestion, and audit logging.',
    tags: ['Python', 'FastAPI', 'pgvector'],
    overview:
      'A production-ready reference architecture for connecting enterprise knowledge bases to LLM agents with strict schema validation and human-in-the-loop approvals.',
    features: [
      'Retrieval-Augmented Generation (RAG) with pgvector semantic indexing',
      'Deterministic tool execution and structured JSON output guardrails',
      'Full prompt, token, and latency observability dashboard',
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'pgvector', 'Docker'],
  },
  {
    slug: 'distributed-ledger-telemetry',
    title: 'Distributed Ledger & Telemetry',
    category: 'FinTech',
    label: 'CAPABILITY DEMO · FINTECH',
    image: ledgerTelemetryImage,
    imageAlt: 'Distributed Ledger and Telemetry',
    featured: true,
    showcaseTitle: 'Enterprise Ledger & Analytics',
    domain: 'FinTech & Cloud',
    summary:
      'High-throughput financial reconciliation platform with multi-region PostgreSQL, role-based access control, and real-time reporting.',
    tags: ['TypeScript', 'Node.js', 'AWS'],
    overview:
      'A resilient financial operations and reconciliation architecture built for auditable transaction histories, automated settlement checks, and role-based governance.',
    features: [
      'Double-entry ledger data model on multi-AZ PostgreSQL',
      'Idempotent REST & webhook ingestion pipelines',
      'Automated daily reconciliation and exportable audit trails',
    ],
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
  },
  {
    slug: 'unified-field-operations-suite',
    title: 'Unified Field Operations Suite',
    category: 'Mobile',
    label: 'CAPABILITY DEMO · MOBILE',
    labelAccent: 'primary',
    image: fieldOperationsImage,
    imageAlt: 'Unified Field Operations Suite',
    featured: true,
    showcaseTitle: 'Cross-Platform Operations Suite',
    domain: 'Mobile & SaaS',
    summary:
      'Unified iOS, Android, and web operations portal enabling offline-first field updates, push notifications, and live dispatch sync.',
    tags: ['React Native', 'Next.js', 'Docker'],
    overview:
      'An end-to-end web and mobile operations ecosystem designed for distributed field teams requiring offline resilience and real-time dispatch visibility.',
    features: [
      'Offline-first mobile state sync for iOS and Android',
      'Real-time status notifications and role-scoped web admin console',
      'Automated CI/CD mobile & container release pipelines',
    ],
    stack: ['React Native', 'Next.js', 'Node.js', 'Docker', 'Kubernetes'],
  },
]
