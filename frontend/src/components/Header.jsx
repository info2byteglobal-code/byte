import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ByteFullLogo, CircleArrow } from './Brand.jsx';
import { useSiteData, getServiceRoute } from '../services/api.js';
import ThemeToggle from './ThemeToggle.jsx';
import { HeaderSearch, GlobeMenu } from './HeaderTools.jsx';

export default function Header() {
  const onNavigate = useNavigate();
  const { pathname } = useLocation();
  const { services, industries } = useSiteData();

  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);

  // close menus whenever the route changes
  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Who We Are", route: "/about", hasMenu: true, menuType: "about" },
    { label: "What We Do", route: "/services", hasMenu: true, menuType: "services" },
    { label: "Industries", route: "/industries", hasMenu: true, menuType: "industries" },
    { label: "Technologies", route: "/technologies" },
    { label: "Insights", route: "/insights", hasMenu: true, menuType: "insights" },
    { label: "Careers", route: "/careers" },
    { label: "Contact", route: "/contact" }
  ];

  const isServiceDetailRoute = (path) =>
    path === "/artificial-intelligence" || path.startsWith("/service/");

  const isRouteActive = (route) => {
    if (route === "/services") return pathname === "/services" || isServiceDetailRoute(pathname);
    return pathname === route;
  };

  const handleLinkClick = (route) => {
    setActiveDropdown(null);
    setMobileOpen(false);
    onNavigate(route);
  };

    const isSolidHeader = scrolled || activeDropdown !== null || mobileOpen || pathname !== "/";

  return (
    <header
      onMouseLeave={() => setActiveDropdown(null)}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolidHeader
          ? "bg-[#070B14] border-b border-white/10 shadow-2xl"
          : "bg-[#000000] border-b border-white/10"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4">
        <ByteFullLogo compact onClick={() => handleLinkClick("/")} />

        <nav className="hidden lg:flex items-center gap-6 xl:gap-9" aria-label="Main Navigation">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative py-6"
              onMouseEnter={() => setActiveDropdown(item.hasMenu ? item.menuType : null)}
            >
              <button
                onClick={() => handleLinkClick(item.route)}
                className={`nav-underline text-[13px] xl:text-sm font-medium tracking-wide flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                  isRouteActive(item.route) || activeDropdown === item.menuType
                    ? "text-white active"
                    : "text-white/80 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                {item.hasMenu && (
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      activeDropdown === item.menuType ? "rotate-180 text-[#0A74FF]" : "text-white/60"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </button>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
        <HeaderSearch />
        <GlobeMenu />
        <ThemeToggle />
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Navigation Menu"
          className="lg:hidden p-2.5 rounded-lg text-white hover:bg-white/10 transition-colors"
        >
          {mobileOpen ? (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
        </div>
      </div>

      {activeDropdown && (
        <div
          onMouseEnter={() => setActiveDropdown(activeDropdown)}
          onMouseLeave={() => setActiveDropdown(null)}
          className="hidden lg:block bg-[#0D1321] border-t border-white/10 text-white shadow-2xl"
        >
          <div className="max-w-[1440px] mx-auto px-6 xl:px-10 py-10 grid grid-cols-12 gap-8 xl:gap-10">
            <div className="col-span-4 pr-6 xl:pr-8 border-r border-white/10 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD200]">
                  {activeDropdown === "about" && "WHO WE ARE"}
                  {activeDropdown === "services" && "WHAT WE DO • 8 CAPABILITIES"}
                  {activeDropdown === "industries" && "9 INDUSTRIES WE TRANSFORM"}
                  {activeDropdown === "insights" && "INSIGHTS • NEWS, ARTICLES & CASE STUDIES"}
                </span>
                <h3 className="font-display text-xl xl:text-2xl font-bold mt-3 leading-snug">
                  {activeDropdown === "about" && "Technology that moves business forward."}
                  {activeDropdown === "services" && "Infrastructure to Intelligence — one accountable partner."}
                  {activeDropdown === "industries" && "Deep domain expertise across regulated sectors."}
                  {activeDropdown === "insights" && "Research, client outcomes & global technology news."}
                </h3>
                <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                  {activeDropdown === "about" &&
                    "Byte Global Technologies combines intelligent technology, skilled professionals and strategic transformation across 7 global markets."}
                  {activeDropdown === "services" &&
                    "Click any capability to open its dedicated architecture, enterprise pillars, and company brief page."}
                  {activeDropdown === "industries" &&
                    "Delivering secure, scalable, and compliant digital ecosystems across 9 high-impact global industries."}
                  {activeDropdown === "insights" &&
                    "Explore company news, executive articles, real-world client case studies, and deep technology insights."}
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  onClick={() =>
                    handleLinkClick(
                      activeDropdown === "about"
                        ? "/about"
                        : activeDropdown === "services"
                        ? "/services"
                        : activeDropdown === "insights"
                        ? "/insights"
                        : "/industries"
                    )
                  }
                  className="inline-flex items-center gap-3 text-sm font-semibold text-white group"
                >
                  <span>
                    {activeDropdown === "services"
                      ? "View All 8 Capabilities"
                      : activeDropdown === "insights"
                      ? "Explore Insights Hub"
                      : "Explore Overview"}
                  </span>
                  <CircleArrow light />
                </button>
              </div>
            </div>

            <div className="col-span-8">
              {activeDropdown === "about" && (
                <div className="grid grid-cols-2 gap-5">
                  {[
                    { title: "Company Overview & Brief", desc: "Hyderabad HQ with active enterprise reach across 7 global markets.", route: "/about" },
                    { title: "Artificial Intelligence Practice", desc: "How Byte Global pairs company expertise with enterprise AI.", route: "/artificial-intelligence" },
                    { title: "Technologies & Innovation", desc: "LLMs, RAG pipelines, Kubernetes, and Zero-Trust architectures.", route: "/technologies" },
                    { title: "Global Talent & Careers", desc: "GCC recruitment, IT staffing, and overseas workforce mobility.", route: "/careers" }
                  ].map((sub) => (
                    <button
                      key={sub.title}
                      onClick={() => handleLinkClick(sub.route)}
                      className="text-left p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-[#0A74FF]/50 transition-all group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display font-semibold text-base group-hover:text-[#0A74FF] transition-colors">
                          {sub.title}
                        </span>
                        <span className="text-gray-500 group-hover:text-[#0A74FF]">→</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">{sub.desc}</p>
                    </button>
                  ))}
                </div>
              )}

              {activeDropdown === "services" && (
                <div className="grid grid-cols-2 gap-x-6 xl:gap-x-8 gap-y-3">
                  {services.map((srv) => (
                    <button
                      key={srv.id}
                      onClick={() => handleLinkClick(getServiceRoute(srv.slug))}
                      className="text-left flex items-start gap-3 p-2.5 rounded-lg hover:bg-white/[0.06] transition-colors group"
                    >
                      <span className="font-mono text-xs text-[#FFD200] mt-0.5">{srv.id}</span>
                      <div>
                        <div className="font-display font-semibold text-sm text-white group-hover:text-[#0A74FF] transition-colors">
                          {srv.title}
                        </div>
                        <p className="text-xs text-gray-400 line-clamp-1 mt-0.5">{srv.shortDesc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {activeDropdown === "industries" && (
                <div className="grid grid-cols-3 gap-3.5">
                  {industries.map((ind) => (
                    <button
                      key={ind.id}
                      onClick={() => handleLinkClick(`/industries?sector=${ind.id}`)}
                      className="text-left p-3 rounded-lg hover:bg-white/[0.06] border border-transparent hover:border-white/10 transition-all group"
                    >
                      <div className="font-display font-semibold text-sm text-white group-hover:text-[#0A74FF] transition-colors">
                        {ind.name}
                      </div>
                      <span className="font-mono text-[10px] text-gray-400 uppercase tracking-wider mt-1 block">
                        {ind.metric}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {activeDropdown === "insights" && (
                <div className="grid grid-cols-2 gap-5">
                  {[
                    {
                      title: "News & Announcements",
                      desc: "Global delivery expansions, Hyderabad innovation hubs, and international mobility corridors.",
                      route: "/insights?tab=news"
                    },
                    {
                      title: "Articles & Executive Perspectives",
                      desc: "Thought leadership on Global Capability Centers (GCCs) and unified technology delivery.",
                      route: "/insights?tab=articles"
                    },
                    {
                      title: "Client Case Studies",
                      desc: "Measurable enterprise transformation outcomes across Banking, Manufacturing, and Cloud.",
                      route: "/insights?tab=case-studies"
                    },
                    {
                      title: "Technology Insights & White Papers",
                      desc: "Architectural blueprints for enterprise RAG, Zero-Trust security, and AI governance.",
                      route: "/insights?tab=technology-insights"
                    }
                  ].map((sub) => (
                    <button
                      key={sub.title}
                      onClick={() => handleLinkClick(sub.route)}
                      className="text-left p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-[#0A74FF]/50 transition-all group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display font-semibold text-base group-hover:text-[#0A74FF] transition-colors">
                          {sub.title}
                        </span>
                        <span className="text-gray-500 group-hover:text-[#0A74FF]">→</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">{sub.desc}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="lg:hidden bg-[#070B14] border-t border-white/10 px-5 sm:px-8 py-6 max-h-[85vh] overflow-y-auto shadow-2xl">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isExpanded = mobileExpanded === item.label;
              return (
                <div key={item.label} className="border-b border-white/10 py-1.5">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => handleLinkClick(item.route)}
                      className={`flex-1 text-left py-2.5 text-base font-display font-semibold ${
                        isRouteActive(item.route) ? "text-[#FFD200]" : "text-white hover:text-[#0A74FF]"
                      }`}
                    >
                      {item.label}
                    </button>
                    {item.hasMenu && (
                      <button
                        onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                        aria-label={`Expand ${item.label}`}
                        className="p-2.5 text-gray-400 hover:text-white"
                      >
                        <svg
                          className={`w-5 h-5 transition-transform ${isExpanded ? "rotate-180 text-[#0A74FF]" : ""}`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    )}
                  </div>

                  {item.hasMenu && isExpanded && (
                    <div className="pl-3 pb-3 pt-1 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {item.menuType === "services" &&
                        services.map((srv) => (
                          <button
                            key={srv.id}
                            onClick={() => handleLinkClick(getServiceRoute(srv.slug))}
                            className="text-left py-2 px-3 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5"
                          >
                            {srv.id}. {srv.title}
                          </button>
                        ))}
                      {item.menuType === "industries" &&
                        industries.map((ind) => (
                          <button
                            key={ind.id}
                            onClick={() => handleLinkClick(`/industries?sector=${ind.id}`)}
                            className="text-left py-2 px-3 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5"
                          >
                            {ind.name}
                          </button>
                        ))}
                      {item.menuType === "insights" && (
                        <>
                          <button onClick={() => handleLinkClick("/insights?tab=news")} className="text-left py-2 px-3 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5">
                            News & Announcements
                          </button>
                          <button onClick={() => handleLinkClick("/insights?tab=articles")} className="text-left py-2 px-3 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5">
                            Articles & Perspectives
                          </button>
                          <button onClick={() => handleLinkClick("/insights?tab=case-studies")} className="text-left py-2 px-3 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5">
                            Case Studies
                          </button>
                          <button onClick={() => handleLinkClick("/insights?tab=technology-insights")} className="text-left py-2 px-3 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5">
                            Technology Insights
                          </button>
                        </>
                      )}
                      {item.menuType === "about" && (
                        <>
                          <button onClick={() => handleLinkClick("/about")} className="text-left py-2 px-3 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5">
                            Company Overview
                          </button>
                          <button onClick={() => handleLinkClick("/artificial-intelligence")} className="text-left py-2 px-3 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5">
                            Artificial Intelligence Practice
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
