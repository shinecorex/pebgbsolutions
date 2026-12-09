import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowRight, Clock, ExternalLink } from "lucide-react";
import { companyInfo } from "../../data/company";
import { servicesData } from "../../data/services";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "#0E1319" }} className="text-[#6B7280]">
      {/* Top contact strip */}
      <div
        className="border-b"
        style={{ borderColor: "rgba(255,255,255,0.06)", background: "#141B25" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-7">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div
                className="w-10 h-10 flex items-center justify-center shrink-0 border"
                style={{ background: "rgba(217,119,6,0.1)", borderColor: "rgba(217,119,6,0.25)" }}
              >
                <Phone className="w-4 h-4 text-[#D97706]" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Industrial Engineering Precision & Turnkey Delivery
                </p>
                <p className="text-[#6B7280] text-xs mt-0.5">
                  From sub-grade foundations to pre-engineered steel superstructures since 2017.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="btn-amber py-2.5 px-5 text-[11px]"
              >
                Get Project Quote
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={companyInfo.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light py-2.5 px-4 text-[11px]"
              >
                WhatsApp Us
                <ExternalLink className="w-3 h-3 text-green-400" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-white/4 p-1.5">
                <img src="/icon.png" alt="G.B SOLUTIONS PEB" className="w-full h-full object-contain" />
              </div>
              <div>
                <div className="text-white font-black text-lg uppercase tracking-tight"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  G.B SOLUTIONS <span className="text-[#D97706]">PEB</span>
                </div>
                <div className="text-[9px] text-[#4B5563] uppercase tracking-widest mt-0.5">
                  Industrial Shed & Civil Contractors
                </div>
              </div>
            </div>

            <p className="text-sm text-[#6B7280] leading-relaxed">
              Delivering turnkey pre-engineered buildings, pre-fabricated structural steel solutions, and civil construction services across India.
            </p>

            <div
              className="pt-5 border-t text-xs text-[#6B7280] space-y-2"
              style={{ borderColor: "rgba(255,255,255,0.06)" }}
            >
              <p><span className="text-[#C5BEB5] font-medium">Promoter:</span> {companyInfo.promoter.name}</p>
              <p><span className="text-[#C5BEB5] font-medium">Experience:</span> {companyInfo.promoter.experience}</p>
              <p><span className="text-[#C5BEB5] font-medium">Incorporated:</span> {companyInfo.dateOfIncorporation}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#D97706] border-l-2 border-[#D97706] pl-3"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Home", to: "/" },
                { label: "About Us", to: "/about" },
                { label: "Building Products", to: "/products" },
                { label: "Engineering Services", to: "/services" },
                { label: "Industries", to: "/industries" },
                { label: "Contact", to: "/contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to}
                    className="text-xs text-[#6B7280] hover:text-[#D97706] transition-colors flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-3 h-[1px] bg-[#D97706] transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#D97706] border-l-2 border-[#D97706] pl-3"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Core Services
            </h4>
            <ul className="space-y-2.5">
              {servicesData.slice(0, 7).map((s) => (
                <li key={s.id}>
                  <Link to={`/services/${s.slug}`}
                    className="text-xs text-[#6B7280] hover:text-[#D97706] transition-colors flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-3 h-[1px] bg-[#D97706] transition-all duration-200" />
                    <span className="line-clamp-1">{s.shortTitle}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="text-xs text-[#D97706] hover:text-[#F59E0B] font-semibold inline-flex items-center gap-1 transition-colors">
                  All 10 Services <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#D97706] border-l-2 border-[#D97706] pl-3"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Registered Office
            </h4>
            <div className="space-y-3 text-xs text-[#6B7280]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                <p className="leading-relaxed">{companyInfo.contact.address.full}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D97706] shrink-0" />
                <a href={`tel:${companyInfo.contact.phoneRaw}`}
                  className="text-[#C5BEB5] hover:text-[#D97706] font-mono transition-colors">
                  {companyInfo.owner.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D97706] shrink-0" />
                <a href={`mailto:${companyInfo.contact.email}`}
                  className="text-[#C5BEB5] hover:text-[#D97706] transition-colors truncate">
                  {companyInfo.contact.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#4B5563] shrink-0 mt-0.5" />
                <span className="text-[#4B5563]">{companyInfo.contact.workingHours}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t py-5 px-4 sm:px-6 lg:px-16 text-xs text-[#4B5563]"
        style={{ borderColor: "rgba(255,255,255,0.05)", background: "#080D13" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            © {year}{" "}
            <span className="text-[#6B7280]">{companyInfo.name}</span>. All Rights Reserved.{" "}
            <span className="text-[#D97706] font-semibold">Shine CoreX Technologies.</span>
          </p>
          <p>Engineered Pre-Fabricated Structural Building Solutions • Hyderabad, India</p>
        </div>
      </div>
    </footer>
  );
}
