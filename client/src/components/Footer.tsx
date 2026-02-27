/* =============================================================
   Footer — ScanReceipt
   Dark Signal design: minimal footer with links and copyright
   ============================================================= */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[oklch(0.06_0.002_60)] border-t border-white/5">
      <div className="container mx-auto max-w-6xl px-4 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-md bg-amber-500 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                  <rect x="1" y="3" width="2" height="12" fill="#0A0A0A"/>
                  <rect x="4" y="3" width="1" height="12" fill="#0A0A0A"/>
                  <rect x="6" y="3" width="2" height="12" fill="#0A0A0A"/>
                  <rect x="9" y="3" width="1" height="12" fill="#0A0A0A"/>
                  <rect x="11" y="3" width="3" height="12" fill="#0A0A0A"/>
                  <rect x="15" y="3" width="2" height="12" fill="#0A0A0A"/>
                </svg>
              </div>
              <span className="font-bold text-white" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                ReceiptTrac
              </span>
            </div>
            <p className="text-xs text-zinc-500" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Barcode-powered receipt tracking for freelancers and small business owners.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Product
            </h4>
            <ul className="space-y-2">
              {["Features", "Pricing", "How It Works", "Comparison"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => document.getElementById(item.toLowerCase().replace(/\s+/g, "-"))?.scrollIntoView({ behavior: "smooth" })}
                    className="text-xs text-zinc-500 hover:text-amber-400 transition-colors"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Company
            </h4>
            <ul className="space-y-2">
              {["About", "Blog", "Status"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => alert(`${item} page coming soon`)}
                    className="text-xs text-zinc-500 hover:text-amber-400 transition-colors"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {item}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="mailto:northern-ventures@outlook.com"
                  className="text-xs text-zinc-500 hover:text-amber-400 transition-colors"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Legal
            </h4>
            <ul className="space-y-2">
              {["Privacy", "Terms", "Security", "Cookies"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => alert(`${item} page coming soon`)}
                    className="text-xs text-zinc-500 hover:text-amber-400 transition-colors"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/5 mb-6" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            © {currentYear} ReceiptTrac. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {[
              { name: "Twitter", icon: "𝕏" },
              { name: "GitHub", icon: "⚙️" },
              { name: "LinkedIn", icon: "in" },
            ].map((social) => (
              <button
                key={social.name}
                onClick={() => alert(`${social.name} coming soon`)}
                className="text-zinc-500 hover:text-amber-400 transition-colors text-sm"
                title={social.name}
              >
                {social.icon}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
