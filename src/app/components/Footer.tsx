import { useNavigate } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Github, Instagram } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const navigate = useNavigate();

  const go = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer style={{ background: "#060B18" }} className="text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-5">
            <Logo dark />
            <p className="mt-6 text-[#94A3B8] text-sm leading-relaxed max-w-sm">
              Building flexible software solutions that simplify success. From MVPs to enterprise platforms — we engineer what matters.
            </p>
            <div className="flex gap-3 mt-8">
              {[Linkedin, Github, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-md flex items-center justify-center transition-colors duration-200"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#2563EB")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-7">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#4B5563] mb-5">Company</p>
            <ul className="space-y-3">
              {[
                { label: "Home", path: "/" },
                { label: "About", path: "/about" },
                { label: "Services", path: "/services" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => go(link.path)}
                    className="text-[#94A3B8] text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#4B5563] mb-5">Get in Touch</p>
            <ul className="space-y-4">
              {[
                { icon: Mail, v: "flexifysoftware@gmail.com" },
                { icon: Phone, v: "+91 9022629250 / 8554860795 / 9689251970" },
                { icon: MapPin, v: "India — Remote Worldwide" },
              ].map(({ icon: Icon, v }) => (
                <li key={v} className="flex items-start gap-3">
                  <Icon className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" />
                  <span className="text-[#94A3B8] text-sm">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderColor: "rgba(255,255,255,0.07)" }}
        >
          <p className="text-[#4B5563] text-xs">© 2025 FlexifySoftware Pvt. Ltd. All rights reserved.</p>
          <p className="text-[#4B5563] text-xs">Building Flexible Solutions. Simplifying Success.</p>
        </div>
      </div>
    </footer>
  );
}
