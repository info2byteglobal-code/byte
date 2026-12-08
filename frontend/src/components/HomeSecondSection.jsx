import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSiteData } from '../services/api.js';
import { handleImgError } from '../utils/imageFallback.js';

export default function HomeSecondSection() {
  const onNavigate = useNavigate();
  const { methodology } = useSiteData();

  const sectionRef = useRef(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal-up") || [];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.14 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const alternatingBlocks = [
    {
      eyebrow: "01 / WHO WE ARE",
      title: "Technology that moves business forward.",
      body: "Byte Global Technologies combines intelligent technology, skilled professionals, and strategic transformation capabilities to help organizations build, scale, and evolve in an AI-first economy.",
      highlight: "Headquartered in Hyderabad, India, with active enterprise delivery across 7 international markets.",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1800&q=90",
      caption: "Enterprise Architecture & Strategy Hub",
      ctaLabel: "About Byte Global",
      ctaRoute: "/about",
      imageSide: "left"
    },
    {
      eyebrow: "02 / ONE PARTNER ACROSS THE STACK",
      title: "Fewer handoffs. Tighter alignment. Connected outcomes.",
      body: "We work across artificial intelligence, software engineering, cloud infrastructure, cybersecurity, talent solutions, digital transformation, learning, and overseas recruitment—as one unified partner, not eight fragmented vendors.",
      highlight: "360° Technology & Talent integration engineered for speed and accountability.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1800&q=90",
      caption: "Unified Engineering & Talent Ecosystem",
      ctaLabel: "Explore Artificial Intelligence",
      ctaRoute: "/artificial-intelligence",
      imageSide: "right"
    },
    {
      eyebrow: "03 / ENTERPRISE CREDENTIALS & GOVERNANCE",
      title: "Built on trust, compliance, and long-term partnership.",
      body: "Registered as BYTEGLOBAL TECHNOLOGIES PRIVATE LIMITED (CIN: U62013TS2026PTC216655), we adhere to rigorous international quality, data privacy, and engineering governance standards.",
      highlight: "ISO-aligned delivery frameworks for regulated global industries.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=90",
      caption: "Global Corporate Standards",
      ctaLabel: "Explore Our Services",
      ctaRoute: "/services",
      imageSide: "left"
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="relative z-10 bg-white text-[#0A0A0C] py-16 sm:py-20 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16 lg:mb-24">
          <div className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#0A74FF] font-semibold">
              ABOUT BYTE GLOBAL
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl tracking-tight mt-3 leading-[1.08]">
              Engineered for impact. <br />
              <span className="text-gray-400">Built for the long run.</span>
            </h2>
          </div>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 shrink-0 w-full sm:w-auto">
            <div className="px-3 sm:px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A0A0C]">8</div>
              <div className="text-[11px] text-gray-600 mt-0.5 font-medium">Practices</div>
            </div>
            <div className="px-3 sm:px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A74FF]">7</div>
              <div className="text-[11px] text-gray-600 mt-0.5 font-medium">Markets</div>
            </div>
            <div className="px-3 sm:px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#00B140]">360°</div>
              <div className="text-[11px] text-gray-600 mt-0.5 font-medium">Tech & Talent</div>
            </div>
          </div>
        </div>

        <div className="space-y-16 sm:space-y-20 lg:space-y-28">
          {alternatingBlocks.map((block, idx) => (
            <div
              key={block.eyebrow}
              className="reveal-up grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center"
            >
              <div className={`lg:col-span-6 ${block.imageSide === "right" ? "lg:order-2" : "lg:order-1"}`}>
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#0D1321] shadow-2xl img-zoom-container border border-slate-200/70">
                  <img
                    src={block.image}
                    alt={block.title}
                    loading="lazy"
                    onError={(e) => handleImgError(e, block.caption)}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 flex items-center justify-between gap-2 text-white">
                    <div>
                      <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#FFD200] block">
                        {block.eyebrow}
                      </span>
                      <p className="font-display font-semibold text-sm sm:text-lg mt-0.5">{block.caption}</p>
                    </div>
                    <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/15 backdrop-blur-md shrink-0">
                      0{idx + 1} / 03
                    </span>
                  </div>
                </div>
              </div>

              <div className={`lg:col-span-6 ${block.imageSide === "right" ? "lg:order-1" : "lg:order-2"}`}>
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#0A74FF] font-semibold">
                  {block.eyebrow}
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-4xl mt-3 leading-tight text-[#0A0A0C]">
                  {block.title}
                </h3>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed mt-4 sm:mt-5">
                  {block.body}
                </p>
                <div className="mt-5 sm:mt-6 pl-4 border-l-4 border-[#0A74FF]">
                  <p className="text-sm font-semibold text-[#0A0A0C]">{block.highlight}</p>
                </div>
                <div className="mt-7 sm:mt-8">
                  <button
                    onClick={() => onNavigate(block.ctaRoute)}
                    className="group inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#070B14] hover:bg-[#0A74FF] text-white text-sm font-semibold transition-all shadow-lg"
                  >
                    <span>{block.ctaLabel}</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal-up mt-20 sm:mt-24 pt-14 sm:pt-16 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#0A74FF] font-semibold">
                OUR DELIVERY FRAMEWORK
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-4xl mt-2">
                Transform today. Compete tomorrow.
              </h3>
            </div>
            <p className="text-sm text-gray-500 max-w-md mt-3 md:mt-0">
              A disciplined, repeatable lifecycle taking enterprise initiatives from discovery to global production scale.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {methodology.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-slate-50 hover:bg-[#070B14] hover:text-white transition-all duration-300 group border border-slate-200"
              >
                <span className="font-mono text-sm font-bold text-[#0A74FF] group-hover:text-[#FFD200]">{item.step}.</span>
                <h4 className="font-display font-bold text-xl mt-2.5">{item.title}</h4>
                <p className="text-xs text-gray-600 group-hover:text-gray-300 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
