// Small, reusable validation helpers for forms.

export const isEmpty = (value) => value === undefined || value === null || String(value).trim() === ''

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim())

// Accepts Indian and international numbers: +91 98765 43210, 9876543210, +1 (555) 010-0000 ...
export const isPhone = (value) => /^\+?[0-9\s\-()]{7,20}$/.test(String(value).trim())

export const minLength = (value, length) => String(value ?? '').trim().length >= length

/** Checks an uploaded file's type and size. */
export function isValidFile(file, { types = [], maxSizeMB = 5 } = {}) {
  if (!file) return false
  const extension = file.name.split('.').pop().toLowerCase()
  const typeOk = types.length === 0 || types.includes(extension)
  return typeOk && file.size <= maxSizeMB * 1024 * 1024
}
