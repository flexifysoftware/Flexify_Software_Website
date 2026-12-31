/**
 * An error from the API, with extra details for the UI.
 *   error.message      → text you can show to the visitor
 *   error.status       → HTTP status code (0 = network problem)
 *   error.fieldErrors  → { email: 'Invalid email' } when the backend rejects form fields
 */
export class ApiError extends Error {
  constructor(message, status = 0, fieldErrors = null) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fieldErrors = fieldErrors
  }
}
