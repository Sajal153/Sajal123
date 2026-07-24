import React from "react";
import Link from "next/link";
import { ArrowRight, Star, ShieldCheck, Compass, HeartHandshake, History, ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldDivider from "@/components/GoldDivider";
import EnquiryCTA from "@/components/EnquiryCTA";
import Emblem from "@/components/Emblem";

// Cinematic high-quality images from Unsplash
const images = {
  hero: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1800&auto=format&fit=crop", // Luxury hotel lobby
  hotels: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000&auto=format&fit=crop", // Grand resort exterior
  resorts: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000&auto=format&fit=crop", // Infinity pool lake resort
  farmhouse: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?q=80&w=1000&auto=format&fit=crop", // Lush green countryside estate
  fleet: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1000&auto=format&fit=crop", // Luxury black sedan fleet
  realEstate: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop", // High-end villa architecture
};

const verticals = [
  {
    name: "Hotels & Suites",
    image: images.hotels,
    desc: "Opulent sanctuary for the modern connoisseur. Experience regal interiors, five-star culinary art, and unmatched hospitality in urban centers.",
    href: "/hotels",
    action: "Reserve Your Stay",
    stat: "4 Premium Cities",
  },
  {
    name: "Luxury Resorts",
    image: images.resorts,
    desc: "Bespoke wilderness, mountain, and lake escapes. Unpack in architectural suites that integrate seamlessly with the native landscapes.",
    href: "/resorts",
    action: "Explore Experiences",
    stat: "3 Scenic Escapes",
  },
  {
    name: "Imperial Farmhouses",
    image: images.farmhouse,
    desc: "Acreages of pristine, curated lawns and historic manors. The ultimate private grounds for generational weddings and high-profile retreats.",
    href: "/farmhouse",
    action: "Secure Private Booking",
    stat: "Exclusive Acreages",
  },
  {
    name: "Tours, Travels & Fleet",
    image: images.fleet,
    desc: "A pristine fleet of state-of-the-art armored and luxury vehicles matching tailor-made itineraries across the Indian sub-continent.",
    href: "/tours-travels-transport",
    action: "Arrange Transport",
    stat: "50+ Luxury Vehicles",
  },
  {
    name: "Real Estate & Estates",
    image: images.realEstate,
    desc: "Designing legacy residential skyscrapers and ultra-premium custom estates that stand as milestones of luxury and financial security.",
    href: "/real-estate",
    action: "View Portfolio",
    stat: "₹1500Cr+ Under Dev",
  },
];

const stats = [
  {
    icon: History,
    title: "Heritage Legacy",
    value: "38+ Years",
    desc: "Guiding luxury operations with absolute integrity and timeless execution.",
  },
  {
    icon: Compass,
    title: "Iconic Properties",
    value: "24 Estates",
    desc: "Meticulously placed across India's most coveted destinations and markets.",
  },
  {
    icon: HeartHandshake,
    title: "Satisfied Patrons",
    value: "10K+ Royals",
    desc: "Serving diplomats, industry visionaries, and legacy families globally.",
  },
  {
    icon: ShieldCheck,
    title: "Security Rating",
    value: "Five Star",
    desc: "Uncompromising standards in privacy protection and private travel security.",
  },
];

const testimonials = [
  {
    quote: "Chandni Group doesn't build properties or host stays; they curate memories that echo family heritage. Their farmhouse was the spectacular backdrop of our daughter's wedding.",
    author: "Shriji Arvind Singh Mewar",
    role: "Patron & Heritage Collector",
  },
  {
    quote: "Their luxury transport fleet is unmatched in Delhi. The attention to discrete chauffeur protocols and armored security matches global diplomatic standards.",
    author: "Elena Rostova",
    role: "Diplomatic Affairs Coordinator",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-espresso">
      <Navbar />

      {/* 1. HERO SECTION */}
      <section className="relative h-[95vh] flex items-center justify-center overflow-hidden">
        {/* Full-bleed background cinematic image */}
        <div className="absolute inset-0">
          <img
            src={images.hero}
            alt="Chandni Group Luxury Lobby"
            className="w-full h-full object-cover brightness-[0.25] scale-105 animate-[pulse_10s_ease-in-out_infinite]"
          />
          {/* Dark luxury gradients overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso via-brand-espresso/35 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-espresso/50 via-transparent to-brand-espresso/50" />
        </div>

        {/* Content Box */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-8">
          {/* Subtle Golden Emblem overlay */}
          <div className="flex justify-center mb-2 animate-fade-in">
            <Emblem size={96} />
          </div>

          <div className="space-y-4">
            <span className="font-cinzel text-xs sm:text-sm tracking-[0.4em] text-brand-gold-light uppercase block font-semibold">
              The Sovereign Conglomerate
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-semibold text-brand-gold-light tracking-wide leading-none">
              CHANDNI GROUP
            </h1>
            <p className="font-cinzel text-sm sm:text-lg md:text-xl tracking-[0.18em] text-stone-200 max-w-2xl mx-auto font-light leading-relaxed">
              A Legacy of Luxury, Across Every Journey
            </p>
          </div>

          <div className="flex justify-center">
            <div className="w-24 h-[1px] bg-brand-gold" />
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <Link
              href="/contact"
              className="px-8 py-3.5 bg-brand-gold hover:bg-brand-gold-light text-brand-espresso font-sans text-xs font-semibold tracking-widest uppercase rounded-md shadow-lg shadow-black/50 transition-all duration-300 w-full sm:w-auto text-center"
            >
              Consult Concierge
            </Link>
            <a
              href="#verticals"
              className="px-8 py-3.5 border border-brand-gold/30 hover:border-brand-gold text-brand-gold-light hover:text-brand-gold bg-black/20 font-sans text-xs font-semibold tracking-widest uppercase rounded-md transition-all duration-300 w-full sm:w-auto text-center"
            >
              Explore Our Verticals
            </a>
          </div>

          {/* Scroll Down Cue */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center space-y-2 opacity-60 hover:opacity-100 transition-opacity duration-300 cursor-pointer">
            <span className="text-[9px] tracking-[0.25em] text-stone-400 uppercase font-semibold">
              Discover Legacy
            </span>
            <ChevronDown className="text-brand-gold animate-bounce" size={16} />
          </div>
        </div>
      </section>

      {/* 2. GROUP OVERVIEW SECTION */}
      <section className="relative py-24 bg-brand-dark-wood/20 border-t border-brand-gold/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
            Executive Statement
          </span>
          <p className="font-serif text-2xl sm:text-3xl md:text-4xl text-brand-gold-light leading-relaxed max-w-4xl mx-auto font-light">
            &ldquo;We design landmarks, elevate hospitality, coordinate elite transportation, and host the finest ceremonies, tied together by a central philosophy: absolute refinement and uncompromising quality.&rdquo;
          </p>
          <div className="flex justify-center items-center gap-4">
            <div className="h-[1px] w-12 bg-brand-gold/30" />
            <span className="font-cinzel text-[11px] tracking-[0.2em] text-stone-400 uppercase">
              Board of Directors, Chandni Group
            </span>
            <div className="h-[1px] w-12 bg-brand-gold/30" />
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* 3. VERTICALS GRID SECTION */}
      <section id="verticals" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4">
          <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
            Consolidated Portfolios
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-brand-gold-light">
            Our Five Realms of Excellence
          </h2>
          <p className="text-xs text-stone-400 max-w-xl mx-auto font-light leading-relaxed">
            From regal hospitality suites to generational residential estates and professional travel fleets. Click to explore our bespoke offerings.
          </p>
        </div>

        {/* Verticals Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {verticals.map((v, idx) => (
            <div
              key={v.name}
              className={`group relative overflow-hidden rounded-xl border border-brand-gold/15 bg-brand-dark-wood/40 transition-all duration-500 hover:border-brand-gold/40 hover:-translate-y-1 flex flex-col justify-between shadow-xl ${
                idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div>
                {/* Photo container */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={v.image}
                    alt={v.name}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105 group-hover:brightness-95"
                  />
                  {/* Subtle Tiger Watermark inside each card */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark-wood via-brand-dark-wood/30 to-transparent" />
                  <div className="absolute top-4 right-4 bg-brand-espresso/85 border border-brand-gold/20 px-3 py-1.5 rounded-md text-[10px] tracking-wider text-brand-gold-light font-semibold uppercase">
                    {v.stat}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <h3 className="font-serif text-xl sm:text-2xl text-brand-gold-light group-hover:text-brand-gold transition-colors duration-300">
                    {v.name}
                  </h3>
                  <p className="text-xs text-stone-300 leading-relaxed font-light line-clamp-3">
                    {v.desc}
                  </p>
                </div>
              </div>

              {/* Action Button at Bottom */}
              <div className="p-6 pt-0 border-t border-brand-gold/5 mt-4">
                <Link
                  href={v.href}
                  className="flex items-center justify-between text-xs text-brand-gold hover:text-brand-gold-light font-semibold tracking-wider uppercase pt-4 transition-colors group-1"
                >
                  <span>{v.action}</span>
                  <ArrowRight size={14} className="transform group-hover:translate-x-1.5 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <GoldDivider />

      {/* 4. WHY CHANDNI GROUP: TRUST MARKERS */}
      <section className="py-24 bg-brand-dark-wood/40 border-t border-b border-brand-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
              Standards & Integrity
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-brand-gold-light">
              Architects of Exceptional Value
            </h2>
            <p className="text-xs text-stone-400 max-w-xl mx-auto font-light leading-relaxed">
              We anchor our operations on generational trust, rigid precision, and the execution of grand architectural concepts.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.title}
                  className="p-6 rounded-lg border border-brand-gold/10 bg-brand-espresso/60 space-y-4 hover:border-brand-gold/30 transition-colors duration-300 text-center"
                >
                  <div className="inline-flex rounded-full bg-brand-gold/10 p-3 text-brand-gold mb-1">
                    <Icon size={24} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif text-3xl font-semibold text-brand-gold-light">
                      {stat.value}
                    </p>
                    <p className="font-cinzel text-xs tracking-wider text-brand-gold uppercase font-medium">
                      {stat.title}
                    </p>
                  </div>
                  <p className="text-[11px] text-stone-400 leading-relaxed font-light">
                    {stat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS CAROUSEL */}
      <section className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
            Patron Echoes
          </span>
          <h2 className="font-serif text-3xl text-brand-gold-light">
            Endorsements of Refinement
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="p-8 rounded-xl border border-brand-gold/10 bg-brand-dark-wood/20 relative space-y-4"
            >
              {/* Star rating */}
              <div className="flex gap-1 text-brand-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} fill="currentColor" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-stone-300 italic leading-relaxed font-light">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="pt-4 border-t border-brand-gold/10 flex flex-col">
                <span className="font-cinzel text-xs tracking-wider text-brand-gold uppercase font-semibold">
                  {t.author}
                </span>
                <span className="text-[10px] text-stone-500 mt-0.5">
                  {t.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. ENQUIRY FORM STRIP */}
      <EnquiryCTA />

      <Footer />
    </div>
  );
}
