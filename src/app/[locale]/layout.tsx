import type { Metadata } from "next";
import { Locale } from "@/data/translations";
import "../globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
import SplashScreen from "@/components/shared/SplashScreen";

export const metadata: Metadata = {
  title: "Ali Baba Pastry | حلواني علي بابا",
  description: "A Taste That Gladdens the Heart | طعم يسعد قلبك",
  icons: {
    icon: "/assets/logo/logo-ali-baba.png"
  }
};

export function generateStaticParams() {
  return [{ locale: "ar" }, { locale: "en" }];
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isArabic = locale !== "en";
  const dir = isArabic ? "rtl" : "ltr";
  
  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col bg-[var(--color-brand-ivory)]" suppressHydrationWarning>
        <SplashScreen />
        <Header locale={locale as Locale} />
        <main className="flex-grow pt-[72px]">
          {children}
        </main>
        <Footer locale={locale as Locale} />
        <MobileActionBar locale={locale as Locale} />
      </body>
    </html>
  );
}
