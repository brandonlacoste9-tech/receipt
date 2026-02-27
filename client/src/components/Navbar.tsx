/* =============================================================
   Navbar — ScanReceipt
   Dark Signal design: sticky, transparent-to-dark on scroll
   ============================================================= */
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

function NavbarAuth() {
  const { isAuthenticated, user, logout } = useAuth();

  if (isAuthenticated && user?.openId === import.meta.env.VITE_APP_ID) {
    return (
      <>
        <a
          href="/admin"
          className="text-sm text-zinc-400 hover:text-white transition-colors font-medium px-3 py-1.5"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Admin
        </a>
        <button
          onClick={() => logout()}
          className="text-sm text-zinc-400 hover:text-white transition-colors font-medium px-3 py-1.5"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Logout
        </button>
      </>
    );
  }

  if (isAuthenticated) {
    return (
      <button
        onClick={() => logout()}
        className="text-sm text-zinc-400 hover:text-white transition-colors font-medium px-3 py-1.5"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        Logout
      </button>
    );
  }

  return (
    <a
      href={getLoginUrl()}
      className="text-sm text-zinc-400 hover:text-white transition-colors font-medium px-3 py-1.5"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      Sign In
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.08_0.003_60/0.95)] backdrop-blur-md border-b border-white/5 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-8 max-w-7xl">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 rounded-md bg-amber-500 flex items-center justify-center group-hover:bg-amber-400 transition-colors">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <rect x="1" y="3" width="2" height="12" fill="#0A0A0A"/>
              <rect x="4" y="3" width="1" height="12" fill="#0A0A0A"/>
              <rect x="6" y="3" width="2" height="12" fill="#0A0A0A"/>
              <rect x="9" y="3" width="1" height="12" fill="#0A0A0A"/>
              <rect x="11" y="3" width="3" height="12" fill="#0A0A0A"/>
              <rect x="15" y="3" width="2" height="12" fill="#0A0A0A"/>
            </svg>
          </div>
          <span
            className="font-bold text-lg text-white tracking-tight"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Receipt<span className="text-amber-400">Trac</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "How It Works", id: "how-it-works" },
            { label: "Features", id: "features" },
            { label: "vs. OCR", id: "comparison" },
            { label: "Pricing", id: "pricing" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-sm text-zinc-400 hover:text-white transition-colors font-medium"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <NavbarAuth />
          <button
            onClick={() => scrollTo("cta")}
            className="px-4 py-2 rounded-md bg-amber-500 hover:bg-amber-400 text-black font-semibold text-sm transition-all duration-200 hover:shadow-[0_0_20px_oklch(0.75_0.18_75/0.5)]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Get Early Access
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-zinc-400 hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 space-y-1.5">
            <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[oklch(0.10_0.003_60)] border-t border-white/5 px-4 py-4 space-y-3">
          {[
            { label: "How It Works", id: "how-it-works" },
            { label: "Features", id: "features" },
            { label: "vs. OCR", id: "comparison" },
            { label: "Pricing", id: "pricing" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="block w-full text-left text-sm text-zinc-300 hover:text-white py-2 font-medium"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => { setMenuOpen(false); scrollTo("cta"); }}
            className="w-full mt-2 px-4 py-2.5 rounded-md bg-amber-500 hover:bg-amber-400 text-black font-semibold text-sm transition-colors"
          >
            Get Early Access
          </button>
        </div>
      )}
    </nav>
  );
}
