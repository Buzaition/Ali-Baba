import { Suspense } from "react";
import { dictionaries, Locale } from "@/data/translations";
import { products, categories } from "@/data/products";
import MenuClient from "@/components/products/MenuClient";

export default async function MenuPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  
  return (
    <div className="bg-brand-ivory min-h-screen pb-20">
      <div className="bg-brand-teal-deep py-12 md:py-16 mb-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-gold to-transparent" />
        <div className="container-boxed relative z-10">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white text-center">
            {dictionaries[locale as Locale].nav.menu}
          </h1>
        </div>
      </div>
      
      <Suspense fallback={<div className="container-boxed py-20 text-center text-brand-teal font-semibold">Loading menu...</div>}>
        <MenuClient 
          locale={locale as Locale} 
          products={products} 
          categories={categories} 
        />
      </Suspense>
    </div>
  );
}
