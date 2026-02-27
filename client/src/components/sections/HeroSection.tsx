/* =============================================================
   HeroSection — ScanReceipt
   Dark Signal design: split layout, animated scan line, amber glow
   ============================================================= */
import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663388143715/ejFr8CkTwtaJ6jKaL2ghvs/hero-scanner-6QQVsewJ6CCMXTUoJH5uET.webp";
const BARCODE_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663388143715/ejFr8CkTwtaJ6jKaL2ghvs/barcode-bg-dScdLewxd7a4NehqMFWsDC.webp";

export default function HeroSection() {
  const { ref, inView } = useInView(0.1);
  const [scanCount, setScanCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const interval = setInterval(() => {
      setScanCount((c) => {
        if (c >= 20) { clearInterval(interval); return 20; }
        return c + 1;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="relative min-h-screen flex items-center overflow-hidden bg-[oklch(0.08_0.003_60)]"
    >
      {/* Background barcode texture */}
      <div
        className="absolute inset-0 opacity-[0.04] bg-cover bg-center"
        style={{ backgroundImage: `url(${BARCODE_BG})` }}
      />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_60%_40%,oklch(0.75_0.18_75/0.06)_0%,transparent_70%)]" />

      {/* Top gradient fade */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[oklch(0.08_0.003_60)] to-transparent" />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* ── Left: Copy ── */}
          <div className={`space-y-8 ${inView ? "animate-slide-in-left" : "opacity-0"}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-semibold tracking-wide uppercase"
              style={{ fontFamily: "'DM Mono', monospace" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              $12 Billion Market Opportunity
            </div>

            {/* Headline */}
            <div>
              <h1
                className="text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.05] tracking-tight"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Scan{" "}
                <span className="text-amber-glow">20 receipts</span>
                <br />
                in{" "}
                <span className="relative inline-block">
                  30 seconds.
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-amber-500/60" />
                </span>
              </h1>
              <p
                className="mt-6 text-lg lg:text-xl text-zinc-400 leading-relaxed max-w-lg"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Every other receipt app fights with blurry photos and slow OCR.
                ReceiptTrac uses{" "}
                <span className="text-amber-400 font-semibold">barcode technology</span>{" "}
                — near-instant, 100% accurate, and audit-ready for your accountant.
              </p>
            </div>

            {/* Live scan counter */}
            <div className="flex items-center gap-3 p-4 rounded-lg border border-amber-500/20 bg-amber-500/5 w-fit">
              <div className="flex flex-col items-center">
                <span
                  className="text-3xl font-bold text-amber-400"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {scanCount}
                </span>
                <span className="text-xs text-zinc-500 uppercase tracking-wide">receipts</span>
              </div>
              <div className="w-px h-10 bg-amber-500/20" />
              <div className="flex flex-col">
                <span className="text-sm text-zinc-300 font-medium">scanned in ~30 seconds</span>
                <span className="text-xs text-zinc-500">vs. 5–10 min with OCR apps</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" })}
                className="px-6 py-3.5 rounded-md bg-amber-500 hover:bg-amber-400 text-black font-bold text-base transition-all duration-200 animate-pulse-glow hover:scale-[1.02] active:scale-[0.98]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Get Early Access — Free
              </button>
              <button
                onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
                className="px-6 py-3.5 rounded-md border border-white/15 hover:border-amber-500/40 text-zinc-300 hover:text-white font-semibold text-base transition-all duration-200 hover:bg-white/5"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                See How It Works →
              </button>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-6 pt-2">
              <div className="flex -space-x-2">
                {["bg-amber-600", "bg-zinc-600", "bg-amber-800", "bg-zinc-500"].map((bg, i) => (
                  <div key={i} className={`w-7 h-7 rounded-full ${bg} border-2 border-[oklch(0.08_0.003_60)] flex items-center justify-center text-xs font-bold text-white`}>
                    {["F", "J", "M", "S"][i]}
                  </div>
                ))}
              </div>
              <p className="text-sm text-zinc-500" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                <span className="text-zinc-300 font-semibold">240+ freelancers</span> on the waitlist
              </p>
            </div>
          </div>

          {/* ── Right: Phone mockup ── */}
          <div className={`relative flex justify-center lg:justify-end ${inView ? "animate-slide-in-right" : "opacity-0"}`}>
            {/* Glow behind phone */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 rounded-full bg-amber-500/10 blur-3xl" />
            </div>

            {/* Phone image */}
            <div className="relative animate-float">
              <img
                src={HERO_IMAGE}
                alt="ScanReceipt app scanning a barcode"
                className="relative z-10 w-72 lg:w-80 xl:w-96 rounded-3xl shadow-2xl shadow-black/80"
                style={{ filter: "drop-shadow(0 0 40px oklch(0.75 0.18 75 / 0.3))" }}
              />

              {/* Floating receipt card */}
                <div className="absolute -left-8 top-1/4 z-20 bg-[oklch(0.13_0.004_60)] border border-amber-500/20 rounded-xl p-3 shadow-xl w-44 animate-fade-in"
                style={{ animationDelay: "0.8s", opacity: 0, animationFillMode: "forwards" }}>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="text-xs text-green-400 font-semibold" style={{ fontFamily: "'DM Mono', monospace" }}>SCANNED</span>
                </div>
                <p className="text-xs text-white font-semibold">Office Depot</p>
                <p className="text-lg font-bold text-amber-400" style={{ fontFamily: "'DM Mono', monospace" }}>$245.00</p>
                <p className="text-xs text-zinc-500">Work • Deductible</p>
              </div>

              {/* Speed badge */}
              <div className="absolute -right-4 bottom-1/3 z-20 bg-[oklch(0.13_0.004_60)] border border-amber-500/20 rounded-xl p-3 shadow-xl animate-fade-in"
                style={{ animationDelay: "1.1s", opacity: 0, animationFillMode: "forwards" }}>
                <div className="flex items-center gap-2">
                  <span className="text-amber-400 text-lg">⚡</span>
                  <div>
                    <p className="text-xs text-zinc-400">Scan time</p>
                    <p className="text-sm font-bold text-white" style={{ fontFamily: "'DM Mono', monospace" }}>~1.5 sec</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[oklch(0.08_0.003_60)] to-transparent" />
    </section>
  );
}
