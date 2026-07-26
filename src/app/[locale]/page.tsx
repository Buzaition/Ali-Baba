import Image from "next/image";
import Link from "next/link";
import { dictionaries, Locale } from "@/data/translations";
import { categories, products } from "@/data/products";
import { offers } from "@/data/offers";
import { formatPrice } from "@/lib/formatPrice";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = dictionaries[locale as Locale];
  
  const featuredProducts = products.filter(p => p.featured).slice(0, 8);
  const featuredOffer = offers.find(o => o.featured) || offers[0];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-brand-cream overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video 
            src="/assets/hero/hero-video.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline 
            className={`object-cover w-full h-full opacity-90 md:opacity-100 object-center transition-transform duration-700 ${locale === "en" ? "-scale-x-100" : ""}`}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/7 to-transparent backdrop-blur-[2px]" />
          <div className={`absolute inset-0 bg-gradient-to-${locale === "ar" ? "l" : "r"} from-brand-cream via-brand-cream/80 to-transparent`} />
        </div>
        
        <div className="container-boxed relative z-10 flex min-h-[600px] lg:min-h-[720px] items-center py-20">
          <div className="w-full max-w-2xl flex flex-col gap-6">
            <span className="text-brand-gold font-bold tracking-widest uppercase text-lg md:text-xl">
              {t.home.heroEyebrow}
            </span>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-bold text-brand-teal-deep leading-tight">
              {t.home.heroTitle}
            </h1>
            <p className="text-xl md:text-2xl font-bold text-text-dark/80 leading-relaxed max-w-xl">
              {t.home.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-4 mt-4">
              <Link href={`/${locale}/menu`} className="px-8 py-4 bg-brand-teal text-white rounded-full font-bold text-lg hover:bg-brand-teal-deep transition-colors">
                {t.home.heroPrimaryCta}
              </Link>
              <a href="https://wa.me/201018588860" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-white text-brand-teal-deep border border-brand-teal/20 rounded-full font-bold text-lg hover:bg-brand-ivory transition-colors">
                {t.home.heroSecondaryCta}
              </a>
            </div>
            <div className="mt-8 pt-8 border-t border-brand-teal-deep/10 flex items-center gap-4 text-base md:text-lg font-bold text-text-muted">
              {t.home.heroTrustLine}
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div dir="ltr" className="bg-brand-teal-deep text-brand-gold py-3 overflow-hidden whitespace-nowrap flex">
        <div className="animate-marquee flex items-center shrink-0">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="mx-8 font-display text-xl">{t.home.marquee}</span>
          ))}
        </div>
        <div className="animate-marquee flex items-center shrink-0" aria-hidden="true">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="mx-8 font-display text-xl">{t.home.marquee}</span>
          ))}
        </div>
      </div>

      {/* Categories Showcase */}
      <section className="py-20 bg-brand-ivory">
        <div className="container-boxed">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-brand-teal-deep mb-12">
            {t.home.categoriesTitle}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category) => (
              <Link 
                href={`/${locale}/menu?category=${category.id}`} 
                key={category.id}
                className="group relative h-48 md:h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <Image 
                  src={category.image} 
                  alt={locale === "ar" ? category.nameAr : category.nameEn} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-teal-dark/90 via-brand-teal-dark/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white text-center">
                  <h3 className="font-display font-bold text-xl mb-1">{locale === "ar" ? category.nameAr : category.nameEn}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="container-boxed">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-teal-deep">
              {t.home.featuredTitle}
            </h2>
            <Link href={`/${locale}/menu`} className="text-brand-gold font-semibold hover:text-brand-teal transition-colors">
              {t.common.viewAll}
            </Link>
          </div>
          
          <div className="flex overflow-x-auto pb-8 -mx-4 px-4 md:mx-0 md:px-0 gap-6 snap-x">
            {featuredProducts.map((product) => (
              <div key={product.id} className="min-w-[280px] w-[280px] md:min-w-[320px] snap-center">
                <Link href={`/${locale}/menu/${product.slug}`} className="block group">
                  <div className="relative h-64 md:h-72 rounded-2xl overflow-hidden bg-brand-cream/30 mb-4">
                    <Image 
                      src={product.images[0]} 
                      alt={locale === "ar" ? product.nameAr : product.nameEn} 
                      fill 
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-2">
                    <h3 className="font-semibold text-lg text-text-dark mb-1 line-clamp-1 group-hover:text-brand-teal transition-colors">
                      {locale === "ar" ? product.nameAr : product.nameEn}
                    </h3>
                    <p className="text-text-muted text-sm mb-3">
                      {categories.find(c => c.id === product.category)?.[locale === "ar" ? "nameAr" : "nameEn"]}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-brand-teal text-lg">
                        {formatPrice(product.price)}
                      </span>
                      <span className="text-xs font-medium text-text-muted bg-brand-ivory px-2 py-1 rounded">
                        {t.product.per} {locale === "ar" ? product.unitAr : product.unitEn}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offers Section */}
      <section className="py-20 bg-brand-teal text-white relative overflow-hidden">
        <div className="container-boxed relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-brand-ivory">
              {t.home.offersTitle}
            </h2>
            <p className="text-brand-cream/80 text-lg mb-8 max-w-md leading-relaxed">
              {t.home.offersSubtitle}
            </p>
            <Link href={`/${locale}/offers`} className="inline-flex px-8 py-4 bg-brand-gold text-white rounded-full font-semibold hover:bg-brand-gold-light transition-colors">
              {t.common.viewAll}
            </Link>
          </div>
          <div className="w-full md:w-1/2">
            <Link href={`/${locale}/offers`} className="block relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
              <Image 
                src={featuredOffer.image} 
                alt={locale === "ar" ? featuredOffer.titleAr : featuredOffer.titleEn} 
                fill 
                className="object-cover"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 bg-brand-ivory">
        <div className="container-boxed">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 relative">
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border-[12px] border-white shadow-xl">
                <Image 
                  src="/assets/gallery/store-dessert-counter.png" 
                  alt="Ali Baba Store" 
                  fill 
                  className="object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-gold/10 rounded-full blur-2xl -z-10" />
              <div className="absolute -top-8 -left-8 w-48 h-48 bg-brand-teal/10 rounded-full blur-2xl -z-10" />
            </div>
            
            <div className="w-full lg:w-1/2 flex flex-col gap-8">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-teal-deep">
                {t.home.storyTitle}
              </h2>
              <p className="text-lg text-text-dark/80 leading-loose">
                {t.home.storyBody}
              </p>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                {t.home.storyLabels.map((label, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-gold shrink-0" />
                    <span className="font-medium text-brand-teal-dark">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
