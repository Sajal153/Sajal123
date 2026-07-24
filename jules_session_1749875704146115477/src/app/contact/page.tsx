import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldDivider from "@/components/GoldDivider";
import EnquiryCTA from "@/components/EnquiryCTA";
import { Phone, Mail, MapPin, Compass, ShieldCheck } from "lucide-react";

const offices = [
  {
    vertical: "Hotels & Resorts Office",
    address: "Chandra Mahal, Palace Grounds, Jaipur, Rajasthan - 302001",
    phone: "+91 141 9876 543",
    email: "hospitality@chandnigroup.com",
  },
  {
    vertical: "Tours & Travels Command",
    address: "Indira Gandhi International T3 Private Lounge, New Delhi - 110037",
    phone: "+91 11 9876 111",
    email: "fleet@chandnigroup.com",
  },
  {
    vertical: "Real Estate & Estates Holding",
    address: "Level 42, The Pinnacle Tower, Golf Course Rd, Gurgaon - 122002",
    phone: "+91 124 9876 222",
    email: "developments@chandnigroup.com",
  },
];

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-espresso">
      <Navbar />

      {/* Contact Hero Section */}
      <section className="relative h-[55vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1800&auto=format&fit=crop"
            alt="Private Luxury Concierge"
            className="w-full h-full object-cover brightness-[0.22]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-espresso via-brand-espresso/35 to-transparent" />
        </div>

        <div className="relative z-10 text-center space-y-4 max-w-4xl mx-auto px-4">
          <span className="font-cinzel text-xs tracking-[0.3em] text-brand-gold uppercase block font-semibold">
            Private Registry
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-brand-gold-light tracking-wide">
            Connect With Our Concierge
          </h1>
          <p className="text-sm text-stone-300 max-w-xl mx-auto font-light leading-relaxed">
            Reach out to our vertical holding offices directly, or request a secured private meeting with our client-relations team. Complete discretion guaranteed.
          </p>
          <div className="flex justify-center pt-2">
            <div className="w-16 h-[1px] bg-brand-gold" />
          </div>
        </div>
      </section>

      {/* Corporate Offices Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4">
          <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold uppercase block">
            Offices & Command Centers
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-gold-light">
            Sovereign Verticals Addresses
          </h2>
          <p className="text-xs text-stone-400 max-w-md mx-auto font-light leading-relaxed">
            Each of our key portfolios maintains separate specialized registries for maximum executive focus.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {offices.map((office) => (
            <div
              key={office.vertical}
              className="p-8 rounded-xl border border-brand-gold/15 bg-brand-dark-wood/30 hover:border-brand-gold/30 transition-all duration-300 shadow-xl space-y-5"
            >
              <h3 className="font-cinzel text-xs font-bold tracking-[0.18em] text-brand-gold uppercase border-b border-brand-gold/10 pb-3">
                {office.vertical}
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-2.5 text-xs text-stone-300">
                  <MapPin size={14} className="text-brand-gold flex-shrink-0 mt-0.5" />
                  <span className="font-light leading-relaxed">{office.address}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-stone-300">
                  <Phone size={14} className="text-brand-gold" />
                  <span className="font-light">{office.phone}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-stone-300">
                  <Mail size={14} className="text-brand-gold" />
                  <span className="font-light">{office.email}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <GoldDivider />

      {/* Main Enquiry Form Integrated Component */}
      <EnquiryCTA
        title="Register General Inquiry"
        subtitle="Specify which executive vertical or project holding you are trying to contact below. A dedicated relations officer will confirm receipt within 12 business hours."
      />

      {/* Security Statement Strip */}
      <section className="py-16 bg-brand-dark-wood/20 border-t border-brand-gold/10 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="inline-flex rounded-full bg-brand-gold/10 p-2 text-brand-gold">
            <ShieldCheck size={20} />
          </div>
          <h3 className="font-serif text-xl text-brand-gold-light">
            Secure Communications & NDA Protocols
          </h3>
          <p className="text-xs text-stone-400 max-w-xl mx-auto font-light leading-relaxed">
            Under section 4 of our corporate charter, all initial consultation records are secure and fully covered under automatic non-disclosure codes. Private keys and safe digital transmission protocols are available upon request.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
