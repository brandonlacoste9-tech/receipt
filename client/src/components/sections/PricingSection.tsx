/* =============================================================
   PricingSection — ScanReceipt
   Dark Signal design: two-tier pricing with amber highlight
   ============================================================= */
import { useInView } from "@/hooks/useInView";
import { toast } from "sonner";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "For freelancers just getting started with expense tracking.",
    features: [
      "Up to 50 receipts/month",
      "Barcode scanning",
      "Work / Tax / Personal categories",
      "Export to Excel (last 12 months)",
      "Mobile browser app",
    ],
    missing: ["Unlimited receipts", "Multi-year archive", "Priority support"],
    cta: "Start Free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "per month",
    description: "For serious freelancers and small business owners who need everything.",
    features: [
      "Unlimited receipts",
      "Barcode scanning",
      "Work / Tax / Personal categories",
      "Export to Excel (all years)",
      "Multi-year archive",
      "Priority support",
      "Audit-ready Transaction ID export",
    ],
    missing: [],
    cta: "Get Early Access — 50% Off",
    highlight: true,
    badge: "Most Popular",
  },
];

export default function PricingSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      id="pricing"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-24 lg:py-32 bg-[oklch(0.08_0.003_60)]"
    >
      <div className="container mx-auto max-w-4xl px-4 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span
            className="inline-block text-xs font-semibold text-amber-400 uppercase tracking-widest mb-4"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Pricing
          </span>
          <h2
            className="text-4xl lg:text-5xl font-extrabold text-white"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Simple pricing.{" "}
            <span className="text-amber-400">No surprises.</span>
          </h2>
          <p
            className="mt-4 text-lg text-zinc-400 max-w-xl mx-auto"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            No annual contracts. No per-seat fees. No features hidden behind "Enterprise" plans.
          </p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-2 gap-6">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative rounded-xl border p-8 transition-all duration-700 ${
                plan.highlight
                  ? "border-amber-500/50 bg-[oklch(0.12_0.005_60)] shadow-[0_0_40px_oklch(0.75_0.18_75/0.1)]"
                  : "border-white/8 bg-[oklch(0.11_0.004_60)]"
              } ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full bg-amber-500 text-black text-xs font-bold"
                    style={{ fontFamily: "'DM Mono', monospace" }}>
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan name */}
              <div className="mb-6">
                <h3
                  className={`text-lg font-bold mb-1 ${plan.highlight ? "text-amber-400" : "text-zinc-300"}`}
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span
                    className="text-5xl font-extrabold text-white"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                  >
                    {plan.price}
                  </span>
                  <span className="text-zinc-500 text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    /{plan.period}
                  </span>
                </div>
                <p className="mt-2 text-sm text-zinc-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  {plan.description}
                </p>
              </div>

              {/* Features */}
              <div className="space-y-2.5 mb-8">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-start gap-2.5">
                    <span className="text-amber-400 text-sm mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-sm text-zinc-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>{f}</span>
                  </div>
                ))}
                {plan.missing.map((f) => (
                  <div key={f} className="flex items-start gap-2.5 opacity-40">
                    <span className="text-zinc-600 text-sm mt-0.5 flex-shrink-0">✕</span>
                    <span className="text-sm text-zinc-500 line-through" style={{ fontFamily: "'DM Sans', sans-serif" }}>{f}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button
                onClick={() => {
                  document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`w-full py-3 rounded-md font-bold text-sm transition-all duration-200 ${
                  plan.highlight
                    ? "bg-amber-500 hover:bg-amber-400 text-black hover:shadow-[0_0_20px_oklch(0.75_0.18_75/0.4)]"
                    : "border border-white/15 hover:border-amber-500/40 text-zinc-300 hover:text-white hover:bg-white/5"
                }`}
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Footnote */}
        <p
          className={`text-center mt-8 text-sm text-zinc-600 transition-all duration-700 ${inView ? "opacity-100" : "opacity-0"}`}
          style={{ fontFamily: "'DM Sans', sans-serif", transitionDelay: "400ms" }}
        >
          Early access members lock in 50% off Pro forever. No credit card required to start.
        </p>
      </div>
    </section>
  );
}
