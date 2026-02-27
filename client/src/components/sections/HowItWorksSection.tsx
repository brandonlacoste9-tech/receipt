/* =============================================================
   HowItWorksSection — ScanReceipt
   Dark Signal design: numbered steps with connecting lines
   ============================================================= */
import { useInView } from "@/hooks/useInView";

const steps = [
  {
    number: "01",
    icon: "📱",
    title: "Open the app, aim at the barcode",
    description:
      "No setup, no account linking, no corporate card feeds. Open ScanReceipt, point your camera at the barcode on any receipt. The scanner activates instantly.",
    detail: "Works with CODE-128, EAN-13, UPC-A, and all common receipt formats.",
  },
  {
    number: "02",
    icon: "⚡",
    title: "Instant scan — feel the vibration",
    description:
      "The moment the barcode is read, your phone vibrates. No waiting for AI to 'read' blurry text. The barcode encodes the merchant's Transaction ID directly — 100% accurate data, every time.",
    detail: "Average scan time: 1.5 seconds. OCR apps average 10–15 seconds.",
  },
  {
    number: "03",
    icon: "📊",
    title: "Add details, export to Excel",
    description:
      "A quick form pops up: merchant, total, tax, category (Work / Tax / Personal). Hit save. At tax time, export the entire year to a clean Excel file your accountant will love.",
    detail: "Audit-ready: Transaction IDs are stronger proof than blurry receipt photos.",
  },
];

export default function HowItWorksSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      id="how-it-works"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-24 lg:py-32 bg-[oklch(0.08_0.003_60)]"
    >
      {/* Section label */}
      <div className="container mx-auto max-w-6xl px-4 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span
            className="inline-block text-xs font-semibold text-amber-400 uppercase tracking-widest mb-4"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            The Process
          </span>
          <h2
            className="text-4xl lg:text-5xl font-extrabold text-white"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Three steps.{" "}
            <span className="text-amber-400">Zero friction.</span>
          </h2>
          <p
            className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Designed for the freelancer who has a pile of receipts and needs them in Excel by Friday.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px bg-gradient-to-r from-amber-500/20 via-amber-500/60 to-amber-500/20" />

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-6">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className={`relative transition-all duration-700 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                {/* Step card */}
                <div className="relative p-6 rounded-xl border border-white/8 bg-[oklch(0.11_0.004_60)] hover:border-amber-500/30 transition-all duration-300 group card-hover h-full">
                  {/* Number badge */}
                  <div className="absolute -top-4 left-6 flex items-center justify-center w-8 h-8 rounded-full bg-amber-500 text-black font-bold text-xs shadow-lg shadow-amber-500/30"
                    style={{ fontFamily: "'DM Mono', monospace" }}>
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="mt-4 mb-4 text-3xl">{step.icon}</div>

                  {/* Content */}
                  <h3
                    className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-zinc-400 text-sm leading-relaxed mb-4"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {step.description}
                  </p>

                  {/* Detail tag */}
                  <div className="mt-auto pt-4 border-t border-white/5">
                    <p
                      className="text-xs text-amber-400/70 leading-relaxed"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      {step.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
