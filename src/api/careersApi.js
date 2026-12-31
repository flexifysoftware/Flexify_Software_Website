import { api } from './client'
import { ENDPOINTS } from './endpoints'

/** Open positions. Returns an array (empty when nothing is open). */
export async function getJobOpenings({ signal } = {}) {
  const response = await api.get(ENDPOINTS.jobs, { signal })
  return response.data
}

/**
 * Sends a job application. Uses FormData because it includes a résumé file.
 * @param {Record<string, string | File>} application  e.g. { fullName, email, phone, role, resume: File }
 */
export async function submitJobApplication(application) {
  const formData = new FormData()
  Object.entries(application).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') formData.append(key, value)
  })
  return api.post(ENDPOINTS.applications, formData)
}
