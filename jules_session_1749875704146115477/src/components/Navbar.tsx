"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, MessageCircle, Menu, X, ShieldCheck, Sparkles } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Rate Sheet", href: "/rate-sheet" },
    { name: "About Us", href: "/about" },
    { name: "Enquire Now", href: "/enquire" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#120D0A]/95 backdrop-blur-md border-b border-[#D97706]/20 text-[#FFFDF9]">
      {/* Top Banner Announcement */}
      <div className="bg-gradient-to-r from-[#991B1B] via-[#D9381E] to-[#D97706] text-white text-[11px] sm:text-xs py-1.5 px-4 font-medium text-center flex items-center justify-center gap-2 shadow-inner">
        <Sparkles size={13} className="text-amber-200 animate-pulse hidden sm:inline" />
        <span>
          <strong className="font-semibold uppercase tracking-wider">₹10 Fixed-Rate Model:</strong> High margin FMCG dealership & distribution opportunities across India!
        </span>
        <a
          href="https://wa.me/917000840249?text=Hello%20Rasoi%20Raja%2C%20I%20am%20interested%20in%20a%20business%20partnership%20opportunity."
          target="_blank"
          rel="noopener noreferrer"
          className="ml-2 underline hover:text-amber-200 transition-colors font-bold whitespace-nowrap"
        >
          Partner Today →
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo & Brand Name */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 rounded-full bg-gradient-to-br from-[#D97706] to-[#D9381E] p-0.5 shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#120D0A] rounded-full flex items-center justify-center border border-[#F59E0B]/30">
                <span className="font-serif font-black text-xl text-[#F59E0B] tracking-tighter">RR</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-extrabold tracking-wide text-[#FFFDF9] group-hover:text-[#F59E0B] transition-colors leading-none">
                RASOI RAJA
              </span>
              <span className="font-cinzel text-[10px] tracking-[0.25em] text-[#D97706] font-semibold uppercase mt-0.5">
                Taste of Village
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-stone-300 hover:text-[#F59E0B] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#D97706] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+917000840249"
              className="flex items-center gap-2 text-xs font-semibold text-amber-200 hover:text-white transition-colors px-3 py-2 rounded-lg bg-white/5 border border-amber-500/20 hover:border-amber-500/50"
            >
              <Phone size={14} className="text-[#D97706]" />
              <span>+91 70008 40249</span>
            </a>

            <Link
              href="/enquire"
              className="px-5 py-2.5 bg-gradient-to-r from-[#D9381E] to-[#D97706] hover:from-[#B91C1C] hover:to-[#B45309] text-white text-xs font-bold tracking-wider uppercase rounded-lg shadow-lg shadow-red-950/40 transition-all hover:scale-[1.02] flex items-center gap-2"
            >
              <ShieldCheck size={15} />
              <span>Enquire Now</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <a
              href="https://wa.me/917000840249?text=Hello%20Rasoi%20Raja%2C%20I%20am%20interested%20in%20a%20business%20partnership%20opportunity."
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-emerald-600/20 text-emerald-400 border border-emerald-500/30"
              aria-label="WhatsApp Us"
            >
              <MessageCircle size={18} />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-300 hover:text-white rounded-lg focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#18110D] border-b border-[#D97706]/30 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-2 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-lg text-stone-200 font-medium hover:bg-white/5 hover:text-[#F59E0B] transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-stone-500 text-xs">→</span>
              </Link>
            ))}
          </div>

          <div className="pt-4 border-t border-stone-800 flex flex-col gap-2.5">
            <a
              href="tel:+917000840249"
              className="w-full py-2.5 px-4 bg-stone-900 border border-amber-500/30 text-amber-300 text-xs font-semibold rounded-lg flex items-center justify-center gap-2"
            >
              <Phone size={14} />
              <span>Call +91 70008 40249</span>
            </a>
            <Link
              href="/enquire"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 px-4 bg-gradient-to-r from-[#D9381E] to-[#D97706] text-white text-xs font-bold uppercase tracking-wider rounded-lg text-center shadow-md flex items-center justify-center gap-2"
            >
              <ShieldCheck size={16} />
              <span>Become A Dealership Partner</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
