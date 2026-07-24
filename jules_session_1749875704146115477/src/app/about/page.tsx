import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldDivider from "@/components/GoldDivider";
import { History, Award, Compass, HeartHandshake } from "lucide-react";

const milestones = [
  {
    year: "1988",
    title: "The First Keystone",
    desc: "Established as a luxury estate registry in New Delhi by the Chandni family, with a goal to craft peerless properties for India's high-society.",
  },
  {
    year: "1998",
    title: "Hospitality Expansion",
    desc: "Launched the iconic Chandni Palace Jaipur, redefining five-star heritage stay culture with grand courtyards and specialized Mewari butler protocols.",
  },
  {
    year: "2008",
    title: "Diplomatic Logistics",
    desc: "Inception of Chandni Tours & Travels. Securing bulletproof executive sedans and custom tours for global dignitaries and ambassadors.",
  },
  {
    year: "2018",
    title: "Pinnacle Residential Landmarking",
    desc: "Broke ground on The Chandni Pinnacle, Gurgaon — a ₹1500Cr+ milestone of luxury residential skyscrapers offering supreme safety.",
  },
  {
    year: "Present",
    title: "Consolidated Conglomerate",
    desc: "Unifying 5 elite verticals under the sovereign circular emblem of the tiger and river wave, carrying old-world craftsmanship into a modern digital era.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-espresso">
      <Navbar />

      {/* About Hero Section */}
      <section className="relative h-[55vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1800&auto=format&fit=crop"
            alt="Classic Heritage Interior"
            className="w-full h-full object-cover brightness-[0.22]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso via-brand-espresso/35 to-transparent" />
        </div>

        <div className="relative z-10 text-center space-y-4 max-w-4xl mx-auto px-4">
          <span className="font-cinzel text-xs tracking-[0.3em] text-brand-gold uppercase block font-semibold">
            Our Legacy
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-brand-gold-light tracking-wide">
            The Story of Chandni Group
          </h1>
          <p className="text-sm text-stone-300 max-w-xl mx-auto font-light leading-relaxed">
            Spanning over three decades of luxury, craftsmanship, and absolute precision. Discover our history, milestones, and central ethos of sovereign Indian hospitality.
          </p>
          <div className="flex justify-center pt-2">
            <div className="w-16 h-[1px] bg-brand-gold" />
          </div>
        </div>
      </section>

      {/* Mission / Values Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
              Core Ethos
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-gold-light leading-tight">
              An Unyielding Dedication to Extraordinary Standards
            </h2>
            <p className="text-xs text-stone-300 leading-relaxed font-light">
              Founded in 1988, Chandni Group operates at the pinnacle of luxury, safety, and heritage. We hold ourselves to a standard that transcends simple services, treating each hotel stay, transport itinerary, or real estate design as a crafted piece of family legacy.
            </p>
            <p className="text-xs text-stone-300 leading-relaxed font-light">
              Our emblem — a majestic tiger over flowing river waves beneath a crescent moon — represents our deep Indian roots, strength, continuous progress, and royal heritage. It is a watermark of quality stamped across all five sectors of our conglomerate.
            </p>
          </div>

          {/* Visual card */}
          <div className="relative rounded-2xl border border-brand-gold/20 bg-brand-dark-wood/40 p-8 space-y-6 shadow-2xl">
            <h3 className="font-serif text-2xl text-brand-gold-light">
              Our Triple Covenant
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 rounded-full bg-brand-gold/10 p-1.5 text-brand-gold">
                  <Award size={14} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-brand-gold-light uppercase">
                    Timeless Craftsmanship
                  </h4>
                  <p className="text-[11px] text-stone-400 mt-0.5">
                    Reviving antique stone handcarving and classic gold-leaf motifs within high-end hospitality layouts.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 rounded-full bg-brand-gold/10 p-1.5 text-brand-gold">
                  <Compass size={14} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-brand-gold-light uppercase">
                    Absolute Discretion
                  </h4>
                  <p className="text-[11px] text-stone-400 mt-0.5">
                    Handling properties, movements, and bookings with highest standards of privacy protection.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 rounded-full bg-brand-gold/10 p-1.5 text-brand-gold">
                  <HeartHandshake size={14} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-brand-gold-light uppercase">
                    Generational Security
                  </h4>
                  <p className="text-[11px] text-stone-400 mt-0.5">
                    Engineering safe real estate developments and certified fleet segments built to last for generations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* History Timeline */}
      <section className="py-24 bg-brand-dark-wood/20 border-t border-b border-brand-gold/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
              The Chronicle
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-gold-light">
              Corporate Chronology
            </h2>
          </div>

          {/* Timeline list */}
          <div className="relative border-l border-brand-gold/25 ml-4 sm:ml-6 space-y-12">
            {milestones.map((m) => (
              <div key={m.year} className="relative pl-8 sm:pl-10 group">
                {/* Outer ring */}
                <span className="absolute left-0 top-1.5 -translate-x-1/2 h-4.5 w-4.5 rounded-full border-2 border-brand-gold bg-brand-espresso group-hover:bg-brand-gold transition-colors duration-300" />
                
                <div className="space-y-1.5">
                  <span className="font-cinzel text-xs font-bold tracking-widest text-brand-gold block">
                    {m.year} — {m.title}
                  </span>
                  <p className="text-xs text-stone-300 leading-relaxed font-light">
                    {m.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
