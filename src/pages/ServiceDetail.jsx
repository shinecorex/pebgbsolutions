import { useParams, Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ArrowLeft,
  ShieldCheck,
  ChevronRight,
  FileCheck,
  Phone,
} from "lucide-react";
import SEO from "../components/common/SEO";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import CTASection from "../components/common/CTASection";
import { servicesData } from "../data/services";
import { companyInfo } from "../data/company";
import useReveal, { useRevealGroup } from "../hooks/useReveal";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = servicesData.find((s) => s.slug === slug);

  const bodyRef = useReveal();
  const techRef = useRevealGroup(70);
  const appsRef = useRevealGroup(60);

  if (!service) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center bg-[#D5E2EC]">
        <h1 className="text-2xl font-bold text-[#101C2C]">Service Not Found</h1>
        <p className="text-slate-600 mt-2 text-sm">The requested engineering service could not be located.</p>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 px-5 py-3 bg-amber-600 text-white font-bold text-xs uppercase tracking-wider rounded-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to All Services</span>
        </Link>
      </div>
    );
  }

  const otherServices = servicesData.filter((s) => s.id !== service.id).slice(0, 5);

  return (
    <>
      <SEO
        title={`${service.title} | Services`}
        description={`${service.title} by G.B SOLUTIONS PEB. ${service.overview}`}
      />

      <PageHero
        title={service.title}
        eyebrow={service.category}
        subtitle={service.tagline}
        breadcrumbs={[{ label: "Services", to: "/services" }, { label: service.shortTitle }]}
        image={service.image}
        badgeText="G.B SOLUTIONS PEB • Engineering Delivery"
      />

      {/* Main content */}
      <section className="py-16 lg:py-24 bg-[#DCEAF5] border-b border-[#B8CEDF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* ── LEFT COLUMN (8 cols) ── */}
            <div className="lg:col-span-8">
              {/* Overview */}
              <div className="reveal" ref={bodyRef}>
                <div className="inline-flex items-center gap-2.5 mb-5">
                  <span className="inline-block w-6 h-0.5 bg-amber-600 rounded-full" />
                  <span className="text-xs font-bold tracking-[0.2em] uppercase font-mono text-amber-600">
                    Scope Overview
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-[#101C2C] tracking-tight font-sans">
                  Engineering Overview & Core Delivery
                </h2>
                <div className="mt-3 h-0.5 w-10 bg-amber-600 rounded" />
                <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed">{service.overview}</p>
              </div>

              {/* Hero image */}
              <div className="mt-8 rounded-sm overflow-hidden shadow-xl img-zoom-container">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full aspect-[16/9] object-cover object-center"
                />
              </div>

              {/* Capabilities */}
              <div className="mt-14">
                <h3 className="text-xl font-bold text-[#101C2C] tracking-tight font-sans">
                  Capabilities & Construction Scope
                </h3>
                <div className="mt-3 h-0.5 w-10 bg-amber-600 rounded" />
                <div className="mt-7 space-y-3">
                  {service.capabilities.map((cap, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-4 rounded-sm hover:shadow-sm transition-all duration-200" style={{ background: "#F0F6FA", border: "1px solid #B8CEDF" }}
                    >
                      <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-700 leading-relaxed">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical highlights */}
              {service.technicalHighlights && (
                <div className="mt-14">
                  <h3 className="text-xl font-bold text-[#101C2C] tracking-tight font-sans">
                    Technical Highlights & Engineering Standards
                  </h3>
                  <div className="mt-3 h-0.5 w-10 bg-amber-600 rounded" />
                  <div ref={techRef} className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.technicalHighlights.map((tech, idx) => (
                      <div
                        key={idx}
                        className="reveal p-5 bg-[#101C2C] text-white border border-slate-700/50 rounded-sm shadow-sm hover:border-amber-500/40 transition-colors duration-300"
                      >
                        <div className="text-xs font-mono text-amber-400 uppercase font-semibold">{tech.label}</div>
                        <div className="text-base font-bold text-white mt-2">{tech.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Applications */}
              <div className="mt-14">
                <h3 className="text-xl font-bold text-[#101C2C] tracking-tight font-sans">
                  Typical Industrial Applications
                </h3>
                <div className="mt-3 h-0.5 w-10 bg-amber-600 rounded" />
                <div ref={appsRef} className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.applications.map((app, idx) => (
                    <div
                      key={idx}
                      className="reveal flex items-center gap-3 p-3.5 rounded-sm text-sm font-medium text-slate-800 hover:bg-amber-50/30 transition-all duration-200" style={{ background: "#F0F6FA", border: "1px solid #B8CEDF" }}
                    >
                      <span className="w-2 h-2 rounded-full bg-amber-600 shrink-0" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── RIGHT SIDEBAR (4 cols) ── */}
            <div className="lg:col-span-4 space-y-6">
              {/* Inquiry card — dark */}
              <div className="p-7 bg-[#101C2C] text-white rounded-sm border border-slate-700/50 shadow-xl">
                <div className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                  Direct Engineering Consultation
                </div>
                <h4 className="text-lg font-black text-white mt-2 font-sans">Discuss This Capability</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Have questions about clear spans, column reactions, or civil foundation packages for this service?
                </p>

                <div className="mt-6 space-y-3">
                  <Link
                    to="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs uppercase tracking-wider rounded-sm transition-all duration-200 hover:shadow-lg hover:shadow-orange-900/40"
                  >
                    <span>Request Proposal</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={`tel:${companyInfo.contact.phoneRaw}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white/8 hover:bg-white/14 text-white border border-slate-700/50 hover:border-slate-500 font-semibold text-xs tracking-wider rounded-sm transition-all duration-200"
                  >
                    <Phone className="w-3.5 h-3.5 text-amber-400" />
                    <span>Call +91 95055 52033</span>
                  </a>
                </div>

                <div className="mt-5 pt-5 border-t border-slate-700/40 text-[11px] text-slate-500 flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-green-500 shrink-0" />
                  <span>Prompt review of structural drawings & site requirements</span>
                </div>
              </div>

              {/* Other services list */}
              <div className="p-6 rounded-sm shadow-sm" style={{ background: "#F0F6FA", border: "1px solid #B8CEDF" }}>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#101C2C] border-l-2 border-amber-500 pl-3 font-mono">
                  Other Engineering Services
                </h4>
                <ul className="mt-4 divide-y divide-slate-100 text-xs">
                  {otherServices.map((other) => (
                    <li key={other.id} className="py-2.5">
                      <Link
                        to={`/services/${other.slug}`}
                        className="group flex items-center justify-between text-slate-600 hover:text-amber-600 font-medium transition-colors duration-200"
                      >
                        <span className="truncate">{other.shortTitle}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 group-hover:text-amber-600 transition-all shrink-0 ml-2" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <Link
                    to="/services"
                    className="text-xs font-bold uppercase tracking-wider text-amber-600 hover:text-orange-700 inline-flex items-center gap-1"
                  >
                    <span>View All Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Engineering note */}
              <div className="p-4 bg-[#202B38] border border-slate-700/40 rounded-sm text-[11px] text-slate-400 leading-relaxed">
                <strong className="text-slate-200">Engineering Note:</strong> All structural sections, welding tolerances, and bolt torque specifications are executed strictly in accordance with certified Indian and international structural engineering standards.
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title={`Execute Your ${service.shortTitle} With Precision.`}
        description="Connect directly with Mr. G. Satish and our engineering team at Narkoda Village, Shamshabad, Hyderabad."
      />
    </>
  );
}
