import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSiteData } from '../services/api.js';
import { handleImgError } from '../utils/imageFallback.js';

export default function InsightsPage() {
  const onNavigate = useNavigate();
  const [params] = useSearchParams();
  const { insights } = useSiteData();

  const articleId = params.get("article");
  const activeTab = params.get("tab") || "all";

  const activeArticle = insights.find((a) => a.id === articleId);

  const tabs = [
    { id: "all", label: "All Insights", count: insights.length },
    { id: "news", label: "News", count: insights.filter((i) => i.type === "news").length },
    { id: "articles", label: "Articles", count: insights.filter((i) => i.type === "articles").length },
    { id: "case-studies", label: "Case Studies", count: insights.filter((i) => i.type === "case-studies").length },
    { id: "technology-insights", label: "Technology Insights", count: insights.filter((i) => i.type === "technology-insights").length }
  ];

  const visibleInsights =
    activeTab === "all"
      ? insights
      : insights.filter((item) => item.type === activeTab);

  return (
    <div className="page-fade pt-20 bg-white text-[#0A0A0C]">
      <section className="bg-[#070B14] text-white py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFD200]">
            INSIGHTS • NEWS, ARTICLES, CASE STUDIES & TECHNOLOGY INSIGHTS
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl mt-3">
            Perspectives & Research.
          </h1>
          <p className="text-base sm:text-lg text-gray-300 mt-4 max-w-3xl leading-relaxed">
            Explore company news, executive articles, measurable client case studies, and deep technology insights from Byte Global Technologies’ global architects.
          </p>

          <div className="mt-8 flex flex-wrap gap-2 sm:gap-2.5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                                    onNavigate(tab.id === "all" ? "/insights" : `/insights?tab=${tab.id}`);
                }}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-2 ${
                  activeTab === tab.id && !activeArticle
                    ? "bg-[#FFD200] text-[#070B14] shadow-lg"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                <span>{tab.label}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                  activeTab === tab.id && !activeArticle ? "bg-[#070B14]/15 text-[#070B14]" : "bg-white/15 text-gray-200"
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          {activeArticle && (
            <div className="mb-14 sm:mb-16 p-6 sm:p-12 rounded-3xl bg-slate-50 border border-slate-200 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <button
                  onClick={() => onNavigate(activeArticle.type ? `/insights?tab=${activeArticle.type}` : "/insights")}
                  className="text-xs font-mono uppercase tracking-widest text-[#0A74FF] hover:underline"
                >
                  ← Back to {activeArticle.typeLabel}
                </button>
                <span className="px-3.5 py-1 rounded-full bg-[#070B14] text-white font-mono text-xs">
                  {activeArticle.typeLabel}
                </span>
              </div>
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                onError={(e) => handleImgError(e, activeArticle.title)}
                className="w-full max-h-[440px] object-cover rounded-2xl mb-8"
              />
              <span className="font-mono text-xs font-bold uppercase text-[#0A74FF]">{activeArticle.category}</span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl mt-2 leading-tight">{activeArticle.title}</h2>
              <div className="text-xs font-mono text-gray-500 mt-2">{activeArticle.date} • {activeArticle.readTime}</div>

              {activeArticle.metrics && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-7">
                  {activeArticle.metrics.map((m) => (
                    <div key={m} className="p-4 rounded-xl bg-white border border-slate-200 font-display font-bold text-sm text-[#070B14]">
                      {m}
                    </div>
                  ))}
                </div>
              )}

              <p className="text-gray-700 text-base sm:text-lg leading-relaxed mt-6">{activeArticle.summary}</p>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed mt-4">{activeArticle.fullContent}</p>
              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap gap-3">
                <button
                  onClick={() => onNavigate("/contact")}
                  className="px-6 py-3 rounded-full bg-[#0A74FF] text-white text-sm font-semibold"
                >
                  Discuss With Our Architects →
                </button>
                <button
                  onClick={() => onNavigate("/insights")}
                  className="px-6 py-3 rounded-full border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-100"
                >
                  View All Insights
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {visibleInsights.map((art) => (
              <article
                key={art.id}
                onClick={() => onNavigate(`/insights?article=${art.id}`)}
                className="cursor-pointer group rounded-2xl overflow-hidden border border-slate-200 bg-white hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-52 sm:h-56 overflow-hidden img-zoom-container relative">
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
                  <div className="p-6">
                    <span className="font-mono text-[11px] font-bold uppercase text-[#0A74FF]">{art.category}</span>
                    <h3 className="font-display font-bold text-xl mt-2 group-hover:text-[#0A74FF] transition-colors leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-3 leading-relaxed">{art.summary}</p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-gray-500">
                  <span>{art.date} • {art.readTime}</span>
                  <span className="font-semibold text-[#0A0A0C] group-hover:text-[#0A74FF]">Read Full Story →</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
