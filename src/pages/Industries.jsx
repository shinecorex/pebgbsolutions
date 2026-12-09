import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Building,
  Warehouse,
  Factory,
  Landmark,
  Globe,
} from "lucide-react";
import SEO from "../components/common/SEO";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import CTASection from "../components/common/CTASection";
import { industriesData } from "../data/industries";
import useReveal from "../hooks/useReveal";

/* ── Augment industry images to avoid repetition ── */
const industryImages = [
  "/new/WhatsApp Image 2026-11-28 at 19.53.07 (1).jpeg",    // Industrial shed exterior
  "/images/og/Logistics.png",                                // Multi-bay logistics
  "/new/WhatsApp Image 2026-11-28 at 19.53.11 (1).jpeg",    // Multi-storey frame (urbanization)
  "/new/WhatsApp Image 2026-11-28 at 19.53.17.jpeg",        // Crane erection (remote)
  "/new/WhatsApp Image 2026-11-28 at 19.53.14.jpeg",        // Steel portal frame (export)
];


function getIcon(id) {
  switch (id) {
    case "infrastructure-development": return <Landmark className="w-5 h-5 text-amber-500" />;
    case "industrial-expansion": return <Warehouse className="w-5 h-5 text-amber-500" />;
    case "rapid-urbanization": return <Building className="w-5 h-5 text-amber-500" />;
    case "remote-hilly-terrains": return <Factory className="w-5 h-5 text-amber-500" />;
    default: return <Globe className="w-5 h-5 text-amber-500" />;
  }
}

