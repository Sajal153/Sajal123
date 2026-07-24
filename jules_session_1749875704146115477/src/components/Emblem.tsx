import React from "react";

interface EmblemProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export default function Emblem({ className = "", size = 80, showText = false }: EmblemProps) {
  return (
    <div className={`flex flex-col items-center justify-center text-center ${className}`}>
      <div 
        className="relative flex items-center justify-center rounded-full border-2 border-brand-gold bg-brand-dark-wood p-2 shadow-lg shadow-black/80 transition-all duration-700 hover:rotate-6 hover:border-brand-gold-light"
        style={{ width: size, height: size }}
      >
        {/* Background Texture/Pattern */}
        <div className="absolute inset-0.5 rounded-full border border-brand-gold/30 bg-[radial-gradient(#1a0e0a_20%,#0c0705_80%)] opacity-80" />
        
        {/* Diamond and Floral Border Motif Ring */}
        <svg 
          className="absolute inset-0 w-full h-full animate-[spin_120s_linear_infinite]" 
          viewBox="0 0 100 100"
          fill="none"
        >
          <circle cx="50" cy="50" r="46" stroke="rgba(201,162,39,0.3)" strokeWidth="0.5" strokeDasharray="2 2" />
          <circle cx="50" cy="50" r="44" stroke="rgba(216,182,92,0.15)" strokeWidth="0.5" />
          {/* Diamond motif markers */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <rect
              key={angle}
              x="49"
              y="5"
              width="2"
              height="2"
              transform={`rotate(${angle} 50 50)`}
              fill="#C9A227"
              className="opacity-70"
            />
          ))}
        </svg>

        {/* Core emblem components */}
        <div className="relative z-10 flex flex-col items-center justify-center">
          {/* Crescent Moon above */}
          <svg
            width={size * 0.18}
            height={size * 0.18}
            viewBox="0 0 24 24"
            fill="none"
            className="text-brand-gold-light drop-shadow-[0_0_2px_rgba(216,182,92,0.6)]"
          >
            <path
              d="M12 3a9 9 0 0 0 9 9 9 9 0 1 1-9-9Z"
              fill="currentColor"
            />
          </svg>

          {/* Tiger Silhouette inside circle */}
          <svg
            width={size * 0.45}
            height={size * 0.45}
            viewBox="0 0 100 100"
            className="text-brand-gold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] -mt-1"
            fill="currentColor"
          >
            {/* Elegant simplified roaring tiger head / roar outline */}
            <path d="M70,55 C70,45 60,35 48,32 C45,31 40,32 37,34 C35,35 32,38 29,38 C26,38 24,35 21,35 C18,35 15,38 15,40 C15,43 18,45 20,45 C23,45 25,43 27,43 C29,43 32,46 34,48 C36,50 34,54 36,56 C37,57 41,56 43,58 C45,60 43,64 45,66 C47,68 51,66 53,68 C55,70 54,74 57,75 C60,76 62,72 65,70 C68,68 70,62 70,55 Z M50,42 C51.5,42 52.5,43 52.5,44 C52.5,45 51.5,46 50,46 C48.5,46 47.5,45 47.5,44 C47.5,43 48.5,42 50,42 Z" />
            <path d="M48,22 C44,24 40,28 38,32 C41,31 45,31 49,32 C54,33 58,36 61,40 C63,35 60,28 54,24 C52,23 50,22 48,22 Z" className="opacity-90" />
            <path d="M30,55 C26,55 22,58 20,62 C23,62 26,60 29,58 C32,56 32,55 30,55 Z" />
          </svg>

          {/* River Waves Motif below */}
          <svg
            width={size * 0.55}
            height={size * 0.15}
            viewBox="0 0 100 30"
            className="text-brand-gold-light/80 -mt-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M10,10 Q25,2 40,10 T70,10 T100,10" />
            <path d="M5,20 Q22,12 39,20 T72,20 T105,20" strokeWidth="1.5" className="opacity-60" />
          </svg>
        </div>
      </div>

      {showText && (
        <div className="mt-3 flex flex-col items-center">
          <span className="font-cinzel text-xs tracking-[0.25em] text-brand-gold-light uppercase font-bold sm:text-sm">
            Chandni Group
          </span>
          <span className="text-[9px] tracking-[0.15em] text-stone-400 font-light uppercase mt-0.5">
            Legacy of Indian Luxury
          </span>
        </div>
      )}
    </div>
  );
}
