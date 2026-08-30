"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  TrendingUp,
  Package,
  Award,
  ArrowRight,
  Phone,
  MessageCircle,
  Calculator,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Users,
  Store,
  Briefcase,
  Layers,
  Star,
  MapPin
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

// Real high quality asset URLs from Rasoi Raja site
const assets = {
  heroFounders: "https://rasoi-dealer-hub.lovable.app/__l5e/assets-v1/c7b7607f-3d43-449f-81a6-d42ae8e43daa/rasoi-raja-hero.png",
  meatMasala: "https://rasoi-dealer-hub.lovable.app/__l5e/assets-v1/b78b8f67-0f50-4b73-91ce-daf9eebde4ad/meat-mutton-masala.webp",
  kitchenKing: "https://rasoi-dealer-hub.lovable.app/__l5e/assets-v1/eb4310f3-faf9-41b0-ac0b-97aa06366cd0/kitchen-king-masala.webp",
  haldiPowder: "https://rasoi-dealer-hub.lovable.app/__l5e/assets-v1/0e07daff-bc4f-4ad1-b10b-5ce795d7e15d/haldi-powder.webp",
  lalMirch: "https://rasoi-dealer-hub.lovable.app/__l5e/assets-v1/f716c505-b00b-4f81-b132-6de08a34034e/lal-mirch-powder.webp",
  garamMasala: "https://rasoi-dealer-hub.lovable.app/__l5e/assets-v1/da06dce8-6eac-4764-8761-cb7519ec6487/garam-masala.webp",
  chickenMasala: "https://rasoi-dealer-hub.lovable.app/__l5e/assets-v1/4dccd0a5-6c46-4be0-9d94-4fc025a4c3cd/chicken-masala.webp",
};

const topProducts = [
  {
    name: "Meat / Mutton Masala",
    image: assets.meatMasala,
    pack: "10gm · 20gm · 50gm · 100gm · 250gm · 500gm · 1kg",
    mrp: "₹10 (10gm pack)",
    tag: "High Demand",
    color: "from-red-600 to-amber-700",
  },
  {
    name: "Kitchen King Sabji Masala",
    image: assets.kitchenKing,
    pack: "10gm · 20gm · 50gm · 100gm · 250gm · 500gm · 1kg",
    mrp: "₹10 (10gm pack)",
    tag: "Bestseller",
    color: "from-amber-600 to-yellow-600",
  },
  {
    name: "Natural Haldi Powder",
    image: assets.haldiPowder,
    pack: "50gm · 100gm · 250gm · 500gm · 1kg",
    mrp: "Pure Turmeric",
    tag: "100% Natural",
    color: "from-yellow-500 to-amber-600",
  },
  {
    name: "Natural Lal Mirch Powder",
    image: assets.lalMirch,
    pack: "50gm · 100gm · 250gm · 500gm · 1kg",
    mrp: "Rich Color & Spice",
    tag: "Aroma Lock",
    color: "from-red-700 to-red-900",
  },
  {
    name: "Garam Masala",
    image: assets.garamMasala,
    pack: "10gm · 50gm · 100gm · 250gm · 500gm · 1kg",
    mrp: "₹10 (10gm pack)",
    tag: "Extra Bay Leaf",
    color: "from-stone-700 to-amber-900",
  },
  {
    name: "Chicken Masala",
    image: assets.chickenMasala,
    pack: "10gm · 20gm · 50gm · 100gm · 250gm · 1kg",
    mrp: "₹10 (10gm pack)",
    tag: "Free Bay Leaf Inside",
    color: "from-orange-600 to-red-700",
  },
];

const partnerTypes = [
  {
    title: "Dealer",
    icon: Store,
    badge: "Regional Sales",
    desc: "Gain exclusive dealership rights for designated territories. Perfect for established FMCG trade operators looking for high turn-rate products.",
    perks: ["Territory exclusivity", "Attractive margin percentage", "POS marketing collateral"],
  },
  {
    title: "Distributor",
    icon: Briefcase,
    badge: "Bulk Stockist",
    desc: "Supply local retail chains, Kirana clusters, and mini-supermarkets across city districts with regular supply guarantees.",
    perks: ["Bulk rate discounts", "Priority stock dispatches", "Credit cycle assistance"],
  },
  {
    title: "Retailer",
    icon: Users,
    badge: "Kirana & Stores",
    desc: "Stock the fast-selling ₹10 fixed-rate packs at your counter. Instant consumer pull due to village-authentic taste and pricing.",
    perks: ["High counter turnover", "Low initial stock investment", "Eye-catching hanger strips"],
  },
  {
    title: "Investor / B2B Partner",
    icon: TrendingUp,
    badge: "Strategic Growth",
    desc: "Partner with Rasoi Raja as we scale processing plants and distribution logistics beyond Madhya Pradesh across Northern & Central India.",
    perks: ["Direct founder access", "Scalable manufacturing equity", "Co-brand expansions"],
  },
];

