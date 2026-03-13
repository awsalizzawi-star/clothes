import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X, LayoutGrid, Rows3 } from "lucide-react";
import { products, allCategories, allBrands, allColors, allGenders } from "@/data/products";
import ProductCard from "@/components/ProductCard";

// Normalize strings so searches like "hm" match brands like "H&M".
// Removes spaces and punctuation, keeps a–z and 0–9.
const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const Shop = () => {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [color, setColor] = useState("");
  const [gender, setGender] = useState("");
  const [sort, setSort] = useState("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const g = searchParams.get("gender");
    if (g) setGender(g);
    const q = searchParams.get("q");
    if (q) setSearch(q);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      if (search) {
        const q = normalize(search);
        const name = normalize(p.name);
        const brandN = normalize(p.brand);

        // Special-case: users often type "hm" (or "h and m") for H&M.
        // In this case, show ONLY H&M products while still respecting the active category filters.
        const isHMQuery = q === "hm" || q === "handm";
        if (isHMQuery) {
          if (brandN !== "hm") return false;
        } else {
          if (!name.includes(q) && !brandN.includes(q)) return false;
        }
      }
      if (category && p.category !== category) return false;
      if (brand && p.brand !== brand) return false;
      if (color && !p.colors.includes(color)) return false;
      if (gender && p.gender !== gender && p.gender !== "Unisex") return false;
      return true;
    });

    switch (sort) {
      case "price-low": result.sort((a, b) => a.currentPrice - b.currentPrice); break;
      case "price-high": result.sort((a, b) => b.currentPrice - a.currentPrice); break;
      case "discount": result.sort((a, b) => b.discount - a.discount); break;
      default: break;
    }

    return result;
  }, [search, category, brand, color, gender, sort]);

  const hasFilters = category || brand || color;

  return (
    <div className="min-h-screen">
      {/* Gender tabs - centered like reference */}
      <div className="flex justify-center gap-6 py-4 border-b">
        {["", ...allGenders].map((g) => (
          <button
            key={g}
            onClick={() => setGender(g)}
            className={`text-sm font-body font-medium transition-colors pb-1 ${
              gender === g
                ? "text-foreground border-b-2 border-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {g || "All"}
          </button>
        ))}
      </div>

      {/* Filter bar */}
      <div className="max-w-[1600px] mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-1.5 text-sm font-body text-muted-foreground hover:text-foreground transition-colors"
            >
              Filter
              {hasFilters && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
            </button>
            {/* Search inline */}
            <div className="relative hidden md:block">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 border-b border-border bg-transparent text-sm font-body focus:outline-none focus:border-foreground w-48"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="text-sm font-body border-none bg-transparent text-muted-foreground focus:outline-none cursor-pointer"
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price ↑</option>
              <option value="price-high">Price ↓</option>
              <option value="discount">Discount</option>
            </select>
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products or brands..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-full bg-muted/50 text-sm font-body focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        {/* Filters panel */}
        {filtersOpen && (
          <div className="mb-4 pb-4 border-b grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="text-[11px] font-body font-medium text-muted-foreground mb-1 block uppercase tracking-wider">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full text-sm border rounded-lg px-3 py-2 bg-background focus:outline-none focus:ring-1 focus:ring-primary">
                <option value="">All</option>
                {allCategories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[11px] font-body font-medium text-muted-foreground mb-1 block uppercase tracking-wider">Brand</label>
              <select value={brand} onChange={(e) => setBrand(e.target.value)} className="w-full text-sm border rounded-lg px-3 py-2 bg-background focus:outline-none focus:ring-1 focus:ring-primary">
                <option value="">All</option>
                {allBrands.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[11px] font-body font-medium text-muted-foreground mb-1 block uppercase tracking-wider">Color</label>
              <select value={color} onChange={(e) => setColor(e.target.value)} className="w-full text-sm border rounded-lg px-3 py-2 bg-background focus:outline-none focus:ring-1 focus:ring-primary">
                <option value="">All</option>
                {allColors.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            {hasFilters && (
              <div className="flex items-end">
                <button
                  onClick={() => { setCategory(""); setBrand(""); setColor(""); }}
                  className="text-sm text-primary hover:underline flex items-center gap-1"
                >
                  <X className="w-3 h-3" /> Clear
                </button>
              </div>
            )}
          </div>
        )}

        {/* Results + trust */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <p className="text-[11px] text-muted-foreground uppercase tracking-wider">{filtered.length} products</p>
          <div className="hidden sm:flex items-center gap-3 text-[11px] text-muted-foreground">
            <span>Authentic brands</span>
            <span aria-hidden>•</span>
            <span>New with tags</span>
            <span aria-hidden>•</span>
            <span>QC checked</span>
            <span aria-hidden>•</span>
            <span>Easy returns</span>
          </div>
        </div>

        {/* Product grid - edge to edge like reference */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border mb-12">
          {filtered.map((p) => (
            <div key={p.id} className="bg-background p-3 md:p-4">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-16">No products match your filters.</p>
        )}
      </div>
    </div>
  );
};

export default Shop;
