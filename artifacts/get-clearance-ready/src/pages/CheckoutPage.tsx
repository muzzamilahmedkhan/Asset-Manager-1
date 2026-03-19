import { useState } from "react";
import { useLocation } from "wouter";
import { Shield, Lock, ArrowLeft, CheckCircle } from "lucide-react";

export default function CheckoutPage() {
  const [, navigate] = useLocation();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // Simulate payment processing — in production, integrate Stripe here
    setTimeout(() => {
      setLoading(false);
      navigate("/upsell");
    }, 1500);
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0a1628" }}>
      {/* Header */}
      <header className="border-b border-white/10" style={{ backgroundColor: "#0d1f3c" }}>
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-sm transition-colors hover:opacity-80"
            style={{ color: "#9ab4d6" }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4" style={{ color: "#4ade80" }} />
            <span className="text-sm font-medium text-white">Secure Checkout</span>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-8 text-sm">
          <span className="font-semibold" style={{ color: "#bf0a30" }}>1. Your Info</span>
          <span style={{ color: "#1e3a5f" }}>→</span>
          <span style={{ color: "#9ab4d6" }}>2. Payment</span>
          <span style={{ color: "#1e3a5f" }}>→</span>
          <span style={{ color: "#9ab4d6" }}>3. Access</span>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Form */}
          <div className="md:col-span-3">
            <div className="rounded-xl border p-6 md:p-8" style={{ backgroundColor: "#0d1f3c", borderColor: "#1e3a5f" }}>
              <h1 className="text-2xl font-bold text-white mb-6">Complete Your Purchase</h1>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: "#9ab4d6" }}>Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    required
                    placeholder="John Smith"
                    className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-500 border focus:outline-none focus:ring-2 transition-all"
                    style={{
                      backgroundColor: "#0a1628",
                      borderColor: "#1e3a5f",
                      focusRingColor: "#bf0a30",
                    }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: "#9ab4d6" }}>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-500 border focus:outline-none focus:ring-2 transition-all"
                    style={{ backgroundColor: "#0a1628", borderColor: "#1e3a5f" }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: "#9ab4d6" }}>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    placeholder="(555) 000-0000"
                    className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-500 border focus:outline-none focus:ring-2 transition-all"
                    style={{ backgroundColor: "#0a1628", borderColor: "#1e3a5f" }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: "#9ab4d6" }}>Street Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    required
                    placeholder="123 Main Street"
                    className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-500 border focus:outline-none focus:ring-2 transition-all"
                    style={{ backgroundColor: "#0a1628", borderColor: "#1e3a5f" }}
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-1">
                    <label className="block text-sm font-medium mb-1" style={{ color: "#9ab4d6" }}>City *</label>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      required
                      placeholder="City"
                      className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-500 border focus:outline-none transition-all"
                      style={{ backgroundColor: "#0a1628", borderColor: "#1e3a5f" }}
                    />
                  </div>
                  <div className="col-span-1">
                    <label className="block text-sm font-medium mb-1" style={{ color: "#9ab4d6" }}>State *</label>
                    <input
                      type="text"
                      name="state"
                      value={form.state}
                      onChange={handleChange}
                      required
                      placeholder="VA"
                      maxLength={2}
                      className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-500 border focus:outline-none transition-all"
                      style={{ backgroundColor: "#0a1628", borderColor: "#1e3a5f" }}
                    />
                  </div>
                  <div className="col-span-1">
                    <label className="block text-sm font-medium mb-1" style={{ color: "#9ab4d6" }}>ZIP *</label>
                    <input
                      type="text"
                      name="zip"
                      value={form.zip}
                      onChange={handleChange}
                      required
                      placeholder="22301"
                      className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-500 border focus:outline-none transition-all"
                      style={{ backgroundColor: "#0a1628", borderColor: "#1e3a5f" }}
                    />
                  </div>
                </div>

                {/* Payment placeholder */}
                <div className="rounded-lg border-2 border-dashed p-4 text-center mt-4" style={{ borderColor: "#1e3a5f" }}>
                  <Lock className="w-5 h-5 mx-auto mb-2" style={{ color: "#9ab4d6" }} />
                  <p className="text-sm font-medium" style={{ color: "#9ab4d6" }}>Secure Payment via Stripe</p>
                  <p className="text-xs mt-1" style={{ color: "#4a6080" }}>Card details collected securely at checkout</p>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 rounded-lg font-bold text-white text-lg transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-60"
                  style={{ backgroundColor: "#bf0a30" }}
                >
                  {loading ? "Processing..." : "Complete Purchase — $99"}
                </button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="md:col-span-2">
            <div className="rounded-xl border p-6 sticky top-6" style={{ backgroundColor: "#0d1f3c", borderColor: "#1e3a5f" }}>
              <h2 className="font-bold text-white mb-4">Order Summary</h2>

              <div className="flex items-start gap-3 mb-4 pb-4 border-b" style={{ borderColor: "#1e3a5f" }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#bf0a30" }}>
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">SF-86 Instructional Video</p>
                  <p className="text-xs mt-1" style={{ color: "#9ab4d6" }}>Step-by-step educational video guide</p>
                </div>
              </div>

              <div className="space-y-2 mb-4 pb-4 border-b" style={{ borderColor: "#1e3a5f" }}>
                <div className="flex justify-between text-sm">
                  <span style={{ color: "#9ab4d6" }}>Subtotal</span>
                  <span className="text-white">$99.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: "#9ab4d6" }}>Tax</span>
                  <span className="text-white">$0.00</span>
                </div>
              </div>

              <div className="flex justify-between font-bold">
                <span className="text-white">Total</span>
                <span style={{ color: "#bf0a30" }}>$99.00</span>
              </div>

              <div className="mt-5 space-y-2">
                {[
                  "Instant digital access",
                  "Watch at your own pace",
                  "Educational purposes only",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#4ade80" }} />
                    <span style={{ color: "#9ab4d6" }}>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t text-xs space-y-1 text-center" style={{ borderColor: "#1e3a5f" }}>
                <p className="font-bold" style={{ color: "#e07b7b" }}>NO REFUNDS — Digital Product</p>
                <p style={{ color: "#9ab4d6" }}>Not affiliated with any government agency</p>
                <p style={{ color: "#9ab4d6" }}>No guarantees of outcome</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