export default function Industries() {
  return (
    <>
      <SEO
        title="Industries & Market Overview | Pre-Engineered Building Applications"
        description="Explore PEB industry applications and market growth drivers in India: Infrastructure development, industrial expansion, rapid urbanisation, and remote terrain construction."
      />

      <PageHero
        title="Industries & Market Drivers"
        eyebrow="Market Overview"
        subtitle="India's Pre-Fabricated & Engineered Building Structural Industry is experiencing strong growth, driven by infrastructure development, industrial expansion, rapid urbanisation, and demand for fast, cost-effective construction."
        breadcrumbs={[{ label: "Industries" }]}
        image="/new/WhatsApp Image 2026-11-28 at 19.53.07 (1).jpeg"
        badgeText="Pre-Fabricated & Engineered Building Structural Industry"
      />

      {/* Industry overview context — clean, no financial figures */}
      <section style={{ background: "#141B25" }} className="py-16 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
          <div className="max-w-4xl">
            <div className="eyebrow eyebrow-dark mb-5">Industry Trajectory</div>
            <h2
              className="text-3xl sm:text-4xl font-normal text-white"
              style={{ fontFamily: "'DM Serif Display', serif", letterSpacing: "-0.02em" }}
            >
              India's Pre-Fabricated & Engineered Building Structural Industry
            </h2>
            <p className="text-[#8C9BAE] mt-4 leading-relaxed sm:text-base">
              The PEB market in India has been growing steadily, with increasing demand for cost-effective and
              time-efficient construction solutions across infrastructure, industrial, commercial, and residential sectors.
              Pre-engineered buildings offer faster completion, lower costs, and greater flexibility compared to
              conventional construction methods.
            </p>

            {/* Four qualitative drivers — no financial figures */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
              {[
                { title: "Infrastructure Development",   desc: "Smart cities, highways, and airports are driving demand for standardised prefabricated structures." },
                { title: "Industrial Expansion",         desc: "Growth in e-commerce, logistics, and manufacturing is increasing demand for large-span warehouse solutions." },
                { title: "Rapid Urbanisation",           desc: "Rising urban populations require fast, scalable construction for commercial and institutional buildings." },
                { title: "Export Potential",             desc: "Indian PEB manufacturers are increasingly meeting demand from neighboring countries and international markets." },
              ].map((d, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-5 border"
                  style={{ background: "#17191C", borderColor: "rgba(255,255,255,0.07)" }}
                >
                  <div
                    className="w-8 h-8 flex items-center justify-center shrink-0 mt-0.5 text-[#D97706] font-black text-xs"
                    style={{ background: "rgba(217,119,6,0.1)", border: "1px solid rgba(217,119,6,0.25)", fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    0{i + 1}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {d.title}
                    </p>
                    <p className="text-[#6B7280] text-xs mt-1.5 leading-relaxed">{d.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Industry articles — alternating ivory/cream */}
      <section className="py-16 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {industriesData.map((ind, index) => {
            const isEven = index % 2 === 1;
            const img = industryImages[index] || ind.image;

            return (
              <article
                key={ind.id}
                id={ind.id}
                className={`scroll-mt-28 rounded-sm overflow-hidden shadow-md border ${
                  index % 2 === 0 ? "bg-[#F5F0E8] border-stone-200" : "bg-[#101C2C] border-slate-700/40"
                }`}
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 items-stretch`}>
                  {/* Image */}
                  <div
                    className={`lg:col-span-6 relative bg-slate-800 overflow-hidden img-zoom-container ${
                      isEven ? "lg:order-2" : ""
                    }`}
                  >
                    <img
                      src={img}
                      alt={ind.title}
                      className="w-full h-full min-h-[300px] lg:min-h-[400px] object-cover object-center"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#101C2C]/90 text-amber-400 text-[10px] font-mono uppercase tracking-widest rounded-sm border border-amber-500/30">
                        {ind.subtitle}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between ${isEven ? "lg:order-1" : ""}`}
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-2.5 rounded-sm border ${index % 2 === 0 ? "bg-orange-50 border-orange-200" : "bg-amber-500/15 border-amber-500/30"}`}>
                          {getIcon(ind.id)}
                        </div>
                        <span className="text-xs font-mono font-bold uppercase text-amber-500 tracking-wider">
                          Key Market Driver 0{index + 1}
                        </span>
                      </div>

                      <h2 className={`text-2xl font-black tracking-tight font-sans ${index % 2 === 0 ? "text-[#101C2C]" : "text-white"}`}>
                        {ind.title}
                      </h2>

                      <p className={`mt-4 text-sm leading-relaxed ${index % 2 === 0 ? "text-slate-600" : "text-slate-300"}`}>
                        {ind.description}
                      </p>

                      {/* Key points */}
                      <div className="mt-6">
                        <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 border-l-2 border-amber-500 pl-3 font-mono ${index % 2 === 0 ? "text-[#101C2C]" : "text-white"}`}>
                          Industry Demand & Application Factors
                        </h4>
                        <div className="space-y-2">
                          {ind.keyPoints.map((point, pIdx) => (
                            <div key={pIdx} className="flex items-start gap-2.5 text-xs">
                              <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                              <span className={index % 2 === 0 ? "text-slate-700" : "text-slate-300"}>{point}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Advantages */}
                      <div className={`mt-5 pt-5 border-t ${index % 2 === 0 ? "border-stone-200" : "border-slate-700/40"}`}>
                        <h4 className={`text-xs font-bold uppercase tracking-wider mb-2.5 border-l-2 pl-3 font-mono ${index % 2 === 0 ? "border-slate-300 text-slate-700" : "border-slate-500 text-slate-300"}`}>
                          Documented PEB Advantages
                        </h4>
                        <div className="space-y-1.5">
                          {ind.advantages.map((adv, aIdx) => (
                            <div key={aIdx} className="flex items-start gap-2 text-xs">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0 mt-1.5" />
                              <span className={index % 2 === 0 ? "text-slate-500" : "text-slate-400"}>{adv}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className={`mt-7 pt-5 border-t flex items-center justify-between ${index % 2 === 0 ? "border-stone-200" : "border-slate-700/40"}`}>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-500 hover:text-amber-400 group"
                      >
                        <span>Discuss Facilities In This Sector</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                      <Link
                        to="/services"
                        className={`text-xs font-semibold ${index % 2 === 0 ? "text-slate-500 hover:text-slate-800" : "text-slate-500 hover:text-slate-200"} transition-colors`}
                      >
                        Explore Services
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CTASection
        title="Planning an Industrial Facility in Any of These Sectors?"
        description="Connect with Mr. G. Satish and our engineering team at Narkoda Village, Shamshabad, Hyderabad."
      />
    </>
  );
}
