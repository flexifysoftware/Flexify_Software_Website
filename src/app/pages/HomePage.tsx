import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight, Layers, Smartphone, Bot, Star,
} from "lucide-react";
import Reveal from "../components/Reveal";

export default function HomePage() {
  const navigate = useNavigate();
  const go = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0 });
  };

  const stats = [
    { n: "50+", label: "Products Delivered" },
    { n: "30+", label: "Global Clients" },
    { n: "99.9%", label: "Uptime SLA" },
    { n: "3+", label: "Years Building" },
  ];

  const capabilities = [
    {
      num: "01",
      title: "Web & Application Engineering",
      desc: "We design and build production-ready web applications — from B2B SaaS platforms to consumer-facing products — using modern React, Next.js, and Spring Boot architectures.",
      tags: ["React", "Next.js", "Spring Boot", "Node.js", "PostgreSQL"],
      icon: Layers,
    },
    {
      num: "02",
      title: "Mobile & Cross-Platform",
      desc: "Native-quality mobile experiences using React Native that ship simultaneously on iOS and Android, backed by robust API layers and offline-first architectures.",
      tags: ["React Native", "Android", "iOS", "REST APIs", "Firebase"],
      icon: Smartphone,
    },
    {
      num: "03",
      title: "AI-Powered Solutions",
      desc: "Integrating large language models, intelligent automation, and ML pipelines into your product stack to give your business a measurable competitive edge.",
      tags: ["OpenAI", "Python", "LangChain", "RAG", "Vector DBs"],
      icon: Bot,
    },
  ];

  const industries = [
    { label: "FinTech", img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop&auto=format" },
    { label: "HealthTech", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop&auto=format" },
    { label: "EdTech", img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop&auto=format" },
    { label: "E-Commerce", img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&auto=format" },
    { label: "Logistics", img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop&auto=format" },
    { label: "Enterprise SaaS", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop&auto=format" },
  ];

  const testimonials = [
    {
      name: "Akshay Shinde",
      role: "Owner, Prearnaind Industries",
      company: "Manufacturing",
      text: "FlexifySoftware delivered our full recruitment platform in 6 weeks. Not a template — a real product. The architecture has handled 10× our projected load without a single incident.",
    },
    {
      name: "Baliram Shinde",
      role: "Owner, Digambara Construction",
      company: "Construction",
      text: "They understood our vision before we'd even finished explaining it. Our app has 12,000 active users and zero unplanned downtime in eight months. The code quality is extraordinary.",
    },
  ];

  const techGroups = [
    { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
    { label: "Backend", items: ["Spring Boot", "Node.js", "Python", "Java"] },
    { label: "Database", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"] },
    { label: "Cloud & DevOps", items: ["AWS", "Docker", "Kubernetes", "GitHub CI/CD"] },
    { label: "Mobile", items: ["React Native", "Expo", "Android", "iOS"] },
  ];

  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden" style={{ background: "#060B18" }}>
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&h=900&fit=crop&auto=format"
            alt="Technology infrastructure"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(6,11,24,0.3) 0%, rgba(6,11,24,0.6) 60%, #060B18 100%)" }} />
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "80px 80px" }} />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10" style={{ background: "radial-gradient(circle, #2563EB 0%, transparent 70%)" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-40 pb-24 w-full">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full mb-8 text-xs font-semibold tracking-wide" style={{ background: "rgba(37,99,235,0.15)", border: "1px solid rgba(37,99,235,0.3)", color: "#60A5FA" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA] animate-pulse" />
              Available for new engagements — Q3 2025
            </div>

            <h1 className="text-[clamp(2.5rem,6vw,5.5rem)] font-black leading-[1.05] text-white tracking-tight mb-8"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Engineering Software<br />
              <span style={{ background: "linear-gradient(135deg, #60A5FA 0%, #818CF8 50%, #A78BFA 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                That Scales With You.
              </span>
            </h1>

            <p className="text-[#94A3B8] text-lg leading-relaxed max-w-2xl mb-10" style={{ fontFamily: "'Inter', sans-serif" }}>
              We build modern web apps, mobile platforms, and AI-powered products for startups and enterprises that refuse to settle for ordinary software.
            </p>

            <div className="flex flex-wrap gap-4">
              <button onClick={() => go("/contact")}
                className="group flex items-center gap-2.5 px-7 py-4 rounded-md text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: "linear-gradient(135deg, #2563EB, #1D4ED8)", boxShadow: "0 0 32px rgba(37,99,235,0.4)" }}>
                Start a Project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <button onClick={() => go("/services")}
                className="flex items-center gap-2.5 px-7 py-4 rounded-md text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)" }}>
                Explore Services
              </button>
            </div>
          </div>

          {/* Stats bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px mt-20 rounded-xl overflow-hidden" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}>
            {stats.map((s, i) => (
              <div key={s.label} className="px-8 py-6 text-center" style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent" }}>
                <div className="text-3xl font-black text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{s.n}</div>
                <div className="text-[#6B7280] text-xs mt-1 font-medium tracking-wide">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUSTED BY ── */}
      <section className="py-12 bg-white border-b border-[rgba(6,11,24,0.07)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="text-center text-xs font-semibold tracking-[0.2em] uppercase text-[#9CA3AF] mb-8">Trusted by ambitious teams in</p>
          <div className="flex flex-wrap justify-center gap-6">
            {["FinTech", "HealthTech", "EdTech", "LegalTech", "E-Commerce", "Logistics", "Enterprise SaaS", "PropTech"].map(tag => (
              <span key={tag} className="px-4 py-2 rounded-md text-xs font-semibold text-[#4B5563]" style={{ background: "#F4F6FA", border: "1px solid rgba(6,11,24,0.08)" }}>{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAPABILITIES ── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            <Reveal className="lg:col-span-4 lg:sticky top-32">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#2563EB] mb-4 block">Core Capabilities</span>
              <h2 className="text-4xl lg:text-5xl font-black text-[#060B18] leading-tight mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                What We<br />Build Best.
              </h2>
              <p className="text-[#6B7280] leading-relaxed text-sm mb-8">
                Three deep capability areas where we deliver consistently. Every engagement is backed by senior engineers, not outsourced to juniors.
              </p>
              <button onClick={() => go("/services")}
                className="flex items-center gap-2 text-sm font-bold text-[#2563EB] group">
                See all services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Reveal>

            <div className="lg:col-span-8 space-y-4">
              {capabilities.map((cap, i) => (
                <Reveal key={cap.title} delay={i * 100}>
                  <div className="group rounded-2xl p-8 transition-all duration-300 cursor-default"
                    style={{ border: "1px solid rgba(6,11,24,0.09)", background: "white" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "#2563EB"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 48px rgba(37,99,235,0.08)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(6,11,24,0.09)"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; (e.currentTarget as HTMLElement).style.transform = "none"; }}>
                    <div className="flex items-start gap-6">
                      <div className="shrink-0">
                        <span className="text-4xl font-black text-[#E5E7EB]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{cap.num}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-9 h-9 rounded-lg bg-[#EBF2FF] flex items-center justify-center group-hover:bg-[#2563EB] transition-colors duration-300">
                            <cap.icon className="w-4 h-4 text-[#2563EB] group-hover:text-white transition-colors duration-300" />
                          </div>
                          <h3 className="text-xl font-bold text-[#060B18]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{cap.title}</h3>
                        </div>
                        <p className="text-[#6B7280] text-sm leading-relaxed mb-5">{cap.desc}</p>
                        <div className="flex flex-wrap gap-2">
                          {cap.tags.map(t => (
                            <span key={t} className="text-xs font-medium px-3 py-1 rounded-full text-[#374151]" style={{ background: "#F4F6FA", border: "1px solid rgba(6,11,24,0.08)" }}>{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DARK STATS SECTION ── */}
      <section className="py-28" style={{ background: "#060B18" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#2563EB] mb-4 block">By the Numbers</span>
              <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Proven track record.<br />Real outcomes.
              </h2>
              <p className="text-[#94A3B8] leading-relaxed">
                Every metric below is earned from live production systems, not slides. We measure success the same way our clients do.
              </p>
            </Reveal>

            <div className="grid grid-cols-2 gap-4">
              {[
                { n: "50+", label: "Products shipped to production", color: "#60A5FA" },
                { n: "4.9/5", label: "Average client satisfaction score", color: "#818CF8" },
                { n: "6 wks", label: "Average MVP delivery time", color: "#34D399" },
                { n: "0", label: "Critical incidents in production", color: "#F472B6" },
              ].map((s, i) => (
                <Reveal key={s.label} delay={i * 80}>
                  <div className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                    <div className="text-4xl font-black mb-2" style={{ color: s.color, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{s.n}</div>
                    <p className="text-[#6B7280] text-xs leading-relaxed">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
              <div>
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#2563EB] mb-4 block">Industry Verticals</span>
                <h2 className="text-4xl lg:text-5xl font-black text-[#060B18] leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  We know your<br />industry's domain.
                </h2>
              </div>
              <p className="text-[#6B7280] text-sm max-w-sm leading-relaxed">
                Domain familiarity means we ask better questions, spot architectural pitfalls early, and deliver products that fit your user's mental model.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {industries.map((ind, i) => (
              <Reveal key={ind.label} delay={i * 60}>
                <div className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-default"
                  style={{ border: "1px solid rgba(6,11,24,0.08)" }}>
                  <img src={ind.img} alt={ind.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 transition-opacity duration-300" style={{ background: "linear-gradient(to top, rgba(6,11,24,0.85) 30%, rgba(6,11,24,0.2) 100%)" }} />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-white font-bold text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{ind.label}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGY ── */}
      <section className="py-28" style={{ background: "#F4F6FA" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#2563EB] mb-4 block">Technology Stack</span>
              <h2 className="text-4xl font-black text-[#060B18]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Modern stack. Proven tools.
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {techGroups.map((group, i) => (
              <Reveal key={group.label} delay={i * 80}>
                <div className="rounded-2xl p-6 bg-white" style={{ border: "1px solid rgba(6,11,24,0.08)" }}>
                  <p className="text-xs font-bold tracking-widest uppercase text-[#9CA3AF] mb-4">{group.label}</p>
                  <ul className="space-y-2.5">
                    {group.items.map(item => (
                      <li key={item} className="flex items-center gap-2 text-sm font-medium text-[#374151]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal>
            <div className="mb-16">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#2563EB] mb-4 block">Client Outcomes</span>
              <h2 className="text-4xl lg:text-5xl font-black text-[#060B18] leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                What founders say<br />after we ship.
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <div className="h-full rounded-2xl p-8 flex flex-col" style={{ border: "1px solid rgba(6,11,24,0.09)", background: "white" }}>
                  <div className="flex items-center gap-1 mb-6">
                    {Array(5).fill(0).map((_, s) => <Star key={s} className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />)}
                  </div>
                  <blockquote className="text-[#374151] text-sm leading-relaxed flex-1 mb-8">
                    "{t.text}"
                  </blockquote>
                  <div className="flex items-center gap-3 pt-6" style={{ borderTop: "1px solid rgba(6,11,24,0.07)" }}>
                    <div className="w-10 h-10 rounded-full font-bold text-sm flex items-center justify-center text-white shrink-0"
                      style={{ background: "linear-gradient(135deg, #2563EB, #7C3AED)" }}>
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="font-bold text-[#060B18] text-sm">{t.name}</p>
                      <p className="text-xs text-[#9CA3AF]">{t.role} · {t.company}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-4 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden" style={{ background: "#060B18" }}>
              <div className="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&h=500&fit=crop&auto=format"
                  alt="" className="w-full h-full object-cover opacity-10" />
                <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 60% 50%, rgba(37,99,235,0.3) 0%, transparent 70%)" }} />
              </div>
              <div className="relative px-10 py-20 lg:px-20 grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    Ready to build something remarkable?
                  </h2>
                  <p className="text-[#94A3B8] mb-8 leading-relaxed">
                    Tell us your idea in 5 minutes. We'll come back with a clear plan, honest timeline, and a fixed scope — no vague estimates.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button onClick={() => go("/contact")}
                      className="flex items-center gap-2 px-8 py-4 rounded-md text-sm font-bold bg-white text-[#060B18] hover:bg-[#F4F6FA] transition-colors duration-200">
                      Book Free Consultation <ArrowRight className="w-4 h-4" />
                    </button>
                    <button onClick={() => go("/services")}
                      className="flex items-center gap-2 px-8 py-4 rounded-md text-sm font-bold text-white transition-colors duration-200"
                      style={{ border: "1px solid rgba(255,255,255,0.2)" }}>
                      View Services
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
