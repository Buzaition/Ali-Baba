"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Locale, dictionaries } from "@/data/translations";
import { generateWhatsAppOccasionLink, OccasionDetails } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";

export default function OccasionsClient({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  const occasionSchema = z.object({
    name: z.string().min(2, { message: t.checkout.required }),
    phone: z.string().min(10, { message: t.checkout.required }),
    occasionType: z.string().min(1, { message: t.checkout.required }),
    date: z.string().min(1, { message: t.checkout.required }),
    guests: z.string().min(1, { message: t.checkout.required }),
    branch: z.string().min(1, { message: t.checkout.required }),
    budget: z.string().optional(),
    products: z.string().optional(),
    notes: z.string().optional(),
  });

  const { register, handleSubmit, formState: { errors } } = useForm<OccasionDetails>({
    resolver: zodResolver(occasionSchema),
  });

  const onSubmit = (data: OccasionDetails) => {
    const link = generateWhatsAppOccasionLink(data, locale);
    window.open(link, "_blank");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-border-soft flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-text-dark">{t.checkout.name} *</label>
          <input {...register("name")} className="w-full p-4 rounded-xl border border-border-soft bg-brand-ivory/50 focus:bg-white focus:outline-none focus:border-brand-teal" />
          {errors.name && <p className="text-red-500 text-xs">{errors.name.message as string}</p>}
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-semibold text-text-dark">{t.checkout.phone} *</label>
          <input {...register("phone")} className="w-full p-4 rounded-xl border border-border-soft bg-brand-ivory/50 focus:bg-white focus:outline-none focus:border-brand-teal" dir="ltr" />
          {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message as string}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-text-dark">{locale === "ar" ? "نوع المناسبة" : "Occasion Type"} *</label>
          <select {...register("occasionType")} className="w-full p-4 rounded-xl border border-border-soft bg-brand-ivory/50 focus:bg-white focus:outline-none focus:border-brand-teal">
            <option value="">{locale === "ar" ? "اختر المناسبة" : "Select Occasion"}</option>
            {t.occasionsTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
            <option value={locale === "ar" ? "أخرى" : "Other"}>{locale === "ar" ? "أخرى" : "Other"}</option>
          </select>
          {errors.occasionType && <p className="text-red-500 text-xs">{errors.occasionType.message as string}</p>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-text-dark">{t.checkout.branch} *</label>
          <select {...register("branch")} className="w-full p-4 rounded-xl border border-border-soft bg-brand-ivory/50 focus:bg-white focus:outline-none focus:border-brand-teal">
            <option value="">{locale === "ar" ? "اختر الفرع الأقرب" : "Select Nearest Branch"}</option>
            <option value={locale === "ar" ? "مول داون تاون" : "Downtown Mall"}>{locale === "ar" ? "مول داون تاون" : "Downtown Mall"}</option>
            <option value={locale === "ar" ? "مول السلام" : "El Salam Mall"}>{locale === "ar" ? "مول السلام" : "El Salam Mall"}</option>
            <option value={locale === "ar" ? "مول دار مصر" : "Dar Misr Mall"}>{locale === "ar" ? "مول دار مصر" : "Dar Misr Mall"}</option>
          </select>
          {errors.branch && <p className="text-red-500 text-xs">{errors.branch.message as string}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-text-dark">{t.checkout.date} *</label>
          <input type="date" {...register("date")} className="w-full p-4 rounded-xl border border-border-soft bg-brand-ivory/50 focus:bg-white focus:outline-none focus:border-brand-teal" />
          {errors.date && <p className="text-red-500 text-xs">{errors.date.message as string}</p>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-text-dark">{locale === "ar" ? "عدد الضيوف" : "Number of Guests"} *</label>
          <input type="number" {...register("guests")} className="w-full p-4 rounded-xl border border-border-soft bg-brand-ivory/50 focus:bg-white focus:outline-none focus:border-brand-teal" />
          {errors.guests && <p className="text-red-500 text-xs">{errors.guests.message as string}</p>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-text-dark">{locale === "ar" ? "الميزانية التقريبية (EGP)" : "Approx Budget (EGP)"}</label>
          <input type="number" {...register("budget")} className="w-full p-4 rounded-xl border border-border-soft bg-brand-ivory/50 focus:bg-white focus:outline-none focus:border-brand-teal" />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-text-dark">{locale === "ar" ? "المنتجات المقترحة (إن وجدت)" : "Requested Products (if any)"}</label>
        <textarea {...register("products")} rows={2} className="w-full p-4 rounded-xl border border-border-soft bg-brand-ivory/50 focus:bg-white focus:outline-none focus:border-brand-teal resize-none" />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-text-dark">{t.checkout.notes}</label>
        <textarea {...register("notes")} rows={3} className="w-full p-4 rounded-xl border border-border-soft bg-brand-ivory/50 focus:bg-white focus:outline-none focus:border-brand-teal resize-none" />
      </div>

      <button 
        type="submit" 
        className="mt-4 w-full md:w-auto self-center md:px-16 py-4 bg-[#25D366] text-white rounded-xl font-bold text-lg hover:bg-green-600 transition-colors shadow-sm flex items-center justify-center gap-3"
      >
        <MessageCircle className="w-6 h-6" />
        <span>{locale === "ar" ? "إرسال الاستفسار عبر واتساب" : "Send Inquiry via WhatsApp"}</span>
      </button>
    </form>
  );
}
