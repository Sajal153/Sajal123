"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  ShieldCheck,
  Send,
  Phone,
  MessageCircle,
  MapPin,
  CheckCircle2,
  Sparkles,
  Building,
  User,
  Briefcase,
  FileText
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

function EnquiryForm() {
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") || "Dealer";
  const initialProduct = searchParams.get("product") || "";

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    city: "",
    state: "Madhya Pradesh",
    role: initialRole,
    experience: "",
    selectedProduct: initialProduct,
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful submission
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDF9] text-[#1A1615]">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#120D0A] to-[#261E1A] text-white py-14 border-b border-[#D97706]/30">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D97706]/20 border border-[#D97706]/40 text-[#F59E0B] text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} className="text-amber-300" />
            <span>Direct B2B Franchise & Distribution Channel</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white">
            Let&apos;s Talk Business
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 font-light max-w-xl mx-auto">
            Tell us about your trade market, business experience, and interested product categories. Our sales team will get back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* Main Form & Contact Section */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Form Column */}
          <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-stone-200 shadow-xl space-y-6">

            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#261E1A]">
                  Enquiry Submitted Successfully!
                </h3>
                <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.fullName}</strong>. Our Rasoi Raja regional sales manager will review your application for <strong>{formData.city}</strong> and call you back on <strong>{formData.phone}</strong> shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-[#120D0A] text-amber-300 font-bold text-xs uppercase rounded-lg hover:bg-stone-800 transition-colors"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-stone-200 pb-4">
                  <h3 className="font-serif text-xl font-bold text-[#261E1A] flex items-center gap-2">
                    <ShieldCheck size={20} className="text-[#D9381E]" />
                    <span>Business Partnership Form</span>
                  </h3>
                  <p className="text-xs text-stone-500 font-light mt-1">
                    Fill in your details below to receive wholesale trade rate cards and sample pouches.
                  </p>
                </div>

                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-stone-700 block">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Chandra Sharma"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 bg-[#FDFBF7] border border-stone-300 rounded-xl text-xs text-stone-900 focus:outline-none focus:border-[#D97706]"
                    />
                  </div>
                </div>

                {/* Phone & City */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase text-stone-700 block">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 bg-[#FDFBF7] border border-stone-300 rounded-xl text-xs text-stone-900 focus:outline-none focus:border-[#D97706]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase text-stone-700 block">
                      City / Market Town <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Indore, Ujjain, Bhopal"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 bg-[#FDFBF7] border border-stone-300 rounded-xl text-xs text-stone-900 focus:outline-none focus:border-[#D97706]"
                      />
                    </div>
                  </div>
                </div>

                {/* Partner Role */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-stone-700 block">
                    Interested As <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Briefcase size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 bg-[#FDFBF7] border border-stone-300 rounded-xl text-xs text-stone-900 focus:outline-none focus:border-[#D97706] cursor-pointer"
                    >
                      <option value="Dealer">Dealer (Territory Specific)</option>
                      <option value="Distributor">Distributor (Bulk Orders)</option>
                      <option value="Retailer">Retailer (Kirana / Supermarket)</option>
                      <option value="Investor / Business Partner">Investor / Business Partner</option>
                    </select>
                  </div>
                </div>

                {/* FMCG Experience */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-stone-700 block">
                    Prior FMCG / Spice Business Experience
                  </label>
                  <div className="relative">
                    <Building size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input
                      type="text"
                      placeholder="e.g. 5 Years in Grocery Wholesale & FMCG Distribution"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 bg-[#FDFBF7] border border-stone-300 rounded-xl text-xs text-stone-900 focus:outline-none focus:border-[#D97706]"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-stone-700 block">
                    Additional Message / Specific Requirements
                  </label>
                  <div className="relative">
                    <FileText size={16} className="absolute left-3.5 top-3 text-stone-400" />
                    <textarea
                      rows={3}
                      placeholder="Tell us about your distribution reach or target monthly order volume..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 bg-[#FDFBF7] border border-stone-300 rounded-xl text-xs text-stone-900 focus:outline-none focus:border-[#D97706]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#D9381E] to-[#D97706] hover:from-[#B91C1C] hover:to-[#B45309] text-white font-extrabold text-xs uppercase tracking-widest rounded-xl shadow-lg transition-all hover:scale-[1.01] flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  <span>Submit Partnership Enquiry</span>
                </button>
              </form>
            )}

          </div>

          {/* Right Direct Contact Info */}
          <div className="lg:col-span-5 space-y-8">

            <div className="p-8 rounded-2xl bg-[#120D0A] text-white border border-[#D97706]/30 shadow-2xl space-y-6">
              <span className="font-cinzel text-xs tracking-[0.25em] text-[#F59E0B] font-bold uppercase block">
                Direct Contact
              </span>
              <h3 className="font-serif text-2xl font-bold text-white">
                Prefer To Talk Directly?
              </h3>
              <p className="text-xs text-stone-300 font-light leading-relaxed">
                Connect directly with our Indore manufacturing and sales coordination unit for urgent order dispatch queries.
              </p>

              <div className="space-y-4 pt-2">

                <a
                  href="tel:+917000840249"
                  className="flex items-center gap-4 p-4 rounded-xl bg-stone-900 border border-stone-800 hover:border-amber-500/50 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-[#F59E0B] flex items-center justify-center group-hover:bg-[#D97706] group-hover:text-white transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-stone-400 font-bold uppercase">Call Sales Office</p>
                    <p className="text-sm font-extrabold text-white">+91 70008 40249</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/917000840249?text=Hello%20Rasoi%20Raja%2C%20I%20am%20interested%20in%20a%20business%20partnership%20opportunity."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 hover:border-emerald-500/60 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-emerald-400 font-bold uppercase">WhatsApp Desk</p>
                    <p className="text-sm font-extrabold text-white">+91 70008 40249</p>
                  </div>
                </a>

              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#D97706]/20 space-y-3 text-xs text-stone-700">
              <div className="flex items-center gap-2 font-serif font-bold text-[#261E1A] text-sm">
                <MapPin size={18} className="text-[#D9381E]" />
                <span>Indore Operating Address</span>
              </div>
              <p className="font-light leading-relaxed">
                Fix Rate, Indore, Madhya Pradesh, India.
              </p>
              <p className="text-[11px] text-stone-500">
                FSSAI Registration & Spice Powder Production Facility.
              </p>
            </div>

          </div>

        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default function EnquiryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FFFDF9] flex items-center justify-center">Loading enquiry portal...</div>}>
      <EnquiryForm />
    </Suspense>
  );
}
