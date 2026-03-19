import { useState } from "react";
import { useLocation } from "wouter";
import { Shield, CheckCircle, Clock, ChevronRight } from "lucide-react";

export default function UpsellPage() {
  const [, navigate] = useLocation();
  const [loading, setLoading] = useState(false);

  function handleBook() {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/confirmation?type=consultation");
    }, 1200);
  }

  function handleSkip() {
    navigate("/confirmation");
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#0a1628" }}>
      {/* Urgency bar */}
      <div className="text-center py-3 text-sm font-semibold text-white" style={{ backgroundColor: "#bf0a30" }}>
        Limited availability for consultations. Secure your spot today.
      </div>

      <div className="flex-1 max-w-2xl mx-auto w-full px-4 py-12">

        {/* Purchase confirmed badge */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6" style={{ backgroundColor: "#0d1f3c", color: "#4ade80", border: "1px solid #1e3a5f" }}>
            <CheckCircle className="w-4 h-4" />
            Your Video Access Is Ready ✅
          </div>

          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "#bf0a30" }}>
              <Shield className="w-6 h-6 text-white" />
            </div>
          </div>

          <p className="text-sm font-semibold mb-3" style={{ color: "#9ab4d6" }}>Before you go…</p>

          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Want Additional Guidance to Help You Complete Your SF-86 with Confidence?
          </h1>

          <p className="text-base leading-relaxed" style={{ color: "#9ab4d6" }}>
            If you'd like extra support, you can book a one-on-one consultation to walk through general questions 
            and help you better understand how to approach your SF-86 using publicly available information.
          </p>
        </div>

        {/* Offer Box */}
        <div className="rounded-xl border-2 overflow-hidden shadow-2xl mb-6" style={{ backgroundColor: "#0d1f3c", borderColor: "#bf0a30" }}>
          <div className="px-6 py-4 text-center" style={{ backgroundColor: "#bf0a30" }}>
            <p className="text-white font-bold uppercase tracking-wide text-sm">Special One-Time Offer</p>
          </div>

          <div className="p-6 md:p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-white">1-on-1 Consultation</h2>
              <div className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: "#bf0a30", color: "white" }}>
                <Clock className="w-3 h-3" />
                1 Hour
              </div>
            </div>

            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-5xl font-extrabold" style={{ color: "#bf0a30" }}>$300</span>
              <span style={{ color: "#9ab4d6" }}>/ session</span>
            </div>

            <div className="space-y-3 mb-8">
              {[
                "Get clarity on sections you're unsure about",
                "Ask general questions about completing your form",
                "Reduce confusion and second-guessing",
                "Feel more confident before submitting",
                "Private one-on-one session tailored to your situation",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#4ade80" }} />
                  <span style={{ color: "#c8d8ea" }}>{item}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handleBook}
              disabled={loading}
              className="w-full py-4 px-6 rounded-lg font-bold text-white text-lg transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-60 flex items-center justify-center gap-2"
              style={{ backgroundColor: "#bf0a30" }}
            >
              {loading ? "Processing..." : (
                <>
                  📞 YES — BOOK MY CONSULTATION ($300)
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>

            <div className="mt-4 rounded-lg p-3 border text-center" style={{ backgroundColor: "#0a1628", borderColor: "#1e3a5f" }}>
              <p className="text-xs" style={{ color: "#9ab4d6" }}>
                <span className="font-semibold">Disclaimer:</span> This consultation is for educational purposes only and is based on publicly available information. 
                It does not provide legal advice or official government guidance. No specific outcomes can be guaranteed.
              </p>
            </div>
          </div>
        </div>

        {/* Decline — small and subtle */}
        <div className="text-center">
          <button
            onClick={handleSkip}
            className="text-sm transition-colors hover:opacity-70"
            style={{ color: "#4a6080" }}
          >
            No thanks, I'll continue with the video
          </button>
        </div>
      </div>

      <footer className="py-4 text-center text-xs" style={{ color: "#4a6080", borderTop: "1px solid #1e3a5f" }}>
        This website provides educational information only and is not affiliated with any government agency.
      </footer>
    </div>
  );
}
