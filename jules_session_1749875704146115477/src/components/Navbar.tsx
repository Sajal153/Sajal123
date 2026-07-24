"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, MapPin, Phone, Mail } from "lucide-react";
import Emblem from "./Emblem";

const verticals = [
  { name: "Hotels", href: "/hotels", desc: "Heritage luxury city stays" },
  { name: "Resorts", href: "/resorts", desc: "Scenic mountain & lake escapes" },
  { name: "Farmhouses", href: "/farmhouse", desc: "Exquisite private event grounds" },
  { name: "Tours, Travels & Fleet", href: "/tours-travels-transport", desc: "Curated itineraries & luxury fleet" },
  { name: "Real Estate", href: "/real-estate", desc: "Ultra-premium legacy developments" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close nav on navigation
  useEffect(() => {
    setIsOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top micro bar for phone / address / details */}
      <div className="hidden lg:flex w-full bg-brand-dark-wood/90 text-[11px] tracking-wider text-stone-400 border-b border-brand-gold/10 py-2 px-8 justify-between items-center z-50">
        <div className="flex items-center space-x-6">
          <span className="flex items-center gap-1.5 hover:text-brand-gold-light transition-colors duration-300">
            <Phone size={11} className="text-brand-gold" /> +91 98765 43210
          </span>
          <span className="flex items-center gap-1.5 hover:text-brand-gold-light transition-colors duration-300">
            <Mail size={11} className="text-brand-gold" /> concierge@chandnigroup.com
          </span>
        </div>
        <div className="flex items-center space-x-6">
          <span className="flex items-center gap-1.5 hover:text-brand-gold-light transition-colors duration-300">
            <MapPin size={11} className="text-brand-gold" /> Mayfair Enclave, New Delhi, India
          </span>
          <span className="text-brand-gold-light font-medium tracking-[0.15em] uppercase text-[10px]">
            Established 1988
          </span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-500 border-b ${
          scrolled
            ? "bg-brand-espresso/95 backdrop-blur-md shadow-lg shadow-black/40 border-brand-gold/20 py-3"
            : "bg-gradient-to-b from-brand-espresso via-brand-espresso/80 to-transparent border-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Left side: Navigation links (for desktop) */}
            <nav className="hidden lg:flex items-center space-x-8">
              <Link
                href="/"
                className={`font-sans text-[13px] font-medium tracking-widest uppercase transition-colors duration-300 ${
                  pathname === "/" ? "text-brand-gold" : "text-stone-300 hover:text-brand-gold-light"
                }`}
              >
                Home
              </Link>
              
              {/* Dropdown for Verticals */}
              <div 
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className={`flex items-center gap-1 font-sans text-[13px] font-medium tracking-widest uppercase transition-colors duration-300 ${
                    verticals.some((v) => pathname.startsWith(v.href))
                      ? "text-brand-gold"
                      : "text-stone-300 hover:text-brand-gold-light"
                  }`}
                >
                  Verticals <ChevronDown size={14} className={`transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`} />
                </button>

                {/* Dropdown menu */}
                <div
                  className={`absolute left-0 mt-2 w-72 rounded-lg border border-brand-gold/20 bg-brand-espresso/98 p-2 shadow-2xl backdrop-blur-lg transition-all duration-300 ${
                    dropdownOpen
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 -translate-y-2 pointer-events-none"
                  }`}
                >
                  <div className="grid gap-1">
                    {verticals.map((vertical) => (
                      <Link
                        key={vertical.name}
                        href={vertical.href}
                        className={`group block rounded-md p-3 transition-colors duration-300 hover:bg-brand-dark-wood/50 ${
                          pathname === vertical.href ? "bg-brand-dark-wood/35" : ""
                        }`}
                      >
                        <p className={`text-xs font-semibold tracking-wider uppercase group-hover:text-brand-gold ${
                          pathname === vertical.href ? "text-brand-gold" : "text-stone-200"
                        }`}>
                          {vertical.name}
                        </p>
                        <p className="text-[10px] text-stone-400 mt-1 line-clamp-1 group-hover:text-stone-300">
                          {vertical.desc}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                href="/about"
                className={`font-sans text-[13px] font-medium tracking-widest uppercase transition-colors duration-300 ${
                  pathname === "/about" ? "text-brand-gold" : "text-stone-300 hover:text-brand-gold-light"
                }`}
              >
                Our Legacy
              </Link>
            </nav>

            {/* Center Logo/Emblem */}
            <div className="flex flex-1 justify-center lg:flex-none">
              <Link href="/" className="flex items-center gap-3">
                <Emblem size={52} />
                <div className="flex flex-col">
                  <span className="font-cinzel text-lg font-bold tracking-[0.25em] text-brand-gold-light leading-none">
                    CHANDNI
                  </span>
                  <span className="text-[9px] tracking-[0.45em] text-stone-400 font-light uppercase mt-1 leading-none">
                    GROUP
                  </span>
                </div>
              </Link>
            </div>

            {/* Right side: Secondary CTA/Contact (for desktop) */}
            <div className="hidden lg:flex items-center space-x-6">
              <Link
                href="/contact"
                className={`font-sans text-[13px] font-medium tracking-widest uppercase transition-colors duration-300 ${
                  pathname === "/contact" ? "text-brand-gold" : "text-stone-300 hover:text-brand-gold-light"
                }`}
              >
                Get in Touch
              </Link>
              <Link
                href="/contact?enquiry=general"
                className="relative inline-flex items-center justify-center overflow-hidden rounded-md border border-brand-gold bg-transparent px-5 py-2.5 text-xs font-medium tracking-[0.15em] uppercase text-brand-gold-light transition-all duration-500 hover:bg-brand-gold hover:text-brand-espresso"
              >
                <span className="relative z-10">Private Concierge</span>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="flex lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center rounded-md p-2 text-stone-400 hover:bg-brand-dark-wood hover:text-brand-gold-light focus:outline-none"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`lg:hidden transition-all duration-300 overflow-hidden ${
            isOpen ? "max-h-[85vh] opacity-100 border-t border-brand-gold/10 bg-brand-espresso/98" : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          <div className="space-y-1 px-4 py-6">
            <Link
              href="/"
              className={`block rounded-md px-3 py-2 text-sm font-semibold tracking-wider uppercase ${
                pathname === "/" ? "text-brand-gold bg-brand-dark-wood/30" : "text-stone-300"
              }`}
            >
              Home
            </Link>

            <div className="py-2 border-y border-brand-gold/5 my-2">
              <p className="px-3 text-[10px] font-bold tracking-[0.2em] uppercase text-brand-gold-light/60 mb-2">
                Our Verticals
              </p>
              <div className="grid gap-1 pl-3">
                {verticals.map((vertical) => (
                  <Link
                    key={vertical.name}
                    href={vertical.href}
                    className={`block rounded-md px-3 py-2 text-xs font-medium tracking-wider uppercase ${
                      pathname === vertical.href ? "text-brand-gold" : "text-stone-400 hover:text-stone-200"
                    }`}
                  >
                    {vertical.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/about"
              className={`block rounded-md px-3 py-2 text-sm font-semibold tracking-wider uppercase ${
                pathname === "/about" ? "text-brand-gold bg-brand-dark-wood/30" : "text-stone-300"
              }`}
            >
              Our Legacy
            </Link>

            <Link
              href="/contact"
              className={`block rounded-md px-3 py-2 text-sm font-semibold tracking-wider uppercase ${
                pathname === "/contact" ? "text-brand-gold bg-brand-dark-wood/30" : "text-stone-300"
              }`}
            >
              Contact Us
            </Link>

            <div className="pt-4 px-3">
              <Link
                href="/contact?enquiry=general"
                className="flex w-full items-center justify-center rounded-md border border-brand-gold bg-brand-dark-wood py-3 text-xs font-semibold tracking-[0.15em] uppercase text-brand-gold-light"
              >
                Private Concierge
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
