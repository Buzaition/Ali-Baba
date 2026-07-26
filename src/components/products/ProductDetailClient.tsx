"use client";

import { useState } from "react";
import { Product } from "@/data/products";
import { Locale, dictionaries } from "@/data/translations";
import { formatPrice } from "@/lib/formatPrice";
import { useAppStore } from "@/lib/store";
import { generateWhatsAppOrderLink } from "@/lib/whatsapp";
import Image from "next/image";
import { Heart, Minus, Plus, ShoppingBag, MessageCircle, AlertCircle } from "lucide-react";

interface ProductDetailClientProps {
  product: Product;
  locale: Locale;
  categoryName: string;
}

export default function ProductDetailClient({ product, locale, categoryName }: ProductDetailClientProps) {
  const t = dictionaries[locale];
  const { addToCart, favorites, toggleFavorite } = useAppStore();
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  
  const isFavorite = favorites.includes(product.id);
  const name = locale === "ar" ? product.nameAr : product.nameEn;
  const unit = locale === "ar" ? product.unitAr : product.unitEn;

  const handleAddToCart = () => {
    addToCart(product, quantity, notes);
    // Could add a toast notification here
  };

  const handleWhatsAppOrder = () => {
    const link = generateWhatsAppOrderLink(
      [{ product, quantity, notes }],
      { name: "", phone: "", branch: "", orderType: locale === "ar" ? "استلام من الفرع" : "Pickup from Branch" },
      locale
    );
    window.open(link, "_blank");
  };

  return (
    <div className="bg-white rounded-[2rem] border border-border-soft p-6 md:p-10 shadow-sm">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
        {/* Product Image Gallery (Simple for now) */}
        <div className="w-full lg:w-1/2">
          <div className="relative aspect-square rounded-[1.5rem] overflow-hidden bg-brand-cream/30">
            <Image 
              src={product.images[0] || "/assets/logo/logo-ali-baba.png"} 
              alt={name} 
              fill 
              className="object-cover"
              priority
            />
            <button 
              onClick={() => toggleFavorite(product.id)}
              className="absolute top-4 right-4 p-3 bg-white/80 backdrop-blur rounded-full hover:bg-white transition-colors shadow-sm z-10"
            >
              <Heart className={`w-6 h-6 ${isFavorite ? "fill-brand-berry text-brand-berry" : "text-text-muted"}`} />
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="w-full lg:w-1/2 flex flex-col">
          <p className="text-brand-gold font-semibold tracking-wider uppercase mb-2">{categoryName}</p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-teal-deep mb-4">{name}</h1>
          
          <div className="flex items-end gap-3 mb-8">
            <span className="text-3xl font-bold text-brand-teal">{formatPrice(product.price)}</span>
            <span className="text-text-muted mb-1">{t.product.per} {unit}</span>
          </div>

          <div className="flex flex-col gap-6 flex-grow">
            {/* Quantity */}
            <div>
              <label className="block text-sm font-semibold text-text-dark mb-3">{t.cart.quantity}</label>
              <div className="inline-flex items-center border-2 border-border-soft rounded-xl overflow-hidden h-12">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 h-full bg-brand-ivory hover:bg-brand-cream transition-colors text-text-dark flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-6 text-lg font-bold min-w-[4rem] text-center">
                  {quantity}
                </span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 h-full bg-brand-ivory hover:bg-brand-cream transition-colors text-text-dark flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-semibold text-text-dark mb-3">{t.product.notes}</label>
              <textarea 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder={locale === "ar" ? "أي ملاحظات إضافية بخصوص هذا المنتج؟" : "Any additional notes for this product?"}
                className="w-full p-4 rounded-xl border-2 border-border-soft bg-white focus:outline-none focus:border-brand-teal resize-none"
              />
            </div>
            
            {/* Disclaimer */}
            <div className="flex items-start gap-3 p-4 bg-brand-ivory rounded-xl text-text-muted text-sm">
              <AlertCircle className="w-5 h-5 shrink-0 text-brand-gold mt-0.5" />
              <p>{t.product.ingredientsDisclaimer}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-8 border-t border-border-soft">
            <button 
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 py-4 bg-brand-teal text-white rounded-xl font-bold text-lg hover:bg-brand-teal-deep transition-colors shadow-sm hover:shadow-md"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>{t.product.addToCart}</span>
            </button>
            <button 
              onClick={handleWhatsAppOrder}
              className="flex-1 flex items-center justify-center gap-2 py-4 bg-[#25D366] text-white rounded-xl font-bold text-lg hover:bg-green-600 transition-colors shadow-sm hover:shadow-md"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{t.product.whatsappOrder}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
