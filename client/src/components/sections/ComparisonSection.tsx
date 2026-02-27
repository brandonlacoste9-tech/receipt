/* =============================================================
   ComparisonSection — ScanReceipt
   Dark Signal design: dramatic side-by-side comparison table
   ============================================================= */
import { useInView } from "@/hooks/useInView";

const rows = [
  { feature: "Scan speed per receipt", them: "10–15 seconds", us: "~1.5 seconds", highlight: true },
  { feature: "Accuracy", them: "70–90% (OCR errors)", us: "100% (barcode)", highlight: true },
  { feature: "Works in bad lighting", them: "Often fails", us: "Always works", highlight: false },
  { feature: "Audit-ready Transaction ID", them: "No", us: "Yes", highlight: true },
  { feature: "Scan 20 receipts in 30s", them: "Impossible", us: "Standard", highlight: true },
  { feature: "Excel export", them: "Paid tier only", us: "Always included", highlight: false },
  { feature: "Built for freelancers", them: "Enterprise-first", us: "Freelancer-first", highlight: false },
  { feature: "Corporate card sync", them: "Yes (you pay for it)", us: "No (by design)", highlight: false },
  { feature: "Bloat features", them: "Travel, approvals, teams", us: "None", highlight: false },
  { feature: "Price", them: "$18–$36/month", us: "Free → $9/month", highlight: true },
];

export default function ComparisonSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      id="comparison"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-24 lg:py-32 bg-[oklch(0.08_0.003_60)]"
    >
      {/* Diagonal top */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-[oklch(0.10_0.003_60)]"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 100%)" }} />

      <div className="container mx-auto max-w-5xl px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span
            className="inline-block text-xs font-semibold text-amber-400 uppercase tracking-widest mb-4"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            The Honest Comparison
          </span>
          <h2
            className="text-4xl lg:text-5xl font-extrabold text-white"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Why ReceiptTrac wins{" "}
            <span className="text-zinc-500 line-through decoration-red-500">vs. OCR</span>
          </h2>
          <p
            className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Expensify, QuickBooks, Shoeboxed — they all rely on AI reading blurry photos. ReceiptTrac doesn't.
          </p>
        </div>

        {/* Comparison table */}
        <div className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "150ms" }}>

          {/* Table header */}
          <div className="grid grid-cols-3 gap-0 mb-2">
            <div className="px-4 py-3">
              <span className="text-xs text-zinc-500 uppercase tracking-wide font-semibold" style={{ fontFamily: "'DM Mono', monospace" }}>
                Feature
              </span>
            </div>
            <div className="px-4 py-3 rounded-t-lg bg-zinc-800/60 text-center">
              <span className="text-sm font-bold text-zinc-400" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                OCR Apps
              </span>
              <p className="text-xs text-zinc-600 mt-0.5">Expensify, QuickBooks, etc.</p>
            </div>
            <div className="px-4 py-3 rounded-t-lg bg-amber-500/10 border border-amber-500/30 border-b-0 text-center">
              <span className="text-sm font-bold text-amber-400" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                ReceiptTrac
              </span>
              <p className="text-xs text-amber-400/60 mt-0.5">Barcode-powered</p>
            </div>
          </div>

          {/* Table rows */}
          <div className="rounded-xl overflow-hidden border border-white/8">
            {rows.map((row, i) => (
              <div
                key={row.feature}
                className={`grid grid-cols-3 gap-0 border-b border-white/5 last:border-0 transition-all duration-300 hover:bg-white/2 ${
                  row.highlight ? "bg-amber-500/3" : ""
                }`}
              >
                <div className="px-4 py-3.5 flex items-center">
                  <span
                    className={`text-sm ${row.highlight ? "text-zinc-300 font-medium" : "text-zinc-500"}`}
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {row.feature}
                  </span>
                </div>
                <div className="px-4 py-3.5 bg-zinc-800/30 flex items-center justify-center border-x border-white/5">
                  <span
                    className="text-sm text-zinc-500 text-center"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {row.them}
                  </span>
                </div>
                <div className={`px-4 py-3.5 flex items-center justify-center ${row.highlight ? "bg-amber-500/8" : ""}`}>
                  <span
                    className={`text-sm font-semibold text-center ${row.highlight ? "text-amber-400" : "text-zinc-300"}`}
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {row.us}
                    {row.highlight && (
                      <span className="ml-1.5 text-amber-400">✓</span>
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`mt-12 text-center transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ transitionDelay: "300ms" }}>
          <button
            onClick={() => document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 rounded-md bg-amber-500 hover:bg-amber-400 text-black font-bold text-base transition-all duration-200 hover:shadow-[0_0_30px_oklch(0.75_0.18_75/0.4)] hover:scale-[1.02]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Switch to the faster way →
          </button>
        </div>
      </div>
    </section>
  );
}
