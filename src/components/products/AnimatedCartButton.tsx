"use client";

import { useState } from "react";
import { Product } from "@/data/products";
import { useAppStore } from "@/lib/store";
import { Locale } from "@/data/translations";
import { Plus, Minus, Check } from "lucide-react";

interface AnimatedCartButtonProps {
  product: Product;
  text: string;
  locale: Locale;
}

export default function AnimatedCartButton({ product, text, locale }: AnimatedCartButtonProps) {
  const { cart, addToCart, updateQuantity, removeFromCart } = useAppStore();
  const cartItem = cart.find(item => item.product.id === product.id);
  const [isAnimating, setIsAnimating] = useState(false);

  // If it's already in the cart and we aren't actively running the add animation
  const showAddedState = !!cartItem && !isAnimating;

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isAnimating || showAddedState) return;
    
    setIsAnimating(true);
    
    // Add to cart precisely when the box drops into the cart in the animation
    setTimeout(() => {
      addToCart(product, 1);
    }, 1500);

    // Reset button after animation finishes
    setTimeout(() => {
      setIsAnimating(false);
    }, 3600);
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (cartItem) {
      updateQuantity(product.id, cartItem.quantity + 1);
    }
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (cartItem) {
      if (cartItem.quantity > 1) {
        updateQuantity(product.id, cartItem.quantity - 1);
      } else {
        removeFromCart(product.id);
      }
    }
  };

  if (showAddedState) {
    return (
      <div className="flex w-full items-center justify-between bg-brand-gold text-white rounded-lg h-[44px] shadow-sm animate-in fade-in zoom-in duration-300">
        <button 
          onClick={handleDecrement} 
          className="w-10 h-full flex items-center justify-center hover:bg-black/10 transition-colors rounded-l-lg"
        >
          <Minus className="w-4 h-4" />
        </button>
        
        <div className="flex flex-col items-center justify-center flex-grow leading-none">
          <span className="text-[10px] opacity-90 uppercase tracking-wider mb-0.5 flex items-center gap-1">
            <Check className="w-3 h-3" />
            {locale === "ar" ? "تمت الإضافة" : "Added"}
          </span>
          <span className="font-bold text-sm">{cartItem.quantity}</span>
        </div>

        <button 
          onClick={handleIncrement} 
          className="w-10 h-full flex items-center justify-center hover:bg-black/10 transition-colors rounded-r-lg"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <button 
      className={`animated-cart-btn ${isAnimating ? "loading" : ""}`}
      onClick={handleClick}
      aria-label={text}
    >
      <span>{text}</span>
      <div className="cart">
        <svg viewBox="0 0 36 26">
          <polyline points="1 2.5 6 2.5 10 18.5 25.5 18.5 28.5 7.5 7.5 7.5"></polyline>
          <polyline points="15 13.5 17 15.5 22 10.5"></polyline>
        </svg>
      </div>
    </button>
  );
}
