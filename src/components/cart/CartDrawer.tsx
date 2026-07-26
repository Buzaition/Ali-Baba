"use client";

import { useAppStore } from "@/lib/store";
import { dictionaries, Locale } from "@/data/translations";
import { formatPrice } from "@/lib/formatPrice";
import { generateWhatsAppOrderLink, OrderDetails } from "@/lib/whatsapp";
import { X, Trash2, Plus, Minus, ArrowRight, ArrowLeft, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  locale: Locale;
}

export default function CartDrawer({ isOpen, onClose, locale }: CartDrawerProps) {
  const t = dictionaries[locale];
  const { cart, removeFromCart, updateQuantity, clearCart } = useAppStore();
  const [isCheckout, setIsCheckout] = useState(false);

  const cartTotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const checkoutSchema = z.object({
    name: z.string().min(2, { message: t.checkout.required }),
    phone: z.string().min(10, { message: t.checkout.required }),
    branch: z.string().min(1, { message: t.checkout.required }),
    orderType: z.string().min(1, { message: t.checkout.required }),
    address: z.string().optional(),
    date: z.string().optional(),
    time: z.string().optional(),
    notes: z.string().optional(),
  }).superRefine((data, ctx) => {
    if (data.orderType === (locale === "ar" ? "توصيل" : "Delivery") && !data.address) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: t.checkout.required,
        path: ["address"]
      });
    }
  });

  const { register, handleSubmit, control, formState: { errors } } = useForm<OrderDetails>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      orderType: locale === "ar" ? "استلام من الفرع" : "Pickup from Branch",
    }
  });

  const orderType = useWatch({ control, name: "orderType" });

  const onSubmit = (data: OrderDetails) => {
    const link = generateWhatsAppOrderLink(cart, data, locale);
    window.open(link, "_blank");
    clearCart();
    setIsCheckout(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-text-dark/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: locale === "ar" ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: locale === "ar" ? "-100%" : "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className={`fixed top-0 bottom-0 ${locale === "ar" ? "left-0" : "right-0"} z-50 w-full md:w-[480px] bg-white shadow-2xl flex flex-col`}
          >
            <div className="flex items-center justify-between p-6 border-b border-border-soft">
              <div className="flex items-center gap-4">
                {isCheckout && (
                  <button onClick={() => setIsCheckout(false)} className="text-text-muted hover:text-text-dark">
                    {locale === "ar" ? <ArrowRight className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
                  </button>
                )}
                <h2 className="text-xl font-display font-bold text-brand-teal-deep">
                  {isCheckout ? t.checkout.title : t.cart.title}
                </h2>
              </div>
              <button onClick={onClose} className="text-text-muted hover:text-text-dark transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 bg-brand-ivory/30">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-4">
                  <div className="w-24 h-24 bg-brand-cream rounded-full flex items-center justify-center text-brand-gold opacity-50 mb-4">
                    <ShoppingBag className="w-10 h-10" />
                  </div>
                  <h3 className="text-lg font-semibold text-text-dark">{t.cart.empty}</h3>
                  <button 
                    onClick={onClose}
                    className="px-6 py-2 mt-4 bg-brand-teal text-white rounded-full font-semibold hover:bg-brand-teal-deep transition-colors"
                  >
                    {t.nav.menu}
                  </button>
                </div>
              ) : isCheckout ? (
                <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-text-dark">{t.checkout.name} *</label>
                    <input {...register("name")} className="w-full p-3 rounded-lg border border-border-soft bg-white focus:outline-none focus:border-brand-teal" />
                    {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-text-dark">{t.checkout.phone} *</label>
                    <input {...register("phone")} className="w-full p-3 rounded-lg border border-border-soft bg-white focus:outline-none focus:border-brand-teal" dir="ltr" />
                    {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-text-dark">{t.checkout.branch} *</label>
                    <select {...register("branch")} className="w-full p-3 rounded-lg border border-border-soft bg-white focus:outline-none focus:border-brand-teal">
                      <option value="">{locale === "ar" ? "اختر الفرع" : "Select Branch"}</option>
                      <option value={locale === "ar" ? "مول داون تاون" : "Downtown Mall"}>{locale === "ar" ? "مول داون تاون" : "Downtown Mall"}</option>
                      <option value={locale === "ar" ? "مول السلام" : "El Salam Mall"}>{locale === "ar" ? "مول السلام" : "El Salam Mall"}</option>
                      <option value={locale === "ar" ? "مول دار مصر" : "Dar Misr Mall"}>{locale === "ar" ? "مول دار مصر" : "Dar Misr Mall"}</option>
                    </select>
                    {errors.branch && <p className="text-red-500 text-xs">{errors.branch.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-text-dark">{t.checkout.orderType} *</label>
                    <select {...register("orderType")} className="w-full p-3 rounded-lg border border-border-soft bg-white focus:outline-none focus:border-brand-teal">
                      <option value={locale === "ar" ? "استلام من الفرع" : "Pickup from Branch"}>{t.checkout.pickup}</option>
                      <option value={locale === "ar" ? "توصيل" : "Delivery"}>{t.checkout.delivery}</option>
                    </select>
                  </div>

                  {orderType === (locale === "ar" ? "توصيل" : "Delivery") && (
                    <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                      <label className="text-sm font-semibold text-text-dark">{t.checkout.address} *</label>
                      <textarea {...register("address")} rows={2} className="w-full p-3 rounded-lg border border-border-soft bg-white focus:outline-none focus:border-brand-teal" />
                      {errors.address && <p className="text-red-500 text-xs">{errors.address.message}</p>}
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-text-dark">{t.checkout.date}</label>
                      <input type="date" {...register("date")} className="w-full p-3 rounded-lg border border-border-soft bg-white focus:outline-none focus:border-brand-teal" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-text-dark">{t.checkout.time}</label>
                      <input type="time" {...register("time")} className="w-full p-3 rounded-lg border border-border-soft bg-white focus:outline-none focus:border-brand-teal" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-text-dark">{t.checkout.notes}</label>
                    <textarea {...register("notes")} rows={2} className="w-full p-3 rounded-lg border border-border-soft bg-white focus:outline-none focus:border-brand-teal" />
                  </div>
                </form>
              ) : (
                <div className="flex flex-col gap-4">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex gap-4 p-4 bg-white rounded-xl border border-border-soft shadow-sm">
                      <div className="w-20 h-20 relative rounded-lg overflow-hidden bg-brand-cream/30 shrink-0">
                        <Image 
                          src={item.product.images[0] || "/assets/logo/logo-ali-baba.png"} 
                          alt={locale === "ar" ? item.product.nameAr : item.product.nameEn}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-col justify-between flex-grow">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-semibold text-text-dark line-clamp-2 text-sm leading-tight">
                            {locale === "ar" ? item.product.nameAr : item.product.nameEn}
                          </h4>
                          <button 
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-text-muted hover:text-brand-berry transition-colors p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="text-xs text-text-muted">
                          {formatPrice(item.product.price)} / {locale === "ar" ? item.product.unitAr : item.product.unitEn}
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-border-soft rounded-lg overflow-hidden">
                            <button 
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="px-2 py-1 bg-brand-ivory hover:bg-brand-cream transition-colors text-text-dark"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 text-sm font-medium min-w-[2rem] text-center">
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="px-2 py-1 bg-brand-ivory hover:bg-brand-cream transition-colors text-text-dark"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-bold text-brand-teal">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-white border-t border-border-soft shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-text-muted font-medium">{t.cart.totalProducts}</span>
                  <span className="text-xl font-bold text-brand-teal-deep">{formatPrice(cartTotal)}</span>
                </div>
                
                <p className="text-xs text-text-muted mb-6 text-center leading-relaxed">
                  {t.cart.checkoutDisclaimer}
                </p>

                {isCheckout ? (
                  <button 
                    type="submit" 
                    form="checkout-form"
                    className="w-full py-4 bg-[#25D366] text-white rounded-xl font-bold hover:bg-green-600 transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    <span>{t.checkout.submit}</span>
                  </button>
                ) : (
                  <button 
                    onClick={() => setIsCheckout(true)}
                    className="w-full py-4 bg-brand-teal text-white rounded-xl font-bold hover:bg-brand-teal-deep transition-colors shadow-sm"
                  >
                    {t.cart.checkout}
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
