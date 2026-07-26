"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Locale, dictionaries } from "@/data/translations";
import { MessageCircle, Send } from "lucide-react";

interface ContactForm {
  name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
  preferredMethod: string;
}

export default function ContactClient({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  const contactSchema = z.object({
    name: z.string().min(2, { message: t.checkout.required }),
    phone: z.string().min(10, { message: t.checkout.required }),
    email: z.string().optional(),
    subject: z.string().min(2, { message: t.checkout.required }),
    message: z.string().min(10, { message: t.checkout.required }),
    preferredMethod: z.string().min(1, { message: t.checkout.required }),
  });

  const { register, handleSubmit, control, formState: { errors } } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      preferredMethod: "whatsapp"
    }
  });

  const preferredMethod = useWatch({ control, name: "preferredMethod" });

  const onSubmit = (data: ContactForm) => {
    let text = "";
    if (locale === "ar") {
      text = `رسالة من: ${data.name}\nرقم الهاتف: ${data.phone}\nالموضوع: ${data.subject}\nالرسالة:\n${data.message}`;
    } else {
      text = `Message from: ${data.name}\nPhone: ${data.phone}\nSubject: ${data.subject}\nMessage:\n${data.message}`;
    }

    if (preferredMethod === "whatsapp") {
      window.open(`https://wa.me/201018588860?text=${encodeURIComponent(text)}`, "_blank");
    } else {
      window.location.assign(`mailto:alibabapastry.sadat@gmail.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(text)}`);
    }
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
          <label className="text-sm font-semibold text-text-dark">{locale === "ar" ? "البريد الإلكتروني (اختياري)" : "Email (Optional)"}</label>
          <input type="email" {...register("email")} className="w-full p-4 rounded-xl border border-border-soft bg-brand-ivory/50 focus:bg-white focus:outline-none focus:border-brand-teal" dir="ltr" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-text-dark">{locale === "ar" ? "طريقة التواصل المفضلة" : "Preferred Contact Method"} *</label>
          <select {...register("preferredMethod")} className="w-full p-4 rounded-xl border border-border-soft bg-brand-ivory/50 focus:bg-white focus:outline-none focus:border-brand-teal">
            <option value="whatsapp">{locale === "ar" ? "واتساب" : "WhatsApp"}</option>
            <option value="email">{locale === "ar" ? "البريد الإلكتروني" : "Email"}</option>
            <option value="phone">{locale === "ar" ? "مكالمة هاتفية" : "Phone Call"}</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-text-dark">{locale === "ar" ? "الموضوع" : "Subject"} *</label>
        <input {...register("subject")} className="w-full p-4 rounded-xl border border-border-soft bg-brand-ivory/50 focus:bg-white focus:outline-none focus:border-brand-teal" />
        {errors.subject && <p className="text-red-500 text-xs">{errors.subject.message as string}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-text-dark">{locale === "ar" ? "الرسالة" : "Message"} *</label>
        <textarea {...register("message")} rows={5} className="w-full p-4 rounded-xl border border-border-soft bg-brand-ivory/50 focus:bg-white focus:outline-none focus:border-brand-teal resize-none" />
        {errors.message && <p className="text-red-500 text-xs">{errors.message.message as string}</p>}
      </div>

      <button 
        type="submit" 
        className={`mt-4 w-full md:w-auto self-center md:px-16 py-4 text-white rounded-xl font-bold text-lg transition-colors shadow-sm flex items-center justify-center gap-3 ${preferredMethod === "whatsapp" ? "bg-[#25D366] hover:bg-green-600" : "bg-brand-teal hover:bg-brand-teal-deep"}`}
      >
        {preferredMethod === "whatsapp" ? <MessageCircle className="w-6 h-6" /> : <Send className="w-6 h-6" />}
        <span>{preferredMethod === "whatsapp" ? (locale === "ar" ? "إرسال عبر واتساب" : "Send via WhatsApp") : (locale === "ar" ? "إرسال" : "Send")}</span>
      </button>
    </form>
  );
}
