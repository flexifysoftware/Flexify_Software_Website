// Insights / engineering guides.
// While VITE_USE_MOCK_API=true `insights` is returned by GET /insights (see src/api/contentApi.js).

// Filter tabs on the Insights page ("All Guides" is added by the page itself).
// Every article's `category` must match one of these ids.
export const insightCategories = [
  { id: 'ai', label: 'AI Engineering' },
  { id: 'cloud', label: 'Cloud & DevOps' },
  { id: 'architecture', label: 'Product Architecture' },
  { id: 'enterprise', label: 'Enterprise Systems' },
  { id: 'mobile', label: 'Mobile' },
]

/*
 * Fields
 *   slug      ─ unique id (also used by GET /insights/:slug)
 *   category  ─ id from insightCategories above
 *   type      ─ shown in the label ("AI ENGINEERING · GUIDE") and button ("Read Guide")
 *   title, excerpt ─ shown on the card
 *   body      ─ paragraphs shown in the pop-up
 *   author    ─ shown at the bottom of the pop-up
 */
export const insights = [
  {
    slug: 'deterministic-guardrails-for-ai-agents',
    category: 'ai',
    type: 'Guide',
    title: 'Deterministic Guardrails for Production AI Agents',
    excerpt:
      'How to structure tool-calling schemas, fallback states, and evaluation harnesses before shipping LLM workflows to enterprise users.',
    body: [
      'Enterprise AI workflows fail when model outputs are treated as trusted API responses without validation. Every tool call should pass through strict JSON schema validation, permission scoping, and idempotency checks.',
      'In our implementations, we separate reasoning from execution: the model proposes an action, deterministic backend code validates business rules, and sensitive state changes require explicit confirmation or audit logging.',
    ],
    author: 'Flexify Software Engineering Team',
  },
  {
    slug: 'zero-downtime-kubernetes-deployments',
    category: 'cloud',
    type: 'Guide',
    title: 'Zero-Downtime Kubernetes Deployments on AWS & Azure',
    excerpt:
      'Blue-green rollouts, health-probe tuning, and database migration sequencing that keep production APIs online during releases.',
    body: [
      'Zero-downtime releases depend on graceful shutdown hooks, readiness probes, and backward-compatible database migrations. Always deploy additive schema changes before application code that reads new columns.',
      'Pairing automated canary checks with rollback triggers ensures traffic shifts smoothly without interrupting active user sessions.',
    ],
    author: 'Flexify Software Engineering Team',
  },
  {
    slug: 'multi-tenant-saas-data-models',
    category: 'architecture',
    type: 'Guide',
    title: 'Designing Multi-Tenant SaaS Data Models in PostgreSQL',
    excerpt:
      'Comparing row-level security, schema isolation, and indexing strategies for B2B platforms scaling from 10 to 10,000 workspaces.',
    body: [
      'For most B2B SaaS products, shared-schema multi-tenancy with PostgreSQL Row-Level Security (RLS) provides the strongest balance of operational simplicity, connection pooling efficiency, and strict tenant isolation.',
      'Composite indexes keyed on tenant_id keep query plans predictable as data volume grows.',
    ],
    author: 'Flexify Software Engineering Team',
  },
  {
    slug: 'strangler-fig-modernization',
    category: 'enterprise',
    type: 'Guide',
    title: 'Strangler-Fig Modernization for Legacy ERP & CRM Platforms',
    excerpt:
      'Incremental API wrapping and event-driven syncing so businesses can modernize critical systems without risky big-bang rewrites.',
    body: [
      'Replacing a core enterprise system all at once introduces high operational risk. Instead, place an API gateway in front of the legacy platform and migrate one bounded domain—such as billing or inventory—at a time.',
    ],
    author: 'Flexify Software Engineering Team',
  },
  {
    slug: 'offline-first-field-operations-apps',
    category: 'mobile',
    type: 'Guide',
    title: 'Offline-First Synchronization for Field Operations Apps',
    excerpt:
      'Local queue persistence, conflict resolution patterns, and background sync in React Native and Flutter applications.',
    body: [
      'Field teams often work in low-connectivity environments. Storing mutations in a local SQLite queue with client-generated UUIDs allows instant UI feedback and reliable background synchronization once connectivity returns.',
    ],
    author: 'Flexify Software Engineering Team',
  },
  {
    slug: 'hybrid-search-for-enterprise-rag',
    category: 'ai',
    type: 'Guide',
    title: 'Hybrid Search & Chunking Patterns for Enterprise RAG',
    excerpt:
      'Combining BM25 keyword retrieval with vector embeddings to improve citation accuracy across technical and financial documents.',
    body: [
      'Pure vector similarity often misses exact part numbers, policy codes, or proper nouns. Combining BM25 lexical search with dense vector embeddings and reciprocal rank fusion significantly improves retrieval precision.',
    ],
    author: 'Flexify Software Engineering Team',
  },
]
