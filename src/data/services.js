// The five Flexify Software services.
// Used by: navbar dropdown, footer, home page cards, Services overview and the service pages.
//
// Fields:
//   slug, number, shortLabel, title, icon, accent, summary → navbar, footer, home page cards
//   fullLabel, capabilitiesSummary                        → cards on the Services overview page
//   detail                                                → content of the service's own page
//                                                           (one template: src/pages/services/ServiceDetailPage.jsx)
//
// Technology Partnerships has its own custom page (src/pages/services/TechnologyPartnershipsPage.jsx),
// so it has no `detail`.

export const services = [
  {
    slug: 'ai-engineering',
    number: '01',
    shortLabel: 'AI ENGINEERING',
    fullLabel: 'AI ENGINEERING',
    title: 'AI Engineering',
    icon: 'neurology',
    accent: 'tertiary',
    summary: 'Generative AI, LLM integration, autonomous agents, and intelligent workflow automation.',
    capabilitiesSummary:
      'AI Application Development, Generative AI, LLM Integration, AI Chatbots, AI Agents, Workflow Automation, and Machine Learning.',
    detail: {
      intro:
        'Build intelligent, production-grade AI systems that automate workflows, augment decision-making, and unlock new product capabilities.',
      introWidth: 'max-w-prose', // Tailwind max-width class for the intro text
      scene: 'ai', //               3D scene name (see src/components/three/Scene3D.jsx)
      sceneHeight: 'h-64', //       Tailwind height class for the 3D box
      capabilitiesTitle: 'Core AI Capabilities',
      capabilities: [
        { title: 'AI Application Development', text: 'End-to-end AI-native web and mobile products.' },
        { title: 'Generative AI', text: 'Content, code, and multimodal generation pipelines.' },
        { title: 'LLM Integration', text: 'RAG, vector search, and structured model routing.' },
        { title: 'AI Chatbots', text: 'Context-aware support and internal knowledge assistants.' },
        { title: 'AI Agents', text: 'Autonomous multi-step tool-calling workflows.' },
        { title: 'Workflow Automation', text: 'Automated document parsing, triage, and operations.' },
        { title: 'Machine Learning', text: 'Predictive modeling, classification, and forecasting.' },
        { title: 'Intelligent Business Solutions', text: 'Custom AI copilots integrated with enterprise data.' },
      ],
      cta: {
        title: 'Explore AI Use Cases for Your Business',
        text: 'We pair LLM flexibility with deterministic guardrails, evaluation suites, and human-in-the-loop controls.',
        label: 'Discuss AI Engineering',
      },
    },
  },
  {
    slug: 'product-engineering',
    number: '02',
    shortLabel: 'PRODUCT',
    fullLabel: 'PRODUCT ENGINEERING',
    title: 'Product Engineering',
    icon: 'devices',
    accent: 'primary',
    summary: 'Custom web apps, mobile applications, SaaS platforms, MVPs, and UI/UX engineering.',
    capabilitiesSummary:
      'Custom Web Development, Mobile Apps, SaaS Development, MVP Development, UI/UX Engineering, and Product Modernisation.',
    detail: {
      intro:
        'Turn product concepts into reliable, user-focused web, mobile, and SaaS platforms engineered for rapid iteration and long-term scale.',
      introWidth: 'max-w-prose',
      scene: 'product',
      sceneHeight: 'h-64',
      capabilitiesTitle: 'Product Engineering Capabilities',
      capabilities: [
        { title: 'Custom Web Development', text: 'High-performance React, Next.js, and Angular web apps.' },
        { title: 'Mobile App Development', text: 'Cross-platform React Native, iOS, and Android apps.' },
        { title: 'SaaS Development', text: 'Multi-tenant platforms, billing, and role-based access.' },
        { title: 'MVP Development', text: 'Focused, production-ready launches to validate markets.' },
        { title: 'UI/UX Engineering', text: 'Design systems, accessibility, and responsive interfaces.' },
        { title: 'Full-Stack Development', text: 'Unified frontend, API, and database execution.' },
        // wide: true → the card spans two columns
        {
          title: 'Product Modernisation',
          text: 'Refactoring aging codebases into fast, maintainable modern architectures.',
          wide: true,
        },
      ],
      cta: {
        title: 'Launching a New Digital Product?',
        text: 'From initial MVP scope to full-scale SaaS rollout.',
        label: 'Start Product Inquiry',
      },
    },
  },
  {
    slug: 'enterprise-engineering',
    number: '03',
    shortLabel: 'ENTERPRISE',
    fullLabel: 'ENTERPRISE ENGINEERING',
    title: 'Enterprise Engineering',
    icon: 'hub',
    accent: 'tertiary',
    summary: 'CRM & ERP systems, backend architecture, APIs, and legacy enterprise modernization.',
    capabilitiesSummary:
      'Enterprise Applications, CRM & ERP Solutions, Business Management Systems, Backend Architecture, APIs, and Modernisation.',
    detail: {
      intro:
        'Architect and modernize mission-critical enterprise applications, CRM/ERP platforms, and high-throughput backend systems.',
      introWidth: 'max-w-2xl',
      scene: 'enterprise',
      sceneHeight: 'h-60',
      capabilities: [
        { title: 'Enterprise Applications', text: 'Secure, role-governed internal and partner platforms.' },
        { title: 'CRM & ERP Solutions', text: 'Custom operations, inventory, and customer workflows.' },
        { title: 'Business Management Systems', text: 'Unified dashboards and automated reporting.' },
        { title: 'Backend Architecture', text: 'Resilient microservices with Java, Spring Boot, and .NET.' },
        // balance: true → spreads the text evenly over its lines
        { title: 'API Development', text: 'RESTful and event-driven enterprise API layers.', balance: true },
        { title: 'Third-Party Integrations', text: 'Payment gateways, ERPs, identity providers, and webhooks.' },
        {
          title: 'Enterprise Modernisation',
          text: 'Incremental strangler-fig migrations from legacy monoliths to modern cloud-ready services.',
          wide: true,
        },
      ],
      cta: {
        title: 'Modernizing Core Business Systems?',
        text: "Let's design a zero-disruption migration and architecture plan.",
        label: 'Talk to an Architect',
      },
    },
  },
  {
    slug: 'cloud-data-engineering',
    number: '04',
    shortLabel: 'CLOUD & DATA',
    fullLabel: 'CLOUD & DATA',
    title: 'Cloud & Data Engineering',
    icon: 'cloud_queue',
    accent: 'primary',
    summary: 'AWS & Azure architecture, data pipelines, Docker, Kubernetes, and automated CI/CD.',
    capabilitiesSummary:
      'Cloud App Development, AWS & Azure, Database Architecture, Data Engineering, DevOps, Docker, Kubernetes, and CI/CD.',
    detail: {
      intro:
        'Build secure, automated cloud foundations, high-throughput data pipelines, and resilient Kubernetes deployments.',
      introWidth: 'max-w-2xl',
      scene: 'cloud',
      sceneHeight: 'h-60',
      capabilities: [
        { title: 'Cloud App Development', text: 'Cloud-native microservices and serverless workloads.' },
        { title: 'AWS & Azure', text: 'Multi-region VPCs, IAM security, and cost optimization.' },
        { title: 'Database Architecture', text: 'PostgreSQL, MySQL, MongoDB, and Redis tuning.' },
        { title: 'Data Engineering', text: 'ETL/ELT pipelines and analytics-ready data lakes.' },
        { title: 'DevOps', text: 'Infrastructure as Code, monitoring, and SRE practices.' },
        { title: 'Docker & Kubernetes', text: 'Container orchestration and auto-scaling clusters.' },
        { title: 'CI/CD', text: 'Automated testing, canary releases, and zero-downtime deploys.' },
        { title: 'Cloud Migration', text: 'Safe lift-and-shift or cloud-native re-platforming.' },
      ],
      cta: {
        title: 'Scaling Your Cloud Infrastructure?',
        text: 'Audit your current cloud topology or plan a clean CI/CD foundation.',
        label: 'Schedule Cloud Review',
      },
    },
  },
  {
    slug: 'technology-partnerships',
    number: '05',
    shortLabel: 'PARTNERSHIPS',
    fullLabel: 'TECHNOLOGY PARTNERSHIPS',
    title: 'Technology Partnerships',
    icon: 'handshake',
    accent: 'tertiary',
    summary:
      'Dedicated development teams, technical consulting, engineering team extension, and long-term product support.',
    capabilitiesSummary:
      'Dedicated Development Teams, Technical Consulting, Engineering Team Extension, Long-Term Partnerships, and Product Support.',
  },
]

export const getServiceBySlug = (slug) => services.find((service) => service.slug === slug)
