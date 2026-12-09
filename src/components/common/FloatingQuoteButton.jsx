import { Link, useLocation } from "react-router-dom";
import { ArrowRight, MessageSquareDot } from "lucide-react";

export default function FloatingQuoteButton() {
  const location = useLocation();
  if (location.pathname === "/contact") return null;

  return (
    <aside aria-label="Quick Quote" className="fixed bottom-6 right-5 z-50">
      <Link
        to="/contact"
        className="group flex items-center gap-2.5 px-5 py-3.5 text-white font-bold text-xs uppercase tracking-wider rounded-full border transition-all duration-300 hover:-translate-y-1"
        style={{
          background: "#D97706",
          borderColor: "rgba(217,119,6,0.4)",
          boxShadow: "0 8px 32px rgba(217,119,6,0.4)",
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        <span className="relative">
          <MessageSquareDot className="w-4 h-4" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-green-400 border-2 animate-pulse"
            style={{ borderColor: "#D97706" }} />
        </span>
        <span>Get a Quote</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </Link>
    </aside>
  );
}
