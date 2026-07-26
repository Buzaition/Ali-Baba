import { dictionaries, Locale } from "@/data/translations";
import { branches } from "@/data/branches";
import { MapPin, Phone, MessageCircle } from "lucide-react";

export default async function BranchesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = dictionaries[locale as Locale];

  return (
    <div className="bg-brand-ivory min-h-screen pb-20">
      <div className="bg-brand-teal-deep py-16 md:py-24 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-gold to-transparent" />
        <div className="container-boxed relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            {t.home.branchesTitle}
          </h1>
        </div>
      </div>

      <div className="container-boxed max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {branches.map(branch => (
            <div key={branch.id} className="bg-white rounded-2xl p-6 md:p-8 border border-border-soft shadow-sm hover:shadow-md transition-shadow">
              <h2 className="text-2xl font-display font-bold text-brand-teal-deep mb-4">
                {locale === "ar" ? branch.nameAr : branch.nameEn}
              </h2>
              
              <div className="flex flex-col gap-4 mb-8">
                {branch.addressAr ? (
                  <div className="flex items-start gap-3 text-text-dark/80">
                    <MapPin className="w-5 h-5 shrink-0 text-brand-gold mt-0.5" />
                    <p>{locale === "ar" ? branch.addressAr : branch.addressEn}</p>
                  </div>
                ) : (
                  <div className="flex items-start gap-3 text-text-dark/80 bg-brand-cream/30 p-3 rounded-lg">
                    <MapPin className="w-5 h-5 shrink-0 text-brand-gold mt-0.5" />
                    <p>{t.common.contactForDetails}</p>
                  </div>
                )}

                {branch.phone && (
                  <a href={`tel:${branch.phone}`} className="flex items-center gap-3 text-text-dark/80 hover:text-brand-teal transition-colors w-max">
                    <Phone className="w-5 h-5 shrink-0 text-brand-gold" />
                    <span dir="ltr">{branch.phone}</span>
                  </a>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                {branch.mapUrl && (
                  <a 
                    href={branch.mapUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-brand-ivory text-brand-teal border border-brand-teal/20 rounded-xl font-medium hover:bg-brand-cream transition-colors text-sm"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>{t.common.directions}</span>
                  </a>
                )}
                {branch.phone && (
                  <>
                    <a 
                      href={`tel:${branch.phone}`}
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-brand-teal text-white rounded-xl font-medium hover:bg-brand-teal-deep transition-colors text-sm"
                    >
                      <Phone className="w-4 h-4" />
                      <span>{t.common.call}</span>
                    </a>
                    <a 
                      href={`https://wa.me/2${branch.phone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white rounded-xl font-medium hover:bg-green-600 transition-colors text-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{t.common.whatsapp}</span>
                    </a>
                  </>
                )}
                {!branch.phone && (
                  <a 
                    href="https://wa.me/201018588860"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white rounded-xl font-medium hover:bg-green-600 transition-colors text-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.common.whatsapp}</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
