import { useState, useMemo } from "react";
import { Search, FileText, Download, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { allProducts } from "@/data/products";
import { regularIndustries } from "@/data/industries";

export function Products() {
  const [search, setSearch] = useState("");
  const [activeIndustry, setActiveIndustry] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return allProducts.filter(p => {
      const matchesIndustry = activeIndustry === "all" || p.industryId === activeIndustry;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.applications.toLowerCase().includes(q) ||
        p.resistance.toLowerCase().includes(q) ||
        p.compliance.some(c => c.toLowerCase().includes(q)) ||
        p.industryName.toLowerCase().includes(q);
      return matchesIndustry && matchesSearch;
    });
  }, [search, activeIndustry]);

  const industryTabs = [
    { id: "all", name: "All Products" },
    ...regularIndustries.map(i => ({ id: i.id, name: i.name })),
  ];

  return (
    <div className="flex flex-col w-full min-h-screen bg-gray-50">
      {/* Page Header */}
      <section className="w-full py-14" style={{ background: '#07090f' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs mb-4" style={{ color: 'rgba(255,255,255,0.35)' }}>
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/60">Products</span>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-3" style={{ color: '#1A7FC1' }}>40+ Rubber Grades</p>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">Product Catalogue</h1>
          <p className="text-base max-w-2xl" style={{ color: 'rgba(255,255,255,0.55)' }}>
            Precision-engineered rubber sheets, membranes, and specialist grades across 11 industrial sectors. All products available with full technical datasheets on request.
          </p>
        </div>
      </section>

      {/* Sticky Search + Filter Bar */}
      <div className="sticky top-[68px] z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row gap-4 items-start md:items-center">
          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search products, grades, applications..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 bg-gray-50 border-gray-200 text-sm"
              data-testid="input-product-search"
            />
          </div>
          {/* Count */}
          <span className="text-sm text-gray-500 shrink-0">
            {filtered.length} product{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>
        {/* Industry Filter Tabs */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 pb-3 flex gap-2 overflow-x-auto scrollbar-hide">
          {industryTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveIndustry(tab.id)}
              data-testid={`filter-industry-${tab.id}`}
              className="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border"
              style={activeIndustry === tab.id
                ? { background: '#1A7FC1', color: '#fff', borderColor: '#1A7FC1' }
                : { background: 'white', color: '#4A5568', borderColor: '#E2E8F0' }
              }
            >
              {tab.name}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 w-full">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="font-semibold text-gray-600 mb-1">No products found</p>
            <p className="text-sm">Try a different search or industry filter</p>
          </div>
        ) : (
          <>
            {/* Group by industry when showing "all" */}
            {activeIndustry === "all" ? (
              regularIndustries.map(ind => {
                const indProducts = filtered.filter(p => p.industryId === ind.id);
                if (!indProducts.length) return null;
                return (
                  <div key={ind.id} className="mb-12">
                    <div className="flex items-center gap-3 mb-5">
                      <h2 className="text-lg font-bold text-gray-900">{ind.name}</h2>
                      <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{indProducts.length} grades</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                      {indProducts.map(p => <ProductCard key={p.id} product={p} />)}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

const DATASHEET_URL = `${import.meta.env.BASE_URL}datasheets/BRI-Product-Datasheet.pdf`;

function ProductCard({ product }: { product: typeof allProducts[0] }) {
  return (
    <div
      className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col hover:shadow-lg transition-all group"
      data-testid={`card-product-${product.id}`}
    >
      {/* Industry badge */}
      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-md self-start mb-4"
        style={{ background: '#E8F4FD', color: '#1A7FC1' }}>
        {product.industryName}
      </span>

      {/* Name */}
      <Link href={`/products/${product.slug}`} className="group/title">
        <h3 className="font-bold text-gray-900 text-base mb-4 leading-snug group-hover/title:text-[#1A7FC1] transition-colors">{product.name}</h3>
      </Link>

      {/* Specs grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-gray-50 rounded-lg p-3">
          <span className="block text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Temp Range</span>
          <span className="text-xs font-semibold text-gray-800">{product.tempRange}</span>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <span className="block text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Thickness</span>
          <span className="text-xs font-semibold text-gray-800">{product.thickness}</span>
        </div>
        {product.hardness && (
          <div className="bg-gray-50 rounded-lg p-3">
            <span className="block text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Hardness</span>
            <span className="text-xs font-semibold text-gray-800">{product.hardness}</span>
          </div>
        )}
        <div className={`bg-gray-50 rounded-lg p-3 ${!product.hardness ? 'col-span-2' : ''}`}>
          <span className="block text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Key Resistance</span>
          <span className="text-xs font-semibold text-gray-800 line-clamp-1">{product.resistance}</span>
        </div>
      </div>

      {/* Compliance chips */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {product.compliance.map(c => (
          <span key={c} className="text-[10px] px-2 py-0.5 rounded border font-medium text-gray-500 border-gray-200 bg-white">
            {c}
          </span>
        ))}
      </div>

      {/* Applications */}
      <p className="text-xs text-gray-500 mb-5 leading-relaxed line-clamp-2">{product.applications}</p>

      {/* PDF + Quote row */}
      <div className="mt-auto flex items-center gap-2 pt-4 border-t border-gray-100">
        <Link href={`/contact?product=${encodeURIComponent(product.name)}`} className="flex-1">
          <Button
            className="w-full text-white text-xs h-9 rounded-lg font-semibold"
            style={{ background: '#1A7FC1' }}
            data-testid={`btn-quote-${product.id}`}
          >
            Get Quote
          </Button>
        </Link>
        {product.hasPdf ? (
          <a href={DATASHEET_URL} download target="_blank" rel="noopener noreferrer">
            <Button
              variant="outline"
              size="sm"
              className="h-9 px-3 border-gray-200 text-gray-500 hover:text-gray-800 rounded-lg"
              title="Download Datasheet PDF"
              data-testid={`btn-pdf-${product.id}`}
            >
              <FileText className="w-4 h-4 mr-1" />
              <Download className="w-3 h-3" />
            </Button>
          </a>
        ) : (
          <Button
            variant="outline"
            size="sm"
            className="h-9 px-3 border-dashed border-gray-200 text-gray-300 rounded-lg cursor-default"
            title="Datasheet coming soon"
            disabled
          >
            <FileText className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
