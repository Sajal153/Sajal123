import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Compass, ArrowUpRight } from "lucide-react";
import Emblem from "./Emblem";

const navigation = {
  verticals: [
    { name: "Hotels & Suites", href: "/hotels" },
    { name: "Luxury Resorts", href: "/resorts" },
    { name: "Imperial Farmhouses", href: "/farmhouse" },
    { name: "Tours & Premium Fleet", href: "/tours-travels-transport" },
    { name: "Real Estate & Estates", href: "/real-estate" },
  ],
  company: [
    { name: "Our Heritage", href: "/about" },
    { name: "Concierge Contact", href: "/contact" },
    { name: "Private Enquiries", href: "/contact?enquiry=private" },
    { name: "Media & Press", href: "/about#press" },
  ],
  legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Stay", href: "#" },
    { name: "Disclaimer", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-brand-espresso border-t border-brand-gold/15 text-stone-300 relative overflow-hidden">
      {/* Background grain texture mimic */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(201,162,39,0.03),transparent_60%)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 relative z-10">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          {/* Logo, Emblem & Brief Description */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Emblem size={64} />
              <div className="flex flex-col">
                <span className="font-cinzel text-xl font-bold tracking-[0.2em] text-brand-gold-light leading-none">
                  CHANDNI
                </span>
                <span className="text-[10px] tracking-[0.4em] text-stone-400 font-light uppercase mt-1.5 leading-none">
                  GROUP
                </span>
              </div>
            </div>
            <p className="text-xs text-stone-400 max-w-sm leading-relaxed font-light">
              Chandni Group is a multi-vertical luxury conglomerate. Operating premium hospitality, transport fleet systems, and landmark real estate developments, we curate legacy experiences with old-world Indian craftsmanship and meticulous precision.
            </p>
            <div className="space-y-2.5 pt-2">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2.5 text-xs text-stone-400 hover:text-brand-gold-light transition-colors duration-300"
              >
                <Phone size={13} className="text-brand-gold" />
                <span>+91 98765 43210</span>
              </a>
              <a
                href="mailto:concierge@chandnigroup.com"
                className="flex items-center gap-2.5 text-xs text-stone-400 hover:text-brand-gold-light transition-colors duration-300"
              >
                <Mail size={13} className="text-brand-gold" />
                <span>concierge@chandnigroup.com</span>
              </a>
              <div className="flex items-center gap-2.5 text-xs text-stone-400">
                <MapPin size={13} className="text-brand-gold flex-shrink-0" />
                <span>Mayfair Enclave, New Delhi, India</span>
              </div>
            </div>
          </div>

          {/* Site Navigation Links Grid */}
          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0 md:grid-cols-3">
            <div>
              <h3 className="font-cinzel text-xs font-bold tracking-[0.2em] text-brand-gold uppercase border-b border-brand-gold/10 pb-2">
                Our Verticals
              </h3>
              <ul role="list" className="mt-4 space-y-3">
                {navigation.verticals.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-1 text-xs text-stone-400 hover:text-brand-gold-light transition-colors duration-300"
                    >
                      <span>{item.name}</span>
                      <ArrowUpRight size={10} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-brand-gold" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-cinzel text-xs font-bold tracking-[0.2em] text-brand-gold uppercase border-b border-brand-gold/10 pb-2">
                The Legacy
              </h3>
              <ul role="list" className="mt-4 space-y-3">
                {navigation.company.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-1 text-xs text-stone-400 hover:text-brand-gold-light transition-colors duration-300"
                    >
                      <span>{item.name}</span>
                      <ArrowUpRight size={10} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-brand-gold" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h3 className="font-cinzel text-xs font-bold tracking-[0.2em] text-brand-gold uppercase border-b border-brand-gold/10 pb-2">
                Legal & Concierge
              </h3>
              <ul role="list" className="mt-4 space-y-3">
                {navigation.legal.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-xs text-stone-400 hover:text-brand-gold-light transition-colors duration-300"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 rounded-lg bg-brand-dark-wood/40 border border-brand-gold/10">
                <p className="text-[10px] text-brand-gold-light uppercase tracking-wider font-semibold flex items-center gap-1.5">
                  <Compass size={12} className="animate-spin" style={{ animationDuration: "12s" }} /> Registry of Quality
                </p>
                <p className="text-[10px] text-stone-400 mt-1 leading-normal font-light">
                  A legacy spanning over three decades of hospitality & development excellence. Registered ISO 9001.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Lower copyright / info area */}
        <div className="mt-16 pt-8 border-t border-brand-gold/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] tracking-widest uppercase text-stone-500 font-light">
            &copy; {new Date().getFullYear()} Chandni Group. All Royal Rights Reserved.
          </p>
          <div className="flex space-x-6 text-[10px] tracking-wider uppercase text-stone-400 font-medium">
            <span className="hover:text-brand-gold-light transition-colors cursor-pointer">Instagram</span>
            <span className="text-brand-gold/20">•</span>
            <span className="hover:text-brand-gold-light transition-colors cursor-pointer">LinkedIn</span>
            <span className="text-brand-gold/20">•</span>
            <span className="hover:text-brand-gold-light transition-colors cursor-pointer">Vimeo Prestige</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
