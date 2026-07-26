import { CartItem } from "./store";
import { formatPrice } from "./formatPrice";

export interface OrderDetails {
  name: string;
  phone: string;
  branch: string;
  orderType: string;
  address?: string;
  date?: string;
  time?: string;
  notes?: string;
}

export function generateWhatsAppOrderLink(
  cart: CartItem[],
  details: OrderDetails,
  language: "ar" | "en"
): string {
  const WHATSAPP_NUMBER = "201018588860";
  
  let message = "";

  if (language === "ar") {
    message += "مرحبًا حلواني علي بابا 👋\n\nأرغب في طلب المنتجات التالية:\n\n";
    
    let total = 0;
    cart.forEach((item, index) => {
      const itemSubtotal = item.product.price * item.quantity;
      total += itemSubtotal;
      
      message += `${index + 1}. ${item.product.nameAr}\n`;
      message += `الكمية: ${item.quantity}\n`;
      message += `الوحدة: ${item.product.unitAr}\n`;
      message += `سعر الوحدة: ${formatPrice(item.product.price)}\n`;
      message += `الإجمالي: ${formatPrice(itemSubtotal)}\n`;
      if (item.notes) {
        message += `ملاحظات: ${item.notes}\n`;
      }
      message += "\n";
    });

    message += `إجمالي المنتجات: ${formatPrice(total)}\n\n`;
    
    message += "بيانات العميل:\n";
    message += `الاسم: ${details.name}\n`;
    message += `رقم الهاتف: ${details.phone}\n`;
    message += `الفرع: ${details.branch}\n`;
    message += `طريقة الاستلام: ${details.orderType}\n`;
    if (details.orderType === "توصيل" && details.address) {
      message += `العنوان: ${details.address}\n`;
    }
    if (details.date) message += `الموعد المفضل: ${details.date}\n`;
    if (details.time) message += `الوقت المفضل: ${details.time}\n`;
    if (details.notes) message += `ملاحظات إضافية: ${details.notes}\n`;

    message += "\nيرجى تأكيد توفر المنتجات وموعد الاستلام أو التوصيل.\nشكرًا.";
  } else {
    message += "Hello Ali Baba Pastry 👋\n\nI would like to order the following products:\n\n";
    
    let total = 0;
    cart.forEach((item, index) => {
      const itemSubtotal = item.product.price * item.quantity;
      total += itemSubtotal;
      
      message += `${index + 1}. ${item.product.nameEn}\n`;
      message += `Quantity: ${item.quantity}\n`;
      message += `Unit: ${item.product.unitEn}\n`;
      message += `Unit Price: ${formatPrice(item.product.price)}\n`;
      message += `Subtotal: ${formatPrice(itemSubtotal)}\n`;
      if (item.notes) {
        message += `Notes: ${item.notes}\n`;
      }
      message += "\n";
    });

    message += `Total Products: ${formatPrice(total)}\n\n`;
    
    message += "Customer Details:\n";
    message += `Name: ${details.name}\n`;
    message += `Phone: ${details.phone}\n`;
    message += `Branch: ${details.branch}\n`;
    message += `Order Type: ${details.orderType}\n`;
    if (details.orderType === "Delivery" && details.address) {
      message += `Address: ${details.address}\n`;
    }
    if (details.date) message += `Preferred Date: ${details.date}\n`;
    if (details.time) message += `Preferred Time: ${details.time}\n`;
    if (details.notes) message += `Additional Notes: ${details.notes}\n`;

    message += "\nPlease confirm product availability and pickup/delivery time.\nThank you.";
  }

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

export interface OccasionDetails {
  name: string;
  phone: string;
  occasionType: string;
  date: string;
  guests: string;
  branch: string;
  budget?: string;
  products?: string;
  notes?: string;
}

export function generateWhatsAppOccasionLink(details: OccasionDetails, language: "ar" | "en"): string {
  const WHATSAPP_NUMBER = "201018588860";
  let message = "";

  if (language === "ar") {
    message += "مرحبًا حلواني علي بابا 👋\n\nأرغب في الاستفسار عن تجهيز مناسبة:\n\n";
    message += `الاسم: ${details.name}\n`;
    message += `رقم الهاتف: ${details.phone}\n`;
    message += `نوع المناسبة: ${details.occasionType}\n`;
    message += `تاريخ المناسبة: ${details.date}\n`;
    message += `عدد الضيوف: ${details.guests}\n`;
    message += `الفرع المفضل: ${details.branch}\n`;
    if (details.budget) message += `الميزانية التقريبية: ${details.budget} EGP\n`;
    if (details.products) message += `المنتجات المطلوبة: ${details.products}\n`;
    if (details.notes) message += `ملاحظات: ${details.notes}\n`;
  } else {
    message += "Hello Ali Baba Pastry 👋\n\nI would like to inquire about occasion preparation:\n\n";
    message += `Name: ${details.name}\n`;
    message += `Phone: ${details.phone}\n`;
    message += `Occasion Type: ${details.occasionType}\n`;
    message += `Date: ${details.date}\n`;
    message += `Number of Guests: ${details.guests}\n`;
    message += `Preferred Branch: ${details.branch}\n`;
    if (details.budget) message += `Approximate Budget: ${details.budget} EGP\n`;
    if (details.products) message += `Requested Products: ${details.products}\n`;
    if (details.notes) message += `Notes: ${details.notes}\n`;
  }

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}
