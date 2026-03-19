import { useLocation } from "wouter";
import { CheckCircle, Mail, Play, Shield } from "lucide-react";

export default function ConfirmationPage() {
  const [location] = useLocation();
  const isConsultation = location.includes("consultation");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16" style={{ backgroundColor: "#0a1628" }}>
      <div className="max-w-xl w-full text-center">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full flex items-center justify-center shadow-2xl" style={{ backgroundColor: "#bf0a30" }}>
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
        </div>

        {isConsultation ? (
          <>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              You're All Set!
            </h1>
            <p className="text-lg mb-2" style={{ color: "#9ab4d6" }}>
              Your consultation has been booked and you have access to the instructional video.
            </p>
          </>
        ) : (
          <>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              Purchase Complete!
            </h1>
            <p className="text-lg mb-2" style={{ color: "#9ab4d6" }}>
              You now have access to the SF-86 Instructional Video.
            </p>
          </>
        )}

        <p className="mb-8" style={{ color: "#4a6080" }}>
          A confirmation email with your access details has been sent to your email address.
        </p>

        {/* Cards */}
        <div className="space-y-4 mb-8 text-left">
          <div className="rounded-xl border p-5 flex items-start gap-4" style={{ backgroundColor: "#0d1f3c", borderColor: "#1e3a5f" }}>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#bf0a30" }}>
              <Play className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-white mb-1">SF-86 Instructional Video</p>
              <p className="text-sm" style={{ color: "#9ab4d6" }}>
                Check your email for your access link. You can watch at any time, at your own pace.
              </p>
            </div>
          </div>

          {isConsultation && (
            <div className="rounded-xl border p-5 flex items-start gap-4" style={{ backgroundColor: "#0d1f3c", borderColor: "#1e3a5f" }}>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#bf0a30" }}>
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-white mb-1">1-on-1 Consultation</p>
                <p className="text-sm" style={{ color: "#9ab4d6" }}>
                  You'll receive a scheduling link via email to book your one-hour session at a time that works for you.
                </p>
              </div>
            </div>
          )}

          <div className="rounded-xl border p-5 flex items-start gap-4" style={{ backgroundColor: "#0d1f3c", borderColor: "#1e3a5f" }}>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#0a1628", border: "1px solid #1e3a5f" }}>
              <Mail className="w-5 h-5" style={{ color: "#9ab4d6" }} />
            </div>
            <div>
              <p className="font-bold text-white mb-1">Check Your Email</p>
              <p className="text-sm" style={{ color: "#9ab4d6" }}>
                Your purchase receipt and access instructions are on their way. Check your spam folder if you don't see it within a few minutes.
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="rounded-lg border p-4 text-xs text-center space-y-1" style={{ backgroundColor: "#0d1f3c", borderColor: "#1e3a5f" }}>
          <p style={{ color: "#9ab4d6" }}>This purchase is for educational purposes only.</p>
          <p style={{ color: "#9ab4d6" }}>Not affiliated with any government agency. No guarantees of outcome.</p>
          <p className="font-semibold" style={{ color: "#e07b7b" }}>NO REFUNDS — Digital Product</p>
        </div>
      </div>
    </div>
  );
}
