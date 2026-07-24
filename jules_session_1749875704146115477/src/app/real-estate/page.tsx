import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldDivider from "@/components/GoldDivider";
import EnquiryCTA from "@/components/EnquiryCTA";
import { Landmark, ShieldCheck, MapPin, TrendingUp, Compass, Award } from "lucide-react";

const properties = [
  {
    name: "The Chandni Pinnacle",
    location: "Golf Course Road, Gurgaon",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
    desc: "A sky-high masterpiece of ultra-luxury residences. Features private infinity elevators, custom Italian marble flooring, sky lawns, and dedicated family bunkers.",
    status: "Pre-sales Open",
    investmentValue: "₹35 Cr Onwards",
  },
  {
    name: "Aman Heights & Estates",
    location: "Chanakyapuri, New Delhi",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop",
    desc: "Bespoke state-of-the-art mansions located in India's most guarded ambassadorial enclave. Absolute privacy, triple-redundant structural engineering, and private security checkpoints.",
    status: "Private Registry Only",
    investmentValue: "Price on Application",
  },
  {
    name: "Chandni River Walk Estates",
    location: "Rishikesh Hills, Uttarakhand",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=800&auto=format&fit=crop",
    desc: "Gated sanctuary of luxury riverside villas overlooking the sacred Ganges. Built with traditional stone craftsmanship combined with top-tier solar backup grids and air purification.",
    status: "90% Sold Out",
    investmentValue: "₹18 Cr Onwards",
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Unmatched Confidentiality",
    desc: "All buyers undergo strict credentials verification. No public registry listings or disclosures.",
  },
  {
    icon: TrendingUp,
    title: "Exceptional Asset Appreciation",
    desc: "Historically securing 15%+ YoY capital appreciation in India's most exclusive zip codes.",
  },
  {
    icon: Compass,
    title: "Masterplanned Locations",
    desc: "Strategically located assets ensuring lasting environmental view rights and high liquidity metrics.",
  },
  {
    icon: Award,
    title: "Award-winning Engineering",
    desc: "Built to seismic-zone-V standards, prioritizing green credits and heavy architectural load factors.",
  },
];

export default function RealEstatePage() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-espresso">
      <Navbar />

      {/* Skyline/Property Hero Section */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1800&auto=format&fit=crop"
            alt="Ultra-luxury skyline residential villa"
            className="w-full h-full object-cover brightness-[0.22]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso via-brand-espresso/35 to-transparent" />
        </div>

        <div className="relative z-10 text-center space-y-4 max-w-4xl mx-auto px-4">
          <span className="font-cinzel text-xs tracking-[0.3em] text-brand-gold uppercase block font-semibold">
            Chandni Group Estates
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-brand-gold-light tracking-wide">
            Legacy Developments & Real Estate
          </h1>
          <p className="text-sm text-stone-300 max-w-xl mx-auto font-light leading-relaxed">
            Crafting the ultimate landmarks of luxury, stability, and capital preservation. Explore high-end skyscrapers, gated hillside sanctuaries, and imperial mansions.
          </p>
          <div className="flex justify-center pt-2">
            <div className="w-16 h-[1px] bg-brand-gold" />
          </div>
        </div>
      </section>

      {/* Properties listings showcase */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4">
          <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
            Signature Enclaves
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-gold-light">
            Iconic Portfolio Listings
          </h2>
          <p className="text-xs text-stone-400 max-w-md mx-auto font-light leading-relaxed">
            Every structure represents a landmark of aesthetic harmony, elite construction material, and ultimate private security.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">
          {properties.map((property) => (
            <div
              key={property.name}
              className="rounded-xl border border-brand-gold/15 bg-brand-dark-wood/20 overflow-hidden flex flex-col justify-between hover:border-brand-gold/30 transition-all duration-300 shadow-xl"
            >
              <div>
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1200ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso/80 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 bg-brand-gold text-brand-espresso px-3 py-1.5 rounded-md text-[9px] font-bold uppercase tracking-wider">
                    {property.status}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-brand-gold">
                      <MapPin size={10} /> {property.location}
                    </span>
                    <h3 className="font-serif text-2xl text-brand-gold-light">
                      {property.name}
                    </h3>
                  </div>
                  <p className="text-xs text-stone-300 font-light leading-relaxed">
                    {property.desc}
                  </p>

                  <div className="pt-4 border-t border-brand-gold/10 flex justify-between items-center">
                    <span className="text-[10px] text-stone-500 uppercase tracking-widest">
                      Estimated Holding Value
                    </span>
                    <span className="text-xs font-bold text-brand-gold">
                      {property.investmentValue}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 mt-4">
                <a
                  href={`/contact?enquiry=${property.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="flex w-full items-center justify-center rounded-md border border-brand-gold/30 hover:border-brand-gold bg-transparent py-3 text-xs font-semibold tracking-widest uppercase text-brand-gold-light hover:text-brand-espresso hover:bg-brand-gold transition-all duration-300"
                >
                  Acquire Investment Spec Sheet
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <GoldDivider />

      {/* Trust Investment section */}
      <section className="py-24 bg-brand-dark-wood/30 border-t border-b border-brand-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
              Investment Integrity
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-gold-light">
              Why Invest With Chandni Group
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="p-6 rounded-lg border border-brand-gold/10 bg-brand-espresso/60 space-y-4 text-center hover:border-brand-gold/20 transition-colors duration-300"
                >
                  <div className="inline-flex rounded-full bg-brand-gold/10 p-3 text-brand-gold">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-cinzel text-xs tracking-wider text-brand-gold uppercase font-bold">
                    {v.title}
                  </h3>
                  <p className="text-[11px] text-stone-400 leading-relaxed font-light">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <EnquiryCTA
        title="Acquire Legacy Lands & Estates"
        subtitle="Schedule a secure, private presentation of our upcoming projects and investment structures with our chief acquisitions director."
        verticalDefault="Real Estate"
      />

      <Footer />
    </div>
  );
}
