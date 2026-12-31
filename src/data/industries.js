// Industries shown on the Industries page.
// - `accent` colors the icon: 'primary' | 'secondary' | 'tertiary'.
// - `useCases` are joined with " · " under each description.

export const industries = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    icon: 'medical_services',
    accent: 'tertiary',
    description:
      'Digital patient portals, appointment scheduling, telehealth workflows, and AI-assisted clinical documentation.',
    useCases: ['Patient intake automation', 'EHR integrations', 'Remote care apps'],
  },
  {
    id: 'education',
    name: 'Education',
    icon: 'school',
    accent: 'primary',
    description:
      'Interactive learning management platforms, student progress dashboards, and AI-powered tutoring and assessment tools.',
    useCases: ['LMS platforms', 'Live cohort portals', 'Automated grading'],
  },
  {
    id: 'fintech',
    name: 'FinTech',
    icon: 'account_balance',
    accent: 'secondary',
    description:
      'High-integrity payment workflows, ledger reconciliation systems, compliance reporting, and real-time risk analytics.',
    useCases: ['Payment orchestration', 'KYC automation', 'Treasury dashboards'],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    icon: 'apartment',
    accent: 'tertiary',
    description:
      'Property listing marketplaces, CRM pipelines for brokers, tenant portals, and automated lease management.',
    useCases: ['Property search', 'Lead qualification', 'Maintenance portals'],
  },
  {
    id: 'e-commerce',
    name: 'E-Commerce',
    icon: 'shopping_cart',
    accent: 'primary',
    description:
      'Fast headless storefronts, multi-vendor marketplaces, AI product discovery, and order fulfillment integrations.',
    useCases: ['Custom checkout', 'Inventory sync', 'Semantic catalog search'],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    icon: 'local_shipping',
    accent: 'secondary',
    description:
      'Fleet tracking dashboards, dispatch scheduling, warehouse management, and real-time shipment visibility.',
    useCases: ['Route optimization', 'Driver mobile apps', 'POD tracking'],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    icon: 'precision_manufacturing',
    accent: 'tertiary',
    description:
      'Production planning software, ERP customization, quality inspection tracking, and supplier coordination portals.',
    useCases: ['Shop-floor telemetry', 'BOM & inventory control', 'Dealer portals'],
  },
  {
    id: 'retail',
    name: 'Retail',
    icon: 'storefront',
    accent: 'primary',
    description: 'Omnichannel POS integrations, customer loyalty mobile apps, and demand forecasting dashboards.',
    useCases: ['Unified inventory', 'Loyalty programs', 'Store analytics'],
  },
  {
    id: 'travel-hospitality',
    name: 'Travel & Hospitality',
    icon: 'flight_takeoff',
    accent: 'secondary',
    description:
      'Booking engines, itinerary planners, guest concierge assistants, and dynamic availability integrations.',
    useCases: ['Reservation portals', 'AI travel assistants', 'Partner APIs'],
  },
  {
    id: 'startups',
    name: 'Startups',
    icon: 'rocket_launch',
    accent: 'tertiary',
    description:
      'Rapid MVP engineering, scalable SaaS foundations, and AI-native product launches built to pass technical due diligence.',
    useCases: ['0-to-1 MVP builds', 'SaaS multi-tenancy', 'Iterative scaling'],
  },
]
