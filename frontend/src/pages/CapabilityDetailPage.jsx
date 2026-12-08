import { useNavigate, useParams, Navigate } from 'react-router-dom';
import { ByteFullLogo, BuildingWhatsNextTagline } from '../components/Brand.jsx';
import { useSiteData, getServiceRoute } from '../services/api.js';
import { handleImgError } from '../utils/imageFallback.js';

export default function CapabilityDetailPage({ slug: fixedSlug }) {
  const onNavigate = useNavigate();
  const { company, services } = useSiteData();

  const { slug: paramSlug } = useParams();
  const serviceSlug = fixedSlug || paramSlug;
  const service = services.find((s) => s.slug === serviceSlug);

  if (!service) return <Navigate to="/services" replace />;
    return (
    <div className="page-fade pt-20 bg-white text-[#0A0A0C]">
      <section className="relative bg-[#070B14] text-white py-16 sm:py-24 lg:py-28 overflow-hidden">
        <img
          src={service.image}
          alt={`${service.title} at Byte Global`}
          onError={(e) => handleImgError(e, service.title)}
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B14] via-[#070B14]/85 to-[#070B14]/55" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
            <button
              onClick={() => onNavigate("/")}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#FFD200] hover:underline"
            >
              ← Back to Home
            </button>
            <span className="text-white/30">•</span>
            <button
              onClick={() => onNavigate("/services")}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-300 hover:underline"
            >
              All 8 Capabilities
            </button>
          </div>
          <div className="mb-4">
            <BuildingWhatsNextTagline className="text-base sm:text-xl" />
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFD200] block mb-2">
            PRACTICE {service.id} • {service.eyebrow}
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight max-w-4xl leading-[1.08]">
            {service.title} & <span className="text-sky-400">Company Brief</span>
          </h1>
          <p className="text-base sm:text-xl text-gray-300 mt-5 max-w-3xl leading-relaxed">
            {service.fullDesc}
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5 sm:gap-3">
            {service.tags.map((tag) => (
              <span key={tag} className="px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-mono bg-white/10 border border-white/15 text-sky-200">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#0D1321] border-b border-white/10 py-3.5 overflow-x-auto no-scrollbar">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center gap-2">
          {services.map((s) => (
            <button
              key={s.id}
              onClick={() => onNavigate(getServiceRoute(s.slug))}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                s.slug === service.slug
                  ? "bg-[#0A74FF] text-white shadow-md"
                  : "bg-white/[0.06] text-gray-300 hover:bg-white/[0.14] hover:text-white"
              }`}
            >
              {s.id}. {s.title}
            </button>
          ))}
        </div>
      </div>

      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#0A74FF] font-semibold">
              ABOUT THE COMPANY • BRIEF EXPLANATION
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight">
              How Byte Global Delivers {service.title}
            </h2>
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
              {company.briefExplanation}
            </p>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Rather than treating <strong>{service.title}</strong> as an isolated vendor handoff, Byte Global integrates domain architects, cloud engineers, security leads, and vetted global talent under one accountable delivery model—taking initiatives from discovery to measurable production scale.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <div className="font-mono text-[11px] uppercase text-gray-500">Headquarters</div>
                <div className="font-display font-bold text-base mt-1">Hyderabad, India</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <div className="font-mono text-[11px] uppercase text-gray-500">Global Footprint</div>
                <div className="font-display font-bold text-base mt-1">7 International Markets</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <div className="font-mono text-[11px] uppercase text-gray-500">Corporate CIN</div>
                <div className="font-mono font-semibold text-xs mt-1.5 text-[#0A74FF] break-all">{company.credentials.cin}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#070B14] text-white p-6 sm:p-8 shadow-2xl border border-white/10 space-y-6">
              <ByteFullLogo compact onClick={() => onNavigate("/")} />
              <p className="text-sm text-gray-300 leading-relaxed">
                {company.description}
              </p>
              <div className="pt-4 border-t border-white/10 space-y-2 text-xs font-mono text-gray-400">
                <div><strong className="text-white">Practice:</strong> {service.id} — {service.title}</div>
                <div><strong className="text-white">Legal Entity:</strong> {company.legalName}</div>
                <div><strong className="text-white">Markets:</strong> {company.markets.join(", ")}</div>
                <div><strong className="text-white">HR Desk:</strong> {company.hrEmail} | {company.hrPhone}</div>
                <div><strong className="text-white">CEO Office:</strong> {company.ceoEmail} | {company.ceoPhone}</div>
              </div>
              <button
                onClick={() => onNavigate(`/contact?service=${encodeURIComponent(service.title)}`)}
                className="w-full py-3.5 rounded-full bg-[#0A74FF] hover:bg-blue-500 text-white font-semibold text-sm transition-colors"
              >
                Schedule a {service.title} Session →
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-12 sm:mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#0A74FF] font-semibold">
              PRACTICE {service.id} ARCHITECTURE
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl mt-3">
              {service.headline}
            </h2>
            <p className="text-gray-600 mt-4 text-base sm:text-lg leading-relaxed">
              {service.shortDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {service.pillars.map((pillar) => (
              <div key={pillar.num} className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#0A74FF] transition-all">
                <span className="font-mono text-sm font-bold text-[#0A74FF]">{pillar.num}</span>
                <h3 className="font-display font-bold text-xl sm:text-2xl mt-2">{pillar.title}</h3>
                <p className="text-gray-600 mt-3 text-sm sm:text-base leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 sm:mt-16 p-6 sm:p-10 rounded-3xl bg-[#070B14] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl">
                Ready to scale {service.title} in your enterprise?
              </h3>
              <p className="text-gray-300 mt-2 text-sm sm:text-base">
                Talk directly with Byte Global’s {service.title} architects and delivery leads.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate(`/contact?service=${encodeURIComponent(service.title)}`)}
                className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#0A74FF] hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm"
              >
                Consult Our {service.title} Team
              </button>
              <button
                onClick={() => onNavigate("/services")}
                className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/25 hover:border-white text-white font-semibold text-xs sm:text-sm"
              >
                Explore All 8 Services
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
