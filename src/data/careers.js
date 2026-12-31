// Careers content.
// While VITE_USE_MOCK_API=true `jobOpenings` is returned by GET /careers/jobs.
// The design shows an honest empty state, so the list starts empty.

/**
 * Shape of one job opening (what GET /careers/jobs should return in `data`):
 *
 * {
 *   id: 'senior-react-engineer',               // unique id, sent back as `jobId` when applying
 *   title: 'Senior React Engineer',            // role name
 *   department: 'Full-Stack Web Engineering',  // usually one of the career areas below
 *   location: 'Pune, India · Hybrid',
 *   type: 'Full-time',                         // Full-time / Part-time / Contract / Internship
 *   experience: '3–5 years',
 *   summary: 'Build and scale React and Next.js products for enterprise clients.',
 *   postedAt: '2026-12-01',                    // ISO date (optional)
 * }
 *
 * To publish a role while using the mock API, add an object like the one above to this list.
 */
export const jobOpenings = []

// Core engineering disciplines (not open vacancies).
// Used by the "Career Areas" cards and the "Position Interested In" dropdown.
export const careerAreas = [
  {
    title: 'AI & Machine Learning',
    accent: 'tertiary',
    description: 'LLM integration, RAG pipelines, AI agents, and workflow automation.',
  },
  {
    title: 'Full-Stack Web Engineering',
    accent: 'primary',
    description: 'React, Next.js, TypeScript, and modern SaaS application platforms.',
  },
  {
    title: 'Mobile App Development',
    accent: 'secondary',
    description: 'React Native, Flutter, iOS, and Android cross-platform apps.',
  },
  {
    title: 'Cloud & DevOps',
    accent: 'tertiary',
    description: 'AWS, Azure, Docker, Kubernetes, and automated CI/CD pipelines.',
  },
  {
    title: 'Backend & API Architecture',
    accent: 'primary',
    description: 'Node.js, Python FastAPI, PostgreSQL, and enterprise integrations.',
  },
  {
    title: 'UI/UX Engineering',
    accent: 'secondary',
    description: 'Design systems, interactive interfaces, and accessible web craft.',
  },
  {
    title: 'Quality Assurance & Testing',
    accent: 'tertiary',
    description: 'End-to-end test automation, reliability checks, and release QA.',
  },
  {
    title: 'Technical Consulting',
    accent: 'primary',
    description: 'Solution discovery, technical scoping, and client engineering alignment.',
  },
]
