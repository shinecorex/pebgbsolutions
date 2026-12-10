import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Maximize2 } from "lucide-react";
import SEO from "../components/common/SEO";
import SectionHeading from "../components/common/SectionHeading";
import ServiceCard from "../components/common/ServiceCard";
import CTASection from "../components/common/CTASection";
import ImageLightbox from "../components/common/ImageLightbox";
import HeroSlider from "../components/home/HeroSlider";
import { companyInfo } from "../data/company";
import { servicesData } from "../data/services";
import useReveal, { useRevealGroup } from "../hooks/useReveal";

const galleryImages = [
  { src: "/new/WhatsApp Image 2026-11-28 at 19.53.07 (1).jpeg", title: "Industrial Shed — Yellow Cladding System" },
  { src: "/new/WhatsApp Image 2026-11-28 at 19.53.11 (1).jpeg", title: "Multi-Storey Steel Frame Under Construction" },
  { src: "/new/WhatsApp Image 2026-11-28 at 19.53.14.jpeg",     title: "Pre-Engineered Steel Portal Frame" },
  { src: "/new/WhatsApp Image 2026-11-28 at 19.53.17.jpeg",     title: "Crane-Assisted Structural Erection" },
  { src: "/images/og/shed_foundation.png",                      title: "Concrete Foundations & Column Pedestals" },
  { src: "/images/og/Logistics.png",                            title: "Multi-Bay Logistics Facility" },
];

const products5 = [
  { slug: "steel-frames",           name: "Steel Frames",           desc: "Pre-engineered steel components for robust, flexible industrial construction.", image: "/images/stock/steel-frames.jpg" },
  { slug: "precast-concrete-panels", name: "Precast Concrete",       desc: "Factory-molded sections for walls, floors, and roofing.", image: "/images/stock/precast-concrete-panels.jpg" },
  { slug: "modular-building-units",  name: "Modular Building Units", desc: "Prefabricated sections combined to create functional spaces.", image: "/images/stock/modular-building-units.jpg" },
  { slug: "light-gauge-steel",       name: "Light Gauge Steel",      desc: "Lightweight high-strength framing ideal for quick-build units.", image: "/images/stock/light-gauge-steel.jpg" },
  { slug: "sandwich-panels",         name: "Sandwich Panels",        desc: "Insulated panels for walls and roofing — tropical climate rated.", image: "/images/stock/sandwich-panels.jpg" },
];

