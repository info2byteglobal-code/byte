import { useNavigate } from 'react-router-dom';
import { ByteFullLogo, BuildingWhatsNextTagline } from './Brand.jsx';
import { useSiteData, getServiceRoute, toTel } from '../services/api.js';
import FooterMap from './FooterMap.jsx';

export default function Footer() {
  const onNavigate = useNavigate();
  const { company, services } = useSiteData();

    return (
    <footer className="relative z-10 bg-[#05080F] text-white border-t border-white/10">
      <div className="grid grid-cols-4 h-1 w-full">
        <div className="bg-[#EF1A1A]"></div>
        <div className="bg-[#FFD200]"></div>
        <div className="bg-[#00B140]"></div>
        <div className="bg-[#0A74FF]"></div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-4 space-y-5">
            <ByteFullLogo onClick={() => onNavigate("/")} />
            <div className="pt-1">
              <BuildingWhatsNextTagline className="text-lg sm:text-xl" />
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              {company.description}
            </p>
            <div className="text-xs font-mono text-gray-400 space-y-1 pt-2">
              <div><strong className="text-gray-200">CIN:</strong> {company.credentials.cin}</div>
              <div><strong className="text-gray-200">GSTIN:</strong> {company.credentials.gstin}</div>
              <div><strong className="text-gray-200">UDYAM:</strong> {company.credentials.udyam}</div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD200]">What We Do</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {services.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => onNavigate(getServiceRoute(s.slug))}
                    className="hover:text-white transition-colors text-left"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD200]">Company</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><button onClick={() => onNavigate("/about")} className="hover:text-white">Who We Are</button></li>
              <li><button onClick={() => onNavigate("/industries")} className="hover:text-white">Industries</button></li>
              <li><button onClick={() => onNavigate("/technologies")} className="hover:text-white">Technologies</button></li>
              <li><button onClick={() => onNavigate("/insights")} className="hover:text-white">Insights</button></li>
              <li><button onClick={() => onNavigate("/careers")} className="hover:text-white">Careers</button></li>
              <li><button onClick={() => onNavigate("/contact")} className="hover:text-white">Contact</button></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD200]">Global Headquarters</h4>
            <p className="text-sm text-gray-300 leading-relaxed">{company.address}</p>
            <div className="pt-2 space-y-3 text-sm text-gray-300">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-gray-500 block">Office of the CEO</span>
                <a href={`mailto:${company.ceoEmail}`} className="text-sky-400 hover:underline block">{company.ceoEmail}</a>
                <a href={toTel(company.ceoPhone)} className="text-white font-medium hover:underline">{company.ceoPhone}</a>
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-gray-500 block">HR & Talent Desk</span>
                <a href={`mailto:${company.hrEmail}`} className="text-sky-400 hover:underline block">{company.hrEmail}</a>
                <a href={toTel(company.hrPhone)} className="text-white font-medium hover:underline">{company.hrPhone}</a>
              </div>
            </div>
            <div className="pt-3 flex flex-wrap gap-1.5">
              {company.markets.map((m) => (
                <span key={m} className="px-2.5 py-1 text-[11px] rounded bg-white/5 text-gray-300 border border-white/10">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="py-8 border-b border-white/10 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
          <FooterMap />
          <div className="space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD200]">Find Us</h4>
            <p className="text-sm text-gray-400 leading-relaxed max-w-md">
              Headquartered in Hyderabad (<span className="text-[#EF1A1A]">●</span>) with offices across {company.markets.join(", ")}.
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("#604, 7th Floor, DSL Abacus IT Park, Uppal, Hyderabad, Telangana 500039, India")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm text-sky-400 hover:underline"
            >
              View our office on Google Maps →
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            © {new Date().getFullYear()} {company.legalName}. All Rights Reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Use</span>
            <span>Information Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
