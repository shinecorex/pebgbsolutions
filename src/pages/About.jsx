import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Award,
  Clock,
  Wrench,
  Layers,
  Phone,
  Mail,
  FileText,
  Cpu,
  Quote,
} from "lucide-react";
import SEO from "../components/common/SEO";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import CTASection from "../components/common/CTASection";
import { companyInfo } from "../data/company";
import useReveal, { useRevealGroup } from "../hooks/useReveal";

export default function About() {
  const [equipmentFilter, setEquipmentFilter] = useState("");

  const filteredEquipment = equipmentFilter
    ? companyInfo.equipmentList.filter((e) =>
        e.name.toLowerCase().includes(equipmentFilter.toLowerCase())
      )
    : companyInfo.equipmentList;

  const ceoRef = useReveal();
  const ceoImgRef = useReveal();
  const infoRef = useReveal();
  const promoterRef = useReveal();
  const badgesRef = useRevealGroup(80);
  const projectRef = useReveal();

  return (
    <>
      <SEO
        title="About Us | Corporate Profile & Project Report"
        description="Detailed corporate profile of G.B SOLUTIONS PEB. Promoter Mr. G. Satish, 15+ years experience, plant & machinery inventory, and industrial shed project proposal."
      />

      <PageHero
        title="About G.B Solutions PEB"
        eyebrow="Corporate Profile"
        subtitle="Industrial Shed and Civil Contractors delivering turnkey pre-engineered buildings, structural steel fabrication, and integrated civil construction solutions."
        breadcrumbs={[{ label: "About Us" }]}
        image="/new/WhatsApp Image 2026-11-28 at 19.53.11 (1).jpeg"
        badgeText="Incorporated 01-07-2017 • Hyderabad, Telangana"
      />

      {/* ── CEO MESSAGE (ivory bg) ── */}
      <section className="py-20 lg:py-28" style={{ background: "#DCEAF5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Message card */}
            <div className="lg:col-span-7 reveal" ref={ceoRef}>
              <div className="border rounded-sm p-7 sm:p-10 shadow-lg shadow-slate-900/5 relative overflow-hidden" style={{ background: "#F0F6FA", borderColor: "#B8CEDF" }}>
                {/* Background watermark quote */}
                <div className="absolute top-4 right-5 text-amber-600/8 pointer-events-none">
                  <Quote className="w-20 h-20" />
                </div>

                <div className="inline-flex items-center gap-2.5 mb-5">
                  <Award className="w-4 h-4 text-amber-600" />
                  <span className="text-xs font-bold tracking-[0.2em] uppercase font-mono text-amber-600">
                    Leadership Perspective
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-[#101C2C] tracking-tight font-sans">
                  CEO's Message
                </h2>
                <div className="mt-3 h-0.5 w-10 bg-amber-600 rounded" />

                <div className="mt-6 text-slate-600 text-sm sm:text-base leading-relaxed space-y-4">
                  <p>"{companyInfo.owner.message}"</p>
                  {companyInfo.owner.quote && (
                    <p className="text-amber-600 font-semibold italic text-base sm:text-lg pt-2 border-l-3 border-orange-300 pl-4">
                      "{companyInfo.owner.quote.replace(/\*/g, "")}"
                    </p>
                  )}
                </div>

                <div className="mt-7 pt-6 border-t border-[#B8CEDF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-[#101C2C]">
                      — {companyInfo.owner.name}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 mt-0.5">
                      {companyInfo.owner.role}, G.B SOLUTIONS PEB
                    </p>
                  </div>
                  <span className="inline-flex items-center px-3 py-1.5 bg-orange-50 text-orange-700 text-xs font-bold rounded-sm border border-orange-200">
                    15+ Years Industry Experience
                  </span>
                </div>
              </div>
            </div>

            {/* CEO portrait */}
            <div className="lg:col-span-5 flex flex-col items-center text-center reveal-right" ref={ceoImgRef}>
              <div className="relative">
                <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-orange-500/20 via-transparent to-slate-200/40 -z-10" />
                <div className="w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-[#D5E2EC] ring-2 ring-orange-500/30 img-zoom-container">
                  <img
                    src="/images/CEO.png"
                    alt={companyInfo.owner.name}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="mt-5 text-center">
                <h3 className="text-lg sm:text-xl font-black text-[#101C2C] tracking-tight">
                  {companyInfo.owner.name}
                </h3>
                <p className="text-xs font-bold text-amber-600 uppercase tracking-wider mt-1">
                  {companyInfo.owner.role}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">G.B SOLUTIONS PEB</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMPANY INFO (white bg) ── */}
      <section className="py-16 lg:py-20 border-b" style={{ background: "#DCEAF5", borderColor: "#B8CEDF" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 reveal" ref={infoRef}>
              <SectionHeading
                eyebrow="Company Information"
                title="Brief About The Promoters, Management and Organisation"
                description="M/s G.B SOLUTIONS is an established proprietorship enterprise incorporated in 2017, operating under experienced structural engineering leadership."
              />

              <div className="border border-slate-200 rounded-sm overflow-hidden shadow-sm mt-8">
                <table className="w-full text-xs sm:text-sm text-left">
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { key: "Name of the Company", val: companyInfo.legalName, highlight: false },
                      { key: "Registered Office", val: companyInfo.contact.address.full, highlight: false },
                      { key: "Constitution", val: companyInfo.constitution, highlight: false },
                      { key: "Date Of Incorporation", val: companyInfo.dateOfIncorporation, highlight: false },
                      { key: "Name of the Promoter", val: companyInfo.promoter.name, highlight: true },
                      { key: "Promoter Contact", val: `Phone: ${companyInfo.promoter.phone} | Mail: ${companyInfo.promoter.email}`, highlight: false },
                    ].map((row, i) => (
                      <tr key={i} className={i % 2 === 0 ? "bg-[#DCEAF5]/60" : "bg-[#F0F6FA]"}>
                        <td className="px-4 py-3 font-mono font-bold text-slate-500 uppercase text-xs w-2/5">
                          {row.key}
                        </td>
                        <td className={`px-4 py-3 ${row.highlight ? "font-bold text-amber-600" : "text-slate-700"} text-xs sm:text-sm`}>
                          {row.val}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 reveal-right">
              <div className="rounded-sm overflow-hidden shadow-lg img-zoom-container">
                <img
                  src="/new/WhatsApp Image 2026-11-28 at 19.53.14.jpeg"
                  alt="G.B SOLUTIONS PEB Steel Frame Construction"
                  className="w-full aspect-[4/5] object-cover object-center"
                  loading="lazy"
                />
              </div>
              <div className="p-4 bg-[#101C2C] border-t border-slate-700/40 text-xs rounded-b-sm">
                <p className="font-bold text-amber-400">G.B SOLUTIONS PEB</p>
                <p className="text-slate-400 mt-0.5">Pre-Engineered Steel Frame Under Construction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROMOTER BACKGROUND (dark slate bg) ── */}
      <section className="py-16 lg:py-20 bg-[#202B38] border-b border-slate-700/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#17191C] border border-slate-700/50 p-7 sm:p-10 md:p-14 rounded-sm shadow-xl reveal" ref={promoterRef}>
            <div className="inline-flex items-center gap-2.5 mb-5">
              <Award className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase font-mono text-amber-400">
                Promoter's Background
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight font-sans">
              Experience That Shapes Every Structure.
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-2.5 text-sm text-amber-400 font-bold">
              <span>{companyInfo.promoter.name}</span>
              <span className="text-slate-600">•</span>
              <span className="px-2.5 py-1 bg-amber-500/15 text-amber-400 text-xs font-semibold rounded-sm border border-amber-500/30">
                {companyInfo.promoter.experience}
              </span>
              <span className="text-xs text-slate-400 font-normal">in Pre-Fabricated & Engineered Building Structural Products</span>
            </div>

            <div className="mt-7 text-slate-300 text-sm sm:text-base leading-relaxed space-y-4">
              <p>
                <strong className="text-white">Mr G Satish</strong> is a seasoned professional with over 15 years of expertise in the field of pre-fabricated and engineered building structural products. With a strong technical and business foundation, he has successfully led and contributed to numerous projects emphasizing innovation, efficiency, and sustainability in structural engineering.
              </p>
              <p>
                Under his leadership, the company has embraced cutting-edge manufacturing techniques and advanced engineering principles to deliver high-quality, cost-effective solutions tailored to diverse construction needs. His strategic vision focuses on fostering industry collaborations, optimizing production efficiency, and ensuring strict adherence to compliance standards.
              </p>
              <p>
                With a deep understanding of market dynamics and evolving construction trends, he continues to spearhead advancements that drive growth, enhance operational excellence, and reinforce the company's reputation as a trusted name in the industry.
              </p>
            </div>

            {/* Competency badges */}
            <div ref={badgesRef} className="mt-10 pt-6 border-t border-slate-700/40 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: "15+ Years PEB Mastery", sub: "Pre-fabricated & Engineered Systems" },
                { label: "Advanced Engineering", sub: "Strict Standards & Quality Compliance" },
                { label: "Turnkey Execution", sub: "From Concept to Commissioning" },
              ].map((b, i) => (
                <div key={i} className="reveal flex items-start gap-3 p-4 bg-white/4 border border-slate-700/40 rounded-sm hover:border-amber-500/30 transition-colors duration-300">
                  <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-white">{b.label}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{b.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROJECT PROPOSAL (cream bg) ── */}
      <section className="py-16 lg:py-20 bg-[#D5E2EC] border-b border-[#B8CEDF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Project Proposal"
            title="Project and Infrastructure"
            description="The Company proposes to establish an Industrial Shed — Pre-Fabricated & Engineered Building Structural Industry in Andhra Pradesh."
          />

          <div ref={projectRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 reveal">
            <div className="lg:col-span-7 border rounded-sm p-7 sm:p-9 shadow-sm" style={{ background: "#F0F6FA", borderColor: "#B8CEDF" }}>
              <h3 className="text-base sm:text-lg font-bold text-[#101C2C] flex items-center gap-2 mb-5">
                <ShieldCheck className="w-5 h-5 text-amber-600" />
                Employment & Social Impact
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                The allotment of land under the Scheduled Castes scheme will foster economic empowerment, social inclusion, and sustainable development for marginalized communities. By facilitating the establishment of industries and enterprises, this initiative will create employment opportunities, enhance skill development, and improve livelihoods.
              </p>
              <div className="mt-6 space-y-3 pt-5 border-t border-[#B8CEDF]">
                {companyInfo.projectProposal.socialImpact.slice(1).map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#101C2C] text-white p-7 sm:p-9 rounded-sm flex flex-col justify-between shadow-xl border border-slate-700/40">
              <div>
                <span className="text-xs font-mono uppercase text-amber-400 font-bold">Project Overview</span>
                <h4 className="text-xl font-black text-white mt-2 font-sans">Proposed Industrial Unit</h4>
                <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                  {companyInfo.projectProposal.conclusion}
                </p>
              </div>
              <div className="mt-7 pt-6 border-t border-slate-700/40 text-sm text-slate-400 space-y-2">
                <p>
                  <strong className="text-slate-200">Proposed Industry:</strong> Pre-Fabricated & Engineered Building Structural Industry
                </p>
                <p>
                  <strong className="text-slate-200">Proposed State:</strong> Andhra Pradesh
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── EQUIPMENT LIST (white bg) ── */}
      <section className="py-16 lg:py-20 border-b" style={{ background: "#DCEAF5", borderColor: "#B8CEDF" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <SectionHeading
              eyebrow="Equipment Fleet"
              title="Details of Plant Machinery, Furniture & Equipment"
              description="Complete inventory of heavy construction equipment and plant machinery supporting G.B SOLUTIONS PEB operations."
              className="mb-0"
            />
            <div className="mt-4 md:mt-0">
              <input
                type="text"
                placeholder="Search equipment..."
                value={equipmentFilter}
                onChange={(e) => setEquipmentFilter(e.target.value)}
                className="w-full sm:w-auto px-4 py-2.5 text-xs border border-slate-300 rounded-sm focus:outline-none focus:border-amber-600 bg-[#F0F6FA] focus:ring-1 focus:ring-amber-600 transition-colors"
              />
            </div>
          </div>

          <div className="rounded-sm overflow-hidden shadow-md" style={{ border: "1px solid #B8CEDF", background: "#F0F6FA" }}>
            <div className="max-h-[500px] overflow-y-auto">
              <table className="w-full text-xs text-left min-w-[360px]">
                <thead className="sticky top-0 bg-[#101C2C] text-white border-b border-slate-700 z-10">
                  <tr>
                    <th className="px-4 py-3 font-mono uppercase tracking-wider text-slate-300">#</th>
                    <th className="px-4 py-3 font-mono uppercase tracking-wider text-slate-300">Class</th>
                    <th className="px-4 py-3 font-mono uppercase tracking-wider text-slate-300">Asset Description</th>
                    <th className="px-4 py-3 font-mono uppercase tracking-wider text-right text-slate-300">Qty / Set</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredEquipment.map((eq, i) => (
                    <tr key={i} className={`hover:bg-amber-50/30 transition-colors ${i % 2 === 0 ? "bg-[#F0F6FA]" : "bg-[#DCEAF5]/60"}`}>
                      <td className="px-4 py-2.5 font-mono text-slate-400">{i + 1}</td>
                      <td className="px-4 py-2.5 font-semibold text-slate-500">{eq.class}</td>
                      <td className="px-4 py-2.5 font-medium text-slate-800">{eq.name}</td>
                      <td className="px-4 py-2.5 font-mono text-right font-bold text-amber-600">{eq.qty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-3 border-t text-xs text-slate-500 text-right" style={{ background: "#DCEAF5", borderColor: "#B8CEDF" }}>
              Total {companyInfo.equipmentList.length} Heavy Construction Equipment Assets
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Discuss Your Next Industrial Shed Project"
        description="Connect directly with Mr. G. Satish and our engineering team at Narkoda Village, Shamshabad, Hyderabad."
      />
    </>
  );
}

