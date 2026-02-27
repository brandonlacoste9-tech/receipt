/* =============================================================
   CTASection — ScanReceipt
   Dark Signal design: full-width amber glow CTA with email form
   ============================================================= */
import { useState } from "react";
import { useInView } from "@/hooks/useInView";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

const BARCODE_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663388143715/ejFr8CkTwtaJ6jKaL2ghvs/barcode-bg-dScdLewxd7a4NehqMFWsDC.webp";

export default function CTASection() {
  const { ref, inView } = useInView(0.2);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  
  // Use the early access signup mutation
  const signupMutation = trpc.earlyAccess.signup.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }

    try {
      const result = await signupMutation.mutateAsync({ email });
      
      if (result.success) {
        setSubmitted(true);
        toast.success("You're on the list! We'll be in touch soon.", {
          description: "Early access members get 50% off Pro forever.",
        });
        setEmail("");
      } else {
        toast.error(result.message || "Failed to register email");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
      console.error("Signup error:", error);
    }
  };

  return (
    <section
      id="cta"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-24 lg:py-36 overflow-hidden bg-[oklch(0.08_0.003_60)]"
    >
      {/* Background barcode texture */}
      <div
        className="absolute inset-0 opacity-[0.05] bg-cover bg-center"
        style={{ backgroundImage: `url(${BARCODE_BG})` }}
      />

      {/* Amber radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,oklch(0.75_0.18_75/0.12)_0%,transparent_70%)]" />

      {/* Top border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/60 to-transparent" />

      <div className="container relative z-10 mx-auto max-w-3xl px-4 lg:px-8 text-center">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-semibold tracking-wide uppercase mb-8 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          Limited Early Access
        </div>

        {/* Headline */}
        <h2
          className={`text-4xl lg:text-6xl font-extrabold text-white leading-tight mb-6 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ fontFamily: "'Bricolage Grotesque', sans-serif", transitionDelay: "100ms" }}
        >
          The smarter way{" "}
          <span className="text-zinc-500 line-through decoration-red-500">to track receipts.</span>
          <br />
          <span className="text-amber-glow">ReceiptTrac.</span>
        </h2>

        <p
          className={`text-lg text-zinc-400 mb-10 max-w-xl mx-auto transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ fontFamily: "'DM Sans', sans-serif", transitionDelay: "200ms" }}
        >
          Join 240+ freelancers and small business owners on the early access list.
          Lock in 50% off Pro — forever.
        </p>

        {/* Email form */}
        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className={`flex flex-col sm:flex-row gap-3 max-w-md mx-auto transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "300ms" }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              disabled={signupMutation.isPending}
              className="flex-1 px-4 py-3 rounded-md bg-[oklch(0.14_0.004_60)] border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30 text-sm transition-all disabled:opacity-50"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            />
            <button
              type="submit"
              disabled={signupMutation.isPending}
              className="px-6 py-3 rounded-md bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-all duration-200 hover:shadow-[0_0_30px_oklch(0.75_0.18_75/0.5)] whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {signupMutation.isPending ? "Signing up..." : "Get Early Access"}
            </button>
          </form>
        ) : (
          <div
            className={`flex items-center justify-center gap-3 p-4 rounded-xl border border-green-500/30 bg-green-500/10 max-w-md mx-auto transition-all duration-700 ${
              inView ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <span className="text-2xl">🎉</span>
            <div className="text-left">
              <p className="text-sm font-bold text-green-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                You're on the list!
              </p>
              <p className="text-xs text-zinc-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                We'll send you access details soon.
              </p>
            </div>
          </div>
        )}

        {/* Trust signals */}
        <div
          className={`flex flex-wrap items-center justify-center gap-6 mt-8 transition-all duration-700 ${
            inView ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: "450ms" }}
        >
          {[
            { icon: "🔒", text: "No credit card required" },
            { icon: "🚫", text: "No spam, ever" },
            { icon: "⚡", text: "Cancel anytime" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-1.5">
              <span className="text-sm">{item.icon}</span>
              <span className="text-xs text-zinc-500" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom border glow */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
    </section>
  );
}
