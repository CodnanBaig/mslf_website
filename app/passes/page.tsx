"use client";

import Navigation from "@/components/sections/Navigation";
import Footer from "@/components/sections/Footer";
import PatternOverlay from "@/components/ui/PatternOverlay";
import Button from "@/components/ui/Button";
import { useMemo, useState } from "react";

type PassType = "single" | "all";

const PASS_PRICING: Record<PassType, { label: string; price: number; desc: string }> = {
  single: { label: "Single Day Pass", price: 100, desc: "Access for any one day of the festival" },
  all: { label: "All Days Pass", price: 400, desc: "Access to all festival days and experiences" },
};

export default function PassesPage() {
  const [passType, setPassType] = useState<PassType>("single");
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const total = useMemo(() => PASS_PRICING[passType].price * quantity, [passType, quantity]);

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-ivory">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-burgundy via-deep-maroon to-burgundy text-ivory pt-28 pb-20">
          <PatternOverlay pattern="paisley" opacity={0.08} className="text-gold" />
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl">
              <p className="font-heading text-lg uppercase tracking-[0.2em] text-gold mb-3">Passes</p>
              <h1 className="font-heading text-5xl md:text-6xl font-black mb-4">Get Your MSLF Passes</h1>
              <p className="font-body text-xl text-ivory/85 max-w-3xl">
                Choose a pass and complete the checkout preview to experience the full spectrum of Lucknowi heritage.
              </p>
              <div className="flex flex-wrap gap-3 mt-6 text-sm">
                <span className="px-3 py-1 border border-gold/60 text-ivory/80 rounded-none">Secure entry</span>
                <span className="px-3 py-1 border border-gold/60 text-ivory/80 rounded-none">No actual payment</span>
                <span className="px-3 py-1 border border-gold/60 text-ivory/80 rounded-none">Checkout preview</span>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing + Checkout */}
        <section className="relative py-20 bg-gradient-to-b from-ivory to-warm-beige">
          <PatternOverlay pattern="floral" opacity={0.02} />
          <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-10 relative z-10">
            {/* Pricing */}
            <div className="space-y-6">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-burgundy">Pass Options</h2>
              <p className="font-body text-foreground/70">
                Select a pass to proceed. Pricing shown for demonstration.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {Object.entries(PASS_PRICING).map(([key, pass]) => {
                  const active = passType === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setPassType(key as PassType)}
                      className={`text-left border-2 p-4 shadow-sm transition-all duration-200 ${
                        active
                          ? "border-gold bg-ivory"
                          : "border-gold/40 bg-white hover:border-gold hover:-translate-y-1"
                      }`}
                    >
                      <div className="font-heading text-xl text-burgundy mb-1">{pass.label}</div>
                      <div className="font-heading text-3xl font-bold text-burgundy mb-2">₹{pass.price}</div>
                      <p className="font-body text-sm text-foreground/70">{pass.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Checkout Preview Form */}
            <div className="bg-white border-4 border-gold shadow-2xl p-8 space-y-6">
              <div>
                <h3 className="font-heading text-2xl font-bold text-burgundy">Checkout Preview</h3>
                <p className="font-body text-sm text-foreground/60">
                  This is a demo—no real payment is processed.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <label className="space-y-2 text-sm">
                  <span className="font-heading text-burgundy">Name</span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-gold/50 px-3 py-2 bg-ivory focus:outline-none focus:border-gold"
                    placeholder="Your name"
                  />
                </label>
                <label className="space-y-2 text-sm">
                  <span className="font-heading text-burgundy">Email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-gold/50 px-3 py-2 bg-ivory focus:outline-none focus:border-gold"
                    placeholder="you@example.com"
                  />
                </label>
                <label className="space-y-2 text-sm">
                  <span className="font-heading text-burgundy">Phone</span>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full border border-gold/50 px-3 py-2 bg-ivory focus:outline-none focus:border-gold"
                    placeholder="+91 98xxxxxx"
                  />
                </label>
                <label className="space-y-2 text-sm">
                  <span className="font-heading text-burgundy">Quantity</span>
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full border border-gold/50 px-3 py-2 bg-ivory focus:outline-none focus:border-gold"
                  />
                </label>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="border-2 border-gold/50 p-4 bg-ivory">
                  <p className="font-heading text-lg text-burgundy mb-1">Selected Pass</p>
                  <p className="font-body text-sm text-foreground/70">{PASS_PRICING[passType].label}</p>
                </div>
                <div className="border-2 border-gold/50 p-4 bg-ivory">
                  <p className="font-heading text-lg text-burgundy mb-1">Total</p>
                  <p className="font-heading text-3xl font-bold text-burgundy">₹{total}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="primary" className="w-full sm:w-auto">
                  Proceed to Payment
                </Button>
                <Button variant="secondary" className="w-full sm:w-auto">
                  Save My Selection
                </Button>
              </div>

              <p className="font-body text-xs text-foreground/60">
                This checkout is for demonstration only. No payment will be taken.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

