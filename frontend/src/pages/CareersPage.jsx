
import { useNavigate } from 'react-router-dom';
import { useSiteData, toTel } from '../services/api.js';
import { handleImgError } from '../utils/imageFallback.js';

export default function CareersPage() {
  const onNavigate = useNavigate();
  const { company, careers: siteCareers } = useSiteData();
  const openings = siteCareers || [];

  return (
    <div className="page-fade pt-20 bg-white text-[#0A0A0C]">
      <section className="bg-[#070B14] text-white py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFD200]">CAREERS AT BYTE GLOBAL</span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl mt-3 leading-tight">
              Build the future of global technology with us.
            </h1>
            <p className="text-base sm:text-lg text-gray-300 mt-5 max-w-2xl leading-relaxed">
              Join a high-ownership engineering and consulting culture in Hyderabad with international mobility pathways
              across Germany, UAE, UK, USA, Singapore, and Australia.
            </p>
          </div>
          <div className="lg:col-span-5">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=90"
              alt="Byte Global Engineering Team"
              onError={(e) => handleImgError(e, 'Careers at Byte Global')}
              className="rounded-3xl h-64 sm:h-72 w-full object-cover border border-white/15"
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <h2 className="font-display font-bold text-2xl sm:text-3xl mb-8">Open Roles</h2>
          <div className="space-y-4">
            {openings.map((job) => (
              <div
                key={job.slug || job.title}
                className="p-5 sm:p-6 rounded-2xl border border-slate-200 hover:border-[#0A74FF] flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#0A74FF] uppercase">{job.department}</span>
                  <h3 className="font-display font-bold text-lg sm:text-xl mt-1">{job.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    {job.location} • {job.experience}
                  </p>
                </div>
                <button
                  onClick={() => onNavigate(`/contact?service=${encodeURIComponent('Career Application: ' + job.title)}`)}
                  className="px-6 py-2.5 rounded-full bg-[#070B14] hover:bg-[#0A74FF] text-white text-xs sm:text-sm font-semibold transition-colors self-start md:self-auto"
                >
                  Apply Now →
                </button>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#0A74FF] font-semibold">HR & TALENT DESK</span>
              <h3 className="font-display font-bold text-xl sm:text-2xl mt-1">Don’t see the right role?</h3>
              <p className="text-sm text-gray-600 mt-1">Send your profile to our HR team and we will reach out when a match opens.</p>
            </div>
            <div className="text-sm space-y-1">
              <a href={`mailto:${company.hrEmail}`} className="block font-semibold text-[#0A74FF] hover:underline">
                {company.hrEmail}
              </a>
              <a href={toTel(company.hrPhone)} className="block font-semibold text-[#0A0A0C] hover:underline">
                {company.hrPhone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
