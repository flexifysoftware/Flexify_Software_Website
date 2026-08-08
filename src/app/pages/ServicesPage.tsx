import { useNavigate } from "react-router-dom";
import Reveal from "../components/Reveal";
import {
  Globe, Smartphone, Server, Database, Cloud, Palette, Bot, Shield, 
  Layers, Code2, ArrowRight
} from "lucide-react";

export default function ServicesPage() {
  const navigate = useNavigate();

  const services = [
    {
      icon: Globe,
      title: "Website Development",
      desc: "Professional websites that convert visitors into customers. From corporate sites to e-commerce platforms.",
      features: ["Corporate Websites", "Portfolio Sites", "Landing Pages", "E-commerce Platforms", "Business Websites"],
      color: "#2563EB"
    },
    {
      icon: Layers,
      title: "Web Application Development",
      desc: "Custom web applications built with modern frameworks. Scalable, secure, and user-friendly.",
      features: ["CRM Systems", "ERP Solutions", "Admin Panels", "Dashboards", "Management Systems"],
      color: "#7C3AED"
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      desc: "Native-quality mobile apps for iOS and Android using React Native. One codebase, two platforms.",
      features: ["Android Apps", "iOS Apps", "Cross-Platform Apps", "React Native", "Progressive Web Apps"],
      color: "#10B981"
    },
    {
      icon: Server,
      title: "Backend Development",
      desc: "Robust backend systems with RESTful APIs, microservices architecture, and scalable databases.",
      features: ["REST APIs", "Microservices", "Spring Boot", "Node.js", "Database Design"],
      color: "#F59E0B"
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      desc: "User-centered design that looks beautiful and works intuitively. From wireframes to final mockups.",
      features: ["Figma Design", "Wireframes", "Prototypes", "Design Systems", "User Testing"],
      color: "#EC4899"
    },
    {
      icon: Bot,
      title: "AI-Powered Solutions",
      desc: "Integrate AI into your product. From chatbots to intelligent automation and data analysis.",
      features: ["OpenAI Integration", "Chatbots", "ML Models", "Data Analytics", "Automation"],
      color: "#06B6D4"
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      desc: "Deploy and scale your applications with confidence. AWS infrastructure, Docker, CI/CD pipelines.",
      features: ["AWS Deployment", "Docker", "Kubernetes", "CI/CD Pipelines", "Monitoring"],
      color: "#8B5CF6"
    },
    {
      icon: Shield,
      title: "Maintenance & Support",
      desc: "Keep your application running smoothly. Bug fixes, updates, performance optimization, and 24×7 support.",
      features: ["Bug Fixes", "Updates", "Performance", "Security", "24×7 Support"],
      color: "#EF4444"
    },
  ];

  const process = [
    {
      num: "01",
      title: "Discovery",
      desc: "We start with a free consultation to understand your goals, timeline, and budget. No commitments required."
    },
    {
      num: "02",
      title: "Planning",
      desc: "We create a detailed project scope, wireframes, and timeline. You know exactly what you're getting before we start."
    },
    {
      num: "03",
      title: "Development",
      desc: "We build your product in sprints. You get access to a live staging URL from day one and see progress in real-time."
    },
    {
      num: "04",
      title: "Testing",
      desc: "Rigorous QA testing, security audits, and performance optimization before launch. We don't ship broken code."
    },
    {
      num: "05",
      title: "Launch",
      desc: "Deployment to production with zero downtime. We handle everything — hosting, domain, SSL, backups."
    },
    {
      num: "06",
      title: "Support",
      desc: "Post-launch support and maintenance. We're here for updates, fixes, and feature additions as your product grows."
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-32 overflow-hidden" style={{ background: "#060B18" }}>
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1400&h=600&fit=crop&auto=format"
            alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 30%, #060B18 100%)" }} />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#60A5FA] mb-6 block">Services</span>
          <h1 className="text-[clamp(2.5rem,5vw,5rem)] font-black text-white leading-tight max-w-3xl mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Full-stack engineering<br />for modern products.
          </h1>
          <p className="text-[#94A3B8] text-lg max-w-2xl leading-relaxed">
            From concept to deployment, we handle every aspect of software development. Web, mobile, cloud, AI — we build it all.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={i * 60}>
                <div className="rounded-2xl p-8 h-full transition-all duration-300 cursor-default"
                  style={{ border: "1px solid rgba(6,11,24,0.09)", background: "white" }}
                  onMouseEnter={e => { 
                    (e.currentTarget as HTMLElement).style.borderColor = service.color; 
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 32px ${service.color}20`;
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                  }}
                  onMouseLeave={e => { 
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(6,11,24,0.09)"; 
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                    (e.currentTarget as HTMLElement).style.transform = "none";
                  }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                    style={{ background: `${service.color}15` }}>
                    <service.icon className="w-6 h-6" style={{ color: service.color }} />
                  </div>
                  <h3 className="text-xl font-bold text-[#060B18] mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed mb-6">{service.desc}</p>
                  <ul className="space-y-2">
                    {service.features.map(feature => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-[#374151]">
                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: service.color }} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-28" style={{ background: "#F4F6FA" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#2563EB] mb-4 block">Our Process</span>
              <h2 className="text-4xl font-black text-[#060B18] mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                How we work with you.
              </h2>
              <p className="text-[#6B7280] max-w-2xl mx-auto">
                A proven process refined over 50+ projects. Transparent, collaborative, and designed to deliver results on time and on budget.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map((step, i) => (
              <Reveal key={step.num} delay={i * 80}>
                <div className="rounded-2xl p-8 bg-white" style={{ border: "1px solid rgba(6,11,24,0.08)" }}>
                  <span className="text-5xl font-black text-[#E5E7EB] block mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {step.num}
                  </span>
                  <h3 className="text-xl font-bold text-[#060B18] mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <Reveal>
            <div className="rounded-2xl p-12" style={{ border: "1px solid rgba(6,11,24,0.09)", background: "white" }}>
              <h2 className="text-4xl font-black text-[#060B18] mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Ready to start your project?
              </h2>
              <p className="text-[#6B7280] mb-8 max-w-xl mx-auto leading-relaxed">
                Book a free 30-minute consultation. We'll discuss your idea, answer your questions, and provide an honest assessment of scope and timeline.
              </p>
              <button onClick={() => navigate("/contact")}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-md text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: "linear-gradient(135deg, #2563EB, #1D4ED8)", boxShadow: "0 4px 24px rgba(37,99,235,0.3)" }}>
                Get Started <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
