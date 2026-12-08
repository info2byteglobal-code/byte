import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSiteData } from '../services/api.js';
import { handleImgError } from '../utils/imageFallback.js';

export default function IndustriesPage() {
  const onNavigate = useNavigate();
  const [params] = useSearchParams();
  const { industries } = useSiteData();

  const sectorId = params.get("sector") || "banking";
  const selected = industries.find((i) => i.id === sectorId) || industries[0];

  return (
    <div className="page-fade pt-20 bg-white text-[#0A0A0C]">
      <section className="relative bg-[#070B14] text-white py-16 sm:py-24 lg:py-28">
        <img
          src={selected.image}
          alt={selected.name}
          onError={(e) => handleImgError(e, selected.name)}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B14] via-[#070B14]/85 to-[#070B14]/50" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFD200]">INDUSTRIES WE TRANSFORM</span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl mt-3">{selected.name}</h1>
          <p className="text-base sm:text-lg text-gray-300 mt-4 max-w-2xl leading-relaxed">{selected.desc}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {industries.map((ind, idx) => (
              <button
                key={ind.id}
                onClick={() => onNavigate(`/industries?sector=${ind.id}`)}
                className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  ind.id === selected.id ? "bg-[#FFD200] text-[#070B14]" : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                0{idx + 1}. {ind.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-10">
          {industries.map((ind, idx) => (
            <div
              key={ind.id}
              className={`rounded-3xl border overflow-hidden grid grid-cols-1 lg:grid-cols-12 ${
                ind.id === selected.id ? "border-[#0A74FF] ring-2 ring-[#0A74FF]/20 bg-blue-50/30" : "border-slate-200 bg-white"
              }`}
            >
              <div className="lg:col-span-5 h-60 sm:h-72 lg:h-auto">
                <img
                  src={ind.image}
                  alt={ind.name}
                  loading="lazy"
                  onError={(e) => handleImgError(e, ind.name)}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase text-[#0A74FF]">Sector 0{idx + 1}</span>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-100 text-slate-700">{ind.metric}</span>
                  </div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl mt-2">{ind.name}</h2>
                  <p className="text-gray-600 text-sm sm:text-base mt-3 leading-relaxed">{ind.desc}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
                    {ind.highlights.map((h) => (
                      <div key={h} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800">
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-7 pt-5 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => onNavigate(`/contact?service=${encodeURIComponent(ind.name)}`)}
                    className="px-5 sm:px-6 py-2.5 rounded-full bg-[#0A74FF] hover:bg-blue-600 text-white text-xs sm:text-sm font-semibold"
                  >
                    Discuss Sector Solutions →
                  </button>
                  <button
                    onClick={() => onNavigate("/artificial-intelligence")}
                    className="text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0A74FF]"
                  >
                    AI for {ind.name.split(" ")[0]} →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
