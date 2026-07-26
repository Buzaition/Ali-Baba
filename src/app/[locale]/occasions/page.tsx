import { dictionaries, Locale } from "@/data/translations";
import OccasionsClient from "@/components/home/OccasionsClient";

export default async function OccasionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = dictionaries[locale as Locale];

  return (
    <div className="bg-brand-ivory min-h-screen pb-20">
      <div className="bg-brand-teal-deep py-16 md:py-24 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-gold to-transparent" />
        <div className="container-boxed relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            {t.home.occasionsTitle}
          </h1>
          <p className="text-brand-cream/80 text-lg max-w-xl mx-auto">
            {locale === "ar" 
              ? "نساعدك في تجهيز كافة مناسباتك بأشهى الحلويات وبأفضل تقديم يليق بضيوفك." 
              : "We help you prepare for all your occasions with the most delicious sweets and the best presentation worthy of your guests."}
          </p>
        </div>
      </div>

      <div className="container-boxed max-w-4xl">
        <OccasionsClient locale={locale as Locale} />
      </div>
    </div>
  );
}
