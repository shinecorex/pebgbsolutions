import Breadcrumbs from "./Breadcrumbs";

export default function PageHero({
  title,
  subtitle,
  eyebrow,
  breadcrumbs = [],
  image = "/images/og/shed_pre_build.png",
  badgeText,
}) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28" style={{ background: "#101C2C" }}>
      {/* BG image */}
      <div className="absolute inset-0 z-0">
        <img src={image} alt="" aria-hidden="true"
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.2) saturate(0.75)" }} />
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(110deg, rgba(16,28,44,0.98) 0%, rgba(16,28,44,0.85) 50%, rgba(16,28,44,0.55) 100%)" }} />
        <div className="absolute inset-0 bg-grid-dark opacity-25" />
      </div>

      {/* Amber left rule */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] z-10"
        style={{ background: "linear-gradient(to bottom, transparent, #D97706 25%, #D97706 75%, transparent)" }} />
      <div className="absolute top-0 left-0 right-0 h-[2px] z-10"
        style={{ background: "linear-gradient(to right, #D97706, rgba(217,119,6,0.3) 60%, transparent)" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
        <div className="mb-7">
          <Breadcrumbs items={breadcrumbs} dark />
        </div>
        <div className="max-w-4xl">
          {eyebrow && (
            <div className="eyebrow eyebrow-dark mb-6"
              style={{ animation: "slideInLeft 0.55s cubic-bezier(0.16,1,0.3,1) both" }}>
              {eyebrow}
            </div>
          )}
          <h1 style={{
              fontFamily: "'DM Serif Display', serif",
              letterSpacing: "-0.025em", lineHeight: "1.0",
              animation: "fadeUp 0.65s cubic-bezier(0.16,1,0.3,1) 0.1s both",
            }}
            className="text-5xl sm:text-6xl lg:text-7xl font-normal text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 text-base sm:text-lg text-[#8C9BAE] leading-relaxed max-w-2xl"
              style={{ animation: "fadeUp 0.65s cubic-bezier(0.16,1,0.3,1) 0.25s both" }}>
              {subtitle}
            </p>
          )}
          {badgeText && (
            <div className="mt-7 amber-pill inline-flex"
              style={{ animation: "fadeUp 0.65s cubic-bezier(0.16,1,0.3,1) 0.4s both" }}>
              <span className="pulse-dot" />
              {badgeText}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
