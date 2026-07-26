import { dictionaries, Locale } from "@/data/translations";
import { offers } from "@/data/offers";
import Image from "next/image";

export default async function OffersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = dictionaries[locale as Locale];

  return (
    <div className="bg-brand-ivory min-h-screen pb-20">
      <div className="bg-brand-teal-deep py-16 md:py-24 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-gold to-transparent" />
        <div className="container-boxed relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            {t.home.offersTitle}
          </h1>
          <p className="text-brand-cream/80 text-lg max-w-xl mx-auto">
            {t.home.offersSubtitle}
          </p>
        </div>
      </div>

      <div className="container-boxed">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer) => (
            <div key={offer.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-border-soft">
              <div className="relative aspect-[4/5] bg-brand-cream/30 overflow-hidden">
                <Image
                  src={offer.image}
                  alt={locale === "ar" ? offer.titleAr : offer.titleEn}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col gap-4">
                <h2 className="font-display font-bold text-2xl text-brand-teal-deep text-center group-hover:text-brand-teal transition-colors">
                  {locale === "ar" ? offer.titleAr : offer.titleEn}
                </h2>
                <a 
                  href="https://wa.me/201018588860" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-brand-teal text-white rounded-xl font-bold text-center hover:bg-brand-teal-deep transition-colors"
                >
                  {t.common.orderNow}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
