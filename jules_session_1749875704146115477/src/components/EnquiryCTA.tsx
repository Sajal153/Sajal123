"use client";

import React, { useState } from "react";
import { Send, CheckCircle, Award, Sparkles, ShieldCheck } from "lucide-react";

interface EnquiryCTAProps {
  title?: string;
  subtitle?: string;
  verticalDefault?: string;
  lightBg?: boolean;
}

export default function EnquiryCTA({
  title = "Begin Your Legacy Journey",
  subtitle = "Our private concierge matches your expectations with exquisite execution. Expect contact within 12 business hours.",
  verticalDefault = "Hotels",
  lightBg = false,
}: EnquiryCTAProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    vertical: verticalDefault,
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mimic API call
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <section className={`relative py-24 overflow-hidden border-t border-b border-brand-gold/15 ${
      lightBg ? "bg-brand-dark-wood" : "bg-[radial-gradient(ellipse_at_top,rgba(20,13,10,1),rgba(12,7,5,1))]"
    }`}>
      {/* Decorative hairline grid watermarks */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(201,162,39,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(201,162,39,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Form Context / Copy Side */}
          <div className="lg:col-span-5 space-y-6">
            <span className="font-cinzel text-xs font-bold tracking-[0.25em] text-brand-gold uppercase block">
              Private Concierge Registry
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-brand-gold-light leading-tight">
              {title}
            </h2>
            <p className="text-sm text-stone-300 leading-relaxed font-light">
              {subtitle}
            </p>

            <div className="space-y-4 pt-4 border-t border-brand-gold/10">
              <div className="flex items-start gap-3.5">
                <div className="mt-1 rounded-full bg-brand-gold/10 p-1.5 text-brand-gold">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-brand-gold-light uppercase">
                    Strict Confidentiality
                  </h4>
                  <p className="text-[11px] text-stone-400 mt-0.5">
                    Your preferences are treated with absolute discretion. No public list, ever.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="mt-1 rounded-full bg-brand-gold/10 p-1.5 text-brand-gold">
                  <Award size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-brand-gold-light uppercase">
                    Custom Itineraries & Bespoke Design
                  </h4>
                  <p className="text-[11px] text-stone-400 mt-0.5">
                    No template booking. Our team coordinates to your custom requests across multiple verticals.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actual Enquiry Form Side */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl border border-brand-gold/25 bg-brand-espresso/90 p-8 shadow-2xl backdrop-blur-md">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Sparkles size={100} className="text-brand-gold" />
              </div>

              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="rounded-full bg-brand-gold/10 p-4 text-brand-gold animate-bounce">
                    <CheckCircle size={44} />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-brand-gold-light">
                    Enquiry Registered
                  </h3>
                  <p className="text-xs text-stone-300 max-w-sm leading-relaxed font-light">
                    Thank you, <span className="font-semibold text-brand-gold">{formData.name}</span>. A private concierge officer has been dispatched to review your request regarding <span className="font-semibold text-brand-gold">{formData.vertical}</span>.
                  </p>
                  <p className="text-[10px] text-stone-500 italic mt-2">
                    Reference ID: CG-{Math.floor(Math.random() * 899999 + 100000)}
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 text-xs font-semibold text-brand-gold-light hover:text-brand-gold underline tracking-wider uppercase"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-stone-400">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Maharana Pratap"
                        className="w-full rounded-md border border-brand-gold/15 bg-brand-dark-wood/40 p-3 text-xs text-stone-200 placeholder-stone-600 outline-none transition-colors focus:border-brand-gold/50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-stone-400">
                        Select Vertical
                      </label>
                      <select
                        value={formData.vertical}
                        onChange={(e) => setFormData({ ...formData, vertical: e.target.value })}
                        className="w-full rounded-md border border-brand-gold/15 bg-brand-dark-wood p-3 text-xs text-stone-200 outline-none transition-colors focus:border-brand-gold/50"
                      >
                        <option value="Hotels">Hotels & Suites</option>
                        <option value="Resorts">Luxury Resorts</option>
                        <option value="Farmhouse">Imperial Farmhouses</option>
                        <option value="Tours, Travels & Fleet">Tours, Travels & Transport</option>
                        <option value="Real Estate">Real Estate Developments</option>
                        <option value="Private Office">Private Holding Office</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-stone-400">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@exclusive.com"
                        className="w-full rounded-md border border-brand-gold/15 bg-brand-dark-wood/40 p-3 text-xs text-stone-200 placeholder-stone-600 outline-none transition-colors focus:border-brand-gold/50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-stone-400">
                        Direct Phone (with code)
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 99999 88888"
                        className="w-full rounded-md border border-brand-gold/15 bg-brand-dark-wood/40 p-3 text-xs text-stone-200 placeholder-stone-600 outline-none transition-colors focus:border-brand-gold/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-stone-400">
                      Private Request Specifications
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your booking specifications, preferred dates, or real estate design requests..."
                      className="w-full rounded-md border border-brand-gold/15 bg-brand-dark-wood/40 p-3 text-xs text-stone-200 placeholder-stone-600 outline-none transition-colors focus:border-brand-gold/50 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-brand-gold px-6 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase text-brand-espresso transition-all duration-300 hover:bg-brand-gold-light disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-brand-espresso border-t-transparent" />
                        <span>Verifying Credentials...</span>
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Register Request</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
