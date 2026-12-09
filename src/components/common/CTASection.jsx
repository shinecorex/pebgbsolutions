import { Link } from "react-router-dom";
import { ArrowRight, PhoneCall } from "lucide-react";
import { companyInfo } from "../../data/company";

export default function CTASection({
  title = "Let's Build Something That Lasts.",
  description = "Speak directly with our engineering team to discuss structural steel requirements, PEB specifications, site scheduling, and turnkey contracting for your upcoming industrial facility.",
  primaryButtonText = "Discuss Your Project",
  primaryButtonLink = "/contact",
}) {
  return (
    <section
      className="relative overflow-hidden py-24 sm:py-32"
      style={{ background: "#17191C" }}
    >
      {/* Noise texture */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "200px 200px",
        }}
      />

      {/* Grid */}
      <div className="absolute inset-0 bg-grid-dark opacity-30" />

      {/* Amber glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(217,119,6,0.08) 0%, transparent 70%)" }} />

      {/* Top rule */}
      <div className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: "linear-gradient(to right, #D97706, rgba(217,119,6,0.3) 50%, transparent)" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="eyebrow eyebrow-dark mb-6">Direct Project Engagement</div>

            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white leading-[1.05]"
              style={{ fontFamily: "'DM Serif Display', serif", letterSpacing: "-0.02em" }}
            >
              {title}
            </h2>

            <p className="mt-6 text-[#8C9BAE] text-base sm:text-lg leading-relaxed max-w-xl">
              {description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-8">
              {[
                { n: "15+", label: "Years Industry Experience" },
                { n: "Integrated", label: "Civil + Steel Capability" },
                { n: "Hyderabad", label: "Shamshabad Base" },
              ].map((m, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-[#D97706] font-bold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{m.n}</span>
                  <span className="text-[#6B7280] text-xs">{m.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4">
            <Link
              to={primaryButtonLink}
              className="btn-amber group justify-center text-center"
            >
              <span>{primaryButtonText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href={`tel:${companyInfo.contact.phoneRaw}`}
              className="btn-outline-light justify-center text-center"
            >
              <PhoneCall className="w-4 h-4 text-[#D97706]" />
              <span>Call +91 95055 52033</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
