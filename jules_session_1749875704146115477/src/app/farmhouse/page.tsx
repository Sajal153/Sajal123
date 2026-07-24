import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldDivider from "@/components/GoldDivider";
import EnquiryCTA from "@/components/EnquiryCTA";
import { Sparkles, Calendar, GlassWater, Landmark, MapPin, CheckCircle } from "lucide-react";

const useCases = [
  {
    title: "Generational Weddings",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop",
    desc: "Host up to 2,000 guests across pristine manicured lawns. Complete with luxurious bridal suites, floral water-fountains, and majestic entry pathways.",
  },
  {
    title: "High-Profile Corporate Retreats",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop",
    desc: "Confidentiality guaranteed. Broad holding lawns, state-of-the-art secure presentation domes, and five-star culinary setups for board strategy meets.",
  },
  {
    title: "Weekend Sovereign Escapes",
    image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?q=80&w=800&auto=format&fit=crop",
    desc: "Rent the entire estate for private family celebrations. Features heated private pools, state-of-the-art cinema rooms, and professional staff on-site.",
  },
];

const amenities = [
  { icon: Landmark, title: "Grand Reception Manors", desc: "Centuries-inspired luxury pillars with customizable stage backdrops." },
  { icon: Calendar, title: "Elite Event Directors", desc: "Private access to India's most celebrated floral and culinary artists." },
  { icon: GlassWater, title: "Custom Pool Pavilions", desc: "Heated, illuminated pools with separate floating bar lounges." },
  { icon: Sparkles, title: "Sound & Light Spectacle", desc: "Pre-equipped high-definition laser projectors and acoustic sound arrays." },
];

export default function FarmhousePage() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-espresso">
      <Navbar />

      {/* Greenery/Outdoor Hero Section */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?q=80&w=1800&auto=format&fit=crop"
            alt="Lush green farmhouse lawn estate"
            className="w-full h-full object-cover brightness-[0.22]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso via-brand-espresso/35 to-transparent" />
        </div>

        <div className="relative z-10 text-center space-y-4 max-w-4xl mx-auto px-4">
          <span className="font-cinzel text-xs tracking-[0.3em] text-brand-gold uppercase block font-semibold">
            Generational Grounds
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-brand-gold-light tracking-wide">
            Imperial Farmhouses & Manors
          </h1>
          <p className="text-sm text-stone-300 max-w-xl mx-auto font-light leading-relaxed">
            Acres of immaculate gardens, private swimming pavilions, and high-ceiling reception manors designed for private elite gatherings.
          </p>
          <div className="flex justify-center pt-2">
            <div className="w-16 h-[1px] bg-brand-gold" />
          </div>
        </div>
      </section>

      {/* Event Use-Cases Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4">
          <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
            Bespoke Occasions
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-gold-light">
            Created For Landmark Celebrations
          </h2>
          <p className="text-xs text-stone-400 max-w-md mx-auto font-light leading-relaxed">
            Our estates act as majestic canvases for historical moments and private luxury weekend bonding.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">
          {useCases.map((uc) => (
            <div
              key={uc.title}
              className="rounded-xl border border-brand-gold/15 bg-brand-dark-wood/20 overflow-hidden flex flex-col justify-between hover:border-brand-gold/30 transition-all duration-300 shadow-xl"
            >
              <div>
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={uc.image}
                    alt={uc.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1200ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso/80 via-transparent to-transparent" />
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="font-serif text-xl sm:text-2xl text-brand-gold-light">
                    {uc.title}
                  </h3>
                  <p className="text-xs text-stone-300 font-light leading-relaxed">
                    {uc.desc}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 mt-4">
                <a
                  href={`/contact?enquiry=${uc.title.toLowerCase().replace(/\s+/g, "-")}`}
                  className="flex w-full items-center justify-center rounded-md border border-brand-gold/30 hover:border-brand-gold bg-transparent py-3 text-xs font-semibold tracking-widest uppercase text-brand-gold-light hover:text-brand-espresso hover:bg-brand-gold transition-all duration-300"
                >
                  Reserve Estate Grounds
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <GoldDivider />

      {/* Estate Features list */}
      <section className="py-24 bg-brand-dark-wood/30 border-t border-b border-brand-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
              Luxury Architecture
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-gold-light">
              Pristine Estate Amenities
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {amenities.map((amenity) => {
              const Icon = amenity.icon;
              return (
                <div
                  key={amenity.title}
                  className="p-6 rounded-lg border border-brand-gold/10 bg-brand-espresso/60 space-y-4 text-center hover:border-brand-gold/20 transition-colors duration-300"
                >
                  <div className="inline-flex rounded-full bg-brand-gold/10 p-3 text-brand-gold">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-cinzel text-xs tracking-wider text-brand-gold uppercase font-bold">
                    {amenity.title}
                  </h3>
                  <p className="text-[11px] text-stone-400 leading-relaxed font-light">
                    {amenity.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <EnquiryCTA
        title="Host Your Royal Occasion"
        subtitle="Schedule a private walk-through of our majestic Delhi & Jaipur farmhouse estates. Our legacy event consultants will guide your arrangements."
        verticalDefault="Farmhouse"
      />

      <Footer />
    </div>
  );
}
