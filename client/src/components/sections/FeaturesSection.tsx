/* =============================================================
   FeaturesSection — ScanReceipt
   Dark Signal design: bento grid with hover glow effects
   ============================================================= */
import { useInView } from "@/hooks/useInView";

const RECEIPTS_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663388143715/ejFr8CkTwtaJ6jKaL2ghvs/receipts-stack-F8vok4y2Fmdqny9g5T4iMd.webp";
const DASHBOARD_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663388143715/ejFr8CkTwtaJ6jKaL2ghvs/dashboard-mockup-nJdjStR8wsLftjVtAXJcVt.webp";

function BentoCard({
  className = "",
  children,
  delay = "0ms",
  inView = false,
}: {
  className?: string;
  children: React.ReactNode;
  delay?: string;
  inView?: boolean;
}) {
  return (
    <div
      className={`relative rounded-xl border border-white/8 bg-[oklch(0.11_0.004_60)] overflow-hidden card-hover transition-all duration-700 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
      style={{ transitionDelay: delay }}
    >
      {children}
    </div>
  );
}

export default function FeaturesSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      id="features"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-24 lg:py-32 bg-[oklch(0.10_0.003_60)]"
    >
      <div className="container mx-auto max-w-6xl px-4 lg:px-8">
        {/* Header */}
        <div className={`mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span
            className="inline-block text-xs font-semibold text-amber-400 uppercase tracking-widest mb-4"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Features
          </span>
          <h2
            className="text-4xl lg:text-5xl font-extrabold text-white"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Built for one job.{" "}
            <span className="text-amber-400">Done right.</span>
          </h2>
          <p
            className="mt-4 text-lg text-zinc-400 max-w-xl"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            No corporate card feeds. No travel booking. No team approvals. Just a straight-up receipt tracker that gets your data into Excel.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-auto">

          {/* Large card: Barcode scanning */}
          <BentoCard className="lg:col-span-2 lg:row-span-1" delay="0ms" inView={inView}>
            <div className="p-6 lg:p-8">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-xl">
                  ⚡
                </div>
                <div>
                  <h3
                    className="text-xl font-bold text-white mb-2"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                  >
                    Lightning-Fast Barcode Scanning
                  </h3>
                  <p
                    className="text-zinc-400 text-sm leading-relaxed mb-4"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Supports CODE-128, EAN-13, UPC-A, CODE-39, ITF, EAN-8, and UPC-E — every format found on retail and service receipts. Haptic feedback the instant a barcode is captured.
                  </p>
                </div>
              </div>
            </div>
            {/* Animated barcode scanner visualization */}
            <div className="mx-6 mb-6 rounded-lg overflow-hidden border border-amber-500/20 bg-black/40 h-24 relative">
              <div className="absolute inset-0 flex items-center justify-center gap-1 px-4">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-amber-500/70 rounded-sm"
                    style={{
                      width: `${Math.random() > 0.5 ? 3 : 2}px`,
                      height: `${40 + Math.random() * 30}%`,
                      opacity: 0.5 + Math.random() * 0.5,
                    }}
                  />
                ))}
              </div>
              {/* Scan line */}
              <div className="absolute left-0 right-0 h-0.5 bg-amber-400/80 animate-scan-line shadow-[0_0_8px_oklch(0.75_0.18_75)]" />
              {/* Corner brackets */}
              <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-amber-400/60" />
              <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-amber-400/60" />
              <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-amber-400/60" />
              <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-amber-400/60" />
            </div>
          </BentoCard>

          {/* Audit-ready */}
          <BentoCard delay="100ms" inView={inView}>
            <div className="p-6">
              <div className="w-10 h-10 rounded-lg bg-green-500/15 border border-green-500/30 flex items-center justify-center text-xl mb-4">
                🛡️
              </div>
              <h3
                className="text-lg font-bold text-white mb-2"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Audit-Ready Proof
              </h3>
              <p
                className="text-zinc-400 text-sm leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Barcodes link to the merchant's digital Transaction ID — far stronger evidence for a tax audit than a blurry photo of a faded thermal receipt.
              </p>
              <div className="mt-4 p-3 rounded-lg bg-green-500/5 border border-green-500/20">
                <p className="text-xs text-green-400 font-semibold" style={{ fontFamily: "'DM Mono', monospace" }}>
                  TXN: 9902451873620041
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">Linked to merchant database</p>
              </div>
            </div>
          </BentoCard>

          {/* Receipt chaos image */}
          <BentoCard delay="150ms" inView={inView}>
            <div className="relative h-48 overflow-hidden">
              <img
                src={RECEIPTS_IMG}
                alt="Stack of paper receipts"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.11_0.004_60)] via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-sm font-bold text-white" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                  The old way: a pile of chaos
                </p>
                <p className="text-xs text-zinc-400">ScanReceipt eliminates this entirely</p>
              </div>
            </div>
          </BentoCard>

          {/* Excel export */}
          <BentoCard delay="200ms" inView={inView}>
            <div className="p-6">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-xl mb-4">
                📊
              </div>
              <h3
                className="text-lg font-bold text-white mb-2"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                One-Click Excel Export
              </h3>
              <p
                className="text-zinc-400 text-sm leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Export by year. Clean columns: date, merchant, total, tax, category, barcode. Your accountant gets exactly what they need, nothing they don't.
              </p>
              <div className="mt-4 space-y-1">
                {["2024 Receipts", "2023 Receipts", "2022 Receipts"].map((year) => (
                  <div key={year} className="flex items-center justify-between p-2 rounded bg-white/3 border border-white/5">
                    <span className="text-xs text-zinc-400" style={{ fontFamily: "'DM Mono', monospace" }}>{year}</span>
                    <span className="text-xs text-emerald-400 font-semibold">→ .xlsx</span>
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* Categories */}
          <BentoCard delay="250ms" inView={inView}>
            <div className="p-6">
              <div className="w-10 h-10 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-xl mb-4">
                🏷️
              </div>
              <h3
                className="text-lg font-bold text-white mb-2"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Smart Categories
              </h3>
              <p
                className="text-zinc-400 text-sm leading-relaxed mb-4"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Tag every receipt as Work, Tax, or Personal. Filter and total by category at tax time.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Work", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
                  { label: "Tax", color: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
                  { label: "Personal", color: "bg-zinc-500/20 text-zinc-400 border-zinc-500/30" },
                ].map((cat) => (
                  <span
                    key={cat.label}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${cat.color}`}
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {cat.label}
                  </span>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* Dashboard image */}
          <BentoCard className="lg:col-span-2" delay="300ms" inView={inView}>
            <div className="relative h-56 overflow-hidden">
              <img
                src={DASHBOARD_IMG}
                alt="ScanReceipt expense dashboard"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.11_0.004_60)] via-transparent to-transparent" />
              <div className="absolute left-0 top-0 bottom-0 flex items-center p-8">
                <div>
                  <p className="text-xs text-amber-400 font-semibold uppercase tracking-widest mb-2" style={{ fontFamily: "'DM Mono', monospace" }}>
                    Dashboard
                  </p>
                  <h3
                    className="text-2xl font-bold text-white mb-2"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                  >
                    Full expense overview
                  </h3>
                  <p
                    className="text-sm text-zinc-400 max-w-xs"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Monthly charts, category totals, and a searchable receipt log — all in one dark, clean dashboard.
                  </p>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* No bloat */}
          <BentoCard delay="350ms" inView={inView}>
            <div className="p-6">
              <div className="w-10 h-10 rounded-lg bg-red-500/15 border border-red-500/30 flex items-center justify-center text-xl mb-4">
                🚫
              </div>
              <h3
                className="text-lg font-bold text-white mb-2"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Zero Bloat
              </h3>
              <p
                className="text-zinc-400 text-sm leading-relaxed mb-4"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                No corporate card feeds. No travel booking. No team approvals. No "enterprise" BS.
              </p>
              <div className="space-y-2">
                {["Corporate card sync", "Travel booking", "Team approvals", "AI categorization"].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="text-red-400 text-xs">✕</span>
                    <span className="text-xs text-zinc-500 line-through" style={{ fontFamily: "'DM Sans', sans-serif" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
