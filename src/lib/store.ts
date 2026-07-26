import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@/data/products";
import { Locale } from "@/data/translations";

export interface CartItem {
  product: Product;
  quantity: number;
  notes: string;
}

interface AppState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, notes?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  favorites: string[]; // array of product IDs
  toggleFavorite: (productId: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      locale: "ar", // Arabic is default
      setLocale: (locale) => set({ locale }),
      cart: [],
      addToCart: (product, quantity, notes = "") => {
        set((state) => {
          const existingItem = state.cart.find((item) => item.product.id === product.id);
          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + quantity, notes: notes || item.notes }
                  : item
              ),
            };
          }
          return { cart: [...state.cart, { product, quantity, notes }] };
        });
      },
      removeFromCart: (productId) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.product.id !== productId),
        }));
      },
      updateQuantity: (productId, quantity) => {
        if (quantity < 1) return;
        set((state) => ({
          cart: state.cart.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        }));
      },
      clearCart: () => set({ cart: [] }),
      favorites: [],
      toggleFavorite: (productId) => {
        set((state) => ({
          favorites: state.favorites.includes(productId)
            ? state.favorites.filter((id) => id !== productId)
            : [...state.favorites, productId],
        }));
      },
    }),
    {
      name: "ali-baba-storage",
    }
  )
);
