import React from "react";
import Link from "next/link";
import { Phone, MapPin, ExternalLink, ShieldCheck, MessageCircle, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#120D0A] text-[#FFFDF9] border-t border-[#D97706]/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-stone-800">

          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D97706] to-[#D9381E] p-0.5 shadow-md">
                <div className="w-full h-full bg-[#120D0A] rounded-full flex items-center justify-center border border-[#F59E0B]/30">
                  <span className="font-serif font-black text-lg text-[#F59E0B]">RR</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-extrabold tracking-wide text-[#FFFDF9]">
                  RASOI RAJA
                </span>
                <span className="font-cinzel text-[10px] tracking-[0.2em] text-[#D97706] font-semibold uppercase">
                  Taste of Village
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed">
              Packaged masalas and spice powders from Fix Rate, Indore, Madhya Pradesh, India. Engineered specifically for high turnover retail, dealer, and distributor networks.
            </p>

            <div className="pt-2 flex items-center gap-2 text-emerald-400 text-xs font-semibold">
              <ShieldCheck size={16} className="text-emerald-500" />
              <span>FSSAI Certified Brand</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-base font-semibold text-[#F59E0B] tracking-wide uppercase">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-300">
              <li>
                <Link href="/" className="hover:text-[#F59E0B] transition-colors flex items-center gap-1.5">
                  <span className="text-[#D97706]">›</span> Home Overview
                </Link>
              </li>
              <li>
                <Link href="/rate-sheet" className="hover:text-[#F59E0B] transition-colors flex items-center gap-1.5">
                  <span className="text-[#D97706]">›</span> Product Rate Sheet
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F59E0B] transition-colors flex items-center gap-1.5">
                  <span className="text-[#D97706]">›</span> About Rasoi Raja
                </Link>
              </li>
              <li>
                <Link href="/enquire" className="hover:text-[#F59E0B] transition-colors flex items-center gap-1.5">
                  <span className="text-[#D97706]">›</span> Dealer / B2B Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Presence & B2B Portals */}
          <div className="space-y-4">
            <h4 className="font-serif text-base font-semibold text-[#F59E0B] tracking-wide uppercase">
              B2B Platforms
            </h4>
            <div className="space-y-3 text-xs">
              <a
                href="https://www.indiamart.com/search.mp?ss=Rasoi+Raja"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-lg bg-stone-900 border border-stone-800 hover:border-[#D97706]/50 text-stone-300 hover:text-white transition-all group"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  <span className="font-medium">Verified on IndiaMART</span>
                </div>
                <ExternalLink size={13} className="text-stone-500 group-hover:text-[#F59E0B]" />
              </a>

              <a
                href="https://www.instagram.com/rasoirajavlog"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-lg bg-stone-900 border border-stone-800 hover:border-[#D97706]/50 text-stone-300 hover:text-white transition-all group"
              >
                <div className="flex items-center gap-2">
                  <Share2 size={14} className="text-pink-500" />
                  <span className="font-medium">Instagram Vlog Channel</span>
                </div>
                <ExternalLink size={13} className="text-stone-500 group-hover:text-[#F59E0B]" />
              </a>
            </div>
          </div>

          {/* Col 4: Direct Contact & Office */}
          <div className="space-y-4">
            <h4 className="font-serif text-base font-semibold text-[#F59E0B] tracking-wide uppercase">
              Headquarters
            </h4>
            <div className="space-y-3 text-xs text-stone-300">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[#D97706] shrink-0 mt-0.5" />
                <span>Fix Rate, Indore, Madhya Pradesh, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-[#D97706] shrink-0" />
                <a href="tel:+917000840249" className="hover:text-white transition-colors font-semibold">
                  +91 70008 40249
                </a>
              </div>
              <a
                href="https://wa.me/917000840249?text=Hello%20Rasoi%20Raja%2C%20I%20am%20interested%20in%20a%20business%20partnership%20opportunity."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-700/30 hover:bg-emerald-700/50 border border-emerald-500/40 text-emerald-300 rounded-lg text-xs font-semibold transition-colors mt-2"
              >
                <MessageCircle size={15} />
                <span>WhatsApp Desk Support</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Rasoi Raja (Fix Rate Indore). All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/rate-sheet" className="hover:text-stone-300 transition-colors">
              Rate Sheet
            </Link>
            <span>•</span>
            <Link href="/enquire" className="hover:text-stone-300 transition-colors">
              Dealer Support
            </Link>
            <span>•</span>
            <a href="tel:+917000840249" className="hover:text-stone-300 transition-colors">
              +91 70008 40249
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
