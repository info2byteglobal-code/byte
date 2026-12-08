import { useNavigate } from 'react-router-dom';
import { handleImgError } from '../utils/imageFallback.js';

export default function TechnologiesPage() {
  const onNavigate = useNavigate();

  const stacks = [
    { area: "Generative & Enterprise AI", tools: ["LLMs & RAG Pipelines", "Agentic Workflows", "Computer Vision", "Predictive ML", "AI Governance"] },
    { area: "Cloud & Platform Engineering", tools: ["AWS / Azure / GCP", "Kubernetes & Docker", "Terraform IaC", "Microservices", "Event-Driven Mesh"] },
    { area: "Modern Full-Stack & Data", tools: ["React / Next.js / Node.js", "Python / Go / Java", "Snowflake & Databricks", "Real-Time Streaming", "Zero-Trust DevSecOps"] }
  ];
  return (
    <div className="page-fade pt-20 bg-[#070B14] text-white tech-grid-bg">
      <section className="py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFD200]">TECHNOLOGY & INNOVATION</span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl mt-3 leading-tight">
              Engineered on modern, <span className="text-sky-400">battle-tested stacks.</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg mt-5 leading-relaxed">
              We architect observable, secure, and cloud-native platforms that turn raw enterprise data into real-time competitive intelligence.
            </p>
            <div className="mt-8 sm:mt-10 space-y-5">
              {stacks.map((s) => (
                <div key={s.area} className="p-5 sm:p-6 rounded-2xl bg-white/[0.04] border border-white/10">
                  <h3 className="font-display font-bold text-lg">{s.area}</h3>
                  <div className="flex flex-wrap gap-2 sm:gap-2.5 mt-3">
                    {s.tools.map((t) => (
                      <span key={t} className="px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-mono bg-[#151B2B] text-gray-200 border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
              <button
                onClick={() => onNavigate("/artificial-intelligence")}
                className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#0A74FF] hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm"
              >
                Explore Artificial Intelligence →
              </button>
              <button
                onClick={() => onNavigate("/contact")}
                className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/25 hover:border-white text-white font-semibold text-xs sm:text-sm"
              >
                Architect Your Solution
              </button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-white/15 bg-[#0D1321] p-6 sm:p-7 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1800&q=90"
                alt="AI Neural Core"
                onError={(e) => handleImgError(e, "Enterprise AI Stack")}
                className="w-full h-64 sm:h-72 object-cover rounded-2xl mb-6"
              />
              <h3 className="font-display font-bold text-xl sm:text-2xl">Security & Observability Built-In</h3>
              <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                Every Byte Global deployment includes automated testing, infrastructure-as-code rollback guarantees, and zero-trust identity enforcement.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
