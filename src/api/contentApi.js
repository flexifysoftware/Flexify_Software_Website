import { api } from './client'
import { ENDPOINTS } from './endpoints'

// Content that a CMS or admin panel could manage later.

/** All insight articles. */
export async function getInsights({ signal } = {}) {
  const response = await api.get(ENDPOINTS.insights, { signal })
  return response.data
}

/** One insight article by its slug. */
export async function getInsightBySlug(slug, { signal } = {}) {
  const response = await api.get(ENDPOINTS.insight(slug), { signal })
  return response.data
}

/** All portfolio projects. */
export async function getProjects({ signal } = {}) {
  const response = await api.get(ENDPOINTS.portfolio, { signal })
  return response.data
}
