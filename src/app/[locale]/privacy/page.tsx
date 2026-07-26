import { dictionaries, Locale } from "@/data/translations";

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = dictionaries[locale as Locale];

  return (
    <div className="bg-brand-ivory min-h-screen pb-20">
      <div className="bg-brand-teal-deep py-16 md:py-24 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-gold to-transparent" />
        <div className="container-boxed relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            {t.footer.privacy}
          </h1>
        </div>
      </div>

      <div className="container-boxed max-w-4xl">
        <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-border-soft flex flex-col gap-8 prose prose-teal max-w-none">
          {locale === "ar" ? (
            <>
              <h2>مقدمة</h2>
              <p>نحن في حلواني علي بابا نحرص على حماية خصوصيتك وبياناتك الشخصية. توضح سياسة الخصوصية هذه كيفية جمع واستخدام وحماية المعلومات التي تقدمها لنا.</p>
              
              <h2>جمع المعلومات</h2>
              <p>نقوم بجمع المعلومات التي تقدمها لنا طواعية عند إجراء طلب أو التواصل معنا، مثل الاسم ورقم الهاتف والعنوان.</p>
              
              <h2>استخدام المعلومات</h2>
              <p>نستخدم معلوماتك لمعالجة طلباتك، والتواصل معك بشأنها، وتقديم أفضل خدمة ممكنة لك.</p>
              
              <h2>حماية البيانات</h2>
              <p>نحن نتخذ كافة الإجراءات اللازمة لحماية بياناتك الشخصية من الوصول غير المصرح به أو التعديل أو الإفصاح أو الإتلاف.</p>
            </>
          ) : (
            <>
              <h2>Introduction</h2>
              <p>At Ali Baba Pastry, we are committed to protecting your privacy and personal data. This Privacy Policy explains how we collect, use, and protect the information you provide to us.</p>
              
              <h2>Information Collection</h2>
              <p>We collect information you voluntarily provide to us when placing an order or contacting us, such as your name, phone number, and address.</p>
              
              <h2>Use of Information</h2>
              <p>We use your information to process your orders, communicate with you regarding them, and provide you with the best possible service.</p>
              
              <h2>Data Protection</h2>
              <p>We take all necessary measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
