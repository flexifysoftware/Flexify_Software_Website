import Section from '@/components/ui/Section'
import ContactForm from './ContactForm'
import DirectChannels from './DirectChannels'

/** 2. Inquiry form (left) and direct contact channels (right). */
export default function ContactSection() {
  return (
    <Section bordered={false} containerClassName="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <ContactForm />
      <DirectChannels />
    </Section>
  )
}
