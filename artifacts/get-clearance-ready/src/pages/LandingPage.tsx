import { useLocation } from "wouter";
import { Shield, AlertCircle, CheckCircle, XCircle, Star } from "lucide-react";

export default function LandingPage() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0a1628" }}>
      {/* Header */}
      <header className="border-b border-white/10" style={{ backgroundColor: "#0d1f3c" }}>
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "#bf0a30" }}>
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-white text-lg leading-tight">Get Clearance Ready</div>
              <div className="text-xs" style={{ color: "#9ab4d6" }}>Step-by-Step Guidance</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm" style={{ color: "#9ab4d6" }}>
            <Shield className="w-4 h-4" />
            <span>Educational Information Only</span>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="text-center py-6 px-4" style={{ backgroundColor: "#bf0a30" }}>
        <p className="font-semibold text-white text-sm md:text-base">
          Expert guidance you can trust — delivering clarity, confidence and results
        </p>
      </div>

      {/* Main Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            Step-by-Step Guidance to Navigate<br className="hidden md:block" />
            <span style={{ color: "#bf0a30" }}> Complex Processes with Confidence</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto" style={{ color: "#9ab4d6" }}>
            Clear, simple instruction designed to help you avoid mistakes, reduce stress,
            and understand exactly what to expect.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Left: Problem Box */}
          <div className="rounded-xl border p-6 md:p-8" style={{ backgroundColor: "#0d1f3c", borderColor: "#1e3a5f" }}>
            <div className="flex items-center gap-3 mb-6">
              <AlertCircle className="w-6 h-6 flex-shrink-0" style={{ color: "#bf0a30" }} />
              <h2 className="text-xl font-bold text-white">Trying to figure everything out on your own can feel overwhelming.</h2>
            </div>

            <div className="space-y-4 mb-8">
              {[
                "Instructions can be confusing",
                "It's easy to make mistakes without realizing it",
                "You may not know what to expect",
                "Small errors can create unnecessary delays",
                "Conflicting information makes every step harder",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#bf0a30" }} />
                  <span style={{ color: "#c8d8ea" }}>{item}</span>
                </div>
              ))}
            </div>

            <div className="border-t pt-6" style={{ borderColor: "#1e3a5f" }}>
              <p className="font-semibold text-white mb-4">There Is a Clearer Path</p>
              <p style={{ color: "#9ab4d6" }} className="text-sm leading-relaxed">
                Our educational resources organize publicly available information into straightforward, 
                sequential guidance. Whether you prefer to learn independently at your own pace or want 
                personalized support, we offer exactly the level of help you need.
              </p>
              <div className="mt-4 space-y-2">
                {[
                  "Step-by-step guidance in plain language",
                  "Common mistakes and how to avoid them",
                  "What to expect throughout the process",
                  "Practical tips based on real-world experience",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: "#4ade80" }} />
                    <span style={{ color: "#c8d8ea" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Purchase Box */}
          <div className="rounded-xl border-2 shadow-2xl overflow-hidden" style={{ backgroundColor: "#0d1f3c", borderColor: "#bf0a30" }}>
            {/* Box Header */}
            <div className="px-6 py-4 text-center" style={{ backgroundColor: "#bf0a30" }}>
              <p className="text-white text-sm font-semibold uppercase tracking-wide">Instant Access</p>
            </div>

            <div className="p-6 md:p-8">
              <h3 className="text-2xl font-bold text-white mb-2">SF-86 Instructional Video</h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-extrabold" style={{ color: "#bf0a30" }}>$99</span>
                <span style={{ color: "#9ab4d6" }}>one-time</span>
              </div>

              <p className="text-sm mb-6 leading-relaxed" style={{ color: "#9ab4d6" }}>
                A step-by-step instructional video based on publicly available information to help you 
                understand and complete your SF-86 with confidence. Clear language. Practical steps.
              </p>

              <div className="space-y-3 mb-6">
                {[
                  "Full video walkthrough — clear explanations in simple language",
                  "Common mistakes and how to avoid them",
                  "Key insights to help you move forward confidently",
                  "Instant access — watch at your own pace",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#4ade80" }} />
                    <span style={{ color: "#c8d8ea" }}>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mb-4 text-center text-sm font-medium" style={{ color: "#9ab4d6" }}>
                Instant access. Watch at your own pace.
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full py-4 px-6 rounded-lg font-bold text-white text-lg transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{ backgroundColor: "#bf0a30" }}
              >
                Purchase Instructional Video — $99
              </button>

              {/* Compliance */}
              <div className="mt-5 rounded-lg p-4 space-y-2 border" style={{ backgroundColor: "#0a1628", borderColor: "#1e3a5f" }}>
                <p className="text-xs font-bold text-center" style={{ color: "#e07b7b" }}>NO REFUNDS. This is a digital product.</p>
                <p className="text-xs text-center" style={{ color: "#9ab4d6" }}>Not affiliated with any government agency.</p>
                <p className="text-xs text-center" style={{ color: "#9ab4d6" }}>No guarantees of outcome.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Does This Sound Familiar */}
      <section className="py-16 px-4" style={{ backgroundColor: "#0d1f3c" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Does This Sound Familiar?</h2>
            <p style={{ color: "#9ab4d6" }} className="max-w-2xl mx-auto">
              Many people preparing for the clearance process face the same obstacles. You're not alone — and there's a better way forward.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Overwhelming Complexity",
                body: "The clearance process involves many forms, timelines, and requirements. It can be hard to know where to start or what to prioritize.",
              },
              {
                title: "Conflicting Information",
                body: "Online searches return contradictory advice. Without reliable guidance, it's easy to second-guess every step.",
              },
              {
                title: "Fear of Costly Mistakes",
                body: "Errors in documentation or missed deadlines can lead to delays or complications that set you back significantly.",
              },
              {
                title: "No Clear Roadmap",
                body: "Most people go through this without a structured plan, spending unnecessary time and energy on trial and error.",
              },
            ].map((card, i) => (
              <div key={i} className="rounded-xl p-6 border" style={{ backgroundColor: "#0a1628", borderColor: "#1e3a5f" }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: "#bf0a30" }}>
                  <AlertCircle className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-white mb-2">{card.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#9ab4d6" }}>{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 text-center" style={{ backgroundColor: "#0a1628" }}>
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4">Get the clarity and confidence you need to move forward the right way.</h2>
          <p className="mb-8" style={{ color: "#9ab4d6" }}>
            This educational system is designed to simplify the process and give you clarity. 
            Everything is broken down into easy-to-follow steps so you can move forward with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/checkout")}
              className="px-8 py-4 rounded-lg font-bold text-white text-lg transition-all hover:opacity-90"
              style={{ backgroundColor: "#bf0a30" }}
            >
              Get the Instructional Video — $99
            </button>
            <button
              onClick={() => navigate("/upsell")}
              className="px-8 py-4 rounded-lg font-bold text-white text-lg transition-all hover:opacity-90 border-2"
              style={{ borderColor: "#2c4a7a", backgroundColor: "#0d1f3c" }}
            >
              Book a Consultation — $300
            </button>
          </div>
        </div>
      </section>

      {/* Trust Footer */}
      <footer className="py-8 px-4 border-t text-center" style={{ borderColor: "#1e3a5f", backgroundColor: "#0d1f3c" }}>
        <div className="max-w-4xl mx-auto space-y-2">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Star className="w-4 h-4" style={{ color: "#bf0a30" }} />
            <span className="font-semibold text-white text-sm">Educational Information Only</span>
            <Star className="w-4 h-4" style={{ color: "#bf0a30" }} />
          </div>
          <p className="text-xs" style={{ color: "#9ab4d6" }}>
            This website provides educational information only and is not affiliated with any government agency.
          </p>
          <p className="text-xs" style={{ color: "#9ab4d6" }}>
            No guarantees of outcome. This content is for informational purposes only.
          </p>
        </div>
      </footer>
    </div>
  );
}
