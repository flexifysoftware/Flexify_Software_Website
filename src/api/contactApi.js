import { api } from './client'
import { ENDPOINTS } from './endpoints'

/**
 * Sends the Contact page form.
 * @param {{ fullName: string, email: string, phone?: string, company?: string, service?: string, message: string }} form
 * @returns {Promise<{ message: string, data: { id: string } }>}
 */
export async function submitContactForm(form) {
  return api.post(ENDPOINTS.contact, form)
}
