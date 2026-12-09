import { useState, useEffect, useRef } from "react";
import { NavLink, Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ArrowRight, ChevronDown, ChevronRight, PhoneCall } from "lucide-react";
import { products } from "../../data/products";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [selectedCat, setSelectedCat] = useState("Industrial Buildings");
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const hoverTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setProductsOpen(false);
    setMobileProductsOpen(false);
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  }, [location.pathname]);

  const openDropdown  = () => { if (hoverTimer.current) clearTimeout(hoverTimer.current); setProductsOpen(true); };
  const closeDropdown = () => { hoverTimer.current = setTimeout(() => setProductsOpen(false), 200); };

  const navItems = [
    { name: "Home",       path: "/" },
    { name: "About",      path: "/about" },
    { name: "Services",   path: "/services" },
    { name: "Industries", path: "/industries" },
    { name: "Contact",    path: "/contact" },
  ];

  const deskLinkCls = ({ isActive }) =>
    `relative px-3 py-2 text-[13px] font-semibold tracking-wide transition-colors duration-200 group
     ${isActive ? "text-[#D97706]" : "text-[#C5BEB5] hover:text-white"}`;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-350 ${
        scrolled
          ? "bg-[#17191C]/97 backdrop-blur-lg shadow-2xl shadow-black/30"
          : "bg-[#17191C]"
      }`}
    >
      {/* Top amber accent */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-[#D97706] to-transparent opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[70px]">

          {/* Mobile burger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#C5BEB5] hover:text-white hover:bg-white/8 transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#D97706]" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 flex-shrink-0 bg-white/5 p-1">
              <img src="/icon.png" alt="G.B SOLUTIONS PEB" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span
                  className="text-[17px] font-black tracking-tight text-white uppercase group-hover:text-[#D97706] transition-colors"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  G.B SOLUTIONS
                </span>
                <span className="px-1.5 py-0.5 text-[9px] font-black uppercase tracking-widest bg-[#D97706] text-white">
                  PEB
                </span>
              </div>
              <div className="text-[9px] font-medium text-[#6B7280] uppercase tracking-widest -mt-0.5">
                Industrial Shed & Civil Contractors
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.slice(0, 2).map((link) => (
              <NavLink key={link.path} to={link.path} className={deskLinkCls}>
                {({ isActive }) => (
                  <>
                    {link.name}
                    <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-[#D97706] rounded-full transition-all duration-300
                      ${isActive ? "w-4/5" : "w-0 group-hover:w-3/5"}`} />
                  </>
                )}
              </NavLink>
            ))}

            {/* Products dropdown */}
            <div className="relative" onMouseEnter={openDropdown} onMouseLeave={closeDropdown}>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `inline-flex items-center gap-1 relative px-3 py-2 text-[13px] font-semibold tracking-wide transition-colors duration-200 group ${
                    isActive || productsOpen ? "text-[#D97706]" : "text-[#C5BEB5] hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>Products</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${productsOpen ? "rotate-180 text-[#D97706]" : "text-[#6B7280]"}`} />
                    <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-[#D97706] rounded-full transition-all duration-300
                      ${isActive ? "w-4/5" : "w-0 group-hover:w-3/5"}`} />
                  </>
                )}
              </NavLink>

              {/* Mega dropdown */}
              {productsOpen && (
                <div
                  className="absolute top-full -left-20 pt-2.5 w-[660px] z-50"
                  style={{ animation: "fadeUp 0.18s ease both" }}
                  onMouseEnter={openDropdown}
                  onMouseLeave={closeDropdown}
                >
                  <div
                    className="border border-white/8 shadow-2xl overflow-hidden"
                    style={{ background: "#1A2032" }}
                  >
                    <div className="grid grid-cols-12 divide-x divide-white/5">
                      {/* Categories */}
                      <div className="col-span-5 bg-[#141B28]">
                        <div className="px-4 py-2.5 border-b border-white/5 flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C9BAE]">
                            Categories ({Object.keys(products).length})
                          </span>
                        </div>
                        <div className="max-h-[360px] overflow-y-auto divide-y divide-white/4">
                          {Object.keys(products).map((cat) => {
                            const isSel = selectedCat === cat;
                            return (
                              <button
                                key={cat}
                                type="button"
                                onMouseEnter={() => setSelectedCat(cat)}
                                onClick={() => { navigate(`/products?category=${encodeURIComponent(cat)}`); setProductsOpen(false); }}
                                className={`w-full text-left px-4 py-2.5 text-xs flex items-center justify-between transition-colors ${
                                  isSel
                                    ? "bg-[#1A2032] text-[#D97706] font-bold border-l-2 border-[#D97706]"
                                    : "text-[#8C9BAE] hover:bg-[#1A2032] hover:text-white"
                                }`}
                              >
                                <span className="truncate pr-2">{cat}</span>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <span className={`text-[10px] font-mono px-1.5 py-0.5 ${
                                    isSel ? "bg-[#D97706]/15 text-[#D97706]" : "bg-white/5 text-[#6B7280]"
                                  }`}>
                                    {(products[cat] || []).length}
                                  </span>
                                  <ChevronRight className={`w-3 h-3 ${isSel ? "text-[#D97706]" : "text-[#4B5563]"}`} />
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Sub-products */}
                      <div className="col-span-7 flex flex-col justify-between bg-[#1A2032]">
                        <div>
                          <div className="px-5 py-2.5 border-b border-white/5 flex items-center justify-between">
                            <span className="text-xs font-bold text-white">{selectedCat}</span>
                            <Link
                              to={`/products?category=${encodeURIComponent(selectedCat)}`}
                              onClick={() => setProductsOpen(false)}
                              className="text-[10px] font-bold text-[#D97706] hover:text-[#F59E0B] inline-flex items-center gap-1"
                            >Full Scope <ArrowRight className="w-3 h-3" /></Link>
                          </div>
                          <div className="p-4 max-h-[320px] overflow-y-auto space-y-1">
                            {(products[selectedCat] || []).map((item, i) => (
                              <Link
                                key={i}
                                to={`/products?category=${encodeURIComponent(selectedCat)}`}
                                onClick={() => setProductsOpen(false)}
                                className="flex items-center gap-2.5 px-3 py-1.5 text-xs text-[#8C9BAE] hover:text-[#D97706] hover:bg-[#D97706]/5 transition-colors group"
                              >
                                <span className="w-1 h-1 bg-[#D97706]/50 group-hover:bg-[#D97706] transition-colors shrink-0 rounded-full" />
                                {item.trim()}
                              </Link>
                            ))}
                          </div>
                        </div>
                        <div className="px-5 py-3 border-t border-white/5 flex items-center justify-between">
                          <Link to="/products" onClick={() => setProductsOpen(false)}
                            className="text-[10px] text-[#8C9BAE] hover:text-[#D97706] font-semibold inline-flex items-center gap-1 transition-colors">
                            All 22 Categories <ArrowRight className="w-3 h-3" />
                          </Link>
                          <Link to="/contact" onClick={() => setProductsOpen(false)}
                            className="text-[10px] font-bold text-[#D97706] uppercase tracking-wider hover:text-[#F59E0B] inline-flex items-center gap-1 transition-colors">
                            Get Quote <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navItems.slice(2).map((link) => (
              <NavLink key={link.path} to={link.path} className={deskLinkCls}>
                {({ isActive }) => (
                  <>
                    {link.name}
                    <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-[#D97706] rounded-full transition-all duration-300
                      ${isActive ? "w-4/5" : "w-0 group-hover:w-3/5"}`} />
                  </>
                )}
              </NavLink>
            ))}

            {/* CTA */}
            <Link
              to="/contact"
              className="ml-4 btn-amber text-[11px] py-2.5 px-5"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Get Quote</span>
            </Link>
          </nav>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div
          className="md:hidden border-t border-white/5 bg-[#17191C] px-4 pt-3 pb-6 space-y-0.5 shadow-2xl max-h-[88vh] overflow-y-auto"
          style={{ animation: "fadeUp 0.2s ease both" }}
        >
          {["Home", "About"].map((name) => {
            const path = name === "Home" ? "/" : `/${name.toLowerCase()}`;
            return (
              <NavLink key={path} to={path} onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) => `block px-4 py-3 text-sm font-semibold transition-colors ${
                  isActive ? "text-[#D97706] border-l-2 border-[#D97706] bg-[#D97706]/5" : "text-[#C5BEB5] hover:text-white hover:bg-white/4"
                }`}>{name}</NavLink>
            );
          })}

          {/* Products expandable */}
          <div className="border-y border-white/5">
            <div className="flex items-center">
              <NavLink to="/products" onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) => `flex-grow px-4 py-3 text-sm font-semibold transition-colors ${
                  isActive ? "text-[#D97706] border-l-2 border-[#D97706] bg-[#D97706]/5" : "text-[#C5BEB5] hover:text-white"
                }`}>Products</NavLink>
              <button type="button" onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                className="p-3 text-[#6B7280] hover:text-[#D97706] transition-colors">
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileProductsOpen ? "rotate-180 text-[#D97706]" : ""}`} />
              </button>
            </div>
            {mobileProductsOpen && (
              <div className="mx-3 mb-2 bg-[#141B28] border border-white/5 max-h-[280px] overflow-y-auto">
                {Object.entries(products).map(([cat, items]) => (
                  <div key={cat} className="border-b border-white/4 last:border-b-0 p-3">
                    <Link to={`/products?category=${encodeURIComponent(cat)}`} onClick={() => setMobileMenuOpen(false)}
                      className="text-xs font-bold text-[#EEE5D8] hover:text-[#D97706] transition-colors flex justify-between">
                      {cat}
                      <span className="text-[10px] text-[#4B5563] font-mono bg-white/5 px-1.5 py-0.5">{items.length}</span>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {["Services", "Industries", "Contact"].map((name) => (
            <NavLink key={name} to={`/${name.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) => `block px-4 py-3 text-sm font-semibold transition-colors ${
                isActive ? "text-[#D97706] border-l-2 border-[#D97706] bg-[#D97706]/5" : "text-[#C5BEB5] hover:text-white hover:bg-white/4"
              }`}>{name}</NavLink>
          ))}

          <div className="pt-4 border-t border-white/5">
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)}
              className="w-full btn-amber justify-center py-3.5">
              <span>Request Project Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
