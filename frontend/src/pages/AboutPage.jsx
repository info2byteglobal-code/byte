import { useNavigate } from 'react-router-dom';
import { useSiteData, toTel } from '../services/api.js';

export default function AboutPage() {
  const onNavigate = useNavigate();
  const { company, differentiators } = useSiteData();

  return (
  <div className="page-fade pt-20 bg-white text-[#0A0A0C]">
    <section className="bg-[#070B14] text-white py-16 sm:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFD200]">WHO WE ARE</span>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl mt-3 max-w-4xl leading-tight">
          With You for the Long Run.
        </h1>
        <p className="text-base sm:text-lg text-gray-300 mt-5 max-w-3xl leading-relaxed">
          {company.briefExplanation}
        </p>
      </div>
    </section>

    <section className="py-16 sm:py-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="font-mono text-xs font-bold text-[#EF1A1A] uppercase">Our Mission</span>
            <h3 className="font-display font-bold text-xl sm:text-2xl mt-2">Accelerate Intelligent Growth</h3>
            <p className="text-gray-600 mt-3 text-sm sm:text-base leading-relaxed">
              To empower global organizations with resilient AI, cloud, and engineering foundations paired with world-class talent ecosystems.
            </p>
          </div>
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="font-mono text-xs font-bold text-[#0A74FF] uppercase">Our Vision</span>
            <h3 className="font-display font-bold text-xl sm:text-2xl mt-2">Most Trusted Tech Partner</h3>
            <p className="text-gray-600 mt-3 text-sm sm:text-base leading-relaxed">
              To set the global benchmark for accountable, outcome-driven technology delivery across regulated and high-growth industries.
            </p>
          </div>
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="font-mono text-xs font-bold text-[#00B140] uppercase">Our Promise</span>
            <h3 className="font-display font-bold text-xl sm:text-2xl mt-2">One Partner Across the Stack</h3>
            <p className="text-gray-600 mt-3 text-sm sm:text-base leading-relaxed">
              Fewer handoffs, tighter alignment, and transparent corporate governance from initial strategy to 24/7 global operations.
            </p>
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#0A74FF] font-semibold">
            WHY PARTNER WITH BYTE
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-2 mb-8 sm:mb-10">What Sets Us Apart</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {differentiators.map((d, i) => (
              <div key={d.title} className="p-6 rounded-2xl border border-slate-200 bg-white hover:shadow-lg transition-all">
                <span className="font-mono text-xs font-bold text-[#0A74FF]">0{i + 1}</span>
                <h4 className="font-display font-bold text-lg mt-2">{d.title}</h4>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 sm:mt-20 p-6 sm:p-12 rounded-3xl bg-[#070B14] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD200]">GLOBAL PRESENCE</span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl mt-2">Serving clients across 7 international markets.</h3>
            <p className="text-sm text-gray-400 mt-2">{company.address}</p>
            <p className="text-sm text-gray-400 mt-3">
              Office of the CEO:{' '}
              <a href={`mailto:${company.ceoEmail}`} className="text-sky-400 hover:underline">{company.ceoEmail}</a>
              {' '}•{' '}
              <a href={toTel(company.ceoPhone)} className="text-white hover:underline">{company.ceoPhone}</a>
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {company.markets.map((m) => (
              <span key={m} className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm font-medium">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
  );
}
