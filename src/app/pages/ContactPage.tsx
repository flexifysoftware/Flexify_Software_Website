import { useState, useRef, useEffect } from "react";
import emailjs from '@emailjs/browser';
import {
  Mail, Phone, MapPin, Clock, Send, CheckCircle, ChevronDown, ChevronUp, Linkedin, Github, Instagram
} from "lucide-react";
import Reveal from "../components/Reveal";

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", type: "", budget: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init('FUK0H8n9Cy2Ln-wJy');
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError("");

    if (!formRef.current) {
      setError('Form reference error. Please try again.');
      setSending(false);
      return;
    }

    try {
      const result = await emailjs.sendForm(
        'service_7f7n4bb',
        'template_p9h6hs6',
        formRef.current
      );
      
      console.log('Email sent successfully:', result.text);
      setSent(true);
      setForm({ name: "", email: "", phone: "", company: "", type: "", budget: "", message: "" });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSent(false);
      }, 5000);
    } catch (err: any) {
      console.error('EmailJS Error:', err);
      setError('Failed to send message. Please try again or email us directly at flexifysoftware@gmail.com');
      
      // Clear error after 5 seconds
      setTimeout(() => {
        setError("");
      }, 5000);
    } finally {
      setSending(false);
    }
  };

  const faqs = [
    { q: "How long does a typical project take?", a: "A landing page: 1–2 weeks. An MVP web app: 4–8 weeks. A full-featured platform: 3–6 months. We provide a precise timeline after the discovery call." },
    { q: "Do you work with early-stage startups?", a: "Yes — many of our best projects started with just an idea. We help shape scope, prioritise features, and build your MVP with the runway you have." },
    { q: "What does your pricing look like?", a: "We quote fixed-price projects based on a defined scope. No hourly ambiguity. You know exactly what you're getting before we start." },
    { q: "Can we see work in progress?", a: "Yes. From day one you have access to a live staging URL. We demo at the end of every sprint. No black boxes." },
    { q: "Who will actually work on my project?", a: "Senior engineers, always. We don't sub-contract or hand off to juniors. The same people you meet in discovery are the ones building your product." },
    { q: "What happens after launch?", a: "We offer flexible post-launch retainers — from 24×7 incident response to monthly feature iterations. You choose the level of engagement." },
  ];

  return (
    <div className="pt-16">
      <section className="relative py-32 overflow-hidden" style={{ background: "#060B18" }}>
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1400&h=600&fit=crop&auto=format"
            alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 30%, #060B18 100%)" }} />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#60A5FA] mb-6 block">Contact</span>
          <h1 className="text-[clamp(2.5rem,5vw,5rem)] font-black text-white leading-tight max-w-2xl mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Let's talk about<br />your project.
          </h1>
          <p className="text-[#94A3B8] text-lg max-w-lg leading-relaxed">We respond to every enquiry within 24 hours. A free 30-minute discovery call comes next — no commitment required.</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-5 gap-16">
          {/* Left */}
          <div className="lg:col-span-2 space-y-5">
            <Reveal>
              <h2 className="text-2xl font-black text-[#060B18] mb-8" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Contact Information</h2>
            </Reveal>
            {[
              { icon: Mail, label: "Email", value: "flexifysoftware@gmail.com", href: "mailto:flexifysoftware@gmail.com" },
              { icon: Phone, label: "Phone", value: "+91 9022629250", href: "tel:+919022629250" },
              { icon: Phone, label: "Phone", value: "+91 8554860795", href: "tel:+918554860795" },
              { icon: Phone, label: "Phone", value: "+91 9689251970", href: "tel:+919689251970" },
              { icon: MapPin, label: "Location", value: "India — Remote Worldwide" },
              { icon: Clock, label: "Hours", value: "Mon–Sat, 9 AM – 7 PM IST" },
            ].map((item, i) => (
              <Reveal key={`${item.label}-${i}`} delay={i * 70}>
                <div className="flex items-start gap-4 p-5 rounded-xl group transition-all duration-200"
                  style={{ border: "1px solid rgba(6,11,24,0.08)", background: "#F8F9FC" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "#2563EB"; (e.currentTarget as HTMLElement).style.background = "#EBF2FF"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(6,11,24,0.08)"; (e.currentTarget as HTMLElement).style.background = "#F8F9FC"; }}>
                  <div className="w-9 h-9 rounded-lg bg-[#EBF2FF] flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-[#2563EB]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#9CA3AF] mb-0.5 font-medium">{item.label}</p>
                    {item.href
                      ? <a href={item.href} className="text-sm font-semibold text-[#060B18] hover:text-[#2563EB] transition-colors">{item.value}</a>
                      : <p className="text-sm font-semibold text-[#060B18]">{item.value}</p>}
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={320}>
              <div className="rounded-xl p-6 mt-4" style={{ background: "#060B18" }}>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#4B5563] mb-4">Follow Our Work</p>
                <div className="flex gap-3">
                  {[Linkedin, Github, Instagram].map((Icon, i) => (
                    <a key={i} href="#"
                      className="w-9 h-9 rounded-md flex items-center justify-center text-white transition-colors duration-200"
                      style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
                      onMouseEnter={e => (e.currentTarget.style.background = "#2563EB")}
                      onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}>
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            <Reveal>
              <div className="rounded-2xl p-8 lg:p-10" style={{ border: "1px solid rgba(6,11,24,0.09)", background: "white", boxShadow: "0 4px 48px rgba(6,11,24,0.04)" }}>
                {sent ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 rounded-full bg-[#F0FDF4] flex items-center justify-center mx-auto mb-5">
                      <CheckCircle className="w-8 h-8 text-[#10B981]" />
                    </div>
                    <h3 className="text-2xl font-black text-[#060B18] mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Message received.</h3>
                    <p className="text-[#6B7280] text-sm mb-6">We'll review your enquiry and get back within 24 hours.</p>
                    <button onClick={() => setSent(false)}
                      className="px-6 py-2.5 rounded-md bg-[#EBF2FF] text-[#2563EB] text-sm font-semibold hover:bg-[#DBEAFE] transition-colors">
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                    <h2 className="text-2xl font-black text-[#060B18] mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Tell us about your project</h2>
                    {error && (
                      <div className="p-4 rounded-lg bg-red-50 border border-red-200">
                        <p className="text-sm text-red-600">{error}</p>
                      </div>
                    )}
                    <div className="grid sm:grid-cols-2 gap-5">
                      {[
                        { k: "name", l: "Full Name", p: "Rahul Sharma", t: "text" },
                        { k: "email", l: "Email", p: "hello@yourcompany.com", t: "email" },
                        { k: "phone", l: "Phone", p: "+91 98765 43210", t: "tel" },
                        { k: "company", l: "Company / Startup", p: "YourStartup", t: "text" },
                      ].map(f => (
                        <div key={f.k}>
                          <label className="block text-xs font-semibold text-[#374151] mb-2 tracking-wide uppercase">{f.l}</label>
                          <input 
                            type={f.t} 
                            name={f.k}
                            placeholder={f.p}
                            value={form[f.k as keyof typeof form]}
                            onChange={e => setForm({ ...form, [f.k]: e.target.value })}
                            required
                            className="w-full px-4 py-3 rounded-lg text-sm text-[#060B18] placeholder:text-[#D1D5DB] focus:outline-none transition-all duration-200"
                            style={{ border: "1px solid rgba(6,11,24,0.12)", background: "#F8F9FC" }}
                            onFocus={e => { e.currentTarget.style.borderColor = "#2563EB"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.1)"; e.currentTarget.style.background = "white"; }}
                            onBlur={e => { e.currentTarget.style.borderColor = "rgba(6,11,24,0.12)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.background = "#F8F9FC"; }}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      {[
                        { k: "type", l: "Project Type", n: "project_type", opts: ["Website Development", "Web Application", "Mobile App", "UI/UX Design", "API Development", "Cloud & DevOps", "AI Solution", "Other"] },
                        { k: "budget", l: "Budget Range", n: "budget", opts: ["Under ₹50,000", "₹50k – ₹1L", "₹1L – ₹3L", "₹3L – ₹10L", "Above ₹10L"] },
                      ].map(f => (
                        <div key={f.k}>
                          <label className="block text-xs font-semibold text-[#374151] mb-2 tracking-wide uppercase">{f.l}</label>
                          <select 
                            name={f.n}
                            value={form[f.k as keyof typeof form]}
                            onChange={e => setForm({ ...form, [f.k]: e.target.value })}
                            required
                            className="w-full px-4 py-3 rounded-lg text-sm text-[#060B18] focus:outline-none transition-all duration-200"
                            style={{ border: "1px solid rgba(6,11,24,0.12)", background: "#F8F9FC" }}
                            onFocus={e => { e.currentTarget.style.borderColor = "#2563EB"; e.currentTarget.style.background = "white"; }}
                            onBlur={e => { e.currentTarget.style.borderColor = "rgba(6,11,24,0.12)"; e.currentTarget.style.background = "#F8F9FC"; }}>
                            <option value="">Select...</option>
                            {f.opts.map(o => <option key={o} value={o}>{o}</option>)}
                          </select>
                        </div>
                      ))}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#374151] mb-2 tracking-wide uppercase">Project Description</label>
                      <textarea 
                        rows={4} 
                        name="message"
                        placeholder="Describe your project goals, timeline, and any specific requirements..."
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        required
                        className="w-full px-4 py-3 rounded-lg text-sm text-[#060B18] placeholder:text-[#D1D5DB] resize-none focus:outline-none transition-all duration-200"
                        style={{ border: "1px solid rgba(6,11,24,0.12)", background: "#F8F9FC" }}
                        onFocus={e => { e.currentTarget.style.borderColor = "#2563EB"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.1)"; e.currentTarget.style.background = "white"; }}
                        onBlur={e => { e.currentTarget.style.borderColor = "rgba(6,11,24,0.12)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.background = "#F8F9FC"; }}
                      />
                    </div>
                    <button type="submit" disabled={sending}
                      className="w-full py-4 rounded-lg font-bold text-white text-sm flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ background: "linear-gradient(135deg, #2563EB, #1D4ED8)", boxShadow: "0 4px 24px rgba(37,99,235,0.3)" }}>
                      {sending ? "Sending..." : "Send Message"} <Send className="w-4 h-4" />
                    </button>
                    <p className="text-center text-xs text-[#9CA3AF]">We respond within 24 hours. No spam, ever.</p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20" style={{ background: "#F4F6FA" }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <Reveal>
            <div className="mb-14 text-center">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#2563EB] mb-4 block">FAQ</span>
              <h2 className="text-4xl font-black text-[#060B18]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Common questions.</h2>
            </div>
          </Reveal>
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <Reveal key={i} delay={i * 50}>
                <div className="bg-white rounded-xl overflow-hidden" style={{ border: "1px solid rgba(6,11,24,0.08)" }}>
                  <button className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors duration-200 hover:bg-[#F8F9FC]"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span className="font-semibold text-[#060B18] text-sm pr-6">{faq.q}</span>
                    <span className="shrink-0 text-[#2563EB]">
                      {openFaq === i ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-5 text-sm text-[#6B7280] leading-relaxed" style={{ borderTop: "1px solid rgba(6,11,24,0.06)", paddingTop: "16px" }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
