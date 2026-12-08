/* Official BYTE GLOBAL TECHNOLOGIES brand marks (pure SVG) */

/* Official BYTE GLOBAL TECHNOLOGIES logo (supplied artwork, transparent PNG, white wordmark for dark surfaces) */

export const ByteLogoMark = ({ className = 'w-9 h-11' }) => (
  <img src="/favicon.png" alt="" aria-hidden="true" className={className} draggable="false" />
);

export const ByteFullLogo = ({ onClick, compact = false }) => (
  <button
    type="button"
    onClick={onClick}
    className="inline-flex items-center text-left group focus:outline-none select-none shrink-0"
    aria-label="Byte Global Technologies Home"
  >
    <img
      src="/logo.png"
      alt="Byte Global Technologies"
      width="502"
      height="360"
      draggable="false"
      className={
        compact
          ? 'h-[60px] sm:h-[66px] w-auto transition-transform duration-300 group-hover:scale-[1.03]'
          : 'h-24 sm:h-28 w-auto transition-transform duration-300 group-hover:scale-[1.03]'
      }
    />
  </button>
);

export const BuildingWhatsNextTagline = ({ className = 'text-2xl sm:text-3xl' }) => (
  <span className={`font-display font-semibold tracking-tight inline-flex items-baseline flex-wrap justify-center ${className}`}>
    <span className="text-white mr-2">Building What’s</span>
    <span className="inline-flex font-bold">
      <span className="text-[#EF1A1A]">N</span>
      <span className="text-[#FFD200]">e</span>
      <span className="text-[#0A74FF]">x</span>
      <span className="text-[#00B140]">t</span>
    </span>
  </span>
);

export const CircleArrow = ({ light = false }) => (
  <span
    className={`inline-flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-300 group-hover:translate-x-1 ${
      light
        ? 'border-white/40 text-white group-hover:bg-[#0A74FF] group-hover:border-[#0A74FF]'
        : 'border-black/25 text-black group-hover:bg-[#0A74FF] group-hover:border-[#0A74FF] group-hover:text-white'
    }`}
  >
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  </span>
);
