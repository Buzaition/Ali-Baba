"use client";

import { Product } from "@/data/products";
import { Locale, dictionaries } from "@/data/translations";
import { formatPrice } from "@/lib/formatPrice";
import { Heart } from "lucide-react";
import { categories } from "@/data/products";
import AnimatedCartButton from "./AnimatedCartButton";
import { useAppStore } from "@/lib/store";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  product: Product;
  locale: Locale;
  viewMode?: "grid" | "list";
}

export default function ProductCard({ product, locale, viewMode = "grid" }: ProductCardProps) {
  const t = dictionaries[locale];
  const { addToCart, favorites, toggleFavorite } = useAppStore();
  const isFavorite = favorites.includes(product.id);
  const categoryName = categories.find(c => c.id === product.category)?.[locale === "ar" ? "nameAr" : "nameEn"];
  const name = locale === "ar" ? product.nameAr : product.nameEn;
  const unit = locale === "ar" ? product.unitAr : product.unitEn;

  if (viewMode === "list") {
    return (
      <div className="group bg-white rounded-2xl border border-border-soft overflow-hidden hover:shadow-lg hover:border-brand-teal/30 transition-all duration-300 flex flex-col sm:flex-row">
        <div className="relative w-full sm:w-48 h-48 sm:h-auto shrink-0 bg-brand-cream/20">
          <Image 
            src={product.images[0] || "/assets/logo/logo-ali-baba.png"} 
            alt={name} 
            fill 
            className="object-cover"
          />
          <button 
            onClick={(e) => { e.preventDefault(); toggleFavorite(product.id); }}
            className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-white transition-colors shadow-sm"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? "fill-brand-berry text-brand-berry" : "text-text-muted"}`} />
          </button>
        </div>
        
        <div className="p-4 sm:p-6 flex flex-col justify-between flex-grow">
          <div>
            <div className="flex justify-between items-start gap-4">
              <div>
                <p className="text-sm text-brand-gold font-medium mb-1">{categoryName}</p>
                <Link href={`/${locale}/menu/${product.slug}`}>
                  <h3 className="font-display font-bold text-xl text-text-dark group-hover:text-brand-teal transition-colors">
                    {name}
                  </h3>
                </Link>
              </div>
              <div className="text-end">
                <div className="font-bold text-brand-teal text-xl">{formatPrice(product.price)}</div>
                <div className="text-xs text-text-muted mt-1">{t.product.per} {unit}</div>
              </div>
            </div>
          </div>
          
          <div className="mt-6">
            <AnimatedCartButton product={product} text={t.product.addToCart} locale={locale} />
          </div>
        </div>
      </div>
    );
  }

  // Grid view
  return (
    <div className="group card-chasing-border bg-white rounded-2xl border border-border-soft overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col relative">
      <Link href={`/${locale}/menu/${product.slug}`} className="absolute inset-0 z-0" />
      
      <div className="relative aspect-square w-full bg-brand-cream/20 overflow-hidden">
        <Image 
          src={product.images[0] || "/assets/logo/logo-ali-baba.png"} 
          alt={name} 
          fill 
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
          <button 
            onClick={(e) => { e.preventDefault(); toggleFavorite(product.id); }}
            className="p-2 bg-white/80 backdrop-blur rounded-full hover:bg-white transition-colors shadow-sm"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? "fill-brand-berry text-brand-berry" : "text-text-muted"}`} />
          </button>
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-grow relative z-10">
        <p className="text-xs text-brand-gold font-medium mb-1 truncate">{categoryName}</p>
        <h3 className="font-semibold text-text-dark line-clamp-2 leading-tight group-hover:text-brand-teal transition-colors mb-2 min-h-[2.5rem]">
          {name}
        </h3>
        
        <div className="mt-auto pt-3 border-t border-border-soft/50 flex flex-col gap-3">
          <div className="flex justify-between items-end">
            <span className="font-bold text-brand-teal text-lg leading-none">
              {formatPrice(product.price)}
            </span>
            <span className="text-xs text-text-muted leading-none">
              {t.product.per} {unit}
            </span>
          </div>
          
          <AnimatedCartButton product={product} text={t.product.addToCart} locale={locale} />
        </div>
      </div>
    </div>
  );
}
