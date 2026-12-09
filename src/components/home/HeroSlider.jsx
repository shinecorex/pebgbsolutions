import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, MoveRight } from "lucide-react";

const slides = [
  {
    image: "/hero/1.jpeg",
    eyebrow: "Pre-Engineered Buildings",
    headline: "Engineering",
    headlineItalic: "Industrial",
    headlineLast: "Spaces",
    subtitle: "Custom pre-engineered buildings and structural steel systems designed with engineering precision for India's growing industrial sector.",
    stat: "30–40%", statLabel: "faster than conventional",
  },
  {
    image: "/hero/2.jpeg",
    eyebrow: "Structural Steel Systems",
    headline: "Rapid",
    headlineItalic: "Precision",
    headlineLast: "Structures",
    subtitle: "Factory-fabricated steel framing sequenced for 30% to 40% faster on-site erection without compromising structural integrity.",
    stat: "30–60m", statLabel: "clear span, no columns",
  },
  {
    image: "/hero/3.jpeg",
    eyebrow: "Industrial Warehousing",
    headline: "Large",
    headlineItalic: "Clear-Span",
    headlineLast: "Facilities",
    subtitle: "Wide-span structural systems without internal columns, optimized for warehousing, logistics, and industrial operations.",
    stat: "Turnkey", statLabel: "concept to commissioning",
  },
  {
    image: "/hero/4.jpeg",
    eyebrow: "Civil & Structural Scope",
    headline: "From",
    headlineItalic: "Concept",
    headlineLast: "To Completion",
    subtitle: "Turnkey delivery covering concrete foundations, column base pedestals, and complete steel superstructure erection.",
    stat: "15+", statLabel: "years industry leadership",
  },
  {
    image: "/hero/5.jpeg",
    eyebrow: "Process Plant Infrastructure",
    headline: "Heavy",
    headlineItalic: "Processing",
    headlineLast: "Mills",
    subtitle: "Specialized structural solutions for rice mills, cotton plants, and heavy manufacturing facilities across India.",
    stat: "10", statLabel: "engineering services",
  },
  {
    image: "/hero/6.jpeg",
    eyebrow: "Industrial Sheds",
    headline: "Durable",
    headlineItalic: "Building",
    headlineLast: "Envelopes",
    subtitle: "Insulated sandwich panels and robust steel frames engineered for tropical climates and long service life.",
    stat: "2017", statLabel: "established, Hyderabad",
  },
];

