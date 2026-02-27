/* =============================================================
   BarcodeDemoSection — ReceiptTrac
   Interactive barcode scanning demonstration with real-time animation
   and receipt categorization
   ============================================================= */
import { useState, useEffect } from "react";
import { useInView } from "@/hooks/useInView";
import { Download, Edit2, Check } from "lucide-react";

interface ScanItem {
  id: number;
  merchant: string;
  amount: string;
  category: string;
  barcode: string;
  timestamp: number;
}

const DEMO_ITEMS: ScanItem[] = [
  {
    id: 1,
    merchant: "Office Depot",
    amount: "$245.00",
    category: "Work",
    barcode: "5901234123457",
    timestamp: 0,
  },
  {
    id: 2,
    merchant: "Starbucks",
    amount: "$18.50",
    category: "Personal",
    barcode: "4006381333931",
    timestamp: 1500,
  },
  {
    id: 3,
    merchant: "UberEats",
    amount: "$42.75",
    category: "Work",
    barcode: "8718936000842",
    timestamp: 3000,
  },
  {
    id: 4,
    merchant: "Adobe Creative Cloud",
    amount: "$54.99",
    category: "Work",
    barcode: "5901234567890",
    timestamp: 4500,
  },
  {
    id: 5,
    merchant: "Whole Foods",
    amount: "$89.23",
    category: "Personal",
    barcode: "0012345678905",
    timestamp: 6000,
  },
];

const CATEGORIES = ["Work", "Tax", "Personal"];

