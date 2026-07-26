import { dictionaries, Locale } from "@/data/translations";
import Image from "next/image";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = dictionaries[locale as Locale];

  return (
    <div className="bg-brand-ivory min-h-screen pb-20">
      <div className="bg-brand-teal-deep py-16 md:py-24 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-gold to-transparent" />
        <div className="container-boxed relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            {t.nav.about}
          </h1>
        </div>
      </div>

      <div className="container-boxed">
        <div className="flex flex-col lg:flex-row items-center gap-16 bg-white p-8 md:p-16 rounded-[2rem] shadow-sm border border-border-soft">
          <div className="w-full lg:w-1/2 relative">
            <div className="relative aspect-square rounded-[2rem] overflow-hidden">
              <Image 
                src="/assets/gallery/store-dessert-counter.png" 
                alt="Ali Baba Store" 
                fill 
                className="object-cover"
              />
            </div>
          </div>
          
          <div className="w-full lg:w-1/2 flex flex-col gap-8">
            <h2 className="text-4xl font-display font-bold text-brand-teal-deep">
              {t.home.storyTitle}
            </h2>
            <p className="text-lg text-text-dark/80 leading-loose">
              {t.home.storyBody}
            </p>
            
            <div className="grid grid-cols-2 gap-6 mt-4">
              {t.home.storyLabels.map((label, index) => (
                <div key={index} className="flex flex-col gap-2 p-4 bg-brand-cream/30 rounded-xl border border-brand-cream text-center">
                  <span className="font-bold text-brand-teal-dark">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Real Gallery block */}
        <div className="mt-24">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-brand-teal-deep mb-12">
            {t.home.galleryTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-md">
              <Image src="/assets/hero/hero-ali-baba.png" alt="Gallery 1" fill className="object-cover" />
            </div>
            <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-md">
              <Image src="/assets/gallery/store-dessert-counter.png" alt="Gallery 2" fill className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