export default function Home() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const introImgRef  = useReveal();
  const introTextRef = useReveal();
  const statsRef     = useRevealGroup(80);
  const prodsRef     = useRevealGroup(70);
  const servicesRef  = useRevealGroup(60);
  const advantagesRef= useRevealGroup(50);
  const galleryRef   = useRevealGroup(60);
  const projectsRef  = useRevealGroup(90);

  return (
    <>
      <SEO
        title="G.B SOLUTIONS PEB | Industrial Shed & Civil Contractors"
        description="G.B SOLUTIONS PEB — Turnkey Pre-Fabricated & Engineered Building Structural Products and Civil Construction in Hyderabad."
      />

      {/* ══ 1. HERO ══════════════════════════════════════════════ */}
      <HeroSlider />

      {/* ══ 2. STATS BAND ════════════════════════════════════════ */}
      <section style={{ background: "#101C2C" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
          <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0"
            style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            {[
              { n: "15+",    sub: "Years Experience" },
              { n: "30–40%", sub: "Faster Construction" },
              { n: "30–60m", sub: "Clear Span" },
              { n: "10",     sub: "Engineering Services" },
            ].map((s, i) => (
              <div key={i}
                className="reveal stat-card text-center py-9 px-6 hover:bg-white/2 transition-colors duration-300"
                style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                <p className="text-3xl sm:text-4xl font-black text-[#D97706]"
                   style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{s.n}</p>
                <p className="text-xs text-[#8C9BAE] mt-2 uppercase tracking-wider font-medium">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 3. INTRO — editorial two-column ══════════════════════ */}
      <section className="py-24 lg:py-32" style={{ background: "#DCEAF5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

            {/* Image */}
            <div className="relative reveal-left" ref={introImgRef}>
              {/* Large photo */}
              <div className="relative overflow-hidden img-zoom-container shadow-2xl"
                style={{ boxShadow: "0 32px 80px -16px rgba(23,25,28,0.25)" }}>
                <img
                  src="/images/intro-section.jpg"
                  alt="Civil Construction — Steel Reinforcement & Structural Work"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(23,25,28,0.55) 0%, transparent 50%)" }} />
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#D97706]">G.B SOLUTIONS PEB</p>
                  <p className="text-sm font-semibold text-white mt-0.5">Civil & Structural Construction — Steel Reinforcement Works</p>
                </div>
              </div>

              {/* Floating accent card */}
              <div
                className="absolute -bottom-8 -right-5 sm:-right-8 p-6 w-52 shadow-2xl animate-float z-20"
                style={{ background: "#17191C", border: "1px solid rgba(217,119,6,0.3)" }}
              >
                <p className="text-3xl font-black text-[#D97706]"
                   style={{ fontFamily: "'Space Grotesk', sans-serif" }}>15+ Yrs</p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-white mt-1">Industry Leadership</p>
                <p className="text-[11px] text-[#8C9BAE] mt-1 leading-snug">Mr G Satish — PEB structural products expert.</p>
              </div>
            </div>

            {/* Text */}
            <div className="reveal-right lg:pt-4" ref={introTextRef}>
              <div className="eyebrow mb-6">Introduction</div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-[#17191C] leading-[1.05]"
                  style={{ fontFamily: "'DM Serif Display', serif", letterSpacing: "-0.02em" }}>
                {companyInfo.headlines.introTitle}
              </h2>

              <div className="amber-line mt-6 mb-7" />

              <p className="text-[#3D3B38] leading-relaxed">
                <strong className="font-semibold text-[#17191C]">Pre-Fabricated & Engineered Building Structural Products</strong>{" "}
                are advanced construction solutions designed and fabricated in a factory, then assembled on-site. Widely used for industrial, commercial, and residential purposes due to cost efficiency, speed, and durability.
              </p>

              <p className="text-[#6B6560] mt-4 leading-relaxed text-sm">
                GB Solutions has recently delivered a perfect solution for rapid multi-storied constructions — the best combination of concrete and steel structural composite building solutions. A multi-storey building can be built in a fraction of conventional time.
              </p>

              <div className="mt-8 space-y-4 pt-7 border-t border-[#B8CEDF]">
                {[
                  { bold: "30–40% Faster:",           text: "PEB construction beats traditional civil or masonry methods by 30 to 40%." },
                  { bold: "Tropical Climate Rated:",   text: "Excellent insulation effects — well suited for India's tropical climate." },
                  { bold: "Concept to Commissioning:", text: "Covering foundations, columns, brick masonry, and steel superstructure." },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                    <p className="text-sm text-[#6B6560]">
                      <strong className="text-[#17191C] font-semibold">{item.bold}</strong> {item.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link to="/about" className="btn-outline-dark group">
                  <span>Company Profile</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 4. STRUCTURAL PRODUCTS — dark panel ════════════════════ */}
      <section className="py-20 lg:py-24" style={{ background: "#202B38" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
          <SectionHeading
            eyebrow="Structural Systems"
            title="Types of Structural Products"
            description="Factory-made components transported and assembled on-site — reducing construction time and labor costs."
            centered
            dark
          />

          <div ref={prodsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-14">
            {products5.map((p, i) => (
              <div
                key={p.slug}
                className="reveal group flex flex-col border card-lift card-lift-dark hover:border-[#D97706]/40 transition-colors duration-300"
                style={{ background: "#17191C", borderColor: "rgba(255,255,255,0.07)" }}
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#C5D8EA]">
                  <img
                    src={p.image}
                    alt={`${p.name} stock photo`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                {/* Number accent */}
                <div className="px-5 pt-6">
                  <span className="text-6xl font-black opacity-6 leading-none select-none block"
                    style={{ color: "#D97706", fontFamily: "'Space Grotesk', sans-serif", opacity: 0.1 }}>
                    0{i + 1}
                  </span>
                </div>
                <div className="px-5 pb-6 flex flex-col flex-grow -mt-3">
                  <h3 className="font-bold text-white text-sm leading-snug"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {p.name}
                  </h3>
                  <p className="text-xs text-[#8C9BAE] mt-2 leading-relaxed flex-grow">{p.desc}</p>
                  <Link to={`/services/${p.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#D97706] hover:text-[#F59E0B] group/btn transition-colors">
                    Learn More
                    <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
                {/* Hover bottom line */}
                <div className="h-[2px] bg-[#D97706] scale-x-0 group-hover:scale-x-100 transition-transform duration-350 origin-left" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 5. SERVICES — warm champagne ══════════════════════════ */}
      <section className="py-24 lg:py-32" style={{ background: "#D5E2EC" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <SectionHeading
              eyebrow="Capabilities"
              title="Engineering Solutions"
              description="Turnkey project services from concept to commissioning — covering concrete & steel structures."
              className="mb-0"
            />
            <Link to="/services"
              className="mt-6 md:mt-0 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#17191C] hover:text-[#D97706] transition-colors shrink-0 group">
              View All 10 Services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div ref={servicesRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData.slice(0, 6).map((service) => (
              <div key={service.id} className="reveal">
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 6. ADVANTAGES — deep midnight ════════════════════════ */}
      <section className="py-20 lg:py-28" style={{ background: "#101C2C" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
          <SectionHeading
            eyebrow="Documented Industry Benefits"
            title="10 Advantages of Pre-Engineered Buildings"
            description="Technical and economic advantages of PEB systems over conventional construction."
            centered
            dark
          />

          <div ref={advantagesRef} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-14">
            {companyInfo.advantages.map((adv) => (
              <div
                key={adv.id}
                className="reveal group flex flex-col border card-lift card-lift-dark hover:border-[#D97706]/35 transition-colors"
                style={{ background: "#17191C", borderColor: "rgba(255,255,255,0.07)" }}
              >
                <div className="p-5 flex flex-col flex-grow">
                  <div className="w-8 h-8 flex items-center justify-center border text-[#D97706] font-black text-xs mb-4 shrink-0"
                    style={{ background: "rgba(217,119,6,0.1)", borderColor: "rgba(217,119,6,0.25)", fontFamily: "'Space Grotesk', sans-serif" }}>
                    {adv.id}
                  </div>
                  <h4 className="text-xs font-bold text-white leading-snug"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {adv.title}
                  </h4>
                  <p className="text-[11px] text-[#6B7280] mt-2 leading-relaxed flex-grow">{adv.description}</p>
                </div>
                <div className="h-[2px] bg-[#D97706] scale-x-0 group-hover:scale-x-100 transition-transform duration-350 origin-left" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 7. GALLERY — warm ivory ═══════════════════════════════ */}
      <section className="py-24 lg:py-32" style={{ background: "#DCEAF5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
          <SectionHeading
            eyebrow="Visual Gallery"
            title="Structural Execution & Facilities"
            description="Field photographs of pre-engineered buildings, steel erection works, and shed structures."
            centered
          />

          {/* Asymmetric masonry-style grid */}
          <div ref={galleryRef} className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((img, idx) => (
              <div
                key={idx}
                onClick={() => { setLightboxIndex(idx); setLightboxOpen(true); }}
                className={`reveal group relative overflow-hidden cursor-pointer img-zoom-container ${
                  idx === 0 ? "sm:col-span-2 lg:col-span-1" : ""
                } ${idx === 3 ? "lg:col-span-2" : ""}`}
                style={{ boxShadow: "0 4px 24px -4px rgba(23,25,28,0.12)" }}
              >
                <div className={`${idx === 3 ? "aspect-[2/1]" : "aspect-[4/3]"} bg-[#B8CEDF]`}>
                  <img src={img.src} alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-700"
                    loading="lazy" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#17191C]/75 via-transparent to-transparent opacity-70 group-hover:opacity-45 transition-opacity duration-400" />

                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-xs font-semibold text-white leading-snug">{img.title}</p>
                </div>

                {/* Expand button */}
                <div className="absolute top-4 right-4 w-9 h-9 bg-white/90 group-hover:bg-[#D97706] text-[#17191C] group-hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-250">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 8. OUR PROJECTS ══════════════════════════════════════ */}
      <section className="py-20 lg:py-28" style={{ background: "#17191C" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">

          {/* Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <div className="eyebrow eyebrow-dark mb-5">Our Projects</div>
              <h2
                className="text-4xl sm:text-5xl font-normal text-white"
                style={{ fontFamily: "'DM Serif Display', serif", letterSpacing: "-0.02em", lineHeight: "1.08" }}
              >
                Delivered for Industry Leaders.
              </h2>
              <div className="amber-line mt-5" />
            </div>
            <p className="text-[#8C9BAE] text-sm max-w-sm leading-relaxed md:text-right">
              Trusted by leading corporations across pharmaceuticals, agro-processing, hospitality, and commercial sectors.
            </p>
          </div>

          {/* Project cards */}
          <div ref={projectsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                logo: "/clients/Srikar.jpeg",
                logoAlt: "Srikar Biotech Private Limited",
                name: "Srikar Biotech Private Limited",
                location: "Nacharam, Hyderabad",
                area: "2,00,000 Sq. Ft.",
                sector: "Biotechnology",
              },
              {
                logo: "/clients/anirudh.svg",
                logoAlt: "Anirudh Agro Private Limited",
                name: "Anirudh Agro Private Limited",
                location: "Shamshabad, Hyderabad",
                area: "4,00,000 Sq. Ft.",
                sector: "Agro Processing",
              },
              {
                logo: "/clients/marriott.jpeg",
                logoAlt: "Hyderabad Marriott Hotel & Convention",
                name: "Hyderabad Marriott Hotel & Convention",
                location: "Secunderabad",
                area: "6,00,000 Sq. Ft.",
                sector: "Hospitality",
              },
              {
                logo: "/clients/msn.jpeg",
                logoAlt: "MSN Pharmachem Private Limited",
                name: "MSN Pharmachem Private Limited",
                location: "Kothur, Shamshabad",
                area: "1,40,000 Sq. Ft.",
                sector: "Pharmaceuticals",
              },
            ].map((p, i) => (
              <div
                key={i}
                className="reveal group flex flex-col border card-lift card-lift-dark hover:border-[#D97706]/40 transition-colors duration-300"
                style={{
                  background: "#1E2229",
                  borderColor: "rgba(255,255,255,0.08)",
                  transitionDelay: `${i * 80}ms`,
                }}
              >
                {/* Logo area */}
                <div
                  className="flex items-center justify-center px-6 py-7 border-b"
                  style={{ background: "#F7FAF9", borderColor: "rgba(255,255,255,0.06)", minHeight: "120px" }}
                >
                  <img
                    src={p.logo}
                    alt={p.logoAlt}
                    className="max-h-16 max-w-[160px] w-auto object-contain"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      e.currentTarget.nextSibling.style.display = "flex";
                    }}
                  />
                  {/* Fallback text if logo missing */}
                  <div
                    className="hidden items-center justify-center w-full"
                    style={{ display: "none" }}
                  >
                    <span
                      className="text-[#D97706] font-black text-lg text-center leading-tight"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {p.name.split(" ").slice(0, 2).join(" ")}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 flex flex-col flex-grow">
                  {/* Sector pill */}
                  <span
                    className="inline-block self-start text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 mb-4"
                    style={{
                      background: "rgba(217,119,6,0.12)",
                      border: "1px solid rgba(217,119,6,0.3)",
                      color: "#D97706",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {p.sector}
                  </span>

                  <h3
                    className="text-sm font-bold text-white leading-snug"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {p.name}
                  </h3>

                  <div className="mt-4 pt-4 space-y-2.5" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]" style={{ fontFamily: "'Space Grotesk', sans-serif", minWidth: "52px" }}>
                        Location
                      </span>
                      <span className="text-xs text-[#C5BEB5]">{p.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]" style={{ fontFamily: "'Space Grotesk', sans-serif", minWidth: "52px" }}>
                        Area
                      </span>
                      <span
                        className="text-sm font-black text-[#D97706]"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {p.area}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom amber accent */}
                <div className="h-[2px] bg-[#D97706] scale-x-0 group-hover:scale-x-100 transition-transform duration-350 origin-left" />
              </div>
            ))}
          </div>

          {/* Total area strip */}
          <div
            className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 px-7 py-5"
            style={{ background: "rgba(217,119,6,0.08)", border: "1px solid rgba(217,119,6,0.2)" }}
          >
            <div className="flex items-center gap-4">
              <span
                className="text-3xl font-black text-[#D97706]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                13,40,000+
              </span>
              <span className="text-sm text-[#8C9BAE]">Sq. Ft. of industrial space delivered across projects</span>
            </div>
            <div className="text-[11px] text-[#6B7280] uppercase tracking-wider font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Telangana &amp; Andhra Pradesh
            </div>
          </div>

        </div>
      </section>

      {/* ══ 9. CTA ═══════════════════════════════════════════════ */}
      <CTASection />

      {/* Lightbox */}
      <ImageLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={galleryImages.map((g) => ({ image: g.src, title: g.title }))}
        currentIndex={lightboxIndex}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </>
  );
}
