// API settings come from the .env file (see .env.example in the project root).

/** Your backend URL, e.g. https://api.flexifysoftware.com/api */
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api').replace(/\/$/, '')

/** true = fake responses from src/api/mock (no backend needed). */
export const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false'

/** Give up on a request after this many milliseconds. */
export const REQUEST_TIMEOUT_MS = 15000
