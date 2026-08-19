"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Filter, ShieldCheck, ArrowRight, Package, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const allProducts = [
  {
    name: "Meat / Mutton Masala",
    category: "Specialty Masala",
    packs: "10gm · 20gm · 50gm · 100gm · 250gm · 500gm · 1kg",
    mrp: "₹10 (10gm pack)",
    note: "Rich spices with roasted coriander & bay leaf aroma.",
  },
  {
    name: "Kitchen King Sabji Masala",
    category: "Everyday Masala",
    packs: "10gm · 20gm · 50gm · 100gm · 250gm · 500gm · 1kg",
    mrp: "₹10 (10gm pack)",
    note: "All-purpose vegetable masala for rich curry gravy.",
  },
  {
    name: "Natural Haldi Powder",
    category: "Pure Powders",
    packs: "50gm · 100gm · 250gm · 500gm · 1kg",
    mrp: "Available on Enquiry",
    note: "100% natural, vibrant yellow turmeric with high curcumin content.",
  },
  {
    name: "Natural Lal Mirch Powder",
    category: "Pure Powders",
    packs: "50gm · 100gm · 250gm · 500gm · 1kg",
    mrp: "Available on Enquiry",
    note: "Sun-dried red chillies offering deep color & balanced heat.",
  },
  {
    name: "Garam Masala",
    category: "Specialty Masala",
    packs: "10gm · 50gm · 100gm · 250gm · 500gm · 1kg",
    mrp: "₹10 (10gm pack)",
    note: "Includes extra bay leaf & stone flower for royal fragrance.",
  },
  {
    name: "Chicken Masala",
    category: "Specialty Masala",
    packs: "10gm · 20gm · 50gm · 100gm · 250gm · 1kg",
    mrp: "₹10 (10gm pack)",
    note: "Free bay leaf inside pouch for intense gravy taste.",
  },
  {
    name: "Shahi Paneer Masala",
    category: "Specialty Masala",
    packs: "10gm · 20gm · 50gm · 100gm · 250gm · 500gm · 1kg",
    mrp: "₹10 (10gm pack)",
    note: "Free bay leaf included. Rich cashew & cardamom undertones.",
  },
  {
    name: "Chana / Chhola Masala",
    category: "Everyday Masala",
    packs: "10gm · 50gm · 100gm · 250gm · 500gm · 1kg",
    mrp: "₹10 (10gm pack)",
    note: "Authentic North Indian style chickpea spice blend.",
  },
  {
    name: "Pav Bhaji Masala",
    category: "Everyday Masala",
    packs: "10gm · 250gm · 500gm",
    mrp: "₹10 (10gm pack)",
    note: "Street style aromatic masala blend.",
  },
  {
    name: "Sambar Masala",
    category: "Everyday Masala",
    packs: "10gm · 20gm · 50gm · 100gm · 250gm · 500gm · 1kg",
    mrp: "₹10 (10gm pack)",
    note: "With extra bay leaf & dried red chilli for South Indian tang.",
  },
  {
    name: "Jeerawan Masala",
    category: "Specialty Masala",
    packs: "10gm · 50gm · 100gm · 250gm · 500gm · 1kg",
    mrp: "₹10 (10gm pack)",
    note: "Authentic Indori sprinkle spice for Poha, snacks & fries.",
  },
  {
    name: "Anda / Omelette Masala",
    category: "Specialty Masala",
    packs: "10gm · 500gm · 1kg",
    mrp: "Available on Enquiry",
    note: "Instant flavor booster for egg curries and scrambles.",
  },
  {
    name: "Chat Masala",
    category: "Sprinkles & Powders",
    packs: "10gm · 50gm · 100gm · 250gm · 500gm · 1kg",
    mrp: "Available on Enquiry",
    note: "Pure & natural tangy cumin & rock salt blend.",
  },
  {
    name: "Natural Dhania Powder",
    category: "Pure Powders",
    packs: "50gm · 100gm · 250gm · 500gm · 1kg",
    mrp: "Available on Enquiry",
    note: "100% natural, freshly ground coriander powder.",
  },
  {
    name: "Jaljeera Masala",
    category: "Sprinkles & Powders",
    packs: "10gm",
    mrp: "₹10 (10gm pack)",
    note: "Refreshing summer digestif drink mix.",
  },
  {
    name: "Chhach Masala",
    category: "Sprinkles & Powders",
    packs: "10gm",
    mrp: "Available on Enquiry",
    note: "Spicy buttermilk seasoning blend.",
  },
];

