import Reveal from "../components/Reveal";
import { Target, Eye, Heart, Users, Code2, Rocket } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: Rocket,
      title: "Innovation",
      desc: "We stay ahead of the curve, adopting new technologies and methodologies to deliver cutting-edge solutions."
    },
    {
      icon: Eye,
      title: "Transparency",
      desc: "Open communication, honest timelines, and clear pricing. No hidden costs or surprise delays."
    },
    {
      icon: Code2,
      title: "Quality",
      desc: "Every line of code is reviewed, tested, and optimized. We build software that lasts."
    },
    {
      icon: Users,
      title: "Customer First",
      desc: "Your success is our success. We're not just developers — we're your technology partners."
    }
  ];

  const team = [
    { name: "Engineering Team", role: "Full-Stack Development", initial: "E" },
    { name: "Design Team", role: "UI/UX & Product Design", initial: "D" },
    { name: "QA Team", role: "Quality Assurance", initial: "Q" },
    { name: "DevOps Team", role: "Infrastructure & Deployment", initial: "O" },
  ];

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-32 overflow-hidden" style={{ background: "#060B18" }}>
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&h=600&fit=crop&auto=format"
            alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 30%, #060B18 100%)" }} />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#60A5FA] mb-6 block">About Us</span>
          <h1 className="text-[clamp(2.5rem,5vw,5rem)] font-black text-white leading-tight max-w-3xl mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Building Flexible Solutions.<br />Simplifying Success.
          </h1>
          <p className="text-[#94A3B8] text-lg max-w-2xl leading-relaxed">
            FlexifySoftware is a modern software development company dedicated to building scalable, reliable, and innovative digital solutions. Our mission is to help startups, entrepreneurs, and businesses transform their ideas into successful software products.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16">
            <Reveal>
              <div className="rounded-2xl p-10" style={{ border: "1px solid rgba(6,11,24,0.09)", background: "white" }}>
                <div className="w-14 h-14 rounded-xl bg-[#EBF2FF] flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-[#2563EB]" />
                </div>
                <h2 className="text-3xl font-black text-[#060B18] mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Our Mission</h2>
                <p className="text-[#6B7280] leading-relaxed">
                  To empower businesses with technology that works. We build software that's not just functional, but exceptional — scalable, maintainable, and designed to grow with you. We believe every business deserves access to world-class engineering without the enterprise price tag.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-2xl p-10" style={{ border: "1px solid rgba(6,11,24,0.09)", background: "white" }}>
                <div className="w-14 h-14 rounded-xl bg-[#EBF2FF] flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-[#2563EB]" />
                </div>
                <h2 className="text-3xl font-black text-[#060B18] mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Our Vision</h2>
                <p className="text-[#6B7280] leading-relaxed">
                  To become the go-to technology partner for ambitious startups and enterprises across India and beyond. We envision a world where innovative ideas aren't held back by technical limitations — where every founder, entrepreneur, and business leader has access to the tools they need to succeed.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-28" style={{ background: "#F4F6FA" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#2563EB] mb-4 block">Core Values</span>
              <h2 className="text-4xl font-black text-[#060B18]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                What drives us every day.
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 80}>
                <div className="rounded-2xl p-8 bg-white h-full" style={{ border: "1px solid rgba(6,11,24,0.08)" }}>
                  <div className="w-12 h-12 rounded-lg bg-[#EBF2FF] flex items-center justify-center mb-5">
                    <value.icon className="w-6 h-6 text-[#2563EB]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#060B18] mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{value.title}</h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{value.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#2563EB] mb-4 block">Our Team</span>
              <h2 className="text-4xl font-black text-[#060B18] mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Meet the people building<br />your next product.
              </h2>
              <p className="text-[#6B7280] max-w-2xl mx-auto">
                A dedicated team of senior engineers, designers, and product specialists who live and breathe great software.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 80}>
                <div className="text-center">
                  <div className="w-32 h-32 rounded-2xl mx-auto mb-5 flex items-center justify-center text-white text-4xl font-black"
                    style={{ background: "linear-gradient(135deg, #2563EB, #7C3AED)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {member.initial}
                  </div>
                  <h3 className="text-lg font-bold text-[#060B18] mb-1">{member.name}</h3>
                  <p className="text-sm text-[#6B7280]">{member.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-28" style={{ background: "#060B18" }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#60A5FA] mb-4 block">Our Journey</span>
              <h2 className="text-4xl font-black text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                From idea to execution.
              </h2>
            </div>
          </Reveal>

          <div className="space-y-8">
            {[
              { phase: "Idea", year: "2022", desc: "Started as a vision to democratize access to world-class software engineering for Indian startups." },
              { phase: "Planning", year: "2022", desc: "Built our core team, defined our processes, and laid the foundation for scalable, quality-first development." },
              { phase: "Development", year: "2023", desc: "Delivered our first 20 projects — MVPs, web apps, and mobile platforms for startups across FinTech, HealthTech, and EdTech." },
              { phase: "Launch", year: "2024", desc: "Crossed 50+ successful deployments and expanded our services to include AI-powered solutions and enterprise platforms." },
              { phase: "Support", year: "2025", desc: "Ongoing partnerships with 30+ active clients. Building the future, one product at a time." },
            ].map((item, i) => (
              <Reveal key={item.phase} delay={i * 100}>
                <div className="flex gap-6 items-start">
                  <div className="shrink-0 w-20 text-right">
                    <span className="text-[#60A5FA] font-bold text-sm">{item.year}</span>
                  </div>
                  <div className="flex-1 rounded-xl p-6" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                    <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{item.phase}</h3>
                    <p className="text-[#94A3B8] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
