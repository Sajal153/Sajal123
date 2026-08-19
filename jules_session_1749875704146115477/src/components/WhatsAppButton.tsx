"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const whatsappUrl =
    "https://wa.me/917000840249?text=Hello%20Rasoi%20Raja%2C%20I%20am%20interested%20in%20a%20business%20partnership%20opportunity.%20Please%20share%20more%20details.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm rounded-full shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-emerald-300/40 group"
      aria-label="Chat with Rasoi Raja on WhatsApp"
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
      </span>
      <MessageCircle size={20} className="fill-current" />
      <span className="hidden sm:inline font-bold">WhatsApp Enquiries</span>
    </a>
  );
}
