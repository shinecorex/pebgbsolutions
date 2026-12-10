import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Building2,
  Warehouse,
  Factory,
  Search,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import SEO from "../components/common/SEO";
import PageHero from "../components/common/PageHero";
import CTASection from "../components/common/CTASection";
import { products, productImages } from "../data/products";
import { useRevealGroup } from "../hooks/useReveal";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedFilter = searchParams.get("category") || "all";

  const [searchTerm, setSearchTerm] = useState("");

  const setCategoryFilter = (category) => {
    setSearchParams((previousParams) => {
      const nextParams = new URLSearchParams(previousParams);
      if (category === "all") nextParams.delete("category");
      else nextParams.set("category", category);
      return nextParams;
    }, { replace: true });
  };

  const categories = Object.keys(products);

  const filteredProducts = useMemo(() => {
    const entries = Object.entries(products);
    return entries
      .filter(([catName, subItems]) => {
        if (selectedFilter !== "all" && catName !== selectedFilter) return false;
        if (!searchTerm.trim()) return true;
        const query = searchTerm.toLowerCase();
        return catName.toLowerCase().includes(query) || subItems.some((item) => item.toLowerCase().includes(query));
      })
      .map(([catName, subItems]) => {
        if (!searchTerm.trim()) return [catName, subItems];
        const query = searchTerm.toLowerCase();
        const matched = subItems.filter((item) => item.toLowerCase().includes(query) || catName.toLowerCase().includes(query));
        return [catName, matched.length > 0 ? matched : subItems];
      });
  }, [searchTerm, selectedFilter]);

  const getCategoryIcon = (categoryName) => {
    const name = categoryName.toLowerCase();
    if (name.includes("warehouse") || name.includes("godown")) return <Warehouse className="w-5 h-5 text-amber-500" />;
    if (name.includes("mill") || name.includes("plant") || name.includes("industr")) return <Factory className="w-5 h-5 text-amber-500" />;
    return <Building2 className="w-5 h-5 text-amber-500" />;
  };

  const cardsRef = useRevealGroup(50, { threshold: 0 });
  const assuranceRef = useRevealGroup(100);

  return (
    <>
      <SEO
        title="Products & Building Systems | G.B SOLUTIONS PEB"
        description="Explore the comprehensive building products catalog of G.B SOLUTIONS PEB: Industrial Buildings, Warehouses, Godowns, Rice Mills, Cotton Mills, Convention Halls, and Heavy Steel Structures."
      />

      <PageHero
        title="Products & Building Systems"
        eyebrow="Engineered Catalog"
        subtitle="Turnkey pre-engineered steel buildings, industrial sheds, logistics warehouses, processing plants, and commercial structures tailored to client specifications."
        breadcrumbs={[{ label: "Products" }]}
        image="/images/stock/industrial-buildings.jpg"
        badgeText={`${categories.length} Specialized Building Product Classifications`}
      />

      {/* Search & filter — dark sticky */}
      <section className="bg-[#101C2C] border-b border-slate-700/50 py-5 sticky top-[72px] z-20 shadow-lg shadow-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search products & sub-products (e.g. Rice Mill, Warehouse)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-white/8 border border-slate-700/50 rounded-sm focus:outline-none focus:border-amber-500 text-white placeholder:text-slate-500 transition-colors"
              />
              {searchTerm && (
                <button type="button" onClick={() => setSearchTerm("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-200">
                  Clear
                </button>
              )}
            </div>

            {/* Category filters */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
              <button
                type="button"
                onClick={() => setCategoryFilter("all")}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm transition-all whitespace-nowrap ${
                  selectedFilter === "all"
                    ? "bg-amber-600 text-white font-bold shadow-md shadow-orange-900/40"
                    : "bg-white/5 text-slate-300 hover:bg-white/10 border border-slate-700/40"
                }`}
              >
                All ({categories.length})
              </button>
              {categories.slice(0, 5).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm transition-all whitespace-nowrap ${
                    selectedFilter === cat
                      ? "bg-amber-600 text-white font-bold"
                      : "bg-white/5 text-slate-300 hover:bg-white/10 border border-slate-700/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products grid — cream bg */}
      <section className="py-16 sm:py-20 bg-[#D5E2EC] border-b border-[#B8CEDF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10 pb-5 border-b border-[#B8CEDF]">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#101C2C] tracking-tight font-sans">
                Building Portfolio Classifications
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Showing {filteredProducts.length} product categories
                {searchTerm ? ` matching "${searchTerm}"` : ""}
              </p>
            </div>
            {selectedFilter !== "all" && (
              <button type="button" onClick={() => setCategoryFilter("all")} className="text-xs font-bold text-amber-600 hover:text-orange-700">
                Reset Filter
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="p-14 text-center rounded-sm shadow-sm" style={{ background: "#F0F6FA", border: "1px solid #B8CEDF" }}>
              <Building2 className="w-14 h-14 text-stone-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-[#101C2C]">No matching products found</h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
                No products matched "{searchTerm}". Try a different keyword or reset filters.
              </p>
              <button
                type="button"
                onClick={() => { setSearchTerm(""); setCategoryFilter("all"); }}
                className="mt-6 px-5 py-3 bg-amber-600 text-white font-bold text-xs uppercase tracking-wider rounded-sm"
              >
                View All Products
              </button>
            </div>
          ) : (
            <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filteredProducts.map(([categoryName, subItems]) => (
                <div
                  key={categoryName}
                  className="reveal border rounded-sm shadow-sm hover:border-amber-500/50 hover:shadow-xl hover:shadow-slate-900/8 transition-all duration-350 flex flex-col justify-between overflow-hidden group card-hover" style={{ background: "#F0F6FA", borderColor: "#B8CEDF" }}
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#C5D8EA]">
                    <img
                      src={productImages[categoryName]}
                      alt={`${categoryName} stock photo`}
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-11 h-11 rounded-sm bg-[#101C2C] border border-slate-700/50 flex items-center justify-center shrink-0 group-hover:bg-amber-600 transition-colors duration-300">
                        {getCategoryIcon(categoryName)}
                      </div>
                      <span className="text-[11px] font-mono font-bold text-slate-500 bg-[#D5E2EC] px-2.5 py-1 rounded-sm border border-[#B8CEDF]">
                        {subItems.length} Products
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#101C2C] mt-4 group-hover:text-amber-600 transition-colors font-sans">
                      {categoryName}
                    </h3>

                    <div className="mt-4 pt-4 border-t border-[#B8CEDF] space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                        Sub-Products & Scope:
                      </p>
                      <ul className="space-y-2">
                        {subItems.map((sub, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-snug">
                            <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                            <span>{sub.trim()}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 bg-[#DCEAF5] border-t border-[#B8CEDF] flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">Standard / Turnkey Execution</span>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 hover:text-amber-500 transition-colors group/btn"
                    >
                      <span>Inquire</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>

                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-350 origin-left" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Assurance cards — dark */}
      <section className="py-16 bg-[#202B38] border-b border-slate-700/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={assuranceRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Sparkles className="w-5 h-5 text-amber-500" />,
                title: "Custom Engineering Design",
                desc: "Tailored clear-spans, anchor bolt configurations, and building reactions planned around your facility's operational workflow.",
              },
              {
                icon: <ShieldCheck className="w-5 h-5 text-amber-500" />,
                title: "Precision Steel Fabrication",
                desc: "Factory-engineered structural members with stringent quality tolerances, high strength-to-weight ratios, and durable protective coatings.",
              },
              {
                icon: <Building2 className="w-5 h-5 text-amber-500" />,
                title: "Turnkey Civil Integration",
                desc: "Integrated execution covering concrete foundations, column pedestals, brick masonry, and flooring alongside steel superstructure erection.",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="reveal p-7 bg-[#17191C] border border-slate-700/40 rounded-sm flex items-start gap-4 hover:border-amber-500/30 transition-colors duration-300 card-hover card-hover-dark"
              >
                <div className="w-11 h-11 rounded-sm bg-amber-600/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                  {card.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{card.title}</h4>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Build Your Industrial Shed or Facility?"
        description="Share your plot size, building type, and clear-span specifications to receive a detailed engineering proposal from G.B SOLUTIONS PEB."
        primaryButtonText="Request Product Proposal"
        primaryButtonLink="/contact"
      />
    </>
  );
}
