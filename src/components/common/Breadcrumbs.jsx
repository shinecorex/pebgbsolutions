import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

export default function Breadcrumbs({ items = [], dark = false }) {
  if (!items?.length) return null;
  const base = dark ? "text-[#8C9BAE] hover:text-[#D97706]" : "text-[#9A948E] hover:text-[#D97706]";
  const active = dark ? "text-[#D97706]" : "text-[#D97706]";
  const sep = dark ? "text-[#4B5563]" : "text-[#9A948E]";

  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
      <Link to="/" className={`flex items-center gap-1 transition-colors ${base}`}>
        <Home className="w-3.5 h-3.5" />
        <span>Home</span>
      </Link>
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <div key={i} className="flex items-center gap-1.5">
            <ChevronRight className={`w-3 h-3 ${sep}`} />
            {isLast || !item.to
              ? <span className={`font-semibold truncate max-w-[200px] ${active}`}>{item.label}</span>
              : <Link to={item.to} className={`transition-colors truncate max-w-[160px] ${base}`}>{item.label}</Link>
            }
          </div>
        );
      })}
    </nav>
  );
}
