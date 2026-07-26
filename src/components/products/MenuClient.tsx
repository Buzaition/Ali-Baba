"use client";

import { useState, useMemo } from "react";
import { Product, ProductCategory } from "@/data/products";
import { Locale, dictionaries } from "@/data/translations";
import { Search, Grid, List, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "./ProductCard";
import { useSearchParams } from "next/navigation";
import { useAppStore } from "@/lib/store";

interface MenuClientProps {
  locale: Locale;
  products: Product[];
  categories: { id: string; nameAr: string; nameEn: string; image: string }[];
}

export default function MenuClient({ locale, products, categories }: MenuClientProps) {
  const t = dictionaries[locale];
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") as ProductCategory | null;
  const showFavorites = searchParams.get("favorites") === "true";
  const { favorites } = useAppStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(initialCategory || (showFavorites ? "favorites" : null));
  const [activeUnit, setActiveUnit] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<string>("recommended");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  // Extract unique units for filtering
  const units = useMemo(() => {
    const unitSet = new Set<string>();
    products.forEach(p => unitSet.add(locale === "ar" ? p.unitAr : p.unitEn));
    return Array.from(unitSet);
  }, [products, locale]);

  const filteredProducts = useMemo(() => {
    let result = products;

    if (activeCategory === "favorites") {
      result = result.filter(p => favorites.includes(p.id));
    } else if (activeCategory) {
      result = result.filter(p => p.category === activeCategory);
    }

    if (activeUnit) {
      result = result.filter(p => (locale === "ar" ? p.unitAr : p.unitEn) === activeUnit);
    }

    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.nameAr.toLowerCase().includes(lowerQuery) || 
        p.nameEn.toLowerCase().includes(lowerQuery)
      );
    }

    switch (sortBy) {
      case "lowestPrice":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "highestPrice":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "name":
        result = [...result].sort((a, b) => {
          const nameA = locale === "ar" ? a.nameAr : a.nameEn;
          const nameB = locale === "ar" ? b.nameAr : b.nameEn;
          return nameA.localeCompare(nameB);
        });
        break;
      default:
        // recommended (no extra sort, rely on original order or featured)
        result = [...result].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [products, activeCategory, activeUnit, searchQuery, sortBy, locale, favorites]);

  return (
    <div className="container-boxed flex flex-col lg:flex-row gap-8">
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden flex items-center justify-between mb-4">
        <button 
          onClick={() => setIsFilterDrawerOpen(true)}
          className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-border-soft text-text-dark font-medium"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>{locale === "ar" ? "تصفية وترتيب" : "Filter & Sort"}</span>
        </button>
        <div className="flex bg-white rounded-lg border border-border-soft overflow-hidden">
          <button 
            onClick={() => setViewMode("grid")}
            className={`p-2 ${viewMode === "grid" ? "bg-brand-cream text-brand-teal" : "text-text-muted"}`}
          >
            <Grid className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setViewMode("list")}
            className={`p-2 ${viewMode === "list" ? "bg-brand-cream text-brand-teal" : "text-text-muted"}`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Sidebar Filters */}
      <aside className={`
        fixed inset-0 z-50 bg-white lg:static lg:bg-transparent lg:w-1/4 lg:block flex flex-col lg:z-0
        ${isFilterDrawerOpen ? "block" : "hidden"}
      `}>
        <div className="flex items-center justify-between p-4 border-b border-border-soft lg:hidden">
          <h3 className="font-bold text-lg">{locale === "ar" ? "تصفية وترتيب" : "Filter & Sort"}</h3>
          <button onClick={() => setIsFilterDrawerOpen(false)} className="p-2 text-text-muted">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6 lg:p-0 flex-grow overflow-y-auto flex flex-col gap-8">
          {/* Search */}
          <div>
            <div className="relative">
              <input 
                type="text" 
                placeholder={t.common.search}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-border-soft rounded-xl focus:outline-none focus:border-brand-teal"
                dir={locale === "ar" ? "rtl" : "ltr"}
              />
              <Search className={`absolute top-3.5 ${locale === "ar" ? "right-3" : "left-3"} w-5 h-5 text-text-muted`} />
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-brand-teal-deep">{locale === "ar" ? "الفئات" : "Categories"}</h4>
            <div className="flex flex-col gap-2">
              <button 
                onClick={() => setActiveCategory(null)}
                className={`text-start px-3 py-2 rounded-lg transition-colors ${activeCategory === null ? "bg-brand-teal text-white font-medium" : "hover:bg-brand-cream text-text-dark"}`}
              >
                {t.common.viewAll}
              </button>
              <button 
                onClick={() => setActiveCategory("favorites")}
                className={`text-start px-3 py-2 rounded-lg transition-colors ${activeCategory === "favorites" ? "bg-brand-teal text-white font-medium" : "hover:bg-brand-cream text-text-dark"}`}
              >
                {locale === "ar" ? "المفضلة" : "Favorites"} ({favorites.length})
              </button>
              {categories.map(c => {
                const count = products.filter(p => p.category === c.id).length;
                if (count === 0) return null; // Don't show empty categories
                return (
                  <button 
                    key={c.id}
                    onClick={() => setActiveCategory(c.id)}
                    className={`flex justify-between items-center px-3 py-2 rounded-lg transition-colors ${activeCategory === c.id ? "bg-brand-teal text-white font-medium" : "hover:bg-brand-cream text-text-dark"}`}
                  >
                    <span>{locale === "ar" ? c.nameAr : c.nameEn}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${activeCategory === c.id ? "bg-white/20" : "bg-border-soft"}`}>
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Units */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-brand-teal-deep">{t.menu.filterByUnit}</h4>
            <div className="flex flex-wrap gap-2">
              {units.map(unit => (
                <button 
                  key={unit}
                  onClick={() => setActiveUnit(activeUnit === unit ? null : unit)}
                  className={`px-3 py-1.5 rounded-full border text-sm transition-colors ${activeUnit === unit ? "bg-brand-gold border-brand-gold text-white" : "border-border-soft text-text-dark hover:border-brand-teal"}`}
                >
                  {unit}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Apply Button */}
        <div className="p-4 border-t border-border-soft lg:hidden">
          <button 
            onClick={() => setIsFilterDrawerOpen(false)}
            className="w-full py-3 bg-brand-teal text-white rounded-xl font-bold"
          >
            {locale === "ar" ? "عرض النتائج" : "Show Results"}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-grow flex flex-col gap-6">
        {/* Top Bar Desktop */}
        <div className="hidden lg:flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-border-soft">
          <div className="flex items-center gap-4">
            <span className="text-text-muted text-sm">
              {filteredProducts.length} {locale === "ar" ? "منتج" : "products"}
            </span>
            {(activeCategory || activeUnit || searchQuery) && (
              <button 
                onClick={() => { setActiveCategory(null); setActiveUnit(null); setSearchQuery(""); }}
                className="text-brand-berry text-sm font-medium hover:underline"
              >
                {t.menu.clearFilters}
              </button>
            )}
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-sm text-text-muted">{t.menu.sortBy}:</span>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-brand-ivory border-none text-sm font-medium focus:ring-0 cursor-pointer rounded-lg px-2 py-1 outline-none"
              >
                <option value="recommended">{t.menu.recommended}</option>
                <option value="lowestPrice">{t.menu.lowestPrice}</option>
                <option value="highestPrice">{t.menu.highestPrice}</option>
                <option value="name">{t.menu.name}</option>
              </select>
            </div>
            <div className="flex bg-brand-ivory rounded-lg border border-border-soft overflow-hidden">
              <button 
                onClick={() => setViewMode("grid")}
                className={`p-1.5 ${viewMode === "grid" ? "bg-white shadow-sm text-brand-teal" : "text-text-muted"}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setViewMode("list")}
                className={`p-1.5 ${viewMode === "list" ? "bg-white shadow-sm text-brand-teal" : "text-text-muted"}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className={
            viewMode === "grid" 
              ? "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6" 
              : "flex flex-col gap-4"
          }>
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                locale={locale} 
                viewMode={viewMode}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-border-soft p-12 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-brand-cream rounded-full flex items-center justify-center text-brand-gold opacity-50 mb-4">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-text-dark mb-2">{t.common.noResults}</h3>
            <button 
              onClick={() => { setActiveCategory(null); setActiveUnit(null); setSearchQuery(""); }}
              className="mt-4 px-6 py-2 bg-brand-ivory text-brand-teal rounded-full font-medium hover:bg-brand-cream transition-colors"
            >
              {t.menu.clearFilters}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