export default function Home() {
  // Margin Calculator state
  const [cartons, setCartons] = useState<number>(50);
  const [partnerType, setPartnerType] = useState<string>("Distributor");

  // Simple logic for profit estimation
  const marginPercentage = partnerType === "Dealer" ? 0.28 : partnerType === "Distributor" ? 0.22 : 0.18;
  const estimatedRevenue = cartons * 2400; // estimated carton trade value
  const estimatedProfit = Math.round(estimatedRevenue * marginPercentage);

  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDF9] text-[#1A1615]">
      <Navbar />

      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-b from-[#120D0A] via-[#1E140E] to-[#261E1A] text-white pt-12 pb-20 overflow-hidden border-b border-[#D97706]/30">
        {/* Subtle background glow blobs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#D9381E]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-[#D97706]/10 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D97706]/20 border border-[#D97706]/40 text-[#F59E0B] text-xs font-semibold uppercase tracking-wider">
                <Sparkles size={14} className="text-amber-300 animate-spin" />
                <span>Fix Rate Indore · Taste of Village</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#FFFDF9] leading-tight tracking-tight">
                Build Your FMCG Empire With <br />
                <span className="bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#D9381E] bg-clip-text text-transparent">
                  Rasoi Raja Spices
                </span>
              </h1>

              {/* Tagline / Subtitle */}
              <p className="text-stone-300 text-sm sm:text-base lg:text-lg font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Partner with India&apos;s rapidly growing packaged spice brand built on real village taste, high consumer repeat purchases, and an accessible <strong className="text-amber-300 font-semibold">₹10 Fixed-Rate Model</strong>.
              </p>

              {/* Key Trust Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-left">
                <div className="p-3 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold uppercase">
                    <ShieldCheck size={16} /> FSSAI
                  </div>
                  <p className="text-[11px] text-stone-300 mt-0.5">Certified Brand</p>
                </div>

                <div className="p-3 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold uppercase">
                    <Package size={16} /> 16+ SKUs
                  </div>
                  <p className="text-[11px] text-stone-300 mt-0.5">Masalas & Powders</p>
                </div>

                <div className="p-3 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold uppercase">
                    <Award size={16} /> ₹10 Model
                  </div>
                  <p className="text-[11px] text-stone-300 mt-0.5">High Retail Pull</p>
                </div>

                <div className="p-3 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold uppercase">
                    <MapPin size={16} /> Indore, MP
                  </div>
                  <p className="text-[11px] text-stone-300 mt-0.5">Central Hub Supply</p>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 justify-center lg:justify-start">
                <Link
                  href="/enquire"
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#D9381E] to-[#D97706] hover:from-[#B91C1C] hover:to-[#B45309] text-white text-xs sm:text-sm font-extrabold uppercase tracking-widest rounded-xl shadow-xl shadow-red-950/60 transition-all hover:scale-[1.03] text-center flex items-center justify-center gap-2"
                >
                  <ShieldCheck size={18} />
                  <span>Enquire For Dealership</span>
                </Link>

                <a
                  href="https://wa.me/917000840249?text=Hello%20Rasoi%20Raja%2C%20I%20am%20interested%20in%20a%20business%20partnership%20opportunity."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-7 py-4 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all text-center flex items-center justify-center gap-2"
                >
                  <MessageCircle size={18} className="text-emerald-400" />
                  <span>WhatsApp Us Direct</span>
                </a>
              </div>

            </div>

            {/* Right Founders & Products Hero Asset */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-lg rounded-2xl overflow-hidden border-2 border-[#D97706]/40 shadow-2xl bg-gradient-to-b from-[#18110D] to-[#2B1D15] group">
                <img
                  src={assets.heroFounders}
                  alt="Rasoi Raja Founders with Mutton Masala, Haldi and Kitchen King packs"
                  className="w-full h-auto object-cover transform group-hover:scale-102 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120D0A] via-transparent to-transparent opacity-80" />

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-black/70 backdrop-blur-md border border-amber-500/30 flex items-center justify-between">
                  <div>
                    <p className="text-amber-300 font-serif text-sm font-bold">Authentic Village Recipe Masalas</p>
                    <p className="text-stone-300 text-[11px]">Indore Processing & Distribution Unit</p>
                  </div>
                  <span className="px-3 py-1 bg-[#D9381E] text-white font-bold text-[10px] uppercase rounded-full tracking-wider">
                    Official
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. WHY PARTNER WITH RASOI RAJA */}
      <section className="py-20 bg-[#FFFDF9] text-[#1A1615]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#D9381E] font-bold uppercase block">
              High Turn-Rate Category
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#261E1A]">
              Why Partner With Rasoi Raja?
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm font-light leading-relaxed">
              We eliminate standard FMCG sales friction by offering high-margin, fast-moving daily essential spice SKUs that every Indian kitchen buys daily.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#D97706]/20 shadow-sm hover:shadow-md hover:border-[#D9381E]/40 transition-all space-y-3 group">
              <div className="w-12 h-12 rounded-xl bg-[#D9381E]/10 text-[#D9381E] flex items-center justify-center font-bold group-hover:bg-[#D9381E] group-hover:text-white transition-colors">
                <Award size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#261E1A]">₹10 Fixed-Rate Model</h3>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                Affordable, accessible impulse-buy packs that Kirana store owners love placing right at the front counter.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#D97706]/20 shadow-sm hover:shadow-md hover:border-[#D9381E]/40 transition-all space-y-3 group">
              <div className="w-12 h-12 rounded-xl bg-[#D97706]/10 text-[#D97706] flex items-center justify-center font-bold group-hover:bg-[#D97706] group-hover:text-white transition-colors">
                <TrendingUp size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#261E1A]">Everyday Demand</h3>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                Spices and daily Sabji masalas have zero seasonality—generating stable, predictable repeat orders for dealers.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#D97706]/20 shadow-sm hover:shadow-md hover:border-[#D9381E]/40 transition-all space-y-3 group">
              <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/10 text-[#D97706] flex items-center justify-center font-bold group-hover:bg-[#F59E0B] group-hover:text-white transition-colors">
                <Layers size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#261E1A]">Multiple SKU Sizes</h3>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                From 10g pouch packs to 1kg bulk hotel pouches, giving partners multiple ways to sell into retail and HoReCa channels.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#D97706]/20 shadow-sm hover:shadow-md hover:border-[#D9381E]/40 transition-all space-y-3 group">
              <div className="w-12 h-12 rounded-xl bg-emerald-600/10 text-emerald-700 flex items-center justify-center font-bold group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#261E1A]">B2B Focused Operations</h3>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                Built specifically around dealers, distributors, and business partners with reliable stock dispatch from Indore.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 3. PRODUCT RANGE SHOWCASE */}
      <section className="py-20 bg-stone-900 text-white border-t border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-b border-stone-800 pb-8">
            <div className="space-y-2">
              <span className="font-cinzel text-xs tracking-[0.2em] text-[#F59E0B] font-bold uppercase block">
                Pure & Aromatic
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Our Signature Spice Portfolio
              </h2>
              <p className="text-xs text-stone-400 font-light max-w-xl">
                Real Rasoi Raja products crafted from fresh, unadulterated raw spices, sealed in freshness-locking barrier packaging.
              </p>
            </div>

            <Link
              href="/rate-sheet"
              className="px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors border border-amber-500/20 flex items-center gap-2"
            >
              <span>View Full 16+ SKU Rate Sheet</span>
              <ChevronRight size={16} />
            </Link>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {topProducts.map((p) => (
              <div
                key={p.name}
                className="group rounded-2xl bg-[#18110D] border border-stone-800 overflow-hidden hover:border-[#D97706]/50 transition-all duration-300 flex flex-col justify-between shadow-xl"
              >
                <div>
                  {/* Image container */}
                  <div className="relative h-64 bg-stone-950 p-4 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#D97706_1px,transparent_1px)] [background-size:16px_16px]" />
                    <img
                      src={p.image}
                      alt={p.name}
                      className="max-h-56 object-contain transform group-hover:scale-105 transition-transform duration-500 drop-shadow-2xl"
                    />
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#D9381E] text-white text-[10px] font-bold uppercase tracking-wider shadow-md">
                      {p.tag}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-2">
                    <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#F59E0B] transition-colors">
                      {p.name}
                    </h3>
                    <p className="text-xs text-amber-400 font-medium">{p.mrp}</p>
                    <p className="text-[11px] text-stone-400 font-light leading-relaxed pt-1">
                      Available SKUs: {p.pack}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-stone-800/80 mt-4 flex items-center justify-between">
                  <span className="text-[11px] text-stone-400">Fixed Rate Supply</span>
                  <Link
                    href="/enquire"
                    className="text-xs text-[#F59E0B] hover:text-amber-200 font-bold uppercase tracking-wider flex items-center gap-1 group-1"
                  >
                    <span>Enquire</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. INTERACTIVE DEALER MARGIN ESTIMATOR */}
      <section className="py-20 bg-gradient-to-br from-[#1E140E] to-[#120D0A] text-white border-b border-stone-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <Calculator size={14} />
              <span>Interactive ROI Estimator</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Calculate Your Business Profit Potential
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 max-w-xl mx-auto font-light">
              See estimated earnings based on your monthly carton order volume and dealership category.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-stone-900/90 border border-amber-500/20 shadow-2xl space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

              {/* Controls */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-amber-300 block">
                    1. Select Partner Role
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {["Dealer", "Distributor", "Retailer"].map((role) => (
                      <button
                        key={role}
                        onClick={() => setPartnerType(role)}
                        className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-all border ${
                          partnerType === role
                            ? "bg-[#D9381E] border-[#D9381E] text-white shadow-md"
                            : "bg-stone-800 border-stone-700 text-stone-300 hover:bg-stone-700"
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-bold uppercase tracking-wider text-amber-300">
                      2. Monthly Order Volume (Cartons)
                    </label>
                    <span className="font-bold text-base text-white">{cartons} Cartons</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="500"
                    step="10"
                    value={cartons}
                    onChange={(e) => setCartons(Number(e.target.value))}
                    className="w-full accent-[#D97706] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-stone-500">
                    <span>10 Cartons</span>
                    <span>250 Cartons</span>
                    <span>500+ Cartons</span>
                  </div>
                </div>
              </div>

              {/* Earnings Result Card */}
              <div className="p-6 rounded-xl bg-gradient-to-br from-[#261E1A] to-[#18110D] border border-amber-500/30 text-center space-y-4 shadow-xl">
                <span className="text-[11px] font-semibold text-stone-400 uppercase tracking-widest block">
                  Estimated Monthly Partner Earnings
                </span>

                <div className="text-3xl sm:text-4xl font-extrabold text-[#F59E0B] tracking-tight">
                  ₹{estimatedProfit.toLocaleString("en-IN")}
                </div>

                <div className="pt-2 text-[11px] text-stone-300 space-y-1">
                  <p>Estimated Trade Revenue: <strong>₹{estimatedRevenue.toLocaleString("en-IN")}</strong></p>
                  <p>Assumed Profit Margin: <strong className="text-amber-400">{(marginPercentage * 100).toFixed(0)}%</strong></p>
                </div>

                <Link
                  href="/enquire"
                  className="inline-block w-full py-3 bg-[#D9381E] hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-md transition-colors pt-3"
                >
                  Lock In Your Territory Margin →
                </Link>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 5. WHO CAN PARTNER WITH US */}
      <section className="py-20 bg-[#FFFDF9] text-[#1A1615]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#D9381E] font-bold uppercase block">
              B2B Opportunities
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#261E1A]">
              Who Can Partner With Us?
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 font-light">
              We offer structured margin pathways tailored for every level of the FMCG supply chain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnerTypes.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#D97706]/20 hover:border-[#D9381E]/50 transition-all flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-[#D9381E]/10 text-[#D9381E] flex items-center justify-center font-bold">
                        <Icon size={20} />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-[#D97706] text-[10px] font-bold uppercase tracking-wider">
                        {p.badge}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-[#261E1A]">{p.title}</h3>
                    <p className="text-xs text-stone-600 leading-relaxed font-light">{p.desc}</p>

                    <ul className="space-y-2 pt-2 border-t border-stone-200">
                      {p.perks.map((perk) => (
                        <li key={perk} className="flex items-center gap-2 text-[11px] text-stone-700">
                          <CheckCircle2 size={13} className="text-emerald-600 shrink-0" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/enquire?role=${p.title}`}
                    className="w-full py-2.5 rounded-lg bg-[#261E1A] hover:bg-[#D9381E] text-white text-xs font-bold uppercase tracking-wider text-center transition-colors block"
                  >
                    Enquire as {p.title}
                  </Link>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 6. CALL / WHATSAPP BANNER */}
      <section className="py-16 bg-[#120D0A] text-white border-t border-[#D97706]/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="font-cinzel text-xs tracking-[0.25em] text-[#F59E0B] font-bold uppercase block">
            Prefer Direct Conversation?
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white">
            Speak Directly With Our Indore Sales Desk
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 font-light max-w-xl mx-auto">
            Get instant rate details, minimum order quantities, and sample dispatches sent to your business.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2">
            <a
              href="tel:+917000840249"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#D97706] hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Phone size={16} />
              <span>Call +91 70008 40249</span>
            </a>

            <a
              href="https://wa.me/917000840249?text=Hello%20Rasoi%20Raja%2C%20I%20am%20interested%20in%20a%20business%20partnership%20opportunity."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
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
