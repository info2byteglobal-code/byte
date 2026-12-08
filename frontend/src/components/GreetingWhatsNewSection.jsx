import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSiteData } from '../services/api.js';
import { handleImgError } from '../utils/imageFallback.js';
import { getIndianGreeting } from '../utils/greeting.js';
import { scrollByCard } from '../utils/slider.js';

export default function GreetingWhatsNewSection() {
  const onNavigate = useNavigate();
  const { whatsNewCards } = useSiteData();

  const [istGreeting, setIstGreeting] = useState(getIndianGreeting);
  const trackRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setIstGreeting(getIndianGreeting());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleSlide = (dir) => scrollByCard(trackRef.current, dir);

  return (
    <section
      aria-label="What's new"
      className="relative z-10 bg-white text-[#111111] pt-14 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 border-b border-gray-200 shadow-[0_-24px_65px_rgba(0,0,0,0.45)]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-2.5 sm:mb-3">
              <span className="w-2 h-2 rounded-full bg-[#0A74FF]"></span>
              <span>INDIA STANDARD TIME (IST){istGreeting.istTime ? ` • ${istGreeting.istTime}` : ""}</span>
            </div>
            <h2 className="font-display font-normal text-2xl sm:text-4xl md:text-5xl lg:text-[54px] tracking-tight text-[#111111] leading-[1.14]">
              {istGreeting.greeting}. Here’s what’s new
            </h2>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0 self-end pb-1">
            <button
              onClick={() => handleSlide("prev")}
              aria-label="Previous slide"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-gray-500 hover:text-[#111111] hover:bg-gray-100 transition-colors"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </button>
            <button
              onClick={() => handleSlide("next")}
              aria-label="Next slide"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#111111] hover:bg-gray-100 transition-colors"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-7 overflow-x-auto overscroll-x-contain no-scrollbar pb-4 snap-x snap-mandatory [-webkit-overflow-scrolling:touch] [touch-action:pan-x_pan-y]"
        >
          {whatsNewCards.map((card) => (
            <article
              key={card.id}
              onClick={() => onNavigate(card.route)}
              className="shrink-0 w-[82%] sm:w-[330px] md:w-[calc((100%-1.75rem)/2)] lg:w-[390px] snap-start cursor-pointer group flex flex-col"
            >
              <div className="w-full aspect-[16/10] overflow-hidden bg-slate-100 img-zoom-container mb-4 sm:mb-5">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  onError={(e) => handleImgError(e, card.title)}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="font-display font-normal text-xl sm:text-2xl lg:text-[26px] text-[#111111] leading-[1.24] group-hover:text-[#0A74FF] transition-colors">
                {card.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-gray-600 mt-2.5 sm:mt-3 leading-relaxed line-clamp-3">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
