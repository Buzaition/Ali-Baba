import Link from "next/link";
import { Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-ivory flex flex-col items-center justify-center p-6 text-center">
      <div className="w-24 h-24 bg-brand-cream rounded-full flex items-center justify-center text-brand-gold mb-8">
        <Search className="w-12 h-12" />
      </div>
      <h1 className="text-6xl font-display font-bold text-brand-teal-deep mb-4">404</h1>
      <h2 className="text-2xl font-bold text-text-dark mb-4">
        الصفحة غير موجودة | Page Not Found
      </h2>
      <p className="text-text-muted mb-8 max-w-md">
        عذراً، لم نتمكن من العثور على الصفحة التي تبحث عنها. قد تكون الصفحة قد أزيلت أو تم تغيير رابطها.
        <br />
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been removed or renamed.
      </p>
      <div className="flex gap-4">
        <Link 
          href="/ar"
          className="px-8 py-3 bg-brand-teal text-white rounded-xl font-bold hover:bg-brand-teal-deep transition-colors"
        >
          الرئيسية
        </Link>
        <Link 
          href="/en"
          className="px-8 py-3 bg-brand-ivory border-2 border-brand-teal text-brand-teal rounded-xl font-bold hover:bg-brand-cream transition-colors"
        >
          Home
        </Link>
      </div>
    </div>
  );
}
