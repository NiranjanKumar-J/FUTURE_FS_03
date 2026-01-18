"use client";

export default function MeltingCaramel() {
  return (
    // Change: 'top-0' -> 'bottom-0' & Added 'rotate-180' if you want upward wave, 
    // BUT keeping it normal looks like it drips onto the next section.
    <div className="absolute bottom-0 left-0 w-full h-[150px] z-20 pointer-events-none overflow-hidden leading-none">
      
      {/* Layer 1: Dark Base Caramel */}
      <svg
        className="absolute bottom-0 w-[200%] h-full animate-flow-slow opacity-90 block"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="caramelDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
        </defs>
        <path
          fill="url(#caramelDark)"
          d="M0,0L48,26.7C96,53,192,107,288,122.7C384,139,480,117,576,101.3C672,85,768,75,864,90.7C960,107,1056,149,1152,154.7C1248,160,1344,128,1392,112L1440,96L1440,320L0,320Z"
        ></path>
        {/* Note: Path adjusted to fill bottom (L1440,320 L0,320) */}
      </svg>

      {/* Layer 2: Golden Glossy Caramel */}
      <svg
        className="absolute bottom-0 w-[200%] h-full animate-flow-fast block"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="caramelGold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
          <filter id="gloss">
             <feGaussianBlur in="SourceGraphic" stdDeviation="1" />
          </filter>
        </defs>
        <path
          fill="url(#caramelGold)"
          filter="url(#gloss)"
          fillOpacity="0.95"
          d="M0,0L40,32C80,64,160,128,240,144C320,160,400,128,480,112C560,96,640,96,720,112C800,128,880,160,960,165.3C1040,171,1120,149,1200,128C1280,107,1360,85,1400,74.7L1440,64L1440,320L0,320Z"
        ></path>
      </svg>
      
      {/* Shine on top edge */}
      <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-b from-white/10 to-transparent blur-sm"></div>
    </div>
  );
}