const trustItems = [
  { n: "15+", label: "Years PEB Experience" },
  { n: "30–40%", label: "Faster Construction" },
  { n: "30–60m", label: "Column-Free Span" },
  { n: "Turnkey", label: "Civil + Steel Scope" },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [locked, setLocked] = useState(false);
  const total = slides.length;

  const go = useCallback((idx) => {
    if (locked) return;
    setLocked(true);
    setCurrent(idx);
    setTimeout(() => setLocked(false), 800);
  }, [locked]);

  useEffect(() => {
    const t = setInterval(() => go((current + 1) % total), 6000);
    return () => clearInterval(t);
  }, [current, go, total]);

  const s = slides[current];

  return (
    <section
      className="relative h-screen min-h-[700px] max-h-[960px] bg-[#17191C] text-white overflow-hidden"
      aria-label="Hero Showcase"
    >
      {/* ── Background images ── */}
      <div className="absolute inset-0">
        {slides.map((sl, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-1200 ease-in-out"
            style={{
              opacity: i === current ? 1 : 0,
              zIndex: i === current ? 1 : 0,
              transitionDuration: "1200ms",
            }}
          >
            <img
              src={sl.image}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover"
              style={{ filter: "brightness(0.32) saturate(0.9)" }}
            />
          </div>
        ))}

        {/* Sophisticated gradient — left-heavy for text legibility */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(105deg, rgba(16,28,44,0.97) 0%, rgba(16,28,44,0.85) 40%, rgba(16,28,44,0.4) 70%, transparent 100%)",
          }}
        />
        {/* Bottom vignette */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to top, rgba(16,28,44,0.9) 0%, transparent 45%)",
          }}
        />
        {/* Fine grid */}
        <div className="absolute inset-0 z-10 bg-grid-dark opacity-40" />
      </div>

      {/* ── Amber left accent ── */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[3px] z-20"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, #D97706 30%, #D97706 70%, transparent 100%)",
        }}
      />

      {/* ── Main content ── */}
      <div className="relative z-20 h-full flex flex-col">
        <div className="flex-grow flex items-center">
          <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-16 py-10">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-center">

              {/* ── LEFT: Text block ── */}
              <div className="xl:col-span-7">
                {/* Eyebrow */}
                <div
                  key={`ew-${current}`}
                  className="eyebrow eyebrow-dark mb-6"
                  style={{ animation: "slideInLeft 0.55s cubic-bezier(0.16,1,0.3,1) both" }}
                >
                  {s.eyebrow}
                </div>

                {/* Headline — 3-line editorial layout */}
                <h1
                  key={`h-${current}`}
                  style={{
                    animation: "fadeUp 0.65s cubic-bezier(0.16,1,0.3,1) 0.08s both",
                    fontFamily: "'DM Serif Display', serif",
                    letterSpacing: "-0.02em",
                    lineHeight: "1.0",
                  }}
                  className="text-5xl sm:text-7xl lg:text-8xl font-normal text-white"
                >
                  {s.headline}
                  <br />
                  <em className="text-[#D97706] not-italic"
                      style={{ fontStyle: "italic" }}>
                    {s.headlineItalic}
                  </em>
                  <br />
                  {s.headlineLast}
                  <span className="text-[#D97706]">.</span>
                </h1>

                {/* Subtitle */}
                <p
                  key={`sub-${current}`}
                  className="mt-7 text-base sm:text-lg text-[#8C9BAE] leading-relaxed max-w-xl"
                  style={{ animation: "fadeUp 0.65s cubic-bezier(0.16,1,0.3,1) 0.22s both" }}
                >
                  {s.subtitle}
                </p>

                {/* CTAs */}
                <div
                  key={`cta-${current}`}
                  className="mt-9 flex flex-wrap items-center gap-4"
                  style={{ animation: "fadeUp 0.65s cubic-bezier(0.16,1,0.3,1) 0.36s both" }}
                >
                  <Link to="/services" className="btn-amber group">
                    <span>Explore Services</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link to="/contact" className="btn-outline-light">
                    <span>Get a Quote</span>
                  </Link>
                </div>

                {/* Slide stat pill */}
                <div
                  key={`sp-${current}`}
                  className="mt-10 inline-flex items-center gap-5"
                  style={{ animation: "fadeUp 0.65s cubic-bezier(0.16,1,0.3,1) 0.5s both" }}
                >
                  <span
                    className="text-[#D97706] font-black text-3xl sm:text-4xl"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {s.stat}
                  </span>
                  <div className="vr h-8 self-center" style={{ background: "rgba(255,255,255,0.15)", width: "1px" }} />
                  <span className="text-xs text-[#8C9BAE] font-medium uppercase tracking-wider max-w-[120px] leading-tight">
                    {s.statLabel}
                  </span>
                </div>
              </div>

              {/* ── RIGHT: Trust metrics ── */}
              <div
                className="hidden xl:flex xl:col-span-5 flex-col gap-3 justify-center"
                style={{ animation: "slideInRight 0.8s cubic-bezier(0.16,1,0.3,1) 0.5s both" }}
              >
                {trustItems.map((m, i) => (
                  <div
                    key={i}
                    className="group flex items-center gap-5 px-6 py-4 border border-white/8 bg-white/3 backdrop-blur-sm hover:bg-white/8 hover:border-[#D97706]/40 transition-all duration-300 cursor-default"
                  >
                    <span
                      className="text-[#D97706] font-black text-2xl min-w-[80px]"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {m.n}
                    </span>
                    <span className="text-[#8C9BAE] text-xs font-medium group-hover:text-[#EEE5D8] transition-colors">
                      {m.label}
                    </span>
                  </div>
                ))}

                <div className="mt-2 px-6 py-3 border border-[#D97706]/20 bg-[#D97706]/8">
                  <p className="text-xs text-[#D97706] font-semibold uppercase tracking-wider">
                    Hyderabad, Telangana
                  </p>
                  <p className="text-[11px] text-[#8C9BAE] mt-0.5">Est. 01-07-2017 • Proprietorship</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom control bar ── */}
        <div className="border-t border-white/8 bg-[#101C2C]/70 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-4">
            <div className="flex items-center justify-between gap-6">
              {/* Slide tabs */}
              <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
                {slides.map((sl, i) => (
                  <button
                    key={i}
                    onClick={() => go(i)}
                    className={`text-[11px] font-semibold tracking-wide shrink-0 transition-all duration-300 pb-1 border-b-2 ${
                      i === current
                        ? "text-[#D97706] border-[#D97706]"
                        : "text-[#8C9BAE] border-transparent hover:text-[#EEE5D8]"
                    }`}
                  >
                    {sl.eyebrow}
                  </button>
                ))}
              </div>

              {/* Slide counter + arrows */}
              <div className="flex items-center gap-4 shrink-0">
                <span className="text-xs font-mono text-[#8C9BAE]">
                  <span className="text-white font-bold">0{current + 1}</span>
                  <span className="mx-1 opacity-30">/</span>
                  0{total}
                </span>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => go((current - 1 + total) % total)}
                    aria-label="Previous"
                    className="w-8 h-8 flex items-center justify-center border border-white/10 text-white/60 hover:bg-[#D97706] hover:border-[#D97706] hover:text-white transition-all duration-200"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => go((current + 1) % total)}
                    aria-label="Next"
                    className="w-8 h-8 flex items-center justify-center border border-white/10 text-white/60 hover:bg-[#D97706] hover:border-[#D97706] hover:text-white transition-all duration-200"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Progress dots */}
                <div className="flex items-center gap-1.5">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => go(i)}
                      className={`h-[3px] rounded-full transition-all duration-400 ${
                        i === current ? "w-7 bg-[#D97706]" : "w-2 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
