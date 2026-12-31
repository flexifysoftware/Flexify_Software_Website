import PageMeta from '@/components/common/PageMeta'
import ContactSection from './ContactSection'
import HeroSection from './HeroSection'

/** Contact page — hero on top, then the inquiry form next to the direct channels. */
export default function ContactPage() {
  return (
    <>
      <PageMeta
        title="Contact"
        description="Start a software engineering, AI integration, or technology partnership conversation with Flexify Software."
      />
      <HeroSection />
      <ContactSection />
    </>
  )
}