export default function BarcodeDemoSection() {
  const { ref, inView } = useInView(0.1);
  const [scannedItems, setScannedItems] = useState<ScanItem[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [activeScanIndex, setActiveScanIndex] = useState(-1);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingCategory, setEditingCategory] = useState<string>("");

  // Auto-play demo when section comes into view
  useEffect(() => {
    if (inView && !isScanning && scannedItems.length === 0) {
      startDemo();
    }
  }, [inView]);

  const startDemo = () => {
    setIsScanning(true);
    setScannedItems([]);
    setActiveScanIndex(-1);
    setEditingId(null);

    DEMO_ITEMS.forEach((item, index) => {
      setTimeout(() => {
        setActiveScanIndex(index);
        setScannedItems((prev) => [...prev, item]);
      }, item.timestamp);
    });

    setTimeout(() => {
      setIsScanning(false);
      setActiveScanIndex(-1);
    }, DEMO_ITEMS[DEMO_ITEMS.length - 1].timestamp + 1000);
  };

  const resetDemo = () => {
    setScannedItems([]);
    setActiveScanIndex(-1);
    setIsScanning(false);
    setEditingId(null);
  };

  const updateItemCategory = (id: number, newCategory: string) => {
    setScannedItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, category: newCategory } : item
      )
    );
    setEditingId(null);
  };

  const exportToCSV = () => {
    if (scannedItems.length === 0) return;

    const headers = ["Date", "Merchant", "Amount", "Category", "Barcode"];
    const today = new Date().toLocaleDateString("en-US");

    const csvLines = [headers.join(",")];

    scannedItems.forEach((item) => {
      const row = [today, item.merchant, item.amount, item.category, item.barcode];
      const escapedRow = row.map((cell) => `"${cell}"`).join(",");
      csvLines.push(escapedRow);
    });

    const csvContent = csvLines.join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    const dateStr = new Date().toISOString().split("T")[0];
    link.setAttribute("download", `receipts-${dateStr}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Work":
        return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      case "Tax":
        return "bg-red-500/20 text-red-300 border-red-500/30";
      case "Personal":
        return "bg-purple-500/20 text-purple-300 border-purple-500/30";
      default:
        return "bg-zinc-500/20 text-zinc-300 border-zinc-500/30";
    }
  };

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-24 lg:py-32 bg-[oklch(0.08_0.003_60)] overflow-hidden"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_40%_at_50%_0%,oklch(0.75_0.18_75/0.08)_0%,transparent_70%)]" />

      <div className="container relative z-10 mx-auto max-w-6xl px-4 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span
            className="inline-block text-xs font-semibold text-amber-400 uppercase tracking-widest mb-4"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Live Demo
          </span>
          <h2
            className="text-4xl lg:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Watch it in action.{" "}
            <span className="text-amber-400">Real-time scanning.</span>
          </h2>
          <p
            className="text-lg text-zinc-400 max-w-2xl mx-auto"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            See how ReceiptTrac scans receipts in seconds, then categorize and export them. No OCR delays. No blurry photos. Just instant, accurate barcode reads.
          </p>
        </div>

        {/* Demo Container */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left: Scanner Animation */}
          <div
            className={`transition-all duration-700 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="relative aspect-square rounded-2xl border border-amber-500/30 bg-[oklch(0.10_0.003_60)] overflow-hidden">
              {/* Scanner frame */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-48 h-48 border-2 border-amber-500/40 rounded-lg">
                  {/* Animated scan line */}
                  <div
                    className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent"
                    style={{
                      top: "50%",
                      animation: isScanning ? "scan-line 1.5s ease-in-out infinite" : "none",
                    }}
                  />

                  {/* Corner indicators */}
                  {[
                    "top-0 left-0",
                    "top-0 right-0",
                    "bottom-0 left-0",
                    "bottom-0 right-0",
                  ].map((pos, i) => (
                    <div
                      key={i}
                      className={`absolute w-4 h-4 border-2 border-amber-400 ${pos}`}
                      style={{
                        opacity: isScanning ? 1 : 0.5,
                      }}
                    />
                  ))}

                  {/* Center reticle */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-8 h-8 border-2 border-amber-400/60 rounded-full" />
                    <div className="absolute w-3 h-3 bg-amber-400 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Status indicator */}
              <div className="absolute top-6 left-6 flex items-center gap-2">
                <div
                  className={`w-2 h-2 rounded-full ${
                    isScanning ? "bg-green-400 animate-pulse" : "bg-zinc-600"
                  }`}
                />
                <span
                  className={`text-xs font-semibold ${
                    isScanning ? "text-green-400" : "text-zinc-500"
                  }`}
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {isScanning ? "SCANNING" : "READY"}
                </span>
              </div>

              {/* Item count */}
              <div className="absolute bottom-6 right-6 text-right">
                <div
                  className="text-2xl font-bold text-amber-400"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {scannedItems.length}
                </div>
                <div
                  className="text-xs text-zinc-500"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  scanned
                </div>
              </div>
            </div>

            {/* Control buttons */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => (isScanning ? resetDemo() : startDemo())}
                className="flex-1 px-6 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-all duration-200 hover:shadow-[0_0_30px_oklch(0.75_0.18_75/0.5)]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {isScanning ? "Stop Demo" : "Start Demo"}
              </button>
              <button
                onClick={exportToCSV}
                disabled={scannedItems.length === 0}
                className="px-6 py-3 rounded-lg border border-amber-500/40 hover:border-amber-500/80 text-amber-400 hover:text-amber-300 font-bold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                <Download size={16} />
                Export CSV
              </button>
            </div>
          </div>

          {/* Right: Scanned Items List with Categorization */}
          <div
            className={`transition-all duration-700 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
              {scannedItems.length === 0 ? (
                <div className="flex items-center justify-center h-64 text-center">
                  <div>
                    <div className="text-4xl mb-3">📱</div>
                    <p
                      className="text-zinc-500 text-sm"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Click "Start Demo" to see ReceiptTrac scan receipts in real-time
                    </p>
                  </div>
                </div>
              ) : (
                scannedItems.map((item, index) => (
                  <div
                    key={item.id}
                    className={`p-4 rounded-lg border transition-all duration-300 ${
                      activeScanIndex === index
                        ? "border-amber-500/60 bg-amber-500/15 shadow-[0_0_20px_oklch(0.75_0.18_75/0.2)]"
                        : "border-white/8 bg-[oklch(0.11_0.004_60)]"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4
                          className="font-bold text-white text-sm"
                          style={{ fontFamily: "'DM Sans', sans-serif" }}
                        >
                          {item.merchant}
                        </h4>
                        <p
                          className="text-xs text-zinc-500 mt-0.5"
                          style={{ fontFamily: "'DM Mono', monospace" }}
                        >
                          {item.barcode}
                        </p>
                      </div>
                      <div className="text-right">
                        <div
                          className="font-bold text-amber-400"
                          style={{ fontFamily: "'DM Mono', monospace" }}
                        >
                          {item.amount}
                        </div>
                      </div>
                    </div>

                    {/* Category selector */}
                    {editingId === item.id ? (
                      <div className="flex gap-2 mb-3">
                        {CATEGORIES.map((cat) => (
                          <button
                            key={cat}
                            onClick={() => updateItemCategory(item.id, cat)}
                            className={`flex-1 px-2 py-1.5 rounded text-xs font-semibold transition-all border ${
                              item.category === cat
                                ? getCategoryColor(cat)
                                : "border-zinc-600 bg-zinc-800/50 text-zinc-400 hover:border-zinc-500"
                            }`}
                            style={{ fontFamily: "'DM Mono', monospace" }}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 mb-3">
                        <button
                          onClick={() => {
                            setEditingId(item.id);
                            setEditingCategory(item.category);
                          }}
                          className={`flex-1 px-3 py-1.5 rounded text-xs font-semibold transition-all border flex items-center justify-between ${getCategoryColor(
                            item.category
                          )}`}
                          style={{ fontFamily: "'DM Mono', monospace" }}
                        >
                          <span>{item.category}</span>
                          <Edit2 size={12} />
                        </button>
                      </div>
                    )}

                    {/* Barcode visualization */}
                    <div className="flex items-center gap-1 h-5 bg-black/40 rounded px-2">
                      {item.barcode.split("").map((digit, i) => (
                        <div
                          key={i}
                          className={`flex-1 h-full rounded-sm transition-all ${
                            parseInt(digit) % 2 === 0
                              ? "bg-amber-400"
                              : "bg-zinc-700"
                          }`}
                          style={{
                            animation:
                              activeScanIndex === index
                                ? `barcode-scan 0.8s ease-out ${i * 0.03}s`
                                : "none",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Summary stats */}
            {scannedItems.length > 0 && (
              <div className="mt-6 p-4 rounded-lg border border-amber-500/20 bg-amber-500/5">
                <div className="grid grid-cols-3 gap-4 text-center mb-4">
                  <div>
                    <div
                      className="text-2xl font-bold text-amber-400"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      {scannedItems.length}
                    </div>
                    <p
                      className="text-xs text-zinc-500 mt-1"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Receipts
                    </p>
                  </div>
                  <div>
                    <div
                      className="text-2xl font-bold text-green-400"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      100%
                    </div>
                    <p
                      className="text-xs text-zinc-500 mt-1"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Accuracy
                    </p>
                  </div>
                  <div>
                    <div
                      className="text-2xl font-bold text-blue-400"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      ~{Math.round((scannedItems.length * 1.5) / 1000 * 10) / 10}s
                    </div>
                    <p
                      className="text-xs text-zinc-500 mt-1"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Total Time
                    </p>
                  </div>
                </div>

                {/* Category breakdown */}
                <div className="space-y-2 pt-4 border-t border-amber-500/10">
                  {CATEGORIES.map((cat) => {
                    const count = scannedItems.filter(
                      (item) => item.category === cat
                    ).length;
                    const total = scannedItems.reduce((sum, item) => {
                      if (item.category === cat) {
                        return sum + parseFloat(item.amount.replace("$", ""));
                      }
                      return sum;
                    }, 0);
                    return (
                      <div key={cat} className="flex justify-between items-center">
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded border ${getCategoryColor(
                            cat
                          )}`}
                          style={{ fontFamily: "'DM Mono', monospace" }}
                        >
                          {cat}
                        </span>
                        <span
                          className="text-xs text-zinc-400"
                          style={{ fontFamily: "'DM Mono', monospace" }}
                        >
                          {count} items • ${total.toFixed(2)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes scan-line {
          0% {
            top: 0%;
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            top: 100%;
            opacity: 0;
          }
        }

        @keyframes barcode-scan {
          0% {
            opacity: 0;
            transform: scaleY(0.5);
          }
          100% {
            opacity: 1;
            transform: scaleY(1);
          }
        }
      `}</style>
    </section>
  );
}
