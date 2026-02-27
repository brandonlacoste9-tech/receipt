/* =============================================================
   StatsSection — ScanReceipt
   Dark Signal design: amber-accented stats bar with count-up
   ============================================================= */
import { useInView, useCountUp } from "@/hooks/useInView";

function StatItem({ value, suffix, label, delay }: {
  value: number; suffix: string; label: string; delay: string;
}) {
  const { ref, inView } = useInView(0.3);
  const count = useCountUp(value, 2000, inView);

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`text-center transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      style={{ transitionDelay: delay }}
    >
      <div
        className="text-4xl lg:text-5xl font-extrabold text-amber-400"
        style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
      >
        {count.toLocaleString()}{suffix}
      </div>
      <p
        className="mt-1 text-sm text-zinc-500 font-medium"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {label}
      </p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="relative py-16 bg-[oklch(0.10_0.003_60)] border-y border-white/5">
      {/* Subtle amber line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />

      <div className="container mx-auto max-w-5xl px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          <StatItem value={12} suffix="B" label="Total addressable market" delay="0ms" />
          <StatItem value={100} suffix="%" label="Barcode scan accuracy" delay="100ms" />
          <StatItem value={20} suffix="x" label="Faster than OCR apps" delay="200ms" />
          <StatItem value={240} suffix="+" label="Freelancers on waitlist" delay="300ms" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
    </section>
  );
}
