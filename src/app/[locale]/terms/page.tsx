import { dictionaries, Locale } from "@/data/translations";

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = dictionaries[locale as Locale];

  return (
    <div className="bg-brand-ivory min-h-screen pb-20">
      <div className="bg-brand-teal-deep py-16 md:py-24 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-gold to-transparent" />
        <div className="container-boxed relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            {t.footer.terms}
          </h1>
        </div>
      </div>

      <div className="container-boxed max-w-4xl">
        <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-border-soft flex flex-col gap-8 prose prose-teal max-w-none">
          {locale === "ar" ? (
            <>
              <h2>مقدمة</h2>
              <p>تحدد هذه الشروط والأحكام قواعد استخدام موقع حلواني علي بابا وخدماته. باستخدامك لموقعنا، فإنك توافق على هذه الشروط بالكامل.</p>
              
              <h2>الطلبات والتسعير</h2>
              <p>جميع الطلبات تخضع للتوفر وتأكيد السعر. الأسعار المدرجة بالجنيه المصري (EGP). نحتفظ بالحق في تغيير الأسعار في أي وقت دون إشعار مسبق.</p>
              
              <h2>الاستلام والتوصيل</h2>
              <p>يتم تأكيد مواعيد الاستلام أو التوصيل عند تأكيد الطلب. نسعى جاهدين للالتزام بالمواعيد المحددة، ولكن قد تحدث تأخيرات خارجة عن إرادتنا.</p>
              
              <h2>سياسة الاسترجاع</h2>
              <p>نظراً لطبيعة المنتجات الغذائية، لا نقبل إرجاع أو استبدال المنتجات إلا في حالة وجود عيب في الجودة عند الاستلام.</p>
            </>
          ) : (
            <>
              <h2>Introduction</h2>
              <p>These terms and conditions outline the rules for using the Ali Baba Pastry website and services. By using our website, you fully agree to these terms.</p>
              
              <h2>Orders and Pricing</h2>
              <p>All orders are subject to availability and price confirmation. Prices are listed in Egyptian Pounds (EGP). We reserve the right to change prices at any time without prior notice.</p>
              
              <h2>Pickup and Delivery</h2>
              <p>Pickup or delivery times are confirmed upon order confirmation. We strive to adhere to the specified times, but delays beyond our control may occur.</p>
              
              <h2>Return Policy</h2>
              <p>Due to the nature of food products, we do not accept returns or exchanges unless there is a quality defect upon receipt.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
