import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronRight, Layers } from "lucide-react";
import SEO from "../components/common/SEO";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import ServiceCard from "../components/common/ServiceCard";
import CTASection from "../components/common/CTASection";
import { servicesData } from "../data/services";
import useReveal, { useRevealGroup } from "../hooks/useReveal";

const categories = [
  { key: "all", label: "All Services" },
  { key: "Superstructure Engineering", label: "Superstructure" },
  { key: "Structural Products", label: "Structural Products" },
  { key: "Building Envelope", label: "Roofing & Envelope" },
  { key: "Civil Construction", label: "Civil Works" },
  { key: "Industrial Contracting", label: "Industrial Sheds" },
  { key: "Composite Structures", label: "Composite" },
];

const processSteps = [
  { step: "01", title: "Design & Anchor Detailing", desc: "Quick design turnaround on critical items such as anchor bolt drawings and building reactions." },
  { step: "02", title: "Factory Steel Fabrication", desc: "Components manufactured in a controlled environment using advanced machinery for high quality." },
  { step: "03", title: "Concrete & Civil Works", desc: "Undertakes all kinds of concrete constructions: foundations, columns, and brick masonry flooring." },
  { step: "04", title: "Sequenced On-Site Erection", desc: "On-time delivery of the steel, coordinated and sequenced for the erection process." },
];

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredServices =
    selectedCategory === "all"
      ? servicesData
      : servicesData.filter((s) => s.category === selectedCategory);

  const servicesRef = useRevealGroup(60);
  const processRef = useRevealGroup(80);

  return (
    <>
      <SEO
        title="Engineering Services | Pre-Engineered Buildings & Civil Works"
        description="Comprehensive industrial services by G.B SOLUTIONS PEB: Pre-Engineered Buildings, Steel Frames, Precast Concrete Panels, Modular Units, Sandwich Panels, and Civil Construction."
      />

      <PageHero
        title="Engineering Solutions"
        eyebrow="Turnkey Services"
        subtitle="End-to-end industrial construction capabilities: pre-engineered buildings, steel frames, precast concrete panels, modular units, light gauge steel, sandwich panels, and turnkey civil construction."
        breadcrumbs={[{ label: "Services" }]}
        image="/new/WhatsApp Image 2026-11-28 at 19.53.14.jpeg"
        badgeText="10 Specialized Industrial Engineering Capabilities"
      />

      {/* Filter bar — dark bg sticky */}
      <section className="bg-[#101C2C] border-b border-slate-700/50 sticky top-[72px] z-20 shadow-lg shadow-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 shrink-0 hidden sm:inline font-mono">
              Filter:
            </span>
            <div className="flex items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm transition-all duration-200 whitespace-nowrap ${
                    selectedCategory === cat.key
                      ? "bg-amber-600 text-white font-bold shadow-md shadow-orange-900/40"
                      : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-slate-700/40"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <span className="text-xs font-mono text-slate-500 shrink-0">
              {filteredServices.length}/{servicesData.length}
            </span>
          </div>
        </div>
      </section>

      {/* Services grid — cream bg */}
      <section className="py-20 bg-[#EEE5D8] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={servicesRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredServices.map((service) => (
              <div key={service.id} className="reveal">
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Turnkey process — dark bg */}
      <section className="py-20 bg-[#101C2C] border-b border-slate-700/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Turnkey Delivery Workflow"
            title="From Concept to Commissioning"
            description="Our turnkey project services range from concept to commissioning, covering concrete & steel structures in totality."
            centered
            dark
          />

          <div ref={processRef} className="mt-14 grid grid-cols-1 md:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <div
                key={i}
                className="reveal relative bg-[#141B25] border border-slate-700/50 p-7 rounded-sm card-hover card-hover-dark hover:border-amber-500/40"
              >
                {/* Step number */}
                <div className="text-5xl font-black text-amber-500/15 font-mono mb-4 leading-none select-none">
                  {step.step}
                </div>
                <h4 className="text-sm font-bold text-white leading-snug">{step.title}</h4>
                <p className="mt-3 text-xs text-slate-400 leading-relaxed">{step.desc}</p>

                {/* connector arrow — hidden on last */}
                {i < processSteps.length - 1 && (
                  <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                    <ChevronRight className="w-6 h-6 text-amber-500/40" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Need Technical Assistance or Quotation?"
        description="Share your plot requirements, clear-span needs, and building usage with our engineering team."
      />
    </>
  );
}
