import type { Property } from "../types";

export const mockProperties: Property[] = [
  {
    id: "1",
    title: "آپارتمان ۷۰ متری خوش‌نقشه مجهز به خانه هوشمند",
    type: "آپارتمان مسکونی",
    location: "تهران، صادقیه",
    price: "۶,۸۰۰,۰۰۰,۰۰۰ تومان",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500&auto=format&fit=crop&q=60",
    features: ["۲ خواب", "آسانسور", "پارکینگ", "نوساز"],
  },
  {
    id: "2",
    title: "سوله صنعتی ۲۵۰ متری مناسب کارگاه و انبار",
    type: "صنعتی و تجاری",
    location: "کرج، یافت آباد صنعتی",
    price: "۱۰,۰۰۰,۰۰۰,۰۰۰ تومان",
    rent: "۶۰,۰۰۰,۰۰۰ تومان اجاره",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=500&auto=format&fit=crop&q=60",
    features: ["برق ۳ فاز", "دسترسی تریلی", "اتاق نگهبانی"],
  },
  {
    id: "3",
    title: "مغازه ۳۵ متری بر خیابان اصلی با پاخور عالی",
    type: "تجاری",
    location: "تهران، محمودیه",
    price: "۱۸,۵۰۰,۰۰۰,۰۰۰ تومان",
    image:
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=500&auto=format&fit=crop&q=60",
    features: ["بالکن تجاری", "انشعابات کامل", "سند اداری"],
  },
];

// پاسخ‌های تستی هوش مصنوعی بر اساس کلیدواژه‌ها
export const getAIResponse = (userInput: string): string => {
  const input = userInput.toLowerCase();
  if (input.includes("صادقیه") || input.includes("۷۰ متری")) {
    return "من یک آپارتمان ۷۰ متری در صادقیه پیدا کردم که قیمت آن ۱۵٪ از میانگین منطقه مناسب‌تر است. اطلاعات تکمیلی آن را در لیست پیشنهادی پایین قرار دادم.";
  }
  if (input.includes("سوله") || input.includes("صنعتی")) {
    return "سوله صنعتی متراژ بالا در منطقه کرج/یافت‌آباد موجود است. این ملک دارای شرایط پرداخت منعطف می‌باشد. جزئیات دقیق‌تر را در بخش فایل‌های پیشنهادی بررسی کنید.";
  }
  return "درخواست شما پردازش شد. بهترین گزینه‌های منطبق بر بودجه و سلیقه شما در لیست زیر چت آماده بررسی است. آیا مایلید هماهنگی‌های بعدی را انجام دهم؟";
};
