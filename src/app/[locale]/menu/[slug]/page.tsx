import { products, categories } from "@/data/products";
import { dictionaries, Locale } from "@/data/translations";
import { notFound } from "next/navigation";
import Link from "next/link";
import ProductDetailClient from "@/components/products/ProductDetailClient";
import ProductCard from "@/components/products/ProductCard";

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  products.forEach(p => {
    params.push({ locale: "ar", slug: p.slug });
    params.push({ locale: "en", slug: p.slug });
  });
  return params;
}

export default async function ProductPage({ params }: { params: Promise<{ locale: string, slug: string }> }) {
  const { locale, slug } = await params;
  const product = products.find(p => p.slug === slug);
  
  if (!product) {
    notFound();
  }

  const t = dictionaries[locale as Locale];
  const categoryName = categories.find(c => c.id === product.category)?.[locale === "ar" ? "nameAr" : "nameEn"];
  
  // Find related products in the same category
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="bg-brand-ivory min-h-screen py-8">
      <div className="container-boxed">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-text-muted mb-8 overflow-x-auto whitespace-nowrap pb-2">
          <Link href={`/${locale}`} className="hover:text-brand-teal transition-colors">{t.nav.home}</Link>
          <span>/</span>
          <Link href={`/${locale}/menu`} className="hover:text-brand-teal transition-colors">{t.nav.menu}</Link>
          <span>/</span>
          <Link href={`/${locale}/menu?category=${product.category}`} className="hover:text-brand-teal transition-colors">{categoryName}</Link>
          <span>/</span>
          <span className="text-text-dark font-medium">{locale === "ar" ? product.nameAr : product.nameEn}</span>
        </nav>

        <ProductDetailClient product={product} locale={locale as Locale} categoryName={categoryName || ""} />

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-24">
            <h2 className="text-3xl font-display font-bold text-brand-teal-deep mb-8">
              {t.product.related}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} locale={locale as Locale} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
