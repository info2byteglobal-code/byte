import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { CircleArrow } from '../components/Brand.jsx';
import { useSiteData, getServiceRoute } from '../services/api.js';
import { handleImgError } from '../utils/imageFallback.js';
import { scrollByCard } from '../utils/slider.js';
import FixedAnimatedHero from '../components/FixedAnimatedHero.jsx';
import GreetingWhatsNewSection from '../components/GreetingWhatsNewSection.jsx';
import HomeSecondSection from '../components/HomeSecondSection.jsx';

export default function HomePage() {
  const onNavigate = useNavigate();
  const { services, industries, insights } = useSiteData();

  const [activeCapIdx, setActiveCapIdx] = useState(0);
  const [insightTab, setInsightTab] = useState("all");
  const currentService = services[activeCapIdx];
  const sliderRef = useRef(null);

  const scrollSlider = (dir) => scrollByCard(sliderRef.current, dir);

  const insightCategories = [
    { id: "all", label: "All Insights" },
    { id: "news", label: "News" },
    { id: "articles", label: "Articles" },
    { id: "case-studies", label: "Case Studies" },
    { id: "technology-insights", label: "Technology Insights" }
  ];

  const filteredHomeInsights =
    insightTab === "all"
      ? insights.slice(0, 4)
      : insights.filter((item) => item.type === insightTab);

  const renderCapCard = (srv) => (
    <div className="relative aspect-[4/3] md:aspect-[4/5] lg:aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#0D1321]">
      <img
        key={srv.image}
        src={srv.image}
        alt={srv.title}
        onError={(e) => handleImgError(e, srv.title)}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/40 to-transparent" />
      <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
        <span className="inline-block px-3 py-1 rounded-full bg-[#0A74FF] text-white font-mono text-xs uppercase">
          Capability {srv.id}
        </span>
        <h4 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-white mt-2.5">
          {srv.title}
        </h4>
        <p className="text-gray-200 text-xs sm:text-sm mt-2 max-w-lg line-clamp-2 lg:line-clamp-none">{srv.shortDesc}</p>
        <button
          onClick={(e) => { e.stopPropagation(); onNavigate(getServiceRoute(srv.slug)); }}
          className="mt-3 sm:mt-5 inline-flex items-center gap-2.5 px-5 sm:px-6 py-2.5 sm:py-3 bg-white text-[#070B14] hover:bg-[#0A74FF] hover:text-white font-semibold text-xs sm:text-sm rounded-full transition-colors"
        >
          <span>Explore {srv.title}</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="relative">
      <FixedAnimatedHero />
      <GreetingWhatsNewSection />
      <HomeSecondSection />

      {/* INTERACTIVE CAPABILITIES SECTION */}
      <section className="relative z-10 bg-[#070B14] text-white py-16 sm:py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-10 sm:pb-12 border-b border-white/15">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFD200]">
                WHAT WE DO • 8 CAPABILITIES
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl tracking-tight mt-3">
                Eight ways we help you <br />
                <span className="text-gray-400">build, scale and evolve.</span>
              </h2>
            </div>
            <button
              onClick={() => onNavigate("/services")}
              className="mt-6 lg:mt-0 inline-flex items-center gap-3 text-sm font-semibold text-white hover:text-[#0A74FF] transition-colors group"
            >
              <span>View All Services</span>
              <CircleArrow light />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-10 mt-10 sm:mt-12 items-start">
            {/* LEFT: capability list (on phones the related photo opens right under the selected item) */}
            <div className="md:col-span-1 lg:col-span-6 divide-y divide-white/10">
              {services.map((srv, idx) => {
                const isActive = idx === activeCapIdx;
                return (
                  <div
                    key={srv.id}
                    onMouseEnter={() => { if (window.matchMedia('(hover: hover)').matches) setActiveCapIdx(idx); }}
                    onClick={(e) => {
                      const el = e.currentTarget;
                      setActiveCapIdx(idx);
                      if (window.innerWidth < 768) setTimeout(() => el.scrollIntoView({ block: 'start', behavior: 'smooth' }), 80);
                    }}
                    className={`scroll-mt-24 py-4 sm:py-5 px-3 sm:px-4 rounded-xl cursor-pointer transition-all ${
                      isActive ? "bg-white/[0.07]" : "hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 sm:gap-4">
                      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                        <span className={`font-mono text-xs sm:text-sm ${isActive ? "text-[#FFD200]" : "text-gray-500"}`}>
                          {srv.id}
                        </span>
                        <h3 className={`font-display font-bold text-lg md:text-xl lg:text-2xl ${isActive ? "text-white" : "text-gray-400"}`}>
                          {srv.title}
                        </h3>
                      </div>
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center border text-sm shrink-0 transition-all ${
                        isActive ? "bg-[#0A74FF] border-[#0A74FF] text-white" : "border-white/20 text-gray-400"
                      }`}>
                        →
                      </span>
                    </div>
                    {isActive && (
                      <div className="mt-3 pl-7 sm:pl-9 md:pl-8">
                        <p className="text-sm text-gray-300 leading-relaxed">{srv.fullDesc}</p>
                        <div className="flex flex-wrap gap-2 mt-3.5">
                          {srv.tags.map((t) => (
                            <span key={t} className="px-2.5 py-1 text-[11px] font-mono bg-white/10 text-gray-200 rounded-full">
                              {t}
                            </span>
                          ))}
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onNavigate(getServiceRoute(srv.slug));
                          }}
                          className="mt-4 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#FFD200] hover:text-white transition-colors"
                        >
                          <span>Explore {srv.title}</span>
                          <span>→</span>
                        </button>

                        {/* phones only: the related photo comes right below the selected capability */}
                        <div className="md:hidden mt-5 -ml-7 sm:-ml-9">
                          {renderCapCard(srv)}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* RIGHT (tablet + desktop): related photo for the selected capability */}
            <div className="hidden md:block md:col-span-1 lg:col-span-6 md:sticky md:top-28">
              {renderCapCard(currentService)}
            </div>
          </div>
        </div>
      </section>

      {/* FIXED PARALLAX BACKGROUND SHOWCASE BAND */}
      <section
        className="relative z-10 parallax-fixed-bg py-20 sm:py-28 lg:py-36 text-white"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(7, 11, 20, 0.90), rgba(7, 11, 20, 0.55)), url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=90')"
        }}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl bg-[#070B14]/80 backdrop-blur-md p-6 sm:p-10 lg:p-12 rounded-3xl border border-white/15 shadow-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#FFD200]">
              INFRASTRUCTURE TO INTELLIGENCE
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl mt-3 leading-tight">
              AI is changing business. We help you build for it.
            </h2>
            <p className="text-gray-200 mt-4 text-sm sm:text-base lg:text-lg leading-relaxed">
              Discover how Byte Global Technologies combines Hyderabad’s premier engineering talent with enterprise-grade Generative AI across 7 international markets.
            </p>
            <div className="mt-7 sm:mt-8 flex flex-wrap gap-3 sm:gap-4">
              <button
                onClick={() => onNavigate("/artificial-intelligence")}
                className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#0A74FF] hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm transition-all shadow-lg shadow-blue-600/30"
              >
                Explore Artificial Intelligence →
              </button>
              <button
                onClick={() => onNavigate("/about")}
                className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/30 hover:border-white text-white font-semibold text-xs sm:text-sm transition-all"
              >
                About Our Company
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES CAROUSEL */}
      <section className="relative z-10 bg-white text-[#0A0A0C] py-16 sm:py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#0A74FF] font-semibold">
                9 INDUSTRIES WE SERVE
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight mt-3 leading-tight">
                Deep expertise across <br />
                <span className="text-gray-400">regulated, complex sectors.</span>
              </h2>
            </div>
            <div className="flex items-center gap-3 self-end md:self-auto">
              <button
                onClick={() => scrollSlider("prev")}
                aria-label="Previous Industry"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-gray-300 hover:bg-[#070B14] hover:text-white flex items-center justify-center transition-all"
              >
                ←
              </button>
              <button
                onClick={() => scrollSlider("next")}
                aria-label="Next Industry"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-gray-300 hover:bg-[#0A74FF] hover:border-[#0A74FF] hover:text-white flex items-center justify-center transition-all"
              >
                →
              </button>
            </div>
          </div>

          <div ref={sliderRef} className="flex gap-5 sm:gap-6 overflow-x-auto overscroll-x-contain no-scrollbar pb-4 snap-x snap-mandatory [-webkit-overflow-scrolling:touch] [touch-action:pan-x_pan-y]">
            {industries.map((ind, idx) => (
              <div
                key={ind.id}
                onClick={() => onNavigate(`/industries?sector=${ind.id}`)}
                className="shrink-0 w-[82%] sm:w-[340px] md:w-[calc((100%-1.5rem)/2)] lg:w-[370px] snap-start cursor-pointer group rounded-2xl overflow-hidden bg-[#0D1321] text-white flex flex-col justify-between relative h-[420px] sm:h-[460px] shadow-xl img-zoom-container"
              >
                <img
                  src={ind.image}
                  alt={ind.name}
                  loading="lazy"
                  onError={(e) => handleImgError(e, ind.name)}
                  className="absolute inset-0 w-full h-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/50 to-black/20" />
                <div className="relative z-10 p-5 sm:p-6 flex items-center justify-between">
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-black/50 border border-white/15">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#FFD200] bg-black/60 px-3 py-1 rounded-full">
                    {ind.metric}
                  </span>
                </div>
                <div className="relative z-10 p-5 sm:p-6">
                  <h3 className="font-display font-bold text-xl sm:text-2xl group-hover:text-[#FFD200] transition-colors">
                    {ind.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 mt-2.5 leading-relaxed line-clamp-3">{ind.desc}</p>
                  <div className="mt-5 inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-white group-hover:text-[#0A74FF]">
                    <span>Explore Sector</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSIGHTS */}
      <section className="relative z-10 bg-slate-50 text-[#0A0A0C] py-16 sm:py-24 border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 sm:mb-10 gap-4 sm:gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#0A74FF] font-semibold">
                INSIGHTS • NEWS, ARTICLES & CASE STUDIES
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight mt-3">
                Perspectives & Research.
              </h2>
            </div>
            <button
              onClick={() => onNavigate("/insights")}
              className="text-sm font-semibold text-[#0A74FF] hover:underline self-start lg:self-end"
            >
              Open Full Insights Hub →
            </button>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-8 sm:mb-10">
            {insightCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setInsightTab(cat.id)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-semibold transition-all ${
                  insightTab === cat.id
                    ? "bg-[#070B14] text-white shadow-md"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-[#0A74FF]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredHomeInsights.map((art) => (
              <article
                key={art.id}
                onClick={() => onNavigate(`/insights?article=${art.id}`)}
                className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-slate-200 hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden img-zoom-container relative">
                    <img
                      src={art.image}
                      alt={art.title}
                      loading="lazy"
                      onError={(e) => handleImgError(e, art.title)}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#070B14]/85 backdrop-blur-md text-white font-mono text-[10px] uppercase tracking-wider">
                      {art.typeLabel}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#0A74FF] font-semibold">
                      {art.category}
                    </span>
                    <h3 className="font-display font-bold text-lg mt-2 leading-snug group-hover:text-[#0A74FF] transition-colors">
                      {art.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-2.5 line-clamp-3">{art.summary}</p>
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-gray-500">
                  <span>{art.date} • {art.readTime}</span>
                  <span className="text-[#0A0A0C] font-semibold group-hover:text-[#0A74FF]">Read →</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
