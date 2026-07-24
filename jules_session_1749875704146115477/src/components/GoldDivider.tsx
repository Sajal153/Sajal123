import React from "react";

interface GoldDividerProps {
  className?: string;
  withEmblem?: boolean;
}

export default function GoldDivider({ className = "", withEmblem = true }: GoldDividerProps) {
  return (
    <div className={`relative flex items-center justify-center py-8 ${className}`}>
      {/* Left Hairline Rule */}
      <div className="h-[1px] flex-grow bg-gradient-to-r from-transparent via-brand-gold/40 to-brand-gold" />

      {/* Center Motif / Emblem */}
      {withEmblem ? (
        <div className="mx-4 flex items-center justify-center">
          {/* Circular Diamond/Floral Ring Motif */}
          <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-brand-gold bg-brand-dark-wood shadow-md shadow-black">
            {/* Tiny Tiger Motif or Crescent in Gold */}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-brand-gold-light"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3a9 9 0 0 0 9 9 9 9 0 1 1-9-9Z"
                fill="currentColor"
              />
            </svg>
            {/* Golden particles/stars */}
            <span className="absolute -top-1 -left-1 h-1 w-1 rounded-full bg-brand-gold animate-ping" />
            <span className="absolute -bottom-1 -right-1 h-1 w-1 rounded-full bg-brand-gold animate-ping" />
          </div>
        </div>
      ) : (
        <div className="mx-4 h-1.5 w-1.5 rotate-45 border border-brand-gold bg-brand-gold" />
      )}

      {/* Right Hairline Rule */}
      <div className="h-[1px] flex-grow bg-gradient-to-l from-transparent via-brand-gold/40 to-brand-gold" />
    </div>
  );
}
