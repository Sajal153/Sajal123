import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldDivider from "@/components/GoldDivider";
import EnquiryCTA from "@/components/EnquiryCTA";
import { ShieldCheck, Compass, Users, MapPin, Award, Navigation } from "lucide-react";

const fleets = [
  {
    category: "Diplomatic Armored Fleet",
    image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?q=80&w=800&auto=format&fit=crop",
    desc: "Discrete, high-security bulletproof SUVs and luxury sedans configured to level VR7/VR9 ballistic standards. Ideal for visiting diplomats and high-net-worth executives.",
    specs: ["Ballistic Protection Level VR7/9", "Highly Trained Ex-Special Forces Chauffeurs", "Satellite Communication Systems"],
  },
  {
    category: "Prestige Executive Sedans",
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=800&auto=format&fit=crop",
    desc: "A pristine lineup of the latest Rolls-Royce Ghost, Mercedes-Maybach S-Class, and Bentley Flying Spur. Perfect for business summits, red carpets, or private arrivals.",
    specs: ["Extended Wheelbase Comfort", "Heated Massaging Reclining Stalls", "In-cabin Onboard Concierge Wi-Fi"],
  },
  {
    category: "Imperial Coaches & Helicopters",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
    desc: "Luxury customized Mercedes Sprinters and private helicopter charters (Bell 407/Augusta Westland) coordinating point-to-point remote resort transfers smoothly.",
    specs: ["Charter Helicopters on Standby", "Luxury Sprinters (6-9 Lounge Seats)", "Luggage Escort & Valet Coordination"],
  },
];

const services = [
  {
    icon: Compass,
    title: "Curated Royal Tours",
    desc: "Private guided historical excursions through Jaipur's forts, Udaipur's lakes, and remote Himalayan passes.",
  },
  {
    icon: ShieldCheck,
    title: "Elite Chauffeur Corps",
    desc: "Discreet and defensive-driving trained pilots, fluent in English, certified under security clearances.",
  },
  {
    icon: Users,
    title: "Corporate Delegation Logistics",
    desc: "Flawless multi-vehicle movements for international business councils and state-guest convoys.",
  },
  {
    icon: Award,
    title: "VIP Air-Side Escort",
    desc: "Priority tarmac pick-ups, discrete customs handling, and private hangar lounge access.",
  },
];

export default function FleetPage() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-espresso">
      <Navbar />

      {/* Fleet Hero Section */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1800&auto=format&fit=crop"
            alt="Luxury prestige fleet lineup"
            className="w-full h-full object-cover brightness-[0.22]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso via-brand-espresso/35 to-transparent" />
        </div>

        <div className="relative z-10 text-center space-y-4 max-w-4xl mx-auto px-4">
          <span className="font-cinzel text-xs tracking-[0.3em] text-brand-gold uppercase block font-semibold">
            Chandni Group Logistics
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-brand-gold-light tracking-wide">
            Tours, Travels & Premium Fleet
          </h1>
          <p className="text-sm text-stone-300 max-w-xl mx-auto font-light leading-relaxed">
            Unrivaled secure transit, bespoke luxury travel packages, and a pristine fleet of elite vehicles. Navigating your journeys across India with absolute safety, prestige, and class.
          </p>
          <div className="flex justify-center pt-2">
            <div className="w-16 h-[1px] bg-brand-gold" />
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4">
          <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
            Prestige Logistics
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-gold-light">
            Sovereign Travel Services
          </h2>
          <p className="text-xs text-stone-400 max-w-md mx-auto font-light leading-relaxed">
            Custom transport options coordinating seamlessly with our hotels, resorts, and real estate estates.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">
          {fleets.map((f) => (
            <div
              key={f.category}
              className="rounded-xl border border-brand-gold/15 bg-brand-dark-wood/20 overflow-hidden flex flex-col justify-between hover:border-brand-gold/30 transition-all duration-300 shadow-xl"
            >
              <div>
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={f.image}
                    alt={f.category}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1200ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-xs text-brand-gold-light font-semibold uppercase tracking-wider">
                    <Navigation size={12} className="text-brand-gold" />
                    <span>{f.category}</span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="font-serif text-xl sm:text-2xl text-brand-gold-light">
                    {f.category}
                  </h3>
                  <p className="text-xs text-stone-300 font-light leading-relaxed">
                    {f.desc}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-brand-gold/5">
                    <p className="text-[10px] uppercase tracking-wider text-brand-gold font-bold">
                      Fleet Specifications:
                    </p>
                    <ul className="grid gap-1.5 pl-4 list-disc text-stone-400 text-[11px] font-light">
                      {f.specs.map((spec, i) => (
                        <li key={i}>{spec}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 mt-4">
                <a
                  href={`/contact?enquiry=${f.category.toLowerCase().replace(/\s+/g, "-")}`}
                  className="flex w-full items-center justify-center rounded-md border border-brand-gold/30 hover:border-brand-gold bg-transparent py-3 text-xs font-semibold tracking-widest uppercase text-brand-gold-light hover:text-brand-espresso hover:bg-brand-gold transition-all duration-300"
                >
                  Book Fleet Segment
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <GoldDivider />

      {/* Services Grid Section */}
      <section className="py-24 bg-brand-dark-wood/30 border-t border-b border-brand-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
              Uncompromising Quality
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-gold-light">
              Premium Mobility Features
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="p-6 rounded-lg border border-brand-gold/10 bg-brand-espresso/60 space-y-4 text-center hover:border-brand-gold/20 transition-colors duration-300"
                >
                  <div className="inline-flex rounded-full bg-brand-gold/10 p-3 text-brand-gold">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-cinzel text-xs tracking-wider text-brand-gold uppercase font-bold">
                    {service.title}
                  </h3>
                  <p className="text-[11px] text-stone-400 leading-relaxed font-light">
                    {service.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <EnquiryCTA
        title="Design Your Custom Itinerary"
        subtitle="Request private security transfers, diplomatic escort details, or premium long-stay chauffeuring packages through our fleet directors."
        verticalDefault="Tours, Travels & Fleet"
      />

      <Footer />
    </div>
  );
}
