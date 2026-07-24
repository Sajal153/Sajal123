import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldDivider from "@/components/GoldDivider";
import EnquiryCTA from "@/components/EnquiryCTA";
import { Compass, Sparkles, MapPin, Key, Coffee, ShieldCheck } from "lucide-react";

const hotels = [
  {
    name: "Chandni Palace",
    location: "Jaipur, Rajasthan",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
    desc: "A restored 19th-century royal fortress offering grand courtyards, gold-leaf ceilings, and butler service reminiscent of Rajput kings.",
    features: ["Private Courtyard Suites", "Heritage Spa Sanctuary", "Royal Dining Hall"],
  },
  {
    name: "The Chandni Residency",
    location: "Lutyens Delhi, New Delhi",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop",
    desc: "Discrete architectural elegance in the capital's most prestigious zip code. Serving diplomats and visiting heads of state.",
    features: ["Bulletproof Glass Security", "Helipad Access", "Michelin-Starred Kitchen"],
  },
  {
    name: "Chandni Lake Vista",
    location: "Udaipur, Rajasthan",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=800&auto=format&fit=crop",
    desc: "Floating marvel on the waters of Lake Pichola. Spectacular sunset terraces, private boat docks, and classical Mewar music lounges.",
    features: ["Overwater Floating Suites", "Private Pontoon Transfers", "Rooftop Jharokha Lounges"],
  },
];

const amenities = [
  {
    icon: Key,
    title: "Royal Butler Service",
    desc: "Personalized 24/7 dedicated concierge matching your precise comfort desires.",
  },
  {
    icon: Coffee,
    title: "Signature Imperial Dining",
    desc: "Custom-crafted menus by legendary chefs reviving historical recipes from royal kitchens.",
  },
  {
    icon: Sparkles,
    title: "Heritage Wellness Spa",
    desc: "Ayurvedic treatments, gold-infused skin therapies, and somatic meditation chambers.",
  },
  {
    icon: ShieldCheck,
    title: "Maximum Security Protocols",
    desc: "State-of-the-art secure entries, discrete exit routes, and dedicated security briefs.",
  },
];

export default function HotelsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-espresso">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1800&auto=format&fit=crop"
            alt="Heritage Hotel Suite"
            className="w-full h-full object-cover brightness-[0.22]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso via-brand-espresso/30 to-transparent" />
        </div>

        <div className="relative z-10 text-center space-y-4 max-w-4xl mx-auto px-4">
          <span className="font-cinzel text-xs tracking-[0.3em] text-brand-gold uppercase block font-semibold">
            Chandni Group Hospitality
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-brand-gold-light tracking-wide">
            Heritage Hotels & Suites
          </h1>
          <p className="text-sm text-stone-300 max-w-xl mx-auto font-light leading-relaxed">
            Where majestic Indian architecture meets modern high-society comfort. Indulge in stays designed for those who appreciate old-world craftsmanship.
          </p>
          <div className="flex justify-center pt-2">
            <div className="w-16 h-[1px] bg-brand-gold" />
          </div>
        </div>
      </section>

      {/* Property Showcase Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4">
          <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
            Our Elite Collection
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-gold-light">
            Sovereign Stays
          </h2>
          <p className="text-xs text-stone-400 max-w-md mx-auto font-light leading-relaxed">
            Every property is an hand-crafted masterpiece preserving legacy details with five-star luxury amenities.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">
          {hotels.map((hotel) => (
            <div
              key={hotel.name}
              className="rounded-xl border border-brand-gold/15 bg-brand-dark-wood/30 overflow-hidden flex flex-col justify-between hover:border-brand-gold/30 transition-all duration-300 shadow-xl"
            >
              <div>
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1000ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-xs text-brand-gold-light font-medium uppercase tracking-wider">
                    <MapPin size={12} className="text-brand-gold" />
                    <span>{hotel.location}</span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="font-serif text-2xl text-brand-gold-light">
                    {hotel.name}
                  </h3>
                  <p className="text-xs text-stone-300 font-light leading-relaxed">
                    {hotel.desc}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-brand-gold/5">
                    <p className="text-[10px] uppercase tracking-wider text-brand-gold font-bold">
                      Signature Perks:
                    </p>
                    <ul className="grid gap-1.5 pl-4 list-disc text-stone-400 text-[11px] font-light">
                      {hotel.features.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 mt-4">
                <a
                  href={`/contact?enquiry=${hotel.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="flex w-full items-center justify-center rounded-md border border-brand-gold/30 hover:border-brand-gold bg-transparent py-3 text-xs font-semibold tracking-widest uppercase text-brand-gold-light hover:text-brand-espresso hover:bg-brand-gold transition-all duration-300"
                >
                  Reserve Suite
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <GoldDivider />

      {/* Amenities Section */}
      <section className="py-24 bg-brand-dark-wood/30 border-t border-b border-brand-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
              Incomparable Living
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-gold-light">
              Refined Guest Services
            </h2>
            <p className="text-xs text-stone-400 max-w-md mx-auto font-light leading-relaxed">
              We cater to your high-society standards with attention to every sensory detail.
            </p>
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

      {/* Booking Enquiry CTA */}
      <EnquiryCTA
        title="Inquire For A Heritage Stay"
        subtitle="Specify your luxury hotel preference, arrival dates, and transport requirement below. Our private guest relations office will reach out directly."
        verticalDefault="Hotels"
      />

      <Footer />
    </div>
  );
}
