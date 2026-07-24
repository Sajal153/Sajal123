import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldDivider from "@/components/GoldDivider";
import EnquiryCTA from "@/components/EnquiryCTA";
import { Trees, Compass, Sparkles, MapPin, Eye, Award } from "lucide-react";

const resorts = [
  {
    name: "Chandni Forest Hideaway",
    location: "Jim Corbett National Park, Uttarakhand",
    image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?q=80&w=800&auto=format&fit=crop",
    desc: "A luxurious wilderness sanctuary adjacent to the tiger reserve. Indulge in private jungle villas with plunge pools, custom open-top jeep safaris, and riverside fireside dinners.",
  },
  {
    name: "Chandni Lake Vista Resort",
    location: "Lake Kumarakom, Kerala",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=800&auto=format&fit=crop",
    desc: "Tropical lagoon paradise surrounded by majestic backwaters. Features private heritage houseboats, Ayurvedic renewal centers, and infinity sunset pools overlooking the calm waters.",
  },
  {
    name: "Chandni Peak Retreat",
    location: "Shimla Hills, Himachal Pradesh",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
    desc: "Suspended in clouds, an architectural mountain masterpiece. Complete with snow-capped panorama glass suites, wood-fired jacuzzis, and high-altitude custom trekking guides.",
  },
];

const highlights = [
  {
    icon: Trees,
    title: "Eco-Luxe Philosophy",
    desc: "Perfect architectural integration with pristine wilderness preserving native flora and water resources.",
  },
  {
    icon: Sparkles,
    title: "Lagoon Wellness",
    desc: "Ancient therapeutic mud packs, local herbs infusions, and outdoor sunrise yoga decks.",
  },
  {
    icon: Compass,
    title: "Guided Expeditions",
    desc: "Curated wildlife tracking, custom birdwatching, and mountain climbing with native naturalists.",
  },
  {
    icon: Award,
    title: "Connoisseur Dining",
    desc: "Farm-to-table culinary experiences using pristine organic vegetables harvested from our private estate gardens.",
  },
];

const galleryImages = [
  { url: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=400&auto=format&fit=crop", title: "Sunrise Infinity Pool" },
  { url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=400&auto=format&fit=crop", title: "Chandel Glass Suites" },
  { url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=400&auto=format&fit=crop", title: "Luxury Private Safari Setup" },
  { url: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?q=80&w=400&auto=format&fit=crop", title: "Bespoke Al-Fresco Dining" },
];

export default function ResortsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-espresso">
      <Navbar />

      {/* Hero Banner Section */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1800&auto=format&fit=crop"
            alt="Scenic Mountain Resort Setup"
            className="w-full h-full object-cover brightness-[0.22]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso via-brand-espresso/35 to-transparent" />
        </div>

        <div className="relative z-10 text-center space-y-4 max-w-4xl mx-auto px-4">
          <span className="font-cinzel text-xs tracking-[0.3em] text-brand-gold uppercase block font-semibold">
            Bespoke Wilds & Lakes
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-brand-gold-light tracking-wide">
            Luxury Escapes & Resorts
          </h1>
          <p className="text-sm text-stone-300 max-w-xl mx-auto font-light leading-relaxed">
            Pristine mountain vistas, secluded tiger reserves, and tranquil backwaters. Enter a state of luxurious detachment where nature and premium hospitality blend as one.
          </p>
          <div className="flex justify-center pt-2">
            <div className="w-16 h-[1px] bg-brand-gold" />
          </div>
        </div>
      </section>

      {/* Experience Highlights Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4">
          <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
            Nature Refined
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-gold-light">
            Curated Wilderness Experiences
          </h2>
          <p className="text-xs text-stone-400 max-w-md mx-auto font-light leading-relaxed">
            Immerse yourself in spectacular landscapes accompanied by the finest comforts of modern architecture.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {resorts.map((resort) => (
            <div
              key={resort.name}
              className="rounded-xl border border-brand-gold/15 bg-brand-dark-wood/20 overflow-hidden flex flex-col justify-between hover:border-brand-gold/30 transition-all duration-300 shadow-xl"
            >
              <div>
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={resort.image}
                    alt={resort.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1200ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-xs text-brand-gold-light font-medium uppercase tracking-wider">
                    <MapPin size={12} className="text-brand-gold" />
                    <span>{resort.location}</span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="font-serif text-xl sm:text-2xl text-brand-gold-light">
                    {resort.name}
                  </h3>
                  <p className="text-xs text-stone-300 font-light leading-relaxed">
                    {resort.desc}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 mt-4">
                <a
                  href={`/contact?enquiry=${resort.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="flex w-full items-center justify-center rounded-md border border-brand-gold/30 hover:border-brand-gold bg-transparent py-3 text-xs font-semibold tracking-widest uppercase text-brand-gold-light hover:text-brand-espresso hover:bg-brand-gold transition-all duration-300"
                >
                  Request Experience
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <GoldDivider />

      {/* Experiences Grid */}
      <section className="py-24 bg-brand-dark-wood/30 border-t border-b border-brand-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
              Bespoke Indulgences
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-gold-light">
              Unrivaled Experiences
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.title}
                  className="p-6 rounded-lg border border-brand-gold/10 bg-brand-espresso/60 space-y-4 text-center hover:border-brand-gold/20 transition-colors duration-300"
                >
                  <div className="inline-flex rounded-full bg-brand-gold/10 p-3 text-brand-gold">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-cinzel text-xs tracking-wider text-brand-gold uppercase font-bold">
                    {h.title}
                  </h3>
                  <p className="text-[11px] text-stone-400 leading-relaxed font-light">
                    {h.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
            Visual Vignettes
          </span>
          <h2 className="font-serif text-3xl text-brand-gold-light">
            Prestige Portrayals
          </h2>
        </div>

        <div className="grid gap-6 grid-cols-2 md:grid-cols-4">
          {galleryImages.map((g, index) => (
            <div key={index} className="relative group rounded-lg overflow-hidden h-60 border border-brand-gold/10">
              <img
                src={g.url}
                alt={g.title}
                className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="font-cinzel text-[10px] font-bold tracking-widest text-brand-gold-light uppercase flex items-center gap-1">
                  <Eye size={12} /> {g.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Enquiry CTA */}
      <EnquiryCTA
        title="Arrange Your Scenic Escape"
        subtitle="Reserve individual private villas, luxury houseboats, or schedule specialized wild retreats with our private concierge registry."
        verticalDefault="Resorts"
      />

      <Footer />
    </div>
  );
}
