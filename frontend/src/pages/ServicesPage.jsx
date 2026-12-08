import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSiteData, getServiceRoute } from '../services/api.js';
import { handleImgError } from '../utils/imageFallback.js';

export default function ServicesPage() {
  const onNavigate = useNavigate();
  const [params] = useSearchParams();
  const { services } = useSiteData();

  const activeTopic = params.get("topic") || "all";
  const featured = services.find((s) => s.slug === activeTopic) || services[0];
    return (
    <div className="page-fade pt-20 bg-white text-[#0A0A0C]">
      <section className="relative bg-[#070B14] text-white py-16 sm:py-24 lg:py-28">
        <img
          src={featured.image}
          alt={featured.title}
          onError={(e) => handleImgError(e, featured.title)}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B14] via-[#070B14]/85 to-[#070B14]/50" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFD200]">WHAT WE DO</span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl mt-3 max-w-3xl leading-tight">
            Infrastructure to Intelligence
          </h1>
          <p className="text-base sm:text-lg text-gray-300 mt-4 max-w-2xl leading-relaxed">
            Eight unified technology and talent practices engineered to modernize your enterprise from core to cloud. Select any capability to open its dedicated architecture & company brief page.
          </p>

          <div className="mt-8 flex flex-wrap gap-2 sm:gap-2.5">
            <button
              onClick={() => onNavigate("/services")}
              className="px-4 py-2 rounded-full text-xs font-semibold transition-all bg-[#FFD200] text-[#070B14]"
            >
              All 8 Services
            </button>
            {services.map((s) => (
              <button
                key={s.id}
                onClick={() => onNavigate(getServiceRoute(s.slug))}
                className="px-4 py-2 rounded-full text-xs font-semibold transition-all bg-white/10 text-white hover:bg-[#0A74FF]"
              >
                {s.id}. {s.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
          {services.map((srv, idx) => (
            <div
              key={srv.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center p-5 sm:p-8 rounded-3xl border border-slate-200 bg-white hover:border-[#0A74FF]/50 hover:shadow-xl transition-all"
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div
                  onClick={() => onNavigate(getServiceRoute(srv.slug))}
                  className="rounded-2xl overflow-hidden h-60 sm:h-72 shadow-md cursor-pointer img-zoom-container"
                >
                  <img
                    src={srv.image}
                    alt={srv.title}
                    loading="lazy"
                    onError={(e) => handleImgError(e, srv.title)}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className={`lg:col-span-7 space-y-4 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A74FF]">
                  Practice {srv.id}
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl">{srv.title}</h2>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{srv.fullDesc}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {srv.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2 text-sm text-slate-800 font-medium">
                      <span className="text-[#00B140] font-bold">✓</span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 flex flex-wrap gap-3">
                  <button
                    onClick={() => onNavigate(getServiceRoute(srv.slug))}
                    className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#0A74FF] hover:bg-blue-600 text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    Explore {srv.title} →
                  </button>
                  <button
                    onClick={() => onNavigate(`/contact?service=${encodeURIComponent(srv.title)}`)}
                    className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#070B14] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    Request Consultation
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
