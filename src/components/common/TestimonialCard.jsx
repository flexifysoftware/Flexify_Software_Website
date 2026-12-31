/** Client quote card: "Flexify Software delivered..." — Name, Role, Company · Industry */
export default function TestimonialCard({ testimonial }) {
  const { quote, name, role, company, industry } = testimonial

  return (
    <blockquote className="h-full p-6 rounded-md bg-surface-container-low border border-outline-variant flex flex-col justify-between gap-4">
      <p className="text-body-md text-on-surface text-pretty">&quot;{quote}&quot;</p>
      <footer className="text-body-sm text-outline">
        <strong className="text-on-surface">{name}</strong> — {role}, {company} · {industry}
      </footer>
    </blockquote>
  )
}