const categories = ["All Categories", "Specialty Masala", "Everyday Masala", "Pure Powders", "Sprinkles & Powders"];

export default function RateSheet() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");

  const filteredProducts = allProducts.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.packs.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All Categories" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDF9] text-[#1A1615]">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#120D0A] to-[#261E1A] text-white py-14 border-b border-[#D97706]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-center">
          <span className="font-cinzel text-xs tracking-[0.25em] text-[#F59E0B] font-bold uppercase block">
            Official Catalogue
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white">
            Rasoi Raja Product Rate Sheet
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 max-w-xl mx-auto font-light">
            Explore pack size availability, retail MRP points, and product details. B2B trade margin pricing is shared on enquiry.
          </p>

          {/* Search and Filters Bar */}
          <div className="pt-6 max-w-3xl mx-auto flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                placeholder="Search masala, e.g. Mutton, Haldi, Kitchen King..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-stone-900/90 border border-amber-500/30 rounded-xl text-xs text-white placeholder-stone-400 focus:outline-none focus:border-[#F59E0B]"
              />
            </div>

            <div className="relative">
              <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-400 pointer-events-none" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full sm:w-auto pl-9 pr-8 py-3 bg-stone-900 border border-amber-500/30 rounded-xl text-xs text-amber-300 font-semibold focus:outline-none cursor-pointer"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Main Table / Grid View */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="flex items-center gap-2">
            <Package size={20} className="text-[#D9381E]" />
            <span className="font-serif text-xl font-bold text-[#261E1A]">
              Showing {filteredProducts.length} Product SKUs
            </span>
          </div>

          <Link
            href="/enquire"
            className="px-4 py-2 bg-[#D9381E] hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow transition-colors flex items-center gap-2"
          >
            <ShieldCheck size={14} />
            <span>Request Trade Rate Card</span>
          </Link>
        </div>

        {/* Product Table */}
        <div className="overflow-x-auto rounded-2xl border border-stone-200 shadow-sm bg-white">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#120D0A] text-amber-300 font-serif uppercase tracking-wider text-[11px] border-b border-stone-800">
              <tr>
                <th className="py-4 px-6">Product & Variety</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Pack Sizes Available</th>
                <th className="py-4 px-6">Retail MRP Point</th>
                <th className="py-4 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 text-[#1A1615]">
              {filteredProducts.map((p) => (
                <tr key={p.name} className="hover:bg-[#FDFBF7] transition-colors">
                  <td className="py-4 px-6 font-semibold font-serif text-sm text-[#261E1A]">
                    <div>{p.name}</div>
                    <div className="text-[11px] text-stone-500 font-sans font-normal">{p.note}</div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="px-2.5 py-1 rounded-full bg-amber-100 text-[#D97706] text-[10px] font-bold uppercase">
                      {p.category}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-stone-700 font-medium">{p.packs}</td>
                  <td className="py-4 px-6 font-bold text-[#D9381E]">{p.mrp}</td>
                  <td className="py-4 px-6 text-right">
                    <Link
                      href={`/enquire?product=${encodeURIComponent(p.name)}`}
                      className="px-3 py-1.5 bg-stone-900 hover:bg-[#D9381E] text-white rounded text-[11px] font-bold uppercase transition-colors inline-block"
                    >
                      Enquire
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Notice Card */}
        <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#D97706]/30 flex items-start gap-4">
          <Info size={20} className="text-[#D97706] shrink-0 mt-0.5" />
          <p className="text-xs text-stone-600 leading-relaxed">
            <strong>Note for Dealers & Distributors:</strong> Pack sizes and printed MRPs reflect current Rasoi Raja retail catalogue standards. Wholesale carton rates, transport dispatches, and credit terms are discussed individually upon submitting an enquiry.
          </p>
        </div>

      </section>

      {/* Footer Banner CTA */}
      <section className="py-16 bg-[#120D0A] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="font-serif text-3xl font-bold text-white">
            Need Bulk Or Custom Order Quote?
          </h2>
          <p className="text-xs text-stone-300">
            Talk directly with our Indore distribution team for bulk trade terms.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/enquire"
              className="px-6 py-3 bg-[#D9381E] hover:bg-red-700 text-white font-bold text-xs uppercase rounded-xl tracking-wider shadow"
            >
              Get Trade Pricing Now
            </Link>
            <a
              href="tel:+917000840249"
              className="px-6 py-3 bg-stone-800 hover:bg-stone-700 text-amber-300 font-bold text-xs uppercase rounded-xl border border-amber-500/30"
            >
              Call +91 70008 40249
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
