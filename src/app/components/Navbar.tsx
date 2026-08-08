import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const go = (path: string) => {
    navigate(path);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const nav = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Contact", path: "/contact" }
  ];

  const isHeroPage = location.pathname === "/";
  const isDark = isHeroPage && !scrolled;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(6,11,24,0.07)" : "1px solid transparent",
        boxShadow: scrolled ? "0 1px 24px rgba(6,11,24,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between gap-8">
        <button onClick={() => go("/")} className="shrink-0">
          <Logo dark={isDark} />
        </button>

        <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
          {nav.map((n) => (
            <button
              key={n.path}
              onClick={() => go(n.path)}
              className={`relative px-5 py-2 text-[13px] font-semibold tracking-wide transition-colors duration-200 rounded-md ${
                isDark
                  ? location.pathname === n.path
                    ? "text-white"
                    : "text-white/70 hover:text-white"
                  : location.pathname === n.path
                  ? "text-[#2563EB]"
                  : "text-[#374151] hover:text-[#060B18]"
              }`}
            >
              {n.label}
              {location.pathname === n.path && (
                <span className="absolute bottom-0 left-5 right-5 h-px bg-[#2563EB]" />
              )}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={() => go("/contact")}
            className="px-5 py-2.5 text-[13px] font-semibold rounded-md bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors duration-200"
          >
            Contact
          </button>
        </div>

        <button
          className="lg:hidden p-2 rounded-md"
          onClick={() => setOpen(!open)}
          style={{ color: isDark ? "white" : "#060B18" }}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-[rgba(6,11,24,0.07)] px-6 py-5 space-y-1">
          {nav.map((n) => (
            <button
              key={n.path}
              onClick={() => go(n.path)}
              className={`block w-full text-left px-4 py-3 rounded-md text-sm font-semibold transition-colors ${
                location.pathname === n.path
                  ? "text-[#2563EB] bg-[#EBF2FF]"
                  : "text-[#374151] hover:text-[#060B18]"
              }`}
            >
              {n.label}
            </button>
          ))}
          <div className="pt-3 flex flex-col gap-2">
            <button
              onClick={() => go("/contact")}
              className="w-full py-3 rounded-md bg-[#2563EB] text-white text-sm font-semibold"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
