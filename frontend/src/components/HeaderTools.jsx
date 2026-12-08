import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSiteData, getServiceRoute } from '../services/api.js';

const iconBtn =
  'inline-flex items-center justify-center h-10 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A74FF]';

const PAGES = [
  { title: 'Who We Are', hint: 'About Byte Global', route: '/about' },
  { title: 'What We Do', hint: 'All services', route: '/services' },
  { title: 'Industries', hint: 'Sectors we serve', route: '/industries' },
  { title: 'Technologies', hint: 'Our technology stack', route: '/technologies' },
  { title: 'Insights', hint: 'News, articles & case studies', route: '/insights' },
  { title: 'Careers', hint: 'Open roles', route: '/careers' },
  { title: 'Contact', hint: 'Talk to us', route: '/contact' }
];

const QUICK = [
  { title: 'Artificial Intelligence', route: '/artificial-intelligence' },
  { title: 'Industries', route: '/industries' },
  { title: 'Careers', route: '/careers' },
  { title: 'Contact us', route: '/contact' }
];

/* ---------------------------------------------------------------- Search */
export function HeaderSearch() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { services, industries, insights, careers } = useSiteData();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const inputRef = useRef(null);

  useEffect(() => { setOpen(false); setQ(''); }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const t = setTimeout(() => inputRef.current && inputRef.current.focus(), 40);
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const index = useMemo(() => {
    const list = [];
    PAGES.forEach((p) => list.push({ group: 'Pages', title: p.title, sub: p.hint, route: p.route, text: `${p.title} ${p.hint}` }));
    (services || []).forEach((s) =>
      list.push({ group: 'What we do', title: s.title, sub: s.shortDesc, route: getServiceRoute(s.slug), text: `${s.title} ${s.shortDesc} ${(s.tags || []).join(' ')}` })
    );
    (industries || []).forEach((i) =>
      list.push({ group: 'Industries', title: i.name, sub: i.desc, route: `/industries?sector=${i.id}`, text: `${i.name} ${i.desc}` })
    );
    (insights || []).forEach((n) =>
      list.push({ group: 'Insights', title: n.title, sub: n.typeLabel || n.category, route: '/insights', text: `${n.title} ${n.summary} ${n.typeLabel || ''}` })
    );
    (careers || []).forEach((c) =>
      list.push({ group: 'Careers', title: c.title, sub: `${c.department} • ${c.location}`, route: '/careers', text: `${c.title} ${c.department} ${c.location}` })
    );
    return list;
  }, [services, industries, insights, careers]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    const words = term.split(/\s+/);
    return index
      .map((r) => {
        const hay = r.text.toLowerCase();
        if (!words.every((w) => hay.includes(w))) return null;
        const score = (r.title.toLowerCase().includes(term) ? 2 : 0) + (r.title.toLowerCase().startsWith(term) ? 1 : 0);
        return { r, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((x) => x.r);
  }, [q, index]);

  const go = (route) => { setOpen(false); setQ(''); navigate(route); };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search"
        title="Search"
        className={`${iconBtn} w-10`}
      >
        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="7" />
          <path strokeLinecap="round" d="M20 20l-3.6-3.6" />
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Search the site">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative mt-0 bg-[#0D1321] border-b border-white/10 shadow-2xl text-white">
            <div className="max-w-[900px] mx-auto px-4 sm:px-6 pt-5 pb-6">
              <form
                onSubmit={(e) => { e.preventDefault(); if (results[0]) go(results[0].route); }}
                className="flex items-center gap-3 border-b-2 border-[#0A74FF] pb-2"
              >
                <svg className="w-6 h-6 text-white/70 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="7" />
                  <path strokeLinecap="round" d="M20 20l-3.6-3.6" />
                </svg>
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  type="search"
                  placeholder="What are you looking for?"
                  aria-label="Search"
                  className="search-input flex-1 min-w-0 bg-transparent border-0 outline-none text-lg sm:text-2xl font-display placeholder:text-white/40 text-white py-1"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close search"
                  className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </form>

              <div className="mt-5 max-h-[60vh] overflow-y-auto overscroll-contain">
                {!q.trim() && (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FFD200] mb-3">Popular</p>
                    <div className="flex flex-wrap gap-2">
                      {QUICK.map((p) => (
                        <button
                          key={p.title}
                          onClick={() => go(p.route)}
                          className="px-4 py-2 rounded-full border border-white/20 text-sm text-white/90 hover:bg-[#0A74FF] hover:border-[#0A74FF] transition-colors"
                        >
                          {p.title}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {q.trim() && results.length === 0 && (
                  <p className="text-white/70 text-sm py-6">No results for “{q.trim()}”. Try “cloud”, “banking” or “careers”.</p>
                )}

                {results.length > 0 && (
                  <ul className="divide-y divide-white/10">
                    {results.map((r, i) => (
                      <li key={`${r.group}-${r.title}-${i}`}>
                        <button
                          onClick={() => go(r.route)}
                          className="w-full text-left py-3.5 px-2 rounded-lg hover:bg-white/5 flex items-start gap-4 group"
                        >
                          <span className="font-mono text-[10px] uppercase tracking-widest text-[#FFD200] w-24 shrink-0 pt-1">{r.group}</span>
                          <span className="min-w-0">
                            <span className="block font-display font-semibold text-base sm:text-lg text-white group-hover:text-[#0A74FF]">{r.title}</span>
                            {r.sub && <span className="block text-xs sm:text-sm text-white/60 line-clamp-1">{r.sub}</span>}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ------------------------------------------------------------ Global menu */
const REGIONS = [
  { id: 'global', label: 'Global', sub: 'English' },
  { id: 'india', label: 'India', sub: 'Hyderabad headquarters' }
];

export function GlobeMenu() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [region, setRegion] = useState(() => {
    try { return localStorage.getItem('byte-region') || 'global'; } catch (e) { return 'global'; }
  });
  const wrap = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDoc);
    window.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDoc); window.removeEventListener('keydown', onKey); };
  }, [open]);

  const pick = (id) => {
    setRegion(id);
    try { localStorage.setItem('byte-region', id); } catch (e) { /* ignore */ }
    setOpen(false);
  };
  const current = REGIONS.find((r) => r.id === region) || REGIONS[0];

  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`Region: ${current.label}. Change region`}
        title="Region"
        className={`${iconBtn} px-2.5 sm:px-3.5 gap-1.5 min-w-[40px]`}
      >
        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path strokeLinecap="round" d="M3 12h18M12 3c2.6 2.6 4 5.6 4 9s-1.4 6.4-4 9c-2.6-2.6-4-5.6-4-9s1.4-6.4 4-9z" />
        </svg>
        <span className="hidden xl:inline text-[13px] font-medium">{current.label}</span>
      </button>

      {open && (
        <div className="absolute right-0 top-[calc(100%+10px)] w-64 rounded-2xl bg-[#0D1321] border border-white/15 shadow-2xl p-2 text-white z-[70]">
          <p className="px-3 pt-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFD200]">Choose your region</p>
          {REGIONS.map((r) => (
            <button
              key={r.id}
              onClick={() => pick(r.id)}
              className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-white/10 text-left"
            >
              <span>
                <span className="block text-sm font-semibold">{r.label}</span>
                <span className="block text-xs text-white/60">{r.sub}</span>
              </span>
              {region === r.id && (
                <svg className="w-4 h-4 text-[#0A74FF]" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
          ))}
          <div className="border-t border-white/10 mt-1 pt-1">
            <button
              onClick={() => { setOpen(false); navigate('/about'); }}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm text-white/90 hover:bg-white/10"
            >
              Our global presence →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
