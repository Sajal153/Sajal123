"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  TrendingUp,
  Building2,
  Phone,
  MessageCircle,
  MapPin,
  Sparkles,
  CheckCircle2,
  Users
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function About() {
  const brandValues = [
    {
      title: "Village-Authentic Recipes",
      desc: "Our blends mimic traditional Indian home mortar grinding, capturing essential spice oils without overheating or stripping flavor.",
    },
    {
      title: "Fixed-Rate Packaging Model",
      desc: "Revolutionizing retail with affordable ₹10 pouch options that allow high volume turnover for Kirana store partners.",
    },
    {
      title: "Zero Adulteration Pledge",
      desc: "All raw turmeric, chillies, coriander, and bay leaves are sourced, cleaned, and ground under strict quality supervision in Indore.",
    },
    {
      title: "Dealer-Centric Support",
      desc: "We prioritize long-term profitability, reliable stock delivery schedules, and territorial sales protection for our partners.",
    },
  ];

  const credibility = [
    {
      label: "FSSAI Certified",
      value: "100% Compliant",
      desc: "Adheres to rigorous food safety & purity guidelines.",
      icon: ShieldCheck,
    },
    {
      label: "Product Portfolio",
      value: "16+ Active SKUs",
      desc: "Spanning specialty masalas to daily kitchen powders.",
      icon: Award,
    },
    {
      label: "Verified Marketplace",
      value: "IndiaMART Verified",
      desc: "Top trusted supplier rank with active buyer reviews.",
      icon: Building2,
    },
    {
      label: "Central Hub Location",
      value: "Indore, MP",
      desc: "Optimal logistics hub for rapid North & Central India dispatches.",
      icon: MapPin,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDF9] text-[#1A1615]">
      <Navbar />

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#120D0A] to-[#261E1A] text-white py-16 border-b border-[#D97706]/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D97706]/20 border border-[#D97706]/40 text-[#F59E0B] text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} className="text-amber-300" />
            <span>Rooted in Taste · Built for Business</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white">
            About Rasoi Raja
          </h1>
          <p className="text-xs sm:text-base text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
            Rasoi Raja is an emerging packaged spice & masala power brand from Fix Rate, Indore, Madhya Pradesh. We bring authentic village flavours into everyday urban & rural kitchens through accessible fixed-rate products.
          </p>
        </div>
      </section>

      {/* Brand Story & Values */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#D9381E] font-bold uppercase block">
              Our Vision
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#261E1A] leading-tight">
              Bringing Pure Village Aromas To Every Household
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm font-light leading-relaxed">
              In a crowded market filled with artificial flavor boosters and costly overheads, Rasoi Raja was born out of a simple conviction: high-grade, unadulterated spices should be accessible and affordable to every Indian consumer, while offering a lucrative business model for FMCG trade partners.
            </p>
            <p className="text-stone-600 text-xs sm:text-sm font-light leading-relaxed">
              Operating out of Indore, Madhya Pradesh—the culinary and trading heart of Central India—we process pure raw materials, preserving native essential oils to deliver unmatched taste in every pack.
            </p>

            <div className="pt-2 flex items-center gap-4">
              <div className="p-4 rounded-xl bg-[#FDFBF7] border border-[#D97706]/30 flex items-center gap-3">
                <Users size={24} className="text-[#D9381E]" />
                <div>
                  <p className="font-serif font-bold text-base text-[#261E1A]">300+ Active Retailers</p>
                  <p className="text-[11px] text-stone-500">Across MP & Neighboring Markets</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pillars List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {brandValues.map((v) => (
              <div
                key={v.title}
                className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#D97706]/20 shadow-sm space-y-3"
              >
                <div className="flex items-center gap-2 text-[#D9381E]">
                  <CheckCircle2 size={18} />
                  <h3 className="font-serif font-bold text-base text-[#261E1A]">{v.title}</h3>
                </div>
                <p className="text-xs text-stone-600 font-light leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>

        </div>

      </section>

      {/* Credibility Markers Grid */}
      <section className="py-16 bg-[#120D0A] text-white border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center space-y-2">
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#F59E0B] font-bold uppercase block">
              Verified Standards
            </span>
            <h2 className="font-serif text-3xl font-bold text-white">
              Built On Credibility & Transparency
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {credibility.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.label}
                  className="p-6 rounded-2xl bg-[#18110D] border border-amber-500/20 text-center space-y-3"
                >
                  <div className="w-12 h-12 mx-auto rounded-xl bg-amber-500/10 text-[#F59E0B] flex items-center justify-center">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-amber-300">{c.value}</h3>
                  <p className="text-xs font-bold uppercase text-stone-300">{c.label}</p>
                  <p className="text-[11px] text-stone-400 font-light leading-relaxed">{c.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#FFFDF9] text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#261E1A]">
            Ready To Grow With Rasoi Raja?
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
            Join hands with a fast-growing spice brand designed around partner margins, reliable supply chains, and market protection.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <Link
              href="/enquire"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#D9381E] hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors"
            >
              Submit Partnership Form
            </Link>
            <a
              href="https://wa.me/917000840249?text=Hello%20Rasoi%20Raja%2C%20I%20am%20interested%20in%20a%20business%20partnership%20opportunity."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Direct Desk</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
