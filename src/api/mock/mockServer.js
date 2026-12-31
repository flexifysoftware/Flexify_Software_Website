/**
 * MOCK API — lets the website work before the real backend exists.
 *
 * Active while VITE_USE_MOCK_API=true (in .env). Each handler below copies what the
 * real backend should return, so switching to the real API needs no page changes.
 * Open the browser console to see what each form would send.
 */
import { ApiError } from '../ApiError'
import { getOfflineReply } from '@/data/chatbot'
import { insights } from '@/data/insights'
import { jobOpenings } from '@/data/careers'
import { projects } from '@/data/portfolio'

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const ok = (data, message = 'OK') => ({ success: true, message, data })
const referenceId = (prefix) => `${prefix}-${Date.now().toString(36).toUpperCase()}`

const routes = [
  {
    method: 'POST',
    path: /^\/contact$/,
    handle: (body) =>
      ok(
        { id: referenceId('INQ') },
        `Thank you, ${body?.fullName || 'there'}! Your project inquiry has been received. Our engineering team will contact you within 1 business day.`,
      ),
  },
  {
    method: 'POST',
    path: /^\/chat$/,
    handle: (body) => ok({ reply: getOfflineReply(body?.message || '') }),
  },
  {
    method: 'GET',
    path: /^\/careers\/jobs$/,
    handle: () => ok(jobOpenings),
  },
  {
    method: 'POST',
    path: /^\/careers\/applications$/,
    handle: () =>
      ok(
        { id: referenceId('APP') },
        'Thank you! Your application has been received. Our hiring team will review it and contact you if there is a suitable match.',
      ),
  },
  {
    method: 'GET',
    path: /^\/insights$/,
    handle: () => ok(insights),
  },
  {
    method: 'GET',
    path: /^\/insights\/([^/]+)$/,
    handle: (_body, [slug]) => {
      const article = insights.find((item) => item.slug === slug)
      if (!article) throw new ApiError('Article not found.', 404)
      return ok(article)
    },
  },
  {
    method: 'GET',
    path: /^\/portfolio$/,
    handle: () => ok(projects),
  },
]

export async function mockRequest(method, path, body) {
  await wait(method === 'GET' ? 250 : 700) // feel like a real network request

  const route = routes.find((item) => item.method === method && item.path.test(path))
  if (!route) throw new ApiError(`Mock API: no handler for ${method} ${path}`, 404)

  const params = path.match(route.path).slice(1)
  const data = body instanceof FormData ? Object.fromEntries(body.entries()) : body
  console.info(`[Mock API] ${method} ${path}`, data ?? '')

  return route.handle(data, params)
}
