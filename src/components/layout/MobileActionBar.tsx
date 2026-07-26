"use client";

import { Phone, MessageCircle, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Locale, dictionaries } from "@/data/translations";

export default function MobileActionBar({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  return (
    <>
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border-soft shadow-[0_-4px_20px_rgba(0,0,0,0.05)] pb-safe">
        <div className="flex items-center justify-around p-3">
          <a
            href="tel:01018588860"
            className="flex flex-col items-center gap-1 text-text-muted hover:text-brand-teal transition-colors flex-1"
          >
            <Phone className="w-6 h-6" />
            <span className="text-[11px] font-medium">{t.common.call}</span>
          </a>
          <a
            href="https://wa.me/201018588860"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 text-[#25D366] hover:text-green-600 transition-colors flex-1"
          >
            <MessageCircle className="w-6 h-6" />
            <span className="text-[11px] font-medium">{t.common.whatsapp}</span>
          </a>
          <Link
            href={`/${locale}/menu`}
            className="flex flex-col items-center gap-1 text-text-muted hover:text-brand-gold transition-colors flex-1"
          >
            <ShoppingBag className="w-6 h-6" />
            <span className="text-[11px] font-medium">{t.common.orderNow}</span>
          </Link>
        </div>
      </div>
      
      {/* Desktop Floating WhatsApp */}
      <a
        href="https://wa.me/201018588860"
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex fixed bottom-8 right-8 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300 items-center justify-center"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
      </a>
    </>
  );
}
