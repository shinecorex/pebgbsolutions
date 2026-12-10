import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ServiceCard({ service }) {
  return (
    <article
      className="group relative flex flex-col bg-[#F0F6FA] border border-[#B8CEDF] overflow-hidden card-lift"
      style={{ transition: "transform 0.35s cubic-bezier(0.34,1.4,0.64,1), box-shadow 0.35s ease, border-color 0.25s" }}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#C5D8EA] img-zoom-container">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#17191C]/65 via-transparent to-transparent opacity-80 group-hover:opacity-50 transition-opacity duration-400" />

        {/* Category label */}
        <div className="absolute top-0 left-0 px-3 py-1.5 bg-[#17191C]/90 backdrop-blur-sm">
          <span className="text-[9px] font-bold uppercase tracking-widest text-[#D97706]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {service.category}
          </span>
        </div>

        {/* Arrow circle on hover */}
        <div className="absolute bottom-3 right-3 w-9 h-9 bg-[#D97706] flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300">
          <ArrowRight className="w-4 h-4 text-white" />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow px-6 py-6">
        <h3
          className="text-lg font-bold text-[#17191C] group-hover:text-[#D97706] transition-colors leading-snug"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <Link to={`/services/${service.slug}`} className="after:absolute after:inset-0">
            {service.title}
          </Link>
        </h3>

        <p className="mt-3 text-sm text-[#6B6560] leading-relaxed flex-grow">
          {service.tagline}
        </p>

        <div className="mt-5 pt-4 border-t border-[#B8CEDF] flex items-center justify-between">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#17191C] group-hover:text-[#D97706] transition-colors"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Learn More
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Bottom amber accent bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D97706] scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
    </article>
  );
}
