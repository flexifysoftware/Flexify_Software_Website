import { useEffect } from 'react'
import { company } from '@/data/company'

/**
 * Sets the browser tab title and the meta description for a page.
 *
 *   <PageMeta title="About Us" description="Who we are..." />
 *   → tab shows "About Us — Flexify Software"
 */
export default function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} — ${company.name}` : `${company.name} — ${company.tagline}`

    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])

  return null
}
