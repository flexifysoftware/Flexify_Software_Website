// Content for the "AI Assist" pop-up (bottom-right).
// While VITE_USE_MOCK_API=true the replies below are used.
// When your backend is ready, POST /chat answers instead (see src/api/chatApi.js).

export const chatWelcomeMessage =
  "Hi! Ask about Flexify Software's AI Engineering, Product & SaaS builds, or Cloud & DevOps capabilities."

export const quickPrompts = [
  { label: 'AI Solutions', prompt: 'What AI solutions do you build?' },
  { label: 'Tech Stack', prompt: 'What is your tech stack?' },
  { label: 'Start a Project', prompt: 'How can I start a project?' },
]

// Simple keyword rules: the first rule whose keyword appears in the question wins.
const replyRules = [
  {
    keywords: ['ai', 'llm', 'agent'],
    reply:
      'We build custom AI applications, LLM & RAG integrations, AI chatbots, autonomous agents, and workflow automation.',
  },
  {
    keywords: ['stack', 'tech'],
    reply:
      'Our core stack includes React, Next.js, Java, Spring Boot, Python, Node.js, React Native, PostgreSQL, AWS, Azure, Docker, and Kubernetes.',
  },
  {
    keywords: ['start', 'contact', 'price', 'project'],
    reply:
      'Reach our engineering team on 8554860795 / 9022629250, WhatsApp Direct, or via our Contact page to scope your project.',
  },
]

const fallbackReply =
  'Flexify Software delivers AI Engineering, Product & SaaS Engineering, Enterprise Systems, and Cloud & Data solutions. Switch to Support for direct contact.'

export function getOfflineReply(question) {
  const text = question.toLowerCase()
  const rule = replyRules.find((item) => item.keywords.some((keyword) => text.includes(keyword)))
  return rule ? rule.reply : fallbackReply
}
