"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ShoppingBag, Heart, Menu, X } from "lucide-react";
import { dictionaries, Locale } from "@/data/translations";
import { useAppStore } from "@/lib/store";
import LanguageSwitcher from "../shared/LanguageSwitcher";
import CartDrawer from "../cart/CartDrawer";
import { motion, AnimatePresence } from "framer-motion";

export default function Header({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const { cart, favorites } = useAppStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const pathname = usePathname();

  const isHomePage = pathname === `/${locale}` || pathname === `/${locale}/`;
  const shouldBeSolid = !isHomePage || isScrolled;

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, path: `/${locale}` },
    { name: t.nav.about, path: `/${locale}/about` },
    { name: t.nav.menu, path: `/${locale}/menu` },
    { name: t.nav.offers, path: `/${locale}/offers` },
    { name: t.nav.occasions, path: `/${locale}/occasions` },
    { name: t.nav.branches, path: `/${locale}/branches` },
    { name: t.nav.contact, path: `/${locale}/contact` }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          shouldBeSolid ? "bg-brand-ivory/95 backdrop-blur-md shadow-sm border-b border-border-soft py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="container-boxed flex items-center justify-between">
          <div className="flex items-center gap-4 lg:gap-8">
            <Link href={`/${locale}`} className="relative z-50 rounded-full overflow-hidden flex items-center justify-center">
              <Image
                src="/assets/logo/logo-ali-baba.png"
                alt="Ali Baba Pastry"
                width={50}
                height={50}
                className="object-contain rounded-full"
                priority
              />
            </Link>
            
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`text-sm font-semibold transition-colors ${
                    isScrolled ? "text-text-dark hover:text-brand-gold" : "text-text-dark hover:text-brand-gold drop-shadow-sm"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
            
            <Link href={`/${locale}/menu?favorites=true`} className="relative text-text-dark hover:text-brand-gold transition-colors">
              <Heart className="w-6 h-6" strokeWidth={1.5} />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-2 bg-brand-berry text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {favorites.length}
                </span>
              )}
            </Link>

            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative text-text-dark hover:text-brand-gold transition-colors"
            >
              <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
              {cartItemCount > 0 && (
                <motion.span
                  key={cartItemCount}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute -top-1 -right-2 bg-brand-gold text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                >
                  {cartItemCount}
                </motion.span>
              )}
            </button>

            <button 
              className="lg:hidden relative z-50 text-text-dark"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>

            <Link
              href={`/${locale}/menu`}
              className="hidden lg:inline-flex items-center justify-center px-6 py-2.5 bg-brand-teal text-white text-sm font-semibold rounded-full hover:bg-brand-teal-deep transition-colors"
            >
              {t.common.orderNow}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: locale === "ar" ? "100%" : "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: locale === "ar" ? "100%" : "-100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed inset-0 z-30 bg-brand-ivory flex flex-col pt-24 px-6 pb-6 overflow-y-auto"
          >
            <nav className="flex flex-col gap-6 text-2xl font-display font-semibold text-brand-teal-deep mt-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-brand-gold transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="mt-auto pt-10 flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <span className="text-text-muted text-sm uppercase">Language:</span>
                <LanguageSwitcher />
              </div>
              <Link
                href={`/${locale}/menu`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-4 bg-brand-teal text-white text-center font-semibold rounded-xl hover:bg-brand-teal-deep transition-colors"
              >
                {t.common.orderNow}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        locale={locale} 
      />
    </>
  );
}
