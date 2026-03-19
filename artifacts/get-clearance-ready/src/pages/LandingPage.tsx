import { useLocation } from "wouter";
import { Shield, AlertCircle, CheckCircle, XCircle, Star, HelpCircle, ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "Do I have to list every job, even short ones?",
    a: "Yes. You must list all employment for the required timeframe (usually 10 years, or since age 18 depending on the section). People often worry about temporary jobs, part-time jobs, self-employment, and jobs they quit quickly. All of these must be listed. If there are gaps, they must be explained in the unemployment section.",
    bullets: ["Temporary jobs", "Part-time jobs", "Self-employment", "Jobs you quit quickly"],
  },
  {
    q: "What if I can't remember exact dates?",
    a: "Approximate dates are acceptable if you truly cannot remember. Best practice is to use month/year estimates and add a note like: \"Dates are approximate.\" Investigators can verify through records later.",
    bullets: ["Use month/year estimates", "Add a note: \"Dates are approximate\"", "Investigators can verify through records later"],
  },
  {
    q: "Do I have to list every address I've lived at?",
    a: "Yes — every residence during the required period (usually 10 years). Common confusion comes from college dorms, temporary stays longer than 90 days, military housing, and living with family. If you stayed somewhere more than 90 days, it must usually be listed.",
    bullets: ["College dorms", "Temporary stays longer than 90 days", "Military housing", "Living with family"],
  },
  {
    q: "Who can I list as someone who knew me at that address?",
    a: "The verifier must know you lived there, must not be a relative, and should ideally be a neighbor, roommate, landlord, or friend. People often ask if coworkers count — yes, if they can confirm your residence.",
    bullets: ["Must know you lived there", "Cannot be a relative", "Neighbor, roommate, landlord, or friend preferred", "Coworkers count if they can confirm residence"],
  },
  {
    q: "Do I have to list foreign travel?",
    a: "Yes. All foreign travel outside the U.S. during the reporting period must be listed unless it falls under certain official government travel categories. This includes cruises that stopped in foreign ports, Mexico or Canada day trips, and work travel abroad — most of these still must be listed.",
    bullets: ["Cruises that stopped in foreign ports", "Mexico or Canada day trips", "Work travel abroad"],
  },
  {
    q: "Do I have to list marijuana use even if it's legal in my state?",
    a: "Yes. Federal clearance rules follow federal law, not state law. Marijuana is still illegal federally. You must disclose marijuana use, drug experimentation, and misuse of prescription drugs. Honesty is far more important than the conduct itself.",
    bullets: ["Marijuana use", "Drug experimentation", "Misuse of prescription drugs"],
  },
  {
    q: "What counts as 'close and continuing contact' with a foreign national?",
    a: "This question confuses many people. It generally includes close friends, romantic partners, regular communication, and business partners. It usually does NOT include casual acquaintances, store clerks, or one-time interactions.",
    bullets: ["Close friends and romantic partners", "Regular communication", "Business partners", "NOT casual acquaintances or one-time interactions"],
  },
  {
    q: "What if I had financial problems but fixed them?",
    a: "They should still be reported if they meet the criteria. Examples include collections, charged-off debt, tax liens, and bankruptcy. However, resolved issues often mitigate concerns, especially if payment plans exist, debts were paid, or the issue is old.",
    bullets: ["Collections", "Charged-off debt", "Tax liens", "Bankruptcy — even if resolved"],
  },
  {
    q: "Do I have to list arrests if charges were dropped?",
    a: "Yes. The SF-86 asks about arrests and charges, not just convictions. You must report arrests, citations, and court appearances — except for certain minor traffic offenses under the reporting threshold.",
    bullets: ["Arrests", "Citations", "Court appearances", "Exception: certain minor traffic offenses"],
  },
  {
    q: "What if I forgot something after submitting the form?",
    a: "You should notify the investigator during the interview or contact your security officer. Adding information later is not a problem — investigators expect corrections. The key is not trying to hide information.",
    bullets: ["Notify the investigator during the interview", "Or contact your security officer", "Corrections are expected and accepted"],
  },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="rounded-xl border overflow-hidden transition-all duration-200"
      style={{ backgroundColor: "#0d1f3c", borderColor: open ? "#bf0a30" : "#1e3a5f" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 p-5 text-left"
      >
        <div className="flex items-start gap-3">
          <span
            className="text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ backgroundColor: "#bf0a30", color: "white" }}
          >
            {index + 1}
          </span>
          <span className="font-semibold text-white">{faq.q}</span>
        </div>
        <ChevronDown
          className="w-5 h-5 flex-shrink-0 transition-transform duration-200"
          style={{ color: "#9ab4d6", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 border-t" style={{ borderColor: "#1e3a5f" }}>
          <p className="mt-4 mb-3 leading-relaxed text-sm" style={{ color: "#c8d8ea" }}>{faq.a}</p>
          <ul className="space-y-1.5">
            {faq.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#4ade80" }} />
                <span style={{ color: "#9ab4d6" }}>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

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

      {/* Trust Banner */}
      <div className="text-center py-3 px-4" style={{ backgroundColor: "#bf0a30" }}>
        <p className="font-semibold text-white text-sm md:text-base">
          Expert guidance you can trust — delivering clarity, confidence and results
        </p>
      </div>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: "#bf0a30" }}>SF-86 Instructional Video Guide</p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-5">
            Confused About Your SF-86?<br />
            <span style={{ color: "#bf0a30" }}>Get Clear. Get Confident. Get It Done Right.</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto" style={{ color: "#9ab4d6" }}>
            Step-by-step video guidance using publicly available information to help you complete your SF-86 clearly and accurately.
          </p>
        </div>

        {/* Disclaimer note */}
        <div className="max-w-3xl mx-auto mb-12 rounded-lg border px-5 py-4 text-center" style={{ backgroundColor: "#0d1f3c", borderColor: "#1e3a5f" }}>
          <p className="text-sm" style={{ color: "#9ab4d6" }}>
            <span className="font-semibold text-white">Note: </span>
            This service provides general guidance to help applicants organize information before completing the SF-86. We are not affiliated with the U.S. Government and do not influence clearance decisions.
          </p>
        </div>

        {/* Two-column: Problem + Purchase */}
        <div className="grid md:grid-cols-2 gap-8 items-start">

          {/* Left: Problem Box */}
          <div className="rounded-xl border p-6 md:p-8" style={{ backgroundColor: "#0d1f3c", borderColor: "#1e3a5f" }}>
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle className="w-6 h-6 flex-shrink-0" style={{ color: "#bf0a30" }} />
              <h2 className="text-xl font-bold text-white">Confused About Your SF-86?</h2>
            </div>
            <p className="text-sm mb-6" style={{ color: "#9ab4d6" }}>
              The SF-86 is detailed, time-consuming, and easy to get wrong. Mistakes and unclear answers can slow everything down.
            </p>

            <div className="space-y-3 mb-8">
              {[
                "Not sure how to answer certain questions",
                "Worried about making mistakes",
                "Second-guessing your responses",
                "Confused about what information is required",
                "Concerned about delays from small errors",
                "Don't know what to do if you forgot something",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#bf0a30" }} />
                  <span style={{ color: "#c8d8ea" }}>{item}</span>
                </div>
              ))}
            </div>

            <div className="border-t pt-6" style={{ borderColor: "#1e3a5f" }}>
              <p className="font-bold text-white mb-3">The Solution</p>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "#9ab4d6" }}>
                Our educational system is designed to simplify the process and give you clarity. 
                Everything is broken down into easy-to-follow steps using publicly available information 
                so you can move forward with confidence.
              </p>
              <div className="space-y-2">
                {[
                  "Step-by-step video guidance explained in plain language",
                  "Clear explanation of each section",
                  "Common mistakes and how to avoid them",
                  "Designed using publicly available information",
                  "Watch anytime at your own pace",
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
          <div className="rounded-xl border-2 shadow-2xl overflow-hidden sticky top-6" style={{ backgroundColor: "#0d1f3c", borderColor: "#bf0a30" }}>
            <div className="px-6 py-4 text-center" style={{ backgroundColor: "#bf0a30" }}>
              <p className="text-white text-sm font-bold uppercase tracking-wide">🎥 Instant Access</p>
            </div>

            <div className="p-6 md:p-8">
              <h3 className="text-2xl font-bold text-white mb-1">SF-86 Instructional Video Guide</h3>
              <div className="flex items-baseline gap-2 mb-5">
                <span className="text-5xl font-extrabold" style={{ color: "#bf0a30" }}>$99</span>
                <span style={{ color: "#9ab4d6" }}>one-time payment</span>
              </div>

              <div className="space-y-3 mb-6">
                {[
                  "Step-by-step video guidance",
                  "Clear explanation of each section",
                  "Designed using publicly available information",
                  "Watch anytime at your own pace",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#4ade80" }} />
                    <span style={{ color: "#c8d8ea" }}>{item}</span>
                  </div>
                ))}
              </div>

              <p className="text-center text-sm font-semibold mb-4 italic" style={{ color: "#9ab4d6" }}>
                "Get it done right the first time — without second-guessing."
              </p>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full py-4 px-6 rounded-lg font-bold text-white text-xl transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{ backgroundColor: "#bf0a30" }}
              >
                🎥 BUY THE VIDEO NOW
              </button>

              <p className="text-center text-xs mt-2 mb-5" style={{ color: "#9ab4d6" }}>
                Instant access immediately after purchase
              </p>

              <div className="rounded-lg p-4 space-y-1.5 border" style={{ backgroundColor: "#0a1628", borderColor: "#1e3a5f" }}>
                <p className="text-xs font-bold text-center" style={{ color: "#e07b7b" }}>NO REFUNDS — All purchases are non-refundable.</p>
                <p className="text-xs text-center" style={{ color: "#9ab4d6" }}>Not affiliated with any government agency.</p>
                <p className="text-xs text-center" style={{ color: "#9ab4d6" }}>Purchase does not guarantee any specific outcome.</p>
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

      {/* FAQ Section */}
      <section className="py-16 px-4" style={{ backgroundColor: "#0a1628" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4" style={{ backgroundColor: "#0d1f3c", color: "#9ab4d6", border: "1px solid #1e3a5f" }}>
              <HelpCircle className="w-4 h-4" style={{ color: "#bf0a30" }} />
              Commonly Asked Questions
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Questions People Ask Before Completing the SF-86</h2>
            <p style={{ color: "#9ab4d6" }} className="max-w-xl mx-auto">
              These are the most common questions — and the answers most people can't easily find. Our video guide addresses all of them.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 px-4" style={{ backgroundColor: "#0d1f3c" }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Get the Clarity and Confidence You Need
          </h2>
          <p className="text-lg mb-2" style={{ color: "#9ab4d6" }}>
            Everything is broken down into easy-to-follow steps so you can move forward the right way.
          </p>
          <p className="text-sm mb-8 italic" style={{ color: "#9ab4d6" }}>
            "Get it done right the first time — without second-guessing."
          </p>
          <button
            onClick={() => navigate("/checkout")}
            className="w-full max-w-md mx-auto block py-5 px-6 rounded-lg font-bold text-white text-xl transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: "#bf0a30" }}
          >
            🎥 BUY THE VIDEO NOW — $99
          </button>
          <p className="text-xs mt-3" style={{ color: "#4a6080" }}>Instant access • Watch anytime</p>
        </div>
      </section>

      {/* Footer Disclaimer */}
      <footer className="py-10 px-4 border-t text-center" style={{ borderColor: "#1e3a5f", backgroundColor: "#0a1628" }}>
        <div className="max-w-3xl mx-auto space-y-2">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Star className="w-4 h-4" style={{ color: "#bf0a30" }} />
            <span className="font-semibold text-white text-sm">Get Clearance Ready</span>
            <Star className="w-4 h-4" style={{ color: "#bf0a30" }} />
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "#9ab4d6" }}>
            <span className="font-semibold">Disclaimer:</span> This product is for educational purposes only and is based solely on publicly available information.
            It does not provide legal advice or official government guidance. This product is not affiliated with any government agency.
            Purchase does not guarantee any specific outcome.
          </p>
          <p className="text-xs font-semibold" style={{ color: "#e07b7b" }}>
            Refund Policy: All purchases are non-refundable.
          </p>
        </div>
      </footer>
    </div>
  );
}
