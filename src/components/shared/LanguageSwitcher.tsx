"use client";

import { usePathname, useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { Locale } from "@/data/translations";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, setLocale } = useAppStore();

  const toggleLanguage = () => {
    const newLocale: Locale = locale === "ar" ? "en" : "ar";
    setLocale(newLocale);
    
    // Replace the locale in the URL path
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPath || `/${newLocale}`);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="text-sm font-semibold uppercase tracking-wider text-text-muted hover:text-brand-gold transition-colors"
      aria-label="Switch Language"
    >
      {locale === "ar" ? "EN" : "عربي"}
    </button>
  );
}
