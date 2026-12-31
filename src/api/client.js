import { API_BASE_URL, REQUEST_TIMEOUT_MS, USE_MOCK_API } from './config'
import { ApiError } from './ApiError'
import { mockRequest } from './mock/mockServer'

export { ApiError }

/**
 * Sends one request to the backend and returns the JSON response body.
 *
 * Expected backend response format:
 *   success → { "success": true,  "message": "...", "data": { ... } }
 *   error   → { "success": false, "message": "...", "errors": { "field": "problem" } }
 */
export async function request(path, { method = 'GET', body, headers = {}, signal } = {}) {
  if (USE_MOCK_API) return mockRequest(method, path, body)

  const isFormData = body instanceof FormData
  const signals = [AbortSignal.timeout(REQUEST_TIMEOUT_MS)]
  if (signal) signals.push(signal)

  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: {
        Accept: 'application/json',
        // FormData sets its own Content-Type (with the file boundary), so only set JSON here.
        ...(body && !isFormData ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
      signal: AbortSignal.any(signals),
    })
  } catch (error) {
    if (error.name === 'AbortError') throw error // cancelled on purpose (page closed)
    if (error.name === 'TimeoutError') throw new ApiError('The server took too long to respond. Please try again.', 408)
    throw new ApiError('Could not reach the server. Please check your connection and try again.', 0)
  }

  const json = await response.json().catch(() => null) // some responses have no body

  if (!response.ok || json?.success === false) {
    const message = json?.message || `Request failed with status ${response.status}.`
    throw new ApiError(message, response.status, json?.errors ?? null)
  }

  return json
}

/** Shortcuts: api.get('/insights'), api.post('/contact', data) */
export const api = {
  get: (path, options) => request(path, { ...options, method: 'GET' }),
  post: (path, body, options) => request(path, { ...options, method: 'POST', body }),
}
