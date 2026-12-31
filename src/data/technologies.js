// Technology categories shown on the Technologies page.
// - `id` is used by the filter tabs and colors the 3D scene (see TechnologiesScene).
// - `tabLabel` is the short name on the filter tab, `title` is the card heading.
// - `accent` colors the icon: 'primary' | 'secondary' | 'tertiary'.

export const technologyCategories = [
  {
    id: 'languages',
    tabLabel: 'Languages',
    title: 'Programming Languages',
    icon: 'code',
    accent: 'tertiary',
    tag: 'CORE',
    items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C#', 'SQL'],
  },
  {
    id: 'frontend',
    tabLabel: 'Frontend',
    title: 'Frontend Technologies',
    icon: 'web',
    accent: 'primary',
    tag: 'UI / WEB',
    items: ['React', 'Next.js', 'Angular', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    tabLabel: 'Backend',
    title: 'Backend Technologies',
    icon: 'dns',
    accent: 'secondary',
    tag: 'APIS',
    items: ['Node.js', 'FastAPI', 'Django', 'Spring Boot', '.NET Core', 'REST & GraphQL'],
  },
  {
    id: 'mobile',
    tabLabel: 'Mobile',
    title: 'Mobile Technologies',
    icon: 'smartphone',
    accent: 'tertiary',
    tag: 'IOS & ANDROID',
    items: ['React Native', 'Flutter', 'Swift (iOS)', 'Kotlin (Android)', 'Expo', 'PWA'],
  },
  {
    id: 'ai',
    tabLabel: 'AI & ML',
    title: 'AI & Machine Learning',
    icon: 'psychology',
    accent: 'secondary',
    tag: 'INTELLIGENCE',
    items: ['OpenAI / LLMs', 'LangChain', 'RAG Pipelines', 'PyTorch', 'Vector Search', 'AI Agents'],
  },
  {
    id: 'databases',
    tabLabel: 'Databases',
    title: 'Databases',
    icon: 'database',
    accent: 'primary',
    tag: 'STORAGE',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'pgvector', 'Elasticsearch'],
  },
  {
    id: 'cloud',
    tabLabel: 'Cloud',
    title: 'Cloud Platforms',
    icon: 'cloud',
    accent: 'tertiary',
    tag: 'HOSTING',
    items: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Serverless', 'CloudFront / CDN', 'Managed VPC'],
  },
  {
    id: 'devops',
    tabLabel: 'DevOps',
    title: 'DevOps & Infrastructure',
    icon: 'deployed_code',
    accent: 'primary',
    tag: 'AUTOMATION',
    items: ['Docker', 'Kubernetes', 'GitHub Actions', 'Terraform', 'CI/CD Pipelines', 'Observability'],
  },
]

// Filter tabs: "All Categories" first, then one tab per category.
export const technologyTabs = [
  { id: 'all', label: 'All Categories' },
  ...technologyCategories.map((category) => ({ id: category.id, label: category.tabLabel })),
]
