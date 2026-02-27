/* =============================================================
   TestimonialsSection — ScanReceipt
   Dark Signal design: card grid with amber quote accents
   ============================================================= */
import { useInView } from "@/hooks/useInView";

const testimonials = [
  {
    quote: "I used to dread tax season because of the receipt pile. ScanReceipt cut my prep time from 3 hours to about 20 minutes. My accountant actually complimented the spreadsheet.",
    name: "Marcus T.",
    role: "Freelance Graphic Designer",
    initials: "MT",
    color: "bg-amber-600",
  },
  {
    quote: "The barcode thing sounds simple but it's a game-changer. I scanned 47 receipts from a business trip in under 4 minutes. Expensify would have taken me the whole flight.",
    name: "Priya S.",
    role: "Independent Consultant",
    initials: "PS",
    color: "bg-blue-700",
  },
  {
    quote: "As a sole proprietor, I don't need team approvals or corporate card feeds. I need my receipts in Excel. ScanReceipt does exactly that and nothing else. Finally.",
    name: "Jake R.",
    role: "Freelance Web Developer",
    initials: "JR",
    color: "bg-emerald-700",
  },
  {
    quote: "The Transaction ID on the barcode saved me during an IRS audit. The auditor said it was the cleanest documentation they'd seen from a freelancer. Worth every penny.",
    name: "Diana M.",
    role: "Small Business Owner",
    initials: "DM",
    color: "bg-purple-700",
  },
  {
    quote: "I was skeptical about 'barcode scanning' but after my first session — 20 receipts in 28 seconds — I deleted Expensify. The vibration feedback is so satisfying.",
    name: "Chris L.",
    role: "Freelance Photographer",
    initials: "CL",
    color: "bg-rose-700",
  },
  {
    quote: "My accountant charges by the hour. The cleaner my data, the less I pay her. ScanReceipt's Excel export is so clean she actually asked me what software I was using.",
    name: "Aisha K.",
    role: "Marketing Consultant",
    initials: "AK",
    color: "bg-teal-700",
  },
];

export default function TestimonialsSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-24 lg:py-32 bg-[oklch(0.10_0.003_60)]"
    >
      <div className="container mx-auto max-w-6xl px-4 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span
            className="inline-block text-xs font-semibold text-amber-400 uppercase tracking-widest mb-4"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Early Access Feedback
          </span>
          <h2
            className="text-4xl lg:text-5xl font-extrabold text-white"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Freelancers{" "}
            <span className="text-amber-400">love it.</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`p-6 rounded-xl border border-white/8 bg-[oklch(0.11_0.004_60)] card-hover transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Quote mark */}
              <div className="text-3xl text-amber-500/40 font-serif leading-none mb-3">"</div>

              {/* Quote */}
              <p
                className="text-zinc-300 text-sm leading-relaxed mb-6"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {t.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {t.name}
                  </p>
                  <p className="text-xs text-zinc-500" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